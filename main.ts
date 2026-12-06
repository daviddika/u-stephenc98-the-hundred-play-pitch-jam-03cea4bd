// The Hundred-Play Pitch Jam — entry emitter.
// Node 22, standard library only, no network calls anywhere.
// The pitch lives in entry.txt next to this script: exactly four lines
// (Name / Hook / Core loop / Why replay), at most 800 characters and at
// most 120 words. This script re-checks those limits on every run and
// then drops the pitch unchanged into the grader's output file.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const scriptFolder = path.dirname(fileURLToPath(import.meta.url));
const pitchFile = path.join(scriptFolder, "entry.txt");

const MAX_CHARS = 800;
const MAX_WORDS = 120;
const EXPECTED_LINES = 4;

function fetchPitch(): string {
  const bytes = fs.readFileSync(pitchFile, "utf8");
  // Tolerate a single trailing newline in the source file, but the
  // emitted entry itself carries no trailing newline.
  const pitch = bytes.endsWith("\n") ? bytes.slice(0, -1) : bytes;
  return pitch;
}

function checkPitch(pitch: string): void {
  const rows = pitch.split("\n");
  if (rows.length !== EXPECTED_LINES) {
    throw new Error(`pitch needs exactly ${EXPECTED_LINES} lines, found ${rows.length}`);
  }
  for (const [i, row] of rows.entries()) {
    if (row.trim() === "") {
      throw new Error(`pitch line ${i + 1} must not be blank`);
    }
  }
  if (pitch.length < 1 || pitch.length > MAX_CHARS) {
    throw new Error(`pitch must be 1-${MAX_CHARS} chars, found ${pitch.length}`);
  }
  const wordTotal = pitch.split(/\s+/).filter(Boolean).length;
  if (wordTotal < 1) {
    throw new Error("pitch must not be empty");
  }
  if (wordTotal > MAX_WORDS) {
    throw new Error(`pitch must be at most ${MAX_WORDS} words, found ${wordTotal}`);
  }
}

function emitPitch(pitch: string): string {
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(folder, { recursive: true });
  const destination = path.join(folder, "entry.txt");
  fs.writeFileSync(destination, pitch, { encoding: "utf8", mode: 0o644 });
  return destination;
}

const pitchText = fetchPitch();
checkPitch(pitchText);
const dest = emitPitch(pitchText);
console.log(`pitch (${pitchText.length} chars) written to ${dest}`);
