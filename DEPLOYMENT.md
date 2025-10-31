# Deployment Guide for OnMyPC AI

## Pre-Deployment Checklist

### 1. Create Application Icons

Before building, you need to create icons for different platforms:

```
build/
├── icon.png    (512x512 for Linux)
├── icon.ico    (256x256 multi-size for Windows)
└── icon.icns   (512x512 for macOS)
```

**Quick Icon Creation:**
1. Design a 512x512 PNG icon
2. Convert to .ico: https://convertio.co/png-ico/
3. Convert to .icns: https://cloudconvert.com/png-to-icns

### 2. Update Version Information

Edit `package.json` to update version number:
```json
{
  "version": "1.0.0"
}
```

## Building Installers

### For Windows Users

```bash
# Build Windows installer (.exe)
npm run build:win
```

**Output:** `dist/OnMyPC-AI-Setup-1.0.0.exe`

**File Size:** ~150MB (includes Electron runtime, not Ollama/model)

**Installer Features:**
- Custom installation directory
- Desktop shortcut option
- Start menu shortcut
- Uninstaller included

### For macOS Users

```bash
# Build macOS disk image (.dmg)
npm run build:mac
```

**Output:** `dist/OnMyPC-AI-1.0.0.dmg`

**Requirements:**
- Must be built on macOS
- Code signing recommended (but optional)

### For Linux Users

```bash
# Build Linux packages (.AppImage and .deb)
npm run build:linux
```

**Outputs:**
- `dist/OnMyPC-AI-1.0.0.AppImage` (Universal, no install needed)
- `dist/onmypc-ai_1.0.0_amd64.deb` (Debian/Ubuntu)

## Cross-Platform Building

To build for all platforms from one machine (requires Docker or CI/CD):

```bash
npm run build:all
```

**Recommended:** Use GitHub Actions or similar CI/CD for multi-platform builds.

## Testing Before Release

### 1. Test in Development

```bash
npm start
```

Test all features:
- Grammar correction with various text lengths
- Translation between multiple language pairs
- Summarization of long documents
- Email rewriting with different tones

### 2. Test Ollama Setup

Delete Ollama (if installed) and test first-run experience:
- Setup modal should appear
- Progress indicators should work
- Installation should complete successfully

### 3. Test Built Application

Install the built package on a clean system and verify:
- Installation process
- First-run setup
- All features work
- Offline functionality
- Uninstallation

### 4. Test Long Text Handling

Test with texts exceeding token limits:
- 5,000+ character documents
- Multiple paragraphs
- Various text formats

## Distribution

### Method 1: Direct Distribution

Upload installers to:
- Your website
- File hosting service (Dropbox, Google Drive)
- GitHub Releases

### Method 2: GitHub Releases

```bash
# Create a new release on GitHub
git tag v1.0.0
git push origin v1.0.0
```

Upload the built installers to the release.

### Method 3: Package Managers (Optional)

- **Windows:** Submit to Microsoft Store
- **macOS:** Submit to Mac App Store or use Homebrew Cask
- **Linux:** Submit to Snap Store or Flathub

## User Distribution Package

Create a distribution package containing:

```
OnMyPC-AI-Distribution/
├── Windows/
│   └── OnMyPC-AI-Setup-1.0.0.exe
├── macOS/
│   └── OnMyPC-AI-1.0.0.dmg
├── Linux/
│   ├── OnMyPC-AI-1.0.0.AppImage
│   └── onmypc-ai_1.0.0_amd64.deb
├── README.txt
└── INSTALLATION_INSTRUCTIONS.txt
```

## Important Notes

### About File Sizes

**Installer Size:** ~100-150MB (Electron + app code)
**First Run Download:** Ollama + Gemma3:4b model
**Total Installed Size:** ~5GB

### System Requirements

Document clearly:
- OS: Windows 10+, macOS 11+, Linux (modern distros)
- RAM: 4GB minimum, 8GB recommended
- Disk: 5GB free space
- CPU: Any modern CPU (no GPU required)
- Internet: Required for initial setup only

### Model Information

The app uses **Gemma3:4b**:
- Optimized for CPU-only systems
- Fast inference without GPU
- Good quality for grammar/translation/summarization
- Runs smoothly on office computers

## Post-Release

### 1. User Feedback

Monitor and address:
- Installation issues on different systems
- Performance on various hardware
- Feature requests
- Bug reports

### 2. Updates

For updates:
1. Increment version in `package.json`
2. Rebuild installers
3. Distribute new version
4. Users uninstall old, install new (Ollama/model preserved)

### 3. Analytics (Optional)

Consider adding (with user consent):
- Anonymous usage statistics
- Error reporting
- Feature usage metrics

## Support Channels

Set up:
- GitHub Issues for bug reports
- Email for direct support
- Documentation website
- FAQ section

## Legal Considerations

Include:
- MIT License (or your choice)
- Privacy policy (no data collection)
- Terms of use
- Third-party licenses (Electron, Ollama, Gemma)

## Marketing

Highlight key selling points:
- 100% offline and private
- No subscription fees
- No API keys needed
- Fast local processing
- Multiple language tools in one app

---

**Created by Kilho Shin**
**Support:** https://buymeacoffee.com/giroshin
