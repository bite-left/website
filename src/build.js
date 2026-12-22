// Builds index.html from src/template.html: inlines logo, product icons and fonts, adds the Content Security Policy. Call: node src/build.js
// Everything it needs is in this repository (src/logo, src/icons, src/fonts), nothing from the web app.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const read = p => fs.readFileSync(path.join(__dirname, p), "utf8");
const b64 = s => Buffer.from(s).toString("base64");
let html = read("template.html")
  .replaceAll("{{logo}}", read("logo/inline-horizontal.svg").trim())
  .replaceAll("{{favicon}}", b64(read("logo/bite-left-symbol-small.svg")))
  .replace(/\{\{icon:([a-z-]+)\}\}/g, (_, n) => b64(read(`icons/${n}.svg`)))
  .replace(/\{\{font:([a-z-]+)\}\}/g, (_, n) => fs.readFileSync(path.join(__dirname, "fonts", n + ".woff2"), "base64"));
// CSP: only the script and style blocks of this page may run (by hash), everything else is blocked.
// Inline style="" and onclick="" do not work with it: use the <style> and <script> blocks.
// Once the waiting list is connected, allow its provider in connect-src or form-action.
const hashes = tag => [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))]
  .map(m => `'sha256-${crypto.createHash("sha256").update(m[1]).digest("base64")}'`).join(" ");
const csp = `default-src 'none'; script-src ${hashes("script")}; style-src ${hashes("style")}; img-src data:; font-src data:; base-uri 'none'; form-action 'none'`;
html = html.replace("{{csp}}", () => csp);
if (/\{\{/.test(html)) throw new Error("unreplaced placeholder");
fs.writeFileSync(path.join(__dirname, "..", "index.html"), html);
console.log("index.html", html.length, "characters");
