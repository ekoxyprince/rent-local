const fs = require("fs");
const path = require("path");

const imageDir = path.join(__dirname, "src/assets/img");
const imageExtensions = [".png", ".jpg", ".jpeg", ".svg", ".webp"];

fs.readdir(imageDir, (err, files) => {
  if (err) return console.error("Failed to read image directory:", err);

  files.forEach((file) => {
    const ext = path.extname(file);
    const base = path.basename(file);
    if (imageExtensions.includes(ext.toLowerCase())) {
      const lower = base.toLowerCase();
      if (base !== lower) {
        const oldPath = path.join(imageDir, base);
        const newPath = path.join(imageDir, lower);
        fs.renameSync(oldPath, newPath);
        console.log(`Renamed: ${base} → ${lower}`);
      }
    }
  });
});
