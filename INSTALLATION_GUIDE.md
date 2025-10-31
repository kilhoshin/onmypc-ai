# OnMyPC AI - Installation & Build Guide

## For Developers: Building the Application

### Prerequisites

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/

2. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/

### Step 1: Install Dependencies

```bash
cd OnMyPC_AI
npm install
```

This will install all required packages including Electron, React, Vite, and Tailwind CSS.

### Step 2: Development Mode

To run the app in development mode:

```bash
npm start
```

This will:
- Start the Vite dev server on port 3000
- Launch Electron with hot reload
- Open DevTools automatically

### Step 3: Build for Production

#### Build for Windows (from Windows machine)

```bash
npm run build:win
```

Output: `dist/OnMyPC-AI-Setup-1.0.0.exe`

#### Build for macOS (from Mac machine)

```bash
npm run build:mac
```

Output: `dist/OnMyPC-AI-1.0.0.dmg`

#### Build for Linux

```bash
npm run build:linux
```

Output: `dist/OnMyPC-AI-1.0.0.AppImage` and `dist/onmypc-ai_1.0.0_amd64.deb`

#### Build for All Platforms (requires setup)

```bash
npm run build:all
```

Note: Cross-platform building may require additional setup. See: https://www.electron.build/multi-platform-build

## For End Users: Installing the Application

### Windows

1. Download `OnMyPC-AI-Setup-1.0.0.exe`
2. Double-click to run the installer
3. Follow the installation wizard
4. Launch OnMyPC AI from the Start Menu or Desktop shortcut

### macOS

1. Download `OnMyPC-AI-1.0.0.dmg`
2. Open the DMG file
3. Drag OnMyPC AI to your Applications folder
4. Launch from Applications

### Linux

#### AppImage (Universal)

```bash
chmod +x OnMyPC-AI-1.0.0.AppImage
./OnMyPC-AI-1.0.0.AppImage
```

#### Debian/Ubuntu (.deb)

```bash
sudo dpkg -i onmypc-ai_1.0.0_amd64.deb
```

## First Launch Setup

When you launch OnMyPC AI for the first time:

1. **Setup Modal Appears**
   - Click "Start Setup" button

2. **Automatic Installation** (5-10 minutes)
   - Ollama will be downloaded and installed (if not present)
   - Gemma3:4b model will be downloaded
   - Progress is shown in real-time

3. **Ready to Use**
   - Once setup completes, all features are available
   - No internet connection needed from this point

## Troubleshooting

### Setup Fails on Windows

- Run the installer as Administrator
- Check if antivirus is blocking Ollama installation
- Ensure you have at least 5GB free disk space

### Setup Fails on macOS

- Allow Ollama in System Preferences > Security & Privacy
- Grant necessary permissions when prompted

### Setup Fails on Linux

- Ensure `curl` is installed: `sudo apt install curl`
- Check permissions: Ollama install script may need sudo

### Model Download is Slow

- This is normal for the first setup
- Subsequent launches will be instant
- Download speed depends on your internet connection

### App Won't Start After Installation

- Check if Ollama service is running:
  ```bash
  ollama serve
  ```
- Restart your computer
- Try reinstalling the application

## Updating

To update to a new version:

1. Uninstall the current version
2. Install the new version
3. Ollama and the model will be preserved

## Uninstalling

### Windows

- Control Panel > Programs > Uninstall a program
- Select "OnMyPC AI" and click Uninstall

Note: To completely remove Ollama, also uninstall it separately from the Control Panel.

### macOS

- Drag OnMyPC AI from Applications to Trash
- To remove Ollama: `brew uninstall ollama`

### Linux

```bash
# For .deb
sudo apt remove onmypc-ai

# For AppImage, just delete the file
rm OnMyPC-AI-1.0.0.AppImage
```

## Support

- GitHub Issues: [Create issue]
- Creator: Kilho Shin
- Donations: https://buymeacoffee.com/giroshin
