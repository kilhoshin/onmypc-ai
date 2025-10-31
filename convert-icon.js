const sharp = require('sharp');
const pngToIco = require('png-to-ico');
const fs = require('fs');
const path = require('path');

async function convertIcon() {
  const inputPath = 'src/icon.png';
  const tempPath = 'src/icon-square.png';
  const outputPath = 'src/icon.ico';

  // Read image metadata
  const metadata = await sharp(inputPath).metadata();
  console.log(`Original size: ${metadata.width}x${metadata.height}`);

  // Make square (use larger dimension)
  const size = Math.max(metadata.width, metadata.height);

  // Create square image with padding
  await sharp(inputPath)
    .resize(size, size, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png()
    .toFile(tempPath);

  console.log(`Created square image: ${size}x${size}`);

  // Convert to ICO
  const buf = await pngToIco(tempPath);
  fs.writeFileSync(outputPath, buf);

  // Clean up temp file
  fs.unlinkSync(tempPath);

  console.log(`Converted to ICO: ${outputPath}`);
}

convertIcon().catch(console.error);
