// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte (CR, BOM, NUL, ...) stays
// inside its line exactly as read. A trailing LF ends the last line and
// does not start an extra empty one; a last line without LF still counts
// and gains one in the output. An empty file gives empty output.
const fs = require("node:fs");

function reversed(buf) {
  if (buf.length === 0) return buf;
  const starts = [0];
  let i = buf.indexOf(10);
  while (i !== -1) {
    if (i + 1 < buf.length) starts.push(i + 1);
    i = buf.indexOf(10, i + 1);
  }
  const endsWithLf = buf[buf.length - 1] === 10;
  const out = Buffer.allocUnsafe(buf.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    const end =
      k + 1 < starts.length
        ? starts[k + 1] - 1
        : endsWithLf
          ? buf.length - 1
          : buf.length;
    buf.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = 10;
  }
  return out;
}

const arg = process.argv[2];
if (arg) {
  // Brief mode: input path as first argument, answer to standard output.
  fs.writeSync(1, reversed(fs.readFileSync(arg)));
} else {
  // Grader mode: the only file in /input, answer to /output/<id>.out.
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  const answer = reversed(fs.readFileSync("/input/" + name));
  fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", answer);
}
