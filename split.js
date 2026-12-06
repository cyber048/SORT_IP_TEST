// split.js: kardum e input.txt-@, bajanum e ~200 MB-i, yuraqanchy@ sortavorum e u pahum sorted_chunks papkayum
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "sorted_chunks");
fs.mkdirSync(dir, { recursive: true });                      // stexcum e papka@
const file = fs.openSync(path.join(__dirname, "input.txt"), "r");
const buf = Buffer.alloc(200 * 1024 * 1024);                 // 200 MB
const toIp = n => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255].join(".");
let carry = 0, chunk = 0;                                    // carry = toghi kisat mas@ hajord kardalu hamar

while (true) {
  const got = fs.readSync(file, buf, carry, buf.length - carry, null);
  if (got === 0 && carry === 0) break;                       // fayl@ avartvec
  let end = carry + got;
  if (got === 0) buf[end++] = 10;                            // verjin toghy aranc entery
  const last = got === 0 ? end : buf.lastIndexOf(10, end - 1) + 1;   // verjin pak toghi verj@

  const nums = new Uint32Array(Math.ceil(last / 8) + 1);
  let n = 0, ip = 0, oct = 0, dots = 0, digits = 0, ok = true;
  for (let i = 0; i < last; i++) {                           // IP-n darcnum e tiv (a*256^3 + b*256^2 + c*256 + d)
    const c = buf[i];
    if (c >= 48 && c <= 57) { oct = oct * 10 + c - 48; digits++; if (oct > 255 || digits > 3) ok = false; }
    else if (c === 46) { ip = ip * 256 + oct; oct = 0; digits = 0; dots++; }
    else if (c === 10) { if (ok && dots === 3 && digits > 0) nums[n++] = ip * 256 + oct; ip = oct = dots = digits = 0; ok = true; }
    else if (c !== 13) ok = false;                           // sxal simvol -> toghy skip
  }

  const sorted = nums.subarray(0, n).sort();                 // sortavorum e
  const out = fs.openSync(path.join(dir, "chunk_" + chunk + ".txt"), "w");
  for (let i = 0; i < n; i += 1e6) fs.writeSync(out, Array.from(sorted.subarray(i, i + 1e6), toIp).join("\n") + "\n");
  fs.closeSync(out);
  console.log("chunk " + chunk + ": " + n + " IP");
  chunk++;

  if (got === 0) break;
  buf.copy(buf, 0, last, end);                               // toghi kisat masy tanum e skizb
  carry = end - last;
}
console.log("Done");
