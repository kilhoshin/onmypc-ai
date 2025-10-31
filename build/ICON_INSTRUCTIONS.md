# Icon Instructions

The application needs icon files for different platforms. Please create icons with the following specifications:

## Required Icons

1. **icon.png** (512x512)
   - For Linux AppImage
   - PNG format with transparency
   - Suggested design: Computer/PC with AI brain or circuit pattern

2. **icon.ico** (256x256, multi-size)
   - For Windows installer
   - Should include multiple sizes: 16x16, 32x32, 48x48, 256x256
   - Can be generated from PNG using online tools like: https://convertio.co/png-ico/

3. **icon.icns** (512x512)
   - For macOS app
   - Can be generated from PNG using: https://cloudconvert.com/png-to-icns

## Design Suggestions

Theme: Modern, minimal, tech-focused

Colors: Blue tones (#0ea5e9) to match the app theme

Elements:
- Computer/PC icon
- AI/brain symbol
- Circuit board pattern
- Lock icon (emphasizing privacy)

## Quick Generation

1. Create a 512x512 PNG icon first
2. Use online converters to generate .ico and .icns from the PNG:
   - https://convertio.co/png-ico/
   - https://cloudconvert.com/png-to-icns
3. Place all three files in this `build/` directory

## Temporary Placeholder

Until proper icons are created, you can use a simple placeholder or the app will use default Electron icons.
