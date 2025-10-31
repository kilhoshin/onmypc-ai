<div align="center">

# OnMyPC AI

**All your language tools, right inside your PC. No cloud. No delay. Just your AI.**

[![Website](https://img.shields.io/badge/Website-onmypcai.com-blue)](https://onmypcai.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Download](https://img.shields.io/badge/Download-Windows%20x64-blue)](https://github.com/kilhoshin/onmypc-ai-website/releases)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-yellow.svg)](https://buymeacoffee.com/giroshin)

</div>

---

## 🎬 Demo

![OnMyPC AI Demo](OnMyPC_AI.gif)

---

## 📖 Overview

A fully offline, **portable** desktop application powered by **Ollama** and **Gemma3 4B** model. Provides AI-powered language tools including grammar correction, translation, summarization, and email rewriting - all running locally on your computer with **no installation or internet connection required**.

## ✨ Features

- ✅ **Grammar Correction** - Fix grammar, spelling, and punctuation errors with AI-powered precision
- 🌐 **Translation** - Translate between 11 languages with context-aware accuracy
- 📝 **Summarization** - Get concise summaries of long texts and documents
- ✉️ **Email Rewriting** - Transform drafts into professional emails with various tones (formal, casual, friendly, professional)

## 🔑 Key Benefits

- 🔒 **100% Private** - All processing happens locally, your data never leaves your computer
- ⚡ **Fast & Responsive** - Instant results with no network delays
- 💰 **Free to Use** - No subscriptions or API costs
- 🚫 **No Internet Required** - Works completely offline after initial setup
- 🎯 **Portable** - No installation needed, just download, extract, and run
- 🖥️ **Powered by Ollama** - Built on open-source Ollama with Gemma3 4B model

## 💻 Technical Details

- **AI Model**: Gemma3 4B - optimized for performance on consumer hardware
- **Runtime**: Ollama (automatically installed on first run)
- **Platform**: Windows x64 (macOS and Linux coming soon)
- **Smart Chunking**: Intelligently handles long texts that exceed token limits
- **Type**: Portable application - no installation required

## 📥 Download

**Latest Release:** [Download OnMyPC AI v1.0.0](https://github.com/kilhoshin/onmypc-ai-website/releases/download/v1.0.0/OnMyPC-AI-win32-x64.zip)

- **Platform:** Windows x64
- **Size:** 111 MB
- **Type:** Portable (No installation required)
- **Powered by:** Ollama & Gemma3 4B

### Quick Start

1. **Download** the ZIP file from the link above
2. **Extract** to any folder on your computer
3. **Run** the executable file to launch OnMyPC AI
4. **First-time setup** (automatic):
   - If Ollama or Gemma3 4B model is not installed, the app will download and install them automatically
   - Setup typically takes 5-10 minutes depending on internet speed
5. **Done!** You're ready to use all features offline

### System Requirements

- **OS:** Windows 10+ (x64)
- **Disk Space:** ~5GB for app and AI model
- **RAM:** 4GB minimum, 8GB recommended
- **Internet:** Required for initial setup only

## 🛠️ Development

### Building from Source

```bash
# Install dependencies
npm install

# Run in development mode
npm start

# Build for production
npm run build

# Create portable release
npm run build:win
```

### Project Structure

```
OnMyPC-AI/
├── electron/           # Electron main process
│   ├── main.js
│   ├── preload.js
│   └── services/       # Backend services
│       ├── ollama.js   # Ollama management
│       └── textProcessor.js # Text chunking
├── src/                # React frontend
│   ├── App.jsx
│   ├── components/     # Feature components
│   │   ├── GrammarCorrection.jsx
│   │   ├── Translation.jsx
│   │   ├── Summarization.jsx
│   │   └── EmailRewriting.jsx
│   └── index.css
└── package.json
```

## 🔧 How It Works

1. **Ollama Integration**: Automatically installs and manages Ollama
2. **Model Download**: Downloads Gemma3 4B on first run
3. **Smart Chunking**: Splits long texts intelligently based on feature type
4. **Local Processing**: All inference happens on your CPU using Ollama
5. **Result Merging**: Combines chunked results seamlessly for long texts

## 💝 Support

Created by **Kilho Shin**

If you find OnMyPC AI useful, consider supporting development:

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-yellow.svg?style=for-the-badge&logo=buy-me-a-coffee)](https://buymeacoffee.com/giroshin)

Your support helps develop more amazing local AI tools!

## 📧 Contact

Have questions or feedback? Reach out to:
- **Email:** [kilhoshin1978@gmail.com](mailto:kilhoshin1978@gmail.com)
- **Website:** [onmypcai.com](https://onmypcai.com)

## ⚠️ Important Legal Notice

**AI-Generated Content Warning**

This application uses AI to generate text content. **All outputs must be carefully reviewed before use.**

- AI-generated content may contain errors, inaccuracies, or inappropriate suggestions
- Users are **solely responsible** for verifying all AI-generated content
- This tool is an **assistant, not a replacement** for human judgment
- **The creator (Kilho Shin) assumes no liability** for the accuracy or consequences of AI-generated content

**By using this software, you acknowledge that:**
- You will review all AI-generated content before using it
- You understand the limitations of AI technology
- You will not rely solely on AI outputs for important decisions
- You accept full responsibility for how you use AI-generated content

For complete terms, see [DISCLAIMER.md](DISCLAIMER.md)

## 📜 License

MIT License - Free to use and modify. See [LICENSE](LICENSE) file for details.

**NO WARRANTY**: This software is provided "AS IS" without warranty of any kind. The creator is not liable for any damages arising from its use.

## 🔐 Privacy

OnMyPC AI respects your privacy:
- ✅ No data collection
- ✅ No telemetry
- ✅ No cloud connection after setup
- ✅ All processing is local
- ✅ Your texts never leave your device

For complete privacy details, see [PRIVACY_POLICY.md](PRIVACY_POLICY.md)

---

<div align="center">

**Made with ♥ for privacy-conscious users**

[![Website](https://img.shields.io/badge/Website-onmypcai.com-blue)](https://onmypcai.com)
[![GitHub](https://img.shields.io/badge/GitHub-onmypc--ai-black?logo=github)](https://github.com/kilhoshin/onmypc-ai)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-yellow.svg)](https://buymeacoffee.com/giroshin)

</div>
