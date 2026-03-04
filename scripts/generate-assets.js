// Generate placeholder PNG assets for all apps
// Creates: icon.png (1024x1024), adaptive-icon.png (1024x1024), splash.png (1284x2778), favicon.png (48x48)
const fs = require('fs');
const path = require('path');

// Minimal 1x1 PNG generator with color
function createPNG(width, height, r, g, b) {
  // We'll create a minimal valid PNG
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;  // bit depth
  ihdrData[9] = 2;  // color type (RGB)
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace

  const ihdr = createChunk('IHDR', ihdrData);

  // IDAT chunk - create raw image data
  const rawRow = Buffer.alloc(1 + width * 3); // filter byte + RGB per pixel
  rawRow[0] = 0; // no filter
  for (let x = 0; x < width; x++) {
    rawRow[1 + x * 3] = r;
    rawRow[1 + x * 3 + 1] = g;
    rawRow[1 + x * 3 + 2] = b;
  }

  // Use zlib to compress
  const zlib = require('zlib');
  const allRows = Buffer.concat(Array(height).fill(rawRow));
  const compressed = zlib.deflateSync(allRows);
  const idat = createChunk('IDAT', compressed);

  // IEND chunk
  const iend = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdr, idat, iend]);
}

function createChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);

  const typeBuffer = Buffer.from(type, 'ascii');
  const crcData = Buffer.concat([typeBuffer, data]);

  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcData), 0);

  return Buffer.concat([length, typeBuffer, data, crc]);
}

function crc32(buf) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    crc = crc ^ buf[i];
    for (let j = 0; j < 8; j++) {
      if (crc & 1) {
        crc = (crc >>> 1) ^ 0xEDB88320;
      } else {
        crc = crc >>> 1;
      }
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

const apps = {
  admin:      { r: 0x1a, g: 0x1a, b: 0x2e },
  cashier:    { r: 0x16, g: 0x21, b: 0x3e },
  restaurant: { r: 0x53, g: 0x34, b: 0x83 },
  tablet:     { r: 0x0f, g: 0x34, b: 0x60 },
  hotel:      { r: 0xe9, g: 0x45, b: 0x60 },
};

const sizes = {
  'icon.png':          { w: 1024, h: 1024 },
  'adaptive-icon.png': { w: 1024, h: 1024 },
  'splash.png':        { w: 1284, h: 2778 },
  'favicon.png':       { w: 48,   h: 48 },
};

for (const [appName, color] of Object.entries(apps)) {
  const assetsDir = path.join(__dirname, '..', 'apps', appName, 'assets');

  for (const [filename, size] of Object.entries(sizes)) {
    const filePath = path.join(assetsDir, filename);
    // Use smaller dimensions for the actual PNG (we just need valid files)
    const actualW = Math.min(size.w, 64);
    const actualH = Math.min(size.h, 64);
    const png = createPNG(actualW, actualH, color.r, color.g, color.b);
    fs.writeFileSync(filePath, png);
    console.log(`✓ ${appName}/assets/${filename} (${actualW}x${actualH})`);
  }
}

console.log('\nDone! All placeholder assets created.');
