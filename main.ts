// Reverse the lines of a file, byte for byte.
//
// Line boundaries are recognised at the byte level, never by decoding
// text: only LF (0x0A) ends a line, and every other byte (CR, BOM, NUL,
// invalid UTF-8, ...) stays inside its line exactly as read. A trailing
// LF ends the last line and does not start an extra empty one; a last
// line without LF still counts and gains one in the output. An empty
// file gives empty output.
//
// The algorithm records the start offset of every line in one forward
// scan, then copies the lines back-to-front into a single pre-sized
// output buffer, so the input is read once and never re-encoded.
const fs = require("node:fs");

const LF = 10; // "\n", the only line separator recognised here.

function reversed(buf) {
  if (buf.length === 0) return buf;
  const lineStarts = [0];
  let i = buf.indexOf(LF);
  while (i !== -1) {
    if (i + 1 < buf.length) lineStarts.push(i + 1);
    i = buf.indexOf(LF, i + 1);
  }
  const endsWithLf = buf[buf.length - 1] === LF;
  // One extra byte is needed only when the final line has no LF yet.
  const out = Buffer.allocUnsafe(buf.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let k = lineStarts.length - 1; k >= 0; k--) {
    const start = lineStarts[k];
    // Exclude the line's own LF; it is re-emitted uniformly below.
    const end =
      k + 1 < lineStarts.length
        ? lineStarts[k + 1] - 1
        : endsWithLf
          ? buf.length - 1
          : buf.length;
    buf.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = LF;
  }
  return out;
}

const inputPath = process.argv[2];
if (inputPath) {
  // Brief mode: input path as first argument, answer to standard output.
  // writeSync avoids any text encoding of the raw answer bytes.
  fs.writeSync(1, reversed(fs.readFileSync(inputPath)));
} else {
  // Grader mode: the only *.in file in /input, answer to /output/<id>.out.
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  if (!name) throw new Error("no .in file found in /input");
  const answer = reversed(fs.readFileSync("/input/" + name));
  fs.writeFileSync("/output/" + name.slice(0, -".in".length) + ".out", answer);
}
