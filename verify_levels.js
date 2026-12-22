const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(js);
const levels = eval(js.match(/const LEVELS=(\[[\s\S]*?\]);/)[1]);
if (levels.length !== 5) process.exit(1);
levels.forEach((l, i) => console.log(`Level ${i + 1} (${l.name}): band=${l.min}-${l.max}% time=${l.time}s`));
