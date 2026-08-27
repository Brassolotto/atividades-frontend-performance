const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'originais');
const outputDir = path.join(__dirname, 'otimizadas');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const MAX_WIDTH = 1200;
const WEBP_QUALITY = 75;

async function optimizeImage(inputPath, outputPath) {
  try {
    await sharp(inputPath)
      .resize(MAX_WIDTH, null, {
        withoutEnlargement: true,
        fit: 'inside'
      })
      .webp({ quality: WEBP_QUALITY })
      .toFile(outputPath);

    const originalStats = fs.statSync(inputPath);
    const optimizedStats = fs.statSync(outputPath);

    const originalSize = originalStats.size / 1024;
    const optimizedSize = optimizedStats.size / 1024;
    const reduction = ((1 - optimizedSize / originalSize) * 100).toFixed(2);

    return {
      name: path.basename(inputPath),
      original: originalSize.toFixed(2),
      optimized: optimizedSize.toFixed(2),
      reduction
    };
  } catch (error) {
    console.error(`Error optimizing ${inputPath}:`, error.message);
    return null;
  }
}

async function optimizeAll() {
  console.log('Optimizing images with sharp (WebP, quality 75%, max-width 1200px)...\n');

  const files = fs.readdirSync(inputDir);
  const results = [];
  let totalOriginal = 0;
  let totalOptimized = 0;

  for (const file of files) {
    if (/\.(jpg|jpeg|png)$/i.test(file)) {
      const inputPath = path.join(inputDir, file);
      const outputName = path.basename(file, path.extname(file)) + '.webp';
      const outputPath = path.join(outputDir, outputName);

      const result = await optimizeImage(inputPath, outputPath);
      if (result) {
        results.push(result);
        totalOriginal += parseFloat(result.original);
        totalOptimized += parseFloat(result.optimized);
        console.log(`✓ ${result.name} → ${outputName}`);
        console.log(`  Original: ${result.original} KB | Optimized: ${result.optimized} KB | Reduction: ${result.reduction}%\n`);
      }
    }
  }

  if (results.length > 0) {
    const totalReduction = ((1 - totalOptimized / totalOriginal) * 100).toFixed(2);
    console.log('═'.repeat(60));
    console.log(`Total original size: ${totalOriginal.toFixed(2)} KB`);
    console.log(`Total optimized size: ${totalOptimized.toFixed(2)} KB`);
    console.log(`Total reduction: ${totalReduction}%`);
    console.log(`Optimized images saved to: ${outputDir}`);
  }
}

optimizeAll().catch(console.error);
