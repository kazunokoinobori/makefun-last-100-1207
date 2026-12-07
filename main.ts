// What I'd do with my last $100.
//
// One concrete buy, one honest confession: the ticket home costs almost
// everything, and the reason for going back is the money running out,
// not homesickness. The $3 vending-machine detail makes the $97 real.
// Writes the line to /output/entry.txt (the gate wants 1-280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I'd buy a $97 train ticket home, keep $3 for the platform vending machine, and tell my mother I came back because I ran out of money — not because I missed her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
