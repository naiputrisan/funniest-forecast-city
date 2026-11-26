// Funniest Forecast for a City That Isn't — make.fun entry.
//
// The program writes one line, at most 120 characters, to
// /output/entry.txt: a weather forecast for Mizzlewick, a city that
// does not exist, where the rain falls upwards. The joke lives in the
// weather itself, delivered in the flat phrasing of an official
// bulletin that then breaks: umbrellas are useless, the ducks are
// delighted, and the puddles form on the sky. The bulletin opens with
// the city name and a temperature, as a real forecast would, so the
// impossible weather lands harder when it arrives.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mizzlewick: rain falling upwards today, 12°C. " +
  "Umbrellas useless, ducks delighted, puddles forming on the sky.";

if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-120`);
}

if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-character forecast for Mizzlewick`);
