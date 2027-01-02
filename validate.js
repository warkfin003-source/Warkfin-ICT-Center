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
  "Warkfin ICT Center", "Malabor, UNICAL",
  "Staff Login", "Meet our", 'id="team"', 'id="services"', "Online registrations",
  "Printing & photocopy", "requestForm", "Warkfin Service Guide", 'data-guide="registration"',
  'rel="canonical" href="https://warkfinictcenter.pages.dev/"',
  "UNICAL Post-UTME registration and screening assistance",
  "School-fee receipt/reprint and sundry payment assistance",
  "Inter-university transfer process assistance",
  "JAMB change of institution or course",
  "NYSC NERD registration support",
  "NYSC mobilisation and call-up-letter assistance",
  "EDC business-plan preparation support",
  "EDC, GST, ENT and GSS/GST registration assistance",
  "Research and project document preparation",
  "Assignments and term-paper formatting",
  "Book and chapter reviews",
  "Data analysis and data-management support",
  "IT/SIWES registration assistance",
  "Black-and-white and colour printing",
  "Photocopying, scanning and document sending",
  "Binding, spiral binding and lamination",
  "professional CV preparation",
  "NIN slips and ID-card printing",
  "WAEC/NECO scratch cards, where available",
  "Envelopes, UNICAL files and file bags",
  "Passport photographs and digital photo preparation",
  "Graphic design and simple design jobs",
  "Internet browsing and online form assistance", "Customer relationship", "UNICAL / customer category", "New to Warkfin (first-time customer)", "Existing / returning Warkfin customer", "UNICAL fresher", "UNICAL returning / continuing student", "UNICAL finalist", "UNICAL graduate",
  'id="faq"', "Frequently asked",
  'id="support"', "OFFICIAL CUSTOMER SUPPORT",
  "private one-to-one chat",
  "We do not add customers to a shared group",
  "Warkfin Support Desk", "OFFICIAL WHATSAPP BUSINESS", "+234 816 601 7588", "Chat on WhatsApp", "Use website live chat"
];
for (const item of required) {
  if (!html.includes(item)) throw new Error("Public website is missing required content: " + item);
}

const publicAssets = html + "\n" + js + "\n" + css + "\n" + headers;
if (!publicAssets.includes("https://wa.me/2348166017588") || !publicAssets.includes("+234 816 601 7588")) {
  throw new Error("The official Warkfin WhatsApp Business support channel is missing.");
}
if (!js.includes("Continue to Warkfin WhatsApp Business") || !js.includes("encodeURIComponent(body)") || !js.includes('link.target="_blank"')) {
  throw new Error("The enquiry form must prepare a reviewed WhatsApp message without silently submitting customer data.");
}
if (html.includes('id="prices"') || /₦\s?[\d,]+/.test(html)) {
  throw new Error("Public website must not expose service prices; current charges are confirmed privately.");
}
for (const file of ["styles.css", "app.js", "tawk-loader.js", "favicon.svg", "staff.html", "_headers"]) {
  if (!fs.existsSync(path.join(root, file))) throw new Error("Missing website asset: " + file);
}
if (!staff.includes("100.111.160.110:3001") || !staff.includes("NetBird") || !staff.includes('noindex,nofollow')) {
  throw new Error("Staff access page must retain private NetBird-only access instructions and noindex metadata.");
}
if (!html.includes('<script src="tawk-loader.js" defer></script>') || /<script[^>]*>[\s\S]*?Tawk_API/.test(html) || !read("tawk-loader.js").includes("https://embed.tawk.to/6b377927ddf5454313e23562/1kb8b2hle") || !read("tawk-loader.js").includes("warkfinTawkReady=true")) {
  throw new Error("Tawk loader must be external, CSP-compatible and signal readiness after widget load.");
}
if (!js.includes("Good day Warkfin ICT Center.") || !js.includes("guideContent") || !js.includes("customerType") || !js.includes("studentCategory") || !js.includes("openWarkfinChat") || !js.includes("launchEmbeddedChat") || !js.includes("api.maximize") || !js.includes("warkfin:tawk-ready") || !js.includes("Continue to Warkfin WhatsApp Business") || js.includes("window.open(")) {
  throw new Error("In-page Warkfin chat launcher or enquiry handoff is missing.");
}
if (!html.includes("warkfinChatButton") || !html.includes("Warkfin Support Desk") || !html.includes("Need a hand?") || html.includes("warkfinChatNotice") || !read("tawk-loader.js").includes("warkfin:tawk-ready") || !read("tawk-loader.js").includes("autoStart=false") || !read("app.js").includes("api.start({showWidget:true})") || !css.includes(".warkfin-chat-launcher") || !css.includes(".warkfin-chat-button")) {
  throw new Error("The support launcher must be a single quiet button and connect only after an explicit visitor click.");
}
if (read("app.js").includes("},7000);") || read("app.js").includes("warkfinChatNotice")) {
  throw new Error("The public website must not show a timed support popover or automatic chat invitation.");
}
if (!js.includes('new Event("warkfin:load-tawk")') || !read("tawk-loader.js").includes('addEventListener("warkfin:load-tawk"') || read("tawk-loader.js").includes('(document.head||document.body).appendChild(script);') && !read("tawk-loader.js").includes('addEventListener("warkfin:load-tawk"')) {
  throw new Error("Tawk must not load or connect on page visit; it must be requested only after a visitor opens the Support Desk.");
}
if (!headers.includes("Content-Security-Policy:") || !headers.includes("https://*.tawk.to") || !headers.includes("wss://*.tawk.to") || !headers.includes("X-Frame-Options: DENY") || !headers.includes("X-Content-Type-Options: nosniff") || !headers.includes("Referrer-Policy:") || !headers.includes("Permissions-Policy:")) {
  throw new Error("Cloudflare Pages security headers are missing or incomplete.");
}
if (!css.includes(".catalogue-grid") || !css.includes(".faq-list") || !css.includes(".support-wrap") || !css.includes(".support-panel")) {
  throw new Error("Expanded service catalogue, FAQ or customer support styling is missing.");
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
