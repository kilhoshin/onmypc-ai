# Quick Start Guide

## Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Run Development Server

```bash
npm start
```

The app will open automatically. On first run, it will set up Ollama and download the Gemma3:4b model.

### Step 3: Build Installation Package

```bash
# For Windows
npm run build:win

# For macOS
npm run build:mac

# For Linux
npm run build:linux
```

Your installer will be in the `dist/` folder!

## What You Get

✅ Grammar Correction
✅ Translation (11 languages)
✅ Summarization
✅ Email Rewriting

All running locally on your PC with no cloud connection!

## Next Steps

1. Test all 4 features in the app
2. Create custom icons (see `build/ICON_INSTRUCTIONS.md`)
3. Build installers for your target platforms
4. Distribute to users

## Important Notes

- First launch takes 5-10 minutes (Ollama + model download)
- Requires ~5GB disk space
- Works completely offline after setup
- No API keys or subscriptions needed

## Testing Checklist

Before distributing:

- [ ] Test grammar correction with long text
- [ ] Test translation between different language pairs
- [ ] Test summarization with articles
- [ ] Test email rewriting with different tones
- [ ] Verify offline functionality (disconnect internet)
- [ ] Test on clean system (without Ollama pre-installed)
- [ ] Verify installation/uninstallation process

## Support

Creator: Kilho Shin
Donations: https://buymeacoffee.com/giroshin
