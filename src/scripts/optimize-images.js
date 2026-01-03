/**
 * Image Optimization Script
 * 
 * Converts images to WebP format and optimizes file sizes
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Configuration
const config = {
  inputDir: './public/images',
  outputDir: './public/images/optimized',
  quality: {
    webp: 80,
    jpeg: 85,
    png: 90
  },
  sizes: {
    thumbnail: {
      width: 400,
      height: 300
    },
    medium: {
      width: 800,
      height: 600
    },
    large: {
      width: 1200,
      height: 900
    },
    hero: {
      width: 1920,
      height: 1080
    }
  }
};

// Create output directory
if (!fs.existsSync(config.outputDir)) {
  fs.mkdirSync(config.outputDir, {
    recursive: true
  });
}

// Get all images
const getImages = dir => {
  if (!fs.existsSync(dir)) {
    console.log(`Directory ${dir} does not exist. Creating...`);
    fs.mkdirSync(dir, {
      recursive: true
    });
    return [];
  }
  return fs.readdirSync(dir).filter(file => /\.(jpg|jpeg|png)$/i.test(file));
};

// Optimize single image
async function optimizeImage(inputPath, outputPath, options = {}) {
  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    console.log(`Processing: ${path.basename(inputPath)} (${metadata.width}x${metadata.height})`);

    // Convert to WebP
    await image.webp({
      quality: options.quality || config.quality.webp
    }).toFile(outputPath);

    // Get file sizes
    const inputSize = fs.statSync(inputPath).size;
    const outputSize = fs.statSync(outputPath).size;
    const savings = ((inputSize - outputSize) / inputSize * 100).toFixed(2);
    console.log(`  ✓ Saved ${savings}% (${formatBytes(inputSize)} → ${formatBytes(outputSize)})`);
    return {
      success: true,
      savings
    };
  } catch (error) {
    console.error(`  ✗ Error: ${error.message}`);
    return {
      success: false,
      error: error.message
    };
  }
}

// Generate responsive images
async function generateResponsiveImages(inputPath, baseName) {
  const results = [];
  for (const [sizeName, dimensions] of Object.entries(config.sizes)) {
    const outputPath = path.join(config.outputDir, `${baseName}-${sizeName}.webp`);
    try {
      await sharp(inputPath).resize(dimensions.width, dimensions.height, {
        fit: 'cover',
        position: 'center'
      }).webp({
        quality: config.quality.webp
      }).toFile(outputPath);
      const size = fs.statSync(outputPath).size;
      console.log(`  ✓ Generated ${sizeName}: ${formatBytes(size)}`);
      results.push({
        size: sizeName,
        success: true
      });
    } catch (error) {
      console.error(`  ✗ Failed to generate ${sizeName}: ${error.message}`);
      results.push({
        size: sizeName,
        success: false,
        error: error.message
      });
    }
  }
  return results;
}

// Format bytes to human readable
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Main execution
async function main() {
  console.log('🖼️  Image Optimization Started\n');
  console.log(`Input: ${config.inputDir}`);
  console.log(`Output: ${config.outputDir}\n`);
  const images = getImages(config.inputDir);
  if (images.length === 0) {
    console.log('No images found to optimize.');
    console.log('Add images to ./public/images/ and run again.');
    return;
  }
  console.log(`Found ${images.length} image(s) to optimize\n`);
  let totalSavings = 0;
  let successCount = 0;
  for (const image of images) {
    const inputPath = path.join(config.inputDir, image);
    const baseName = path.basename(image, path.extname(image));
    const outputPath = path.join(config.outputDir, `${baseName}.webp`);
    console.log(`\n📸 ${image}`);

    // Optimize original
    const result = await optimizeImage(inputPath, outputPath);
    if (result.success) {
      successCount++;
      totalSavings += parseFloat(result.savings);

      // Generate responsive sizes
      console.log('  Generating responsive sizes...');
      await generateResponsiveImages(inputPath, baseName);
    }
  }
  console.log('\n' + '='.repeat(50));
  console.log(`\n✅ Optimization Complete!`);
  console.log(`   Processed: ${successCount}/${images.length} images`);
  console.log(`   Average savings: ${(totalSavings / successCount).toFixed(2)}%`);
  console.log(`\n📁 Optimized images saved to: ${config.outputDir}`);
  console.log('\n' + '='.repeat(50));
}

// Run
main().catch(console.error);