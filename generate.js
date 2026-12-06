// generate.js: stexcum e input.txt random IP-nerov
const fs = require("fs"), path = require("path");
const COUNT = 50_000_000;                                    // qani IP stexcel (poxir qo uzac tviov)
const out = fs.openSync(path.join(__dirname, "input.txt"), "w");
const rnd = () => Math.floor(Math.random() * 256);           // random tiv 0-255

for (let i = 0; i < COUNT; i += 1e6) {                       // 1 million-ov grum e
  const lines = [];
  for (let j = 0; j < 1e6 && i + j < COUNT; j++) lines.push(rnd() + "." + rnd() + "." + rnd() + "." + rnd());
  fs.writeSync(out, lines.join("\n") + "\n");
  console.log((i + lines.length) + " / " + COUNT);
}
fs.closeSync(out);
console.log("Done: input.txt");
