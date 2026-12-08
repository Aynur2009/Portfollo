// ==========================================================================
// logic-gates.js
// The CONTENT of the Logic gate challenge: what each gate does, the short
// rule shown after every answer, and the three levels.
// js/logic-game.js draws the circuits and runs the game.
// ==========================================================================

// inputs   how many inputs the gate has
// compute  the gate itself: gets 0/1 values, returns 0 or 1
// rule     one sentence shown after answering, so the player learns the gate
const LOGIC_GATES = {
  AND:  { inputs: 2, compute: (a, b) => a & b,       rule: "AND gives 1 only when both inputs are 1." },
  OR:   { inputs: 2, compute: (a, b) => a | b,       rule: "OR gives 1 when at least one input is 1." },
  NOT:  { inputs: 1, compute: (a) => 1 - a,          rule: "NOT flips the input: 0 becomes 1 and 1 becomes 0." },
  NAND: { inputs: 2, compute: (a, b) => 1 - (a & b), rule: "NAND is NOT AND: it gives 0 only when both inputs are 1." },
  NOR:  { inputs: 2, compute: (a, b) => 1 - (a | b), rule: "NOR is NOT OR: it gives 1 only when both inputs are 0." },
  XOR:  { inputs: 2, compute: (a, b) => a ^ b,       rule: "XOR gives 1 when the two inputs are different." },
};

// chained: false = one gate per question,
//          true  = two gates in a row (the first gate's output goes into the second)
const LOGIC_LEVELS = [
  {
    id: "easy",
    name: "Easy",
    description: "One gate: the three basic ones.",
    gates: ["AND", "OR", "NOT"],
    chained: false,
  },
  {
    id: "medium",
    name: "Medium",
    description: "One gate: all six types.",
    gates: ["AND", "OR", "NOT", "NAND", "NOR", "XOR"],
    chained: false,
  },
  {
    id: "hard",
    name: "Hard",
    description: "Two gates in a row: follow the signal.",
    gates: ["AND", "OR", "NAND", "NOR", "XOR"],
    chained: true,
  },
];

const LOGIC_QUESTIONS_PER_ROUND = 10;
