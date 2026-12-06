const fs = require("fs"), readline = require("readline"), path = require("path");
const dir = path.join(__dirname, "sorted_chunks");
const num = ip => ip.split(".").reduce((s, x) => s * 256 + +x, 0);

(async () => {
  const its = fs.readdirSync(dir).map(f =>
    readline.createInterface({ input: fs.createReadStream(path.join(dir, f)) })[Symbol.asyncIterator]());
  const cur = [];
  for (const it of its) cur.push((await it.next()).value);

  const out = fs.openSync(path.join(__dirname, "final_sorted.txt"), "w");
  let batch = [];
  while (true) {
    let best = -1;
    for (let i = 0; i < cur.length; i++)
      if (cur[i] !== undefined && (best < 0 || num(cur[i]) < num(cur[best]))) best = i;
    if (best < 0) break;
    batch.push(cur[best]);
    cur[best] = (await its[best].next()).value;
    if (batch.length === 100000) { fs.writeSync(out, batch.join("\n") + "\n"); batch = []; }
  }
  if (batch.length) fs.writeSync(out, batch.join("\n") + "\n");
  console.log("Done: final_sorted.txt");
})();
