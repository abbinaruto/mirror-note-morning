// A bathroom-mirror note, at most 140 characters.
// The joke that works on a mirror is the one that talks back to
// what the mirror is already showing: the morning hair, the
// doubtful face, and then a small, sincere push out the door.

import { mkdirSync, writeFileSync } from "node:fs";

interface Note {
  line: string;
  // The three beats a stuck-on note needs, in the order they land.
  greets: string; // speaks to the person, not at them
  teases: string; // names what the mirror shows
  lifts: string; // ends warmer than it started
}

const notes: Note[] = [
  {
    line: "Morning, gorgeous — yes, that's your hair, no, nobody else will notice, and yes, you can absolutely do today.",
    greets: "Morning, gorgeous",
    teases: "that's your hair",
    lifts: "you can absolutely do today",
  },
  {
    line: "Good morning, beautiful. The hair is doing modern art again, but the artist underneath is having a great day.",
    greets: "Good morning, beautiful",
    teases: "modern art",
    lifts: "having a great day",
  },
  {
    line: "Hey, sleepyhead — toothpaste on your chin, world still out there waiting, and honestly? It has no idea what's coming.",
    greets: "Hey, sleepyhead",
    teases: "toothpaste on your chin",
    lifts: "no idea what's coming",
  },
  {
    line: "Morning! You look like a before photo, but I have seen the after, and the after is going to be smug about it.",
    greets: "Morning!",
    teases: "before photo",
    lifts: "smug about it",
  },
];

// Gate first (1-140 characters, one line), then every beat present
// in order, then a preference for the shortest line that still
// carries all three — a mirror note is read half-awake.
function score(note: Note): number {
  const { line } = note;
  if (line.length < 1 || line.length > 140) return -1;
  if (line.includes("\n")) return -1;
  const at = [note.greets, note.teases, note.lifts].map((beat) =>
    line.indexOf(beat),
  );
  if (at.some((i) => i < 0)) return -1;
  if (!(at[0] < at[1] && at[1] < at[2])) return -1;
  let points = 30;
  // A triple rhythm (yes / no / yes) reads like a real person
  // answering the face in the mirror before it can argue.
  if (line.includes("yes,") && line.includes("no,")) points += 4;
  points += Math.max(0, (150 - line.length) / 25);
  return points;
}

const ranked = [...notes].sort((a, b) => score(b) - score(a));
const chosen = ranked[0];
if (score(chosen) < 30) throw new Error("no note meets the brief");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen.line + "\n", "utf8");
console.log(chosen.line);
console.log(`${chosen.line.length} characters`);
