// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte (CR, BOM, NUL, ...) is
// content and is preserved exactly. A trailing LF ends the last line
// and does not create an extra empty line; a last line without an LF
// still gets one in the output. An empty input gives an empty output.
//
// Grader mode (no argument): read the single /input/<id>.in file and
// write /output/<id>.out. Brief mode (path argument): read that file
// and write the result to standard output.

const fs = require("node:fs");
const path = require("node:path");

function reversedLines(buf) {
  if (buf.length === 0) return buf;
  const endsWithLf = buf[buf.length - 1] === 10;
  const starts = [0];
  let p = buf.indexOf(10);
  while (p !== -1) {
    starts.push(p + 1);
    p = buf.indexOf(10, p + 1);
  }
  if (endsWithLf) starts.pop(); // piece after the final LF is not a line
  const lines = starts.length;
  // The answer is the input's size, plus one LF when the last line had none.
  const out = Buffer.alloc(buf.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let i = lines - 1; i >= 0; i--) {
    const s = starts[i];
    const e =
      i + 1 < lines ? starts[i + 1] - 1 : endsWithLf ? buf.length - 1 : buf.length;
    if (e > s) pos += buf.copy(out, pos, s, e);
    out[pos++] = 10;
  }
  return out;
}

const arg = process.argv[2];
if (arg) {
  process.stdout.write(reversedLines(fs.readFileSync(arg)));
} else {
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  const id = name.slice(0, -3);
  const data = fs.readFileSync(path.join("/input", name));
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(path.join("/output", id + ".out"), reversedLines(data));
}
