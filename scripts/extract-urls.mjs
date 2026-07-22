import fs from "fs";

const html = fs.readFileSync("../temp-home.html", "utf8");
const urls = new Set();

for (const m of html.matchAll(/https:\/\/salonkee\.cloud[^"'\s<>]+/gi)) {
  urls.add(m[0]);
}
for (const m of html.matchAll(/src="([^"]+)"/gi)) {
  if (!m[1].includes("svg") && !m[1].includes("clarity")) urls.add(m[1]);
}

console.log([...urls].join("\n"));
