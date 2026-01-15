const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const config = [
  { folder: "set1", count: 50 },
  { folder: "set2", count: 8 },
  { folder: "set3", count: 124 },
  { folder: "set4", count: 11 },
  { folder: "set5", count: 7 },
  { folder: "set6", count: 94 },
  { folder: "set7", count: 18 },
  { folder: "set8", count: 10 },
];

const baseDir = "./public/images/gallery"; // Adjust path

async function generateThumbnails() {
  for (const set of config) {
    const inputDir = path.join(baseDir, set.folder);

    console.log(`Processing ${set.folder}...`);

    for (let i = 1; i <= set.count; i++) {
      const inputFile = path.join(inputDir, `${i}.webp`);
      const outputFile = path.join(inputDir, `${i}-thumb.webp`);

      try {
        await sharp(inputFile)
          .resize(300, 300, {
            fit: "cover", // Crop to fill 300x300
            position: "centre",
          })
          .webp({ quality: 80 }) // Adjust quality for size
          .toFile(outputFile);

        if (i % 10 === 0) console.log(`  ${i}/${set.count} done`);
      } catch (err) {
        console.error(`Error processing ${inputFile}:`, err.message);
      }
    }

    console.log(`✓ ${set.folder} complete`);
  }

  console.log("All thumbnails generated!");
}

generateThumbnails();
