const https = require('https');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, 'originais');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Picsum Photos offers high-resolution images
// Using different image IDs to get varied content
const images = [
  { id: 10, width: 1600, height: 1200, name: 'landscape-1.jpg' },
  { id: 20, width: 1600, height: 1200, name: 'landscape-2.jpg' },
  { id: 30, width: 1600, height: 1200, name: 'landscape-3.jpg' },
  { id: 40, width: 1600, height: 1200, name: 'landscape-4.jpg' },
  { id: 50, width: 1600, height: 1200, name: 'landscape-5.jpg' }
];

function downloadImage(imageUrl, outputPath) {
  return new Promise((resolve, reject) => {
    https.get(imageUrl, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download image: ${response.statusCode}`));
        return;
      }

      const fileStream = fs.createWriteStream(outputPath);
      response.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        const stats = fs.statSync(outputPath);
        console.log(`✓ Downloaded: ${path.basename(outputPath)} (${(stats.size / 1024).toFixed(2)} KB)`);
        resolve();
      });

      fileStream.on('error', (err) => {
        fs.unlink(outputPath, () => {});
        reject(err);
      });
    }).on('error', reject);
  });
}

async function downloadAllImages() {
  console.log('Downloading high-resolution images from Picsum Photos...\n');

  for (const img of images) {
    const url = `https://picsum.photos/${img.width}/${img.height}?random=${img.id}`;
    const outputPath = path.join(outputDir, img.name);

    try {
      await downloadImage(url, outputPath);
    } catch (error) {
      console.error(`✗ Failed to download ${img.name}:`, error.message);
    }
  }

  console.log('\nAll images downloaded successfully!');
}

downloadAllImages().catch(console.error);
