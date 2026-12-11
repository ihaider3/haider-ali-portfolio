const { execSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

execSync("npm --prefix frontend install", { stdio: "inherit" });

fs.mkdirSync("node_modules", { recursive: true });
const linkType = process.platform === "win32" ? "junction" : "dir";
for (const pkg of ["next", "react", "react-dom"]) {
  const linkPath = path.join("node_modules", pkg);
  const targetAbs = path.resolve("frontend", "node_modules", pkg);
  try {
    if (fs.lstatSync(linkPath).isSymbolicLink() && !fs.existsSync(linkPath)) {
      fs.unlinkSync(linkPath);
    }
  } catch {}
  if (!fs.existsSync(linkPath) && fs.existsSync(targetAbs)) {
    const target =
      process.platform === "win32"
        ? targetAbs
        : path.relative("node_modules", targetAbs);
    fs.symlinkSync(target, linkPath, linkType);
  }
}
