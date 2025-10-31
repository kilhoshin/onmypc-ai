const axios = require('axios');
const { exec, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');

const OLLAMA_API = 'http://127.0.0.1:11434';
const MODEL_NAME = 'gemma3:4b';
const OLLAMA_DOWNLOAD_URLS = {
  win32: 'https://ollama.com/download/OllamaSetup.exe',
  darwin: 'https://ollama.com/download/Ollama-darwin.zip',
  linux: 'https://ollama.com/install.sh'
};

// Check if Ollama is installed and running
async function checkOllamaStatus() {
  try {
    const response = await axios.get(`${OLLAMA_API}/api/tags`, { timeout: 10000 });
    const models = response.data.models || [];
    const hasModel = models.some(m => m.name === 'gemma3:4b' || m.name.startsWith('gemma3:4b'));

    return {
      installed: true,
      running: true,
      modelDownloaded: hasModel
    };
  } catch (error) {
    console.log('checkOllamaStatus error:', error.message);
    // Check if Ollama is installed but not running
    const isInstalled = await isOllamaInstalled();
    return {
      installed: isInstalled,
      running: false,
      modelDownloaded: false
    };
  }
}

// Check if Ollama binary exists
async function isOllamaInstalled() {
  return new Promise((resolve) => {
    const command = os.platform() === 'win32' ? 'where ollama' : 'which ollama';
    exec(command, (error) => {
      resolve(!error);
    });
  });
}

// Download Ollama installer
async function downloadOllama(progressCallback) {
  const platform = os.platform();
  const downloadUrl = OLLAMA_DOWNLOAD_URLS[platform];

  if (!downloadUrl) {
    throw new Error(`Unsupported platform: ${platform}`);
  }

  progressCallback({ stage: 'downloading', message: 'Downloading Ollama...', progress: 0 });

  const tempDir = os.tmpdir();
  const extension = platform === 'win32' ? '.exe' : (platform === 'darwin' ? '.zip' : '.sh');
  const installerPath = path.join(tempDir, `ollama-installer${extension}`);

  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(installerPath);

    https.get(downloadUrl, (response) => {
      const totalSize = parseInt(response.headers['content-length'], 10);
      let downloadedSize = 0;

      response.on('data', (chunk) => {
        downloadedSize += chunk.length;
        const progress = Math.round((downloadedSize / totalSize) * 100);
        progressCallback({ stage: 'downloading', message: 'Downloading Ollama...', progress });
      });

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        resolve(installerPath);
      });
    }).on('error', (error) => {
      fs.unlink(installerPath, () => {});
      reject(error);
    });
  });
}

// Install Ollama
async function installOllama(installerPath, progressCallback) {
  progressCallback({ stage: 'installing', message: 'Installing Ollama...', progress: 0 });

  return new Promise((resolve, reject) => {
    const platform = os.platform();
    let command;

    if (platform === 'win32') {
      // Silent install on Windows
      command = `"${installerPath}" /S`;
    } else if (platform === 'darwin') {
      // Extract and install on macOS
      command = `unzip -o "${installerPath}" -d /Applications && open /Applications/Ollama.app`;
    } else if (platform === 'linux') {
      // Run install script on Linux
      command = `sh "${installerPath}"`;
    }

    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        progressCallback({ stage: 'installing', message: 'Ollama installed successfully', progress: 100 });

        // Wait for Ollama to start
        setTimeout(() => {
          resolve();
        }, 5000);
      }
    });
  });
}

// Start Ollama service
async function startOllama(progressCallback) {
  progressCallback({ stage: 'starting', message: 'Starting Ollama service...', progress: 0 });

  // First check if Ollama is already running (with longer timeout for first API call)
  try {
    console.log('Checking if Ollama is already running...');
    await axios.get(`${OLLAMA_API}/api/tags`, { timeout: 10000 });
    console.log('Ollama is already running');
    progressCallback({ stage: 'starting', message: 'Ollama service already running', progress: 100 });
    return; // Already running, no need to start
  } catch (error) {
    console.log('Ollama not responding, will try to start:', error.message);
    // Not running, proceed to start
  }

  return new Promise((resolve, reject) => {
    const platform = os.platform();
    let command;

    if (platform === 'win32') {
      command = 'ollama serve';
    } else {
      command = 'ollama serve';
    }

    // Start Ollama in background
    const ollamaProcess = spawn(command, { shell: true, detached: true, stdio: 'ignore' });
    ollamaProcess.unref();

    // Wait for service to be ready
    let attempts = 0;
    const maxAttempts = 30;
    const checkInterval = setInterval(async () => {
      try {
        await axios.get(`${OLLAMA_API}/api/tags`, { timeout: 5000 });
        clearInterval(checkInterval);
        console.log('Ollama service started successfully');
        progressCallback({ stage: 'starting', message: 'Ollama service started', progress: 100 });
        resolve();
      } catch (error) {
        attempts++;
        console.log(`Waiting for Ollama to start... (${attempts}/${maxAttempts})`);
        progressCallback({ stage: 'starting', message: `Starting Ollama... (${attempts}/${maxAttempts})`, progress: Math.round((attempts / maxAttempts) * 100) });
        if (attempts >= maxAttempts) {
          clearInterval(checkInterval);
          console.error('Failed to start Ollama service after 30 attempts');
          reject(new Error('Failed to start Ollama service. Please try starting Ollama manually.'));
        }
      }
    }, 1000);
  });
}

