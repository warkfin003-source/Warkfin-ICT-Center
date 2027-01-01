const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const html = read("index.html");
const staff = read("staff.html");
const css = read("styles.css");
const js = read("app.js");
const headers = read("_headers");
const required = [
  "Warkfin ICT Center", "0816 601 7588", "Malabor, UNICAL",
  "Staff Login", "Meet our", "id=\"team\"", "id=\"services\"", "Online registrations",
  "Printing & photocopy", "requestForm", "Warkfin Service Guide", "data-guide=\"registration\""
];
for (const item of required) {
  if (!html.includes(item)) throw new Error("Public website is missing required content: " + item);
}
if (html.includes('id="prices"') || /₦\s?[\d,]+/.test(html)) {
  throw new Error("Public website must not expose service prices; prices belong inside authenticated customer profiles.");
}
for (const file of ["styles.css", "app.js", "favicon.svg", "staff.html", "_headers"]) {
  if (!fs.existsSync(path.join(root, file))) throw new Error("Missing website asset: " + file);
}
if (!staff.includes("100.111.160.110:3001") || !staff.includes("NetBird")) {
  throw new Error("Staff access page must retain private NetBird-only access instructions.");
}
if (!js.includes("https://wa.me/") || !js.includes("encodeURIComponent") || !js.includes("Good day Warkfin ICT Center.") || !js.includes("guideContent")) {
  throw new Error("Service request must prepare a URL-encoded WhatsApp message.");
}
if (!headers.includes("Content-Security-Policy:") || !headers.includes("X-Frame-Options: DENY") || !headers.includes("X-Content-Type-Options: nosniff") || !headers.includes("Referrer-Policy:")) {
  throw new Error("Cloudflare Pages security headers are missing or incomplete.");
}
if (/DATABASE_URL|BOOTSTRAP_OWNER_PASSWORD|SESSION_SECRET|warkfin\.sqlite|better-sqlite3/i.test(html + staff + js + css + headers)) {
  throw new Error("A private database or credential reference was found in the public website.");
}
for (const href of [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(x => x[1])) {
  if (/^(https?:|tel:|mailto:|#)/.test(href)) continue;
  const target = href.split("#")[0];
  if (target && !fs.existsSync(path.join(root, target))) throw new Error("Broken local website reference: " + href);
}
console.log("Warkfin ICT Center website checks passed.");
