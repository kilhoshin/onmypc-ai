const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  checkOllamaStatus: () => ipcRenderer.invoke('check-ollama-status'),
  setupOllama: () => ipcRenderer.invoke('setup-ollama'),
  processText: (text, feature, options) => ipcRenderer.invoke('process-text', { text, feature, options }),
  onSetupProgress: (callback) => ipcRenderer.on('setup-progress', (event, progress) => callback(progress)),
  onProcessingProgress: (callback) => ipcRenderer.on('processing-progress', (event, progress) => callback(progress)),
  removeSetupProgressListener: () => ipcRenderer.removeAllListeners('setup-progress'),
  removeProcessingProgressListener: () => ipcRenderer.removeAllListeners('processing-progress'),
  // File handling
  uploadFile: () => ipcRenderer.invoke('upload-file'),
  createDOCX: (text, originalPath) => ipcRenderer.invoke('create-docx', { text, originalPath })
});
