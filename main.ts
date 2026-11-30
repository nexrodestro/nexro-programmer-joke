// The One-Liner Room: Funniest Programmer Joke — make.fun entry.
//
// The program writes exactly one line of programmer comedy to
// /output/entry.txt: a deploy that worked on the first try, which can only
// mean it went to the wrong server. The setup is neutral good news; the
// laugh is unannounced until the last few words, in the voice of something
// a programmer would actually say out loud.

import fs from "node:fs";

const LINE =
  "My deploy worked first try, which is how I knew I'd pushed to the wrong server.";

// The gate takes UTF-8 text of 1 to 140 characters, not only whitespace:
// refuse to write a line that could not pass it.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back: the file on disk must be byte for byte the line above,
// so a second run can only ever produce the same entry.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry on disk differs from the line in this program");
}
