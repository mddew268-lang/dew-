const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

module.exports = {
  name: "sticker",
  description: "Convert image to WebP",

  execute: async (args) => {
    if (!args || !args[0]) {
      return "Usage: .sticker photo.jpg";
    }

    const input = path.resolve(
      "images",
      path.basename(args[0])
    );

    const outputDir = path.resolve("stickers");

    if (!fs.existsSync(input)) {
      return "❌ Image not found in images folder!";
    }

    try {
      fs.mkdirSync(outputDir, { recursive: true });

      const output = path.join(
        outputDir,
        path.parse(input).name + ".webp"
      );

      await sharp(input)
        .resize(512, 512, {
          fit: "inside",
          withoutEnlargement: true
        })
        .webp()
        .toFile(output);

      return `✅ Sticker created!\n📁 ${output}`;

    } catch (error) {
      return "❌ Conversion failed: " + error.message;
    }
  }
};
