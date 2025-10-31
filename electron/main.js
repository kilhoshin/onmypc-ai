const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const os = require('os');
const { setupOllama, checkOllamaStatus, processText } = require('./services/ollama');
const { extractTextFromPDF, extractTextFromDOCX, createDOCXFromText, createDOCXWithStructure } = require('./services/fileProcessor');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    autoHideMenuBar: true,
    icon: path.join(__dirname, '../build/icon.png')
  });

  // Load the app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000');
    // mainWindow.webContents.openDevTools(); // Disabled for cleaner UI
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

// IPC Handlers
ipcMain.handle('check-ollama-status', async () => {
  return await checkOllamaStatus();
});

ipcMain.handle('setup-ollama', async (event, arg) => {
  return await setupOllama((progress) => {
    mainWindow.webContents.send('setup-progress', progress);
  });
});

ipcMain.handle('process-text', async (event, { text, feature, options }) => {
  return await processText(text, feature, options, (progress) => {
    mainWindow.webContents.send('processing-progress', progress);
  });
});

// File upload handler
ipcMain.handle('upload-file', async () => {
  try {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openFile'],
      filters: [
        { name: 'Documents', extensions: ['pdf', 'docx'] },
        { name: 'PDF Files', extensions: ['pdf'] },
        { name: 'Word Documents', extensions: ['docx'] }
      ]
    });

    if (result.canceled || result.filePaths.length === 0) {
      return { success: false, error: 'No file selected' };
    }

    const filePath = result.filePaths[0];
    const ext = path.extname(filePath).toLowerCase();

    let text = '';
    let structure = null;
    let originalPath = filePath;

    if (ext === '.pdf') {
      text = await extractTextFromPDF(filePath);
    } else if (ext === '.docx') {
      const docxData = await extractTextFromDOCX(filePath);
      text = docxData.text;
      structure = docxData.html;
    } else {
      return { success: false, error: 'Unsupported file format' };
    }

    return {
      success: true,
      text,
      structure,
      originalPath,
      fileName: path.basename(filePath)
    };
  } catch (error) {
    console.error('Error uploading file:', error);
    return { success: false, error: error.message };
  }
});

// Create DOCX file handler
ipcMain.handle('create-docx', async (event, { text, originalPath }) => {
  try {
    // Ask user where to save
    const result = await dialog.showSaveDialog(mainWindow, {
      defaultPath: 'translated-document.docx',
      filters: [
        { name: 'Word Document', extensions: ['docx'] }
      ]
    });

    if (result.canceled || !result.filePath) {
      return { success: false, error: 'Save cancelled' };
    }

    let outputPath;

    // If original was DOCX, try to preserve structure
    if (originalPath && path.extname(originalPath).toLowerCase() === '.docx') {
      outputPath = await createDOCXWithStructure(originalPath, text, result.filePath);
    } else {
      outputPath = await createDOCXFromText(text, null, result.filePath);
    }

    return {
      success: true,
      filePath: outputPath,
      fileName: path.basename(outputPath)
    };
  } catch (error) {
    console.error('Error creating DOCX:', error);
    return { success: false, error: error.message };
  }
});