// Download model
async function downloadModel(progressCallback) {
  progressCallback({ stage: 'model', message: `Downloading ${MODEL_NAME} model...`, progress: 0 });

  return new Promise((resolve, reject) => {
    const process = spawn('ollama', ['pull', MODEL_NAME], { shell: true });

    let output = '';
    process.stdout.on('data', (data) => {
      output += data.toString();

      // Parse progress from Ollama output
      const progressMatch = output.match(/(\d+)%/);
      if (progressMatch) {
        const progress = parseInt(progressMatch[1], 10);
        progressCallback({ stage: 'model', message: `Downloading ${MODEL_NAME} model...`, progress });
      }
    });

    process.stderr.on('data', (data) => {
      console.error('Ollama pull error:', data.toString());
    });

    process.on('close', (code) => {
      if (code === 0) {
        progressCallback({ stage: 'model', message: 'Model downloaded successfully', progress: 100 });
        resolve();
      } else {
        reject(new Error(`Failed to download model, exit code: ${code}`));
      }
    });
  });
}

// Main setup function
async function setupOllama(progressCallback) {
  try {
    const status = await checkOllamaStatus();

    // Install Ollama if needed
    if (!status.installed) {
      const installerPath = await downloadOllama(progressCallback);
      await installOllama(installerPath, progressCallback);
    }

    // Start Ollama if not running
    if (!status.running) {
      await startOllama(progressCallback);
    }

    // Download model if needed
    if (!status.modelDownloaded) {
      await downloadModel(progressCallback);
    }

    progressCallback({ stage: 'complete', message: 'Setup complete! Ready to use.', progress: 100 });
    return { success: true };
  } catch (error) {
    console.error('Setup error:', error);
    return { success: false, error: error.message };
  }
}

