# TODO Before Release Checklist

## Critical (Must Do Before Building)

### 1. Create Application Icons ⚠️ REQUIRED

The app currently has placeholder icons. You MUST create proper icons before building installers.

**Option A: Quick Placeholder (5 minutes)**
1. Open `build/create_simple_icon.html` in your browser
2. Click "Download PNG"
3. Save as `build/icon.png`
4. Convert:
   - PNG to ICO: https://convertio.co/png-ico/ → save as `build/icon.ico`
   - PNG to ICNS: https://cloudconvert.com/png-to-icns → save as `build/icon.icns`

**Option B: Professional Icon (recommended)**
1. Design a 512x512 icon in Figma/Canva/Photoshop
2. Export as PNG
3. Convert to other formats (see Option A step 4)

**Icon Design Ideas:**
- Computer/laptop icon with AI symbol
- Brain + circuit pattern
- Lock icon (emphasizing privacy)
- Use blue tones (#0ea5e9) to match app theme

### 2. Test in Development Mode

```bash
npm start
```

Test each feature thoroughly:
- [ ] Grammar correction with short text
- [ ] Grammar correction with long text (5000+ chars)
- [ ] Translation between different language pairs
- [ ] Translation with long text
- [ ] Summarization of articles
- [ ] Email rewriting with all 5 tone options
- [ ] First-run setup experience (uninstall Ollama first if installed)
- [ ] Progress indicators work correctly
- [ ] Copy to clipboard functionality
- [ ] Offline mode (disconnect internet after setup)

## Important (Should Do)

### 3. Verify Model Configuration

The app uses `gemma3:4b` model. If you want to change:

1. Edit `electron/services/ollama.js`
2. Change line: `const MODEL_NAME = 'gemma3:4b';`
3. Options:
   - `gemma3:4b` - Current model ✅
   - `gemma:7b` - Better quality, slower (~4.9GB)
   - `llama3.2:3b` - Alternative (~2GB)

### 4. Update Version Number (if needed)

Edit `package.json`:
```json
{
  "version": "1.0.0"  // Change this
}
```

### 5. Customize Branding (optional)

- Update colors in `tailwind.config.js`
- Modify app description in `package.json`
- Update footer text in `src/App.jsx`

## Build Process

### 6. Build Installation Packages

**For Windows:**
```bash
npm run build:win
```
Output: `dist/OnMyPC-AI-Setup-1.0.0.exe`

**For macOS (must run on Mac):**
```bash
npm run build:mac
```
Output: `dist/OnMyPC-AI-1.0.0.dmg`

**For Linux:**
```bash
npm run build:linux
```
Outputs: `dist/OnMyPC-AI-1.0.0.AppImage` and `.deb`

### 7. Test Built Applications

Before distributing:

**On Windows:**
- [ ] Install the .exe on a clean system
- [ ] Verify setup process works
- [ ] Test all 4 features
- [ ] Verify offline functionality
- [ ] Test uninstallation

**On macOS:**
- [ ] Open the .dmg and drag to Applications
- [ ] Launch and test
- [ ] Verify it runs on systems without Ollama pre-installed

**On Linux:**
- [ ] Test AppImage (no installation)
- [ ] Test .deb package installation
- [ ] Verify all features work

## Optional Enhancements

### 8. Code Signing (recommended for distribution)

**Windows:**
- Get a code signing certificate
- Sign the .exe to avoid "Unknown Publisher" warnings

**macOS:**
- Apple Developer account required ($99/year)
- Sign and notarize the app
- Prevents "Unverified Developer" warnings

**Linux:**
- No signing required

### 9. Create Distribution Package

Organize for users:
```
OnMyPC-AI-v1.0.0/
├── Windows/
│   └── OnMyPC-AI-Setup-1.0.0.exe
├── macOS/
│   └── OnMyPC-AI-1.0.0.dmg
├── Linux/
│   ├── OnMyPC-AI-1.0.0.AppImage
│   └── onmypc-ai_1.0.0_amd64.deb
└── README.txt (installation instructions)
```

### 10. Write Release Notes

Create a `RELEASE_NOTES.md`:
```markdown
# OnMyPC AI v1.0.0

## Features
- Grammar correction
- Translation (11 languages)
- Summarization
- Email rewriting

## System Requirements
- Windows 10+, macOS 11+, or Linux
- 4GB RAM (8GB recommended)
- 5GB disk space

## Installation
[Instructions...]
```

## Distribution

### 11. Upload to Distribution Platform

Choose one or more:
- [ ] GitHub Releases
- [ ] Your website
- [ ] File hosting (Dropbox, Google Drive)
- [ ] Microsoft Store (Windows)
- [ ] Mac App Store (macOS)
- [ ] Snap Store (Linux)

### 12. Create Landing Page (optional)

Include:
- Feature highlights
- Screenshots
- Download links
- System requirements
- Privacy statement
- Donation link

### 13. Marketing

- [ ] Share on social media
- [ ] Post on Reddit (r/selfhosted, r/privacy)
- [ ] Submit to Product Hunt
- [ ] Share in relevant communities
- [ ] Create demo video

## Post-Release

### 14. Monitor Feedback

Set up:
- [ ] GitHub Issues for bug reports
- [ ] Email for support
- [ ] Analytics (optional, with user consent)

### 15. Plan Updates

Consider:
- Bug fixes based on feedback
- Additional languages
- More AI features
- UI/UX improvements
- Model upgrades

---

## Quick Start (TL;DR)

1. Create icons in `build/` folder (REQUIRED)
2. Test: `npm start`
3. Build: `npm run build:win` (or mac/linux)
4. Test the built installer
5. Distribute!

---

## Current Status

✅ All code complete
✅ Dependencies installed
✅ Documentation written
⚠️ Icons needed (use `build/create_simple_icon.html`)
⏳ Testing needed
⏳ Building installers needed

---

**Next immediate action:** Create icons, then test with `npm start`
