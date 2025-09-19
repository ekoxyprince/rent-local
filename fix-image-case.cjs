const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const dir = path.join(__dirname, "src/assets/img");

fs.readdirSync(dir).forEach((file) => {
  const ext = path.extname(file);
  const base = path.basename(file, ext);
  const lower = base.toLowerCase() + ext.toLowerCase();

  if (file !== lower) {
    const oldPath = path.join(dir, file);
    const tempPath = path.join(dir, "temp_" + lower);
    const finalPath = path.join(dir, lower);

    // Rename to temp first to break Git cache
    fs.renameSync(oldPath, tempPath);
    execSync(
      `git mv "${path.join("src/assets/img", file)}" "${path.join(
        "src/assets/img",
        "temp_" + lower
      )}"`
    );

    // Rename to final name
    fs.renameSync(tempPath, finalPath);
    execSync(
      `git mv "${path.join("src/assets/img", "temp_" + lower)}" "${path.join(
        "src/assets/img",
        lower
      )}"`
    );

    console.log(`Renamed and tracked: ${file} → ${lower}`);
  }
});
