// Builds index.html from src/template.html: inlines logo and product icons. Call: node src/build.js
// Everything it needs is in this repository (src/logo, src/icons), nothing from the web app.
const fs = require("fs"), path = require("path");
const read = p => fs.readFileSync(path.join(__dirname, p), "utf8");
const b64 = s => Buffer.from(s).toString("base64");
const html = read("template.html")
  .replaceAll("{{logo}}", read("logo/inline-horizontal.svg").trim())
  .replaceAll("{{favicon}}", b64(read("logo/bite-left-symbol-small.svg")))
  .replace(/\{\{icon:([a-z-]+)\}\}/g, (_, n) => b64(read(`icons/${n}.svg`)));
if (/\{\{/.test(html)) throw new Error("unreplaced placeholder");
fs.writeFileSync(path.join(__dirname, "..", "index.html"), html);
console.log("index.html", html.length, "characters");