// Process text with chunking
async function processText(text, feature, options, progressCallback) {
  try {
    const { chunkText } = require('./textProcessor');
    const prompt = getPromptForFeature(feature, options);

    // Determine chunk strategy based on feature
    let strategy = 'paragraph';
    if (feature === 'grammar') {
      strategy = 'sentence';
    } else if (feature === 'translation') {
      strategy = 'paragraph-simple'; // No overlap for translation
    }
    const chunks = chunkText(text, strategy);

    progressCallback({ stage: 'processing', message: 'Processing text...', progress: 0, total: chunks.length });

    const results = [];
    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      console.log(`Processing chunk ${i + 1}/${chunks.length}, length: ${chunk.length}`);

      let result = null;
      let retries = 0;
      const maxRetries = 2;

      // Retry logic for failed chunks
      while (retries <= maxRetries) {
        try {
          result = await callOllama(prompt, chunk);
          console.log(`Chunk ${i + 1} result length: ${result.length}`);
          break; // Success, exit retry loop
        } catch (chunkError) {
          retries++;
          console.error(`Error processing chunk ${i + 1} (attempt ${retries}/${maxRetries + 1}):`, chunkError.message);

          if (retries <= maxRetries) {
            console.log(`Retrying chunk ${i + 1} after 3 seconds...`);
            await new Promise(resolve => setTimeout(resolve, 3000));
          } else {
            // All retries failed, use original chunk
            console.error(`All retries failed for chunk ${i + 1}, keeping original text`);
            result = chunk;
          }
        }
      }

      results.push(result);

      const progress = Math.round(((i + 1) / chunks.length) * 100);
      progressCallback({ stage: 'processing', message: `Processing chunk ${i + 1}/${chunks.length}...`, progress });

      // Add delay between chunks to allow model to reset
      if (i < chunks.length - 1) {
        console.log('Waiting 2 seconds before next chunk...');
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    // Merge results intelligently
    const finalResult = mergeResults(results, feature);

    progressCallback({ stage: 'complete', message: 'Processing complete!', progress: 100 });
    return { success: true, result: finalResult };
  } catch (error) {
    console.error('Processing error:', error);
    return { success: false, error: error.message };
  }
}

// Get prompt for each feature
function getPromptForFeature(feature, options) {
  switch (feature) {
    case 'grammar':
      return `You are a professional grammar correction assistant. Your task is to correct all errors and improve clarity while maintaining the original intent.

CRITICAL INSTRUCTIONS:
1. Fix ALL spelling errors
2. Fix ALL grammar errors (subject-verb agreement, tense consistency, word order, etc.)
3. Fix ALL punctuation errors
4. Ensure verb tenses are logical and consistent
5. If a sentence is illogical or unclear, restructure it to make sense
6. Output ONLY the corrected text - no explanations, no notes
7. Maintain the original meaning and tone as much as possible

Example:
Input: "I purshaced a shirt when I i will buy that"
Output: "I purchased a shirt when I saw it."
(or "I will buy a shirt when I see it." depending on intended meaning)

Now correct the following text:`;

    case 'translation':
      return `You are a professional translator. Your task is to translate text from ${options.sourceLang} to ${options.targetLang}.

CRITICAL INSTRUCTIONS:
1. YOU MUST TRANSLATE ALL TEXT - do not leave any text in the original language
2. Output ONLY the translated text in ${options.targetLang}
3. Do NOT include any explanations, notes, or meta-commentary
4. Preserve all line breaks and paragraph formatting
5. Maintain the original meaning, tone, and nuance

Example:
Input (Korean): "안녕하세요. 오늘은 좋은 날입니다."
Output (English): "Hello. Today is a good day."

Now translate the following ${options.sourceLang} text to ${options.targetLang}:`;

    case 'summary':
      return `You are a professional summarization assistant. Create a concise summary of the following text, capturing the key points and main ideas. Keep the summary clear and informative.

Text to summarize:`;

    case 'email':
      return `You are a professional email rewriting assistant. Your task is to rewrite the following text into a well-structured, professional email.

CRITICAL INSTRUCTIONS:
1. Output ONLY the final email text - do NOT provide multiple options
2. Do NOT include any explanatory notes, meta-commentary, or customization suggestions
3. Start with "Subject:" followed by an appropriate subject line
4. Format as a complete, ready-to-send email with proper greeting, body, and closing
5. Make it clear, polite, and effective
6. ${options.tone ? `Use a ${options.tone} tone` : 'Use a professional tone'}

Example:
Input: "need to tell teacher kid is sick today cant come"
Output:
Subject: Absence Notification for [Child's Name]

Dear [Teacher's Name],

I am writing to inform you that my child, [Child's Name], will be unable to attend school today due to illness. We appreciate your understanding.

Please let me know if there are any assignments or materials I should help them catch up on.

Thank you for your understanding.

Best regards,
[Your Name]

Now rewrite the following text into a professional email:`;

    default:
      return 'Process the following text:';
  }
}

// Call Ollama API
async function callOllama(systemPrompt, userText) {
  try {
    console.log(`Calling Ollama API with prompt length: ${systemPrompt.length}, text length: ${userText.length}`);

    const response = await axios.post(`${OLLAMA_API}/api/generate`, {
      model: MODEL_NAME,
      prompt: `${systemPrompt}\n\n${userText}`,
      stream: false,
      context: [], // Force fresh context for each request
      options: {
        temperature: 0.3, // Lower temperature for more consistent translation
        top_p: 0.9,
        num_ctx: 4096, // Context window size
        num_predict: -1, // No limit on output tokens
        repeat_penalty: 1.1 // Prevent repetition
      }
    }, {
      timeout: 180000 // 3 minutes timeout for long texts
    });

    const result = response.data.response.trim();
    console.log(`Ollama API response length: ${result.length}`);

    // Log first 200 characters of response for debugging
    console.log(`Response preview: ${result.substring(0, 200)}...`);

    if (!result || result.length === 0) {
      console.warn('Empty response from Ollama, returning original text');
      return userText;
    }

    return result;
  } catch (error) {
    console.error('Ollama API error:', error.message);
    throw new Error(`Ollama API error: ${error.message}`);
  }
}

// Merge results from multiple chunks
function mergeResults(results, feature) {
  if (feature === 'summary') {
    // For summaries, create a unified summary
    return results.join('\n\n');
  } else if (feature === 'translation') {
    // For translation, preserve paragraph breaks
    return results.join('\n\n').trim();
  } else {
    // For other features (grammar, email), concatenate with single spacing
    return results.join(' ').replace(/\s+/g, ' ').trim();
  }
}

module.exports = {
  checkOllamaStatus,
  setupOllama,
  processText
};
