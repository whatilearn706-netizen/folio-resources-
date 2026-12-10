import { Lesson } from './types';

export const BEGINNER_LESSONS: Lesson[] = [
  // =========================================================================
  // MODULE 1: WHAT IS CODING? HOW COMPUTERS THINK
  // =========================================================================
  {
    id: 'beg-01',
    slug: 'what-is-coding',
    moduleId: 'mod-1-thinking',
    order: 1,
    title: 'Talking to a Literal Machine',
    tagline: 'Why coding is less like magic and more like giving crystal-clear instructions.',
    durationMinutes: 6,
    xp: 50,
    csDegreeTag: 'CS 101 · Algorithms & Determinism',
    hook: 'Imagine asking a robot to make a jam sandwich, and it slams the closed jam jar on top of the bread because you forgot to say "open the lid first." Computers are 100% obedient and 0% able to guess what you meant.',
    sections: [
      {
        heading: '1. Coding is writing step-by-step recipes',
        simpleBody:
          'When you talk to a friend, you can say "pass me that thing" and they look at your eyes and figure it out. A computer cannot guess. Coding is simply writing an exact, ordered list of steps so the computer never has to guess.',
        engineerBody:
          'A program is a finite, unambiguous sequence of instructions (an algorithm) encoded in a formal grammar. Because execution is deterministic, identical inputs and state always produce identical behavior unless explicitly randomized or affected by external I/O.',
        analogy:
          'Think of a school science experiment or a Maggi recipe: if you boil water BEFORE putting the pot on the stove, the order breaks everything. Sequence matters.',
      },
      {
        heading: '2. Syntax vs. Logic (Two ways code breaks)',
        simpleBody:
          'Code has two parts: spelling/grammar (like putting a missing quote or bracket) and the idea itself (putting steps in the wrong order). Spelling mistakes stop the computer immediately; logic mistakes run smoothly and give the wrong answer.',
        engineerBody:
          'Parsers reject syntax errors before execution (compile/parse time) when tokens violate the language grammar. Semantic and logic bugs pass parsing and fail at runtime or produce incorrect outputs—which is why automated tests exist.',
        codeExample: {
          title: 'Order changes everything',
          language: 'javascript',
          code: `let coins = 10;
coins = coins * 2;   // Step 1: double -> 20
coins = coins + 5;   // Step 2: add 5  -> 25
console.log(coins);`,
          output: '25',
        },
        commonMistake:
          'Swapping the two math lines above gives (10 + 5) * 2 = 30 instead of 25. Same symbols, different order, totally different result.',
      },
    ],
    quiz: {
      prompt: 'What will this 3-line program print?',
      codeSnippet: `let points = 4;\npoints = points + 6;\npoints = points * 2;\nconsole.log(points);`,
      options: ['16', '20', '12', '24'],
      correctIndex: 1,
      explanation:
        'Line 1 sets points to 4. Line 2 adds 6 (now 10). Line 3 multiplies 10 by 2 (now 20). Computers run top-to-bottom, one line at a time.',
    },
    takeaway:
      'Computers are super-fast, super-literal machines. Clear step order + exact spelling = working software.',
  },

  {
    id: 'beg-02',
    slug: 'bits-and-binary',
    moduleId: 'mod-1-thinking',
    order: 2,
    title: 'Switches, Bits & Binary',
    tagline: 'How billions of tiny ON/OFF switches store every number, letter, and video.',
    durationMinutes: 8,
    xp: 60,
    csDegreeTag: 'CS 101 · Binary & Data Representation',
    hook: 'Inside your phone or laptop there are no letters A–Z and no decimal digits 0–9. There are only billions of microscopic electricity switches that can be either OFF (0) or ON (1).',
    sections: [
      {
        heading: '1. Why only 0 and 1?',
        simpleBody:
          'Imagine trying to send a secret message across a dark playground with a flashlight. Saying "10 brightness levels" is confusing—was that 60% or 70% bright? Just OFF (0) and ON (1) is unmistakable. Each switch is called a bit.',
        engineerBody:
          'Modern digital hardware uses CMOS transistors operating in saturation/cutoff regions to represent two discrete voltage states (0 and 1, one bit). Binary (base-2) gives high noise immunity compared to multi-level analog signaling.',
        analogy:
          'One light switch = 1 bit (2 choices: OFF or ON). Eight switches together = 1 byte (256 combinations—enough for letters, digits, and symbols!).',
      },
      {
        heading: '2. Turning switches into real numbers and letters',
        simpleBody:
          'Each switch in an 8-bit row has a weight: 128, 64, 32, 16, 8, 4, 2, 1 (each is double the one on its right). Add up the weights of all switches that are ON! Humans also agreed on a chart called ASCII: for example, 65 stands for capital "A".',
        engineerBody:
          'An unsigned 8-bit byte represents integers 0–255 via positional powers of 2 (2^7 down to 2^0). Standards like ASCII (7-bit) and UTF-8 map integer code points to characters so every device decodes text identically.',
        commonMistake:
          'Forgetting that the rightmost bit is worth 1 (not 0 or 2). If only the last switch is ON (00000001), the number is 1.',
      },
    ],
    lab: 'binary',
    quiz: {
      prompt: 'Using the switch weights (128, 64, 32, 16, 8, 4, 2, 1), what number is 00001010?',
      options: ['8', '10', '12', '5'],
      correctIndex: 1,
      explanation:
        'Counting from the right (1, 2, 4, 8...), the "8" switch and the "2" switch are ON: 8 + 2 = 10.',
    },
    takeaway:
      'Every piece of data in software—numbers, text, photos, games—is built from 0s and 1s following shared rules like Binary and ASCII.',
  },

  {
    id: 'beg-03',
    slug: 'first-real-code',
    moduleId: 'mod-1-thinking',
    order: 3,
    title: 'Your First Real JavaScript',
    tagline: 'Print messages, do math, and run real code inside a safe browser sandbox.',
    durationMinutes: 8,
    xp: 75,
    csDegreeTag: 'CS 101 · Expressions, Strings & I/O',
    hook: 'Time to stop just reading and actually command the machine. Every software engineer in history started by making the computer print a message on screen.',
    sections: [
      {
        heading: '1. Strings (text) vs. Numbers',
        simpleBody:
          'When you want the computer to treat words as plain text, wrap them in quotes like "Hello!". That is called a string. When you want to do math, write numbers WITHOUT quotes like 42 or 10 + 5.',
        engineerBody:
          'JavaScript distinguishes primitive data types at runtime: string literals ("abc" or \'abc\') represent UTF-16 text sequences, whereas number literals represent IEEE-754 double-precision floating-point values. The + operator concatenates strings or adds numbers.',
        codeExample: {
          title: 'Text vs. Math',
          language: 'javascript',
          code: `console.log("CodexBase");
console.log(12 + 8);
console.log("12" + "8");`,
          output: 'CodexBase\n20\n128',
        },
        commonMistake:
          'Putting quotes around numbers when you wanted math! "12" + "8" glues two strings together into "128" instead of adding them to get 20.',
      },
      {
        heading: '2. Printing with console.log(...)',
        simpleBody:
          'console.log(...) is like a megaphone from inside your program to your screen. Anything inside the parentheses gets shown in the Console Output box below your editor.',
        engineerBody:
          'console.log writes serialized arguments to standard output (or browser DevTools console). It is the simplest observability tool for inspecting runtime state.',
      },
    ],
    challenge: {
      title: 'Challenge: Print a Welcome & XP Total',
      prompt:
        'Write two console.log statements: the first must print "Hello, Coder!" and the second must calculate and print the sum of 25 + 75 (100).',
      starterCode: `// Line 1: Print the exact text "Hello, Coder!"
console.log("...");

// Line 2: Print 25 + 75 as a number
console.log(0);`,
      solutionCode: `console.log("Hello, Coder!");
console.log(25 + 75);`,
      hint: 'Replace "..." with "Hello, Coder!" (exact spelling and punctuation) and replace 0 with 25 + 75.',
      tests: [
        {
          id: 't1',
          label: 'First console.log prints "Hello, Coder!"',
          testCode: '__expectEqual(__logs[0], "Hello, Coder!")',
        },
        {
          id: 't2',
          label: 'Second console.log prints "100"',
          testCode: '__expectEqual(__logs[1], "100")',
        },
      ],
    },
    quiz: {
      prompt: 'What does console.log("5" + "3") print?',
      options: ['8', '53', 'Error', '5 + 3'],
      correctIndex: 1,
      explanation:
        'Because both "5" and "3" have quotes around them, JavaScript treats them as text strings and joins them side-by-side into "53".',
    },
    takeaway:
      'Use quotes for text (strings), no quotes for math (numbers), and console.log() to see what your code is doing.',
  },

  // =========================================================================
  // MODULE 2: MEMORY, DECISIONS & DEBUGGING
  // =========================================================================
  {
    id: 'beg-04',
    slug: 'variables-memory-boxes',
    moduleId: 'mod-2-memory-decisions',
    order: 4,
    title: 'Variables: Labeled Boxes in Memory',
    tagline: 'How programs remember scores, player names, and changing data using let and const.',
    durationMinutes: 9,
    xp: 80,
    csDegreeTag: 'CS 101 · Variables, Mutability & Memory Binding',
    hook: 'Imagine playing a game where your score resets to zero every millisecond because the computer forgot it. Variables are labeled storage boxes in RAM so your program can remember things.',
    sections: [
      {
        heading: '1. let (changeable box) vs. const (locked box)',
        simpleBody:
          'Use "let" when a value will change over time—like your score or remaining lives. Use "const" (short for constant) when a value should stay locked—like your player name or birthday.',
        engineerBody:
          'let creates a mutable block-scoped binding whose reference can be reassigned. const creates an immutable binding (not necessarily deep immutability for objects), preventing accidental reassignment bugs and signaling intent to readers.',
        analogy:
          'let is a whiteboard with a label on it—you can erase 0 and write 10. const is permanent marker—once written, you cannot swap the value.',
        codeExample: {
          title: 'Updating a score',
          language: 'javascript',
          code: `const heroName = "Riya";
let score = 0;
score = score + 50;
console.log(heroName, score);`,
          output: 'Riya 50',
        },
        commonMistake:
          'Writing "let score = 10;" a second time when you only meant to update it! Only write "let" the FIRST time you create the box; after that, just write "score = ...".',
      },
    ],
    lab: 'memory-box',
    challenge: {
      title: 'Challenge: Track Game Score & Lives',
      prompt:
        'Create a variable `score` starting at 10, add 15 to it, and create a variable `lives` starting at 3 and subtract 1 from it. Then print `score` first and `lives` second.',
      starterCode: `let score = 10;
// Add 15 to score

let lives = 3;
// Subtract 1 from lives

console.log(score);
console.log(lives);`,
      solutionCode: `let score = 10;
score = score + 15;

let lives = 3;
lives = lives - 1;

console.log(score);
console.log(lives);`,
      hint: 'Update an existing variable with `score = score + 15;` and `lives = lives - 1;`.',
      tests: [
        {
          id: 't1',
          label: 'score equals 25',
          testCode: '__expectEqual(score, 25)',
        },
        {
          id: 't2',
          label: 'lives equals 2',
          testCode: '__expectEqual(lives, 2)',
        },
        {
          id: 't3',
          label: 'Printed 25 then 2 to console',
          testCode: '__expectEqual(__logs, ["25", "2"])',
        },
      ],
    },
    quiz: {
      prompt: 'What happens if you run: const level = 1; level = 2; ?',
      options: [
        'level becomes 2',
        'level stays 1 silently',
        'JavaScript throws an error because const cannot be reassigned',
        'level becomes 12',
      ],
      correctIndex: 2,
      explanation:
        'const locks the variable binding. Trying to reassign it throws a TypeError—which actually helps catch accidental edits!',
    },
    takeaway:
      'Default to const for things that should not change, and use let for counters, scores, and values that update.',
  },

  {
    id: 'beg-05',
    slug: 'booleans-and-decisions',
    moduleId: 'mod-2-memory-decisions',
    order: 5,
    title: 'Booleans & Smart Decisions (if / else)',
    tagline: 'Teaching your code to say YES or NO and choose different paths.',
    durationMinutes: 9,
    xp: 85,
    csDegreeTag: 'CS 101 · Boolean Logic & Control Flow',
    hook: 'Every app makes thousands of tiny yes/no decisions every second: "Is the password right? If yes, open dashboard. Else, show an error."',
    sections: [
      {
        heading: '1. Booleans: true or false',
        simpleBody:
          'A Boolean has only two possible values: true or false (no quotes!). Comparisons like 12 >= 10 or password === "secret" produce true or false.',
        engineerBody:
          'Boolean algebra underpins conditional branching. Always use strict equality (===) in JavaScript rather than loose equality (==) to avoid implicit type coercion surprises (e.g., 0 == "" is true, whereas 0 === "" is false).',
        analogy:
          'Think of a roller-coaster height gate: "Is height at least 140 cm?" Either YES (true) you board, or NO (false) you wait.',
      },
      {
        heading: '2. Combining rules with && (AND) and || (OR)',
        simpleBody:
          '&& means BOTH rules must be true ("must be at least 10 years old AND at least 130 cm tall"). || means EITHER rule being true is enough ("has ticket OR has VIP pass").',
        engineerBody:
          'Logical && and || perform short-circuit evaluation from left to right. Conditional statements (if / else if / else) route execution along mutually exclusive control-flow branches.',
        codeExample: {
          title: 'Decision function',
          language: 'javascript',
          code: `function checkAccess(age, hasPass) {
  if (age >= 13 && hasPass === true) {
    return "Enter";
  } else {
    return "Wait";
  }
}`,
        },
        commonMistake:
          'Using a single = (assignment) inside an if condition instead of === (comparison). Single = puts a value in a box; === checks if two values match.',
      },
    ],
    challenge: {
      title: 'Challenge: Rollercoaster Gatekeeper',
      prompt:
        'Complete `canRideRollercoaster(age, heightCm)`. Return true ONLY if `age >= 10` AND `heightCm >= 130`. Otherwise return false.',
      starterCode: `function canRideRollercoaster(age, heightCm) {
  // Return true if age >= 10 AND heightCm >= 130, else false
  return false;
}`,
      solutionCode: `function canRideRollercoaster(age, heightCm) {
  if (age >= 10 && heightCm >= 130) {
    return true;
  }
  return false;
}`,
      hint: 'Use `if (age >= 10 && heightCm >= 130) { return true; }` and `return false;` below it (or directly `return age >= 10 && heightCm >= 130;`).',
      tests: [
        {
          id: 't1',
          label: 'Age 11, Height 135 -> true',
          testCode: '__expectEqual(canRideRollercoaster(11, 135), true)',
        },
        {
          id: 't2',
          label: 'Exact boundary: Age 10, Height 130 -> true',
          testCode: '__expectEqual(canRideRollercoaster(10, 130), true)',
        },
        {
          id: 't3',
          label: 'Too short: Age 12, Height 125 -> false',
          testCode: '__expectEqual(canRideRollercoaster(12, 125), false)',
        },
        {
          id: 't4',
          label: 'Too young: Age 9, Height 145 -> false',
          testCode: '__expectEqual(canRideRollercoaster(9, 145), false)',
        },
      ],
    },
    quiz: {
      prompt: 'Which expression is true when `coins` is 20 and `hasKey` is false?',
      options: [
        'coins >= 20 && hasKey === true',
        'coins > 20 || hasKey === true',
        'coins >= 20 || hasKey === true',
        'coins === 10 && hasKey === false',
      ],
      correctIndex: 2,
      explanation:
        'With || (OR), only ONE side needs to be true. Since coins >= 20 is true, the whole expression evaluates to true.',
    },
    takeaway:
      'Use === to compare, && when every rule must pass, || when any rule can pass, and always test exact boundary numbers like 10 and 130.',
  },

  {
    id: 'beg-06',
    slug: 'debugging-like-an-engineer',
    moduleId: 'mod-2-memory-decisions',
    order: 6,
    title: 'Debugging Without Panicking',
    tagline: 'Senior engineers hit bugs every day—here is the systematic way to hunt them down.',
    durationMinutes: 9,
    xp: 90,
    csDegreeTag: 'CS 101 · Fault Isolation & Root-Cause Tracing',
    hook: 'Beginners think red error messages mean they are bad at coding. Real engineers love error messages because they are free clues telling you which line broke and why.',
    sections: [
      {
        heading: '1. The 3-Step Bug Hunt',
        simpleBody:
          'Never stare at code and randomly change symbols. Instead: (1) Read the error message or compare Expected vs. Got. (2) Print variable values right before the weird line with console.log. (3) Fix ONE thing and re-run.',
        engineerBody:
          'Effective debugging applies the scientific method: reproduce deterministically, form a hypothesis about invalid state, inspect state transitions (logging or breakpoints), and isolate the root cause before patching.',
        analogy:
          'If a torch does not turn on, you do not throw it away or paint it—you check the bulb, then the batteries, then the switch one by one.',
      },
      {
        heading: '2. Silent Logic Bugs are trickier than crashes',
        simpleBody:
          'Sometimes code runs with zero red errors, yet gives the wrong number—like charging ₹100 instead of ₹80 for a student discount. Printing intermediate values catches silent math or condition bugs immediately.',
        engineerBody:
          'Uncaught exceptions fail loudly; logic errors fail silently and corrupt downstream state. Writing unit tests against boundary and non-trivial cases exposes silent regressions early.',
        commonMistake:
          'Writing `price - 20` (flat 20 off) when the requirement was `20%` off (`price * 0.8`), or returning early before a discount runs!',
      },
    ],
    challenge: {
      title: 'Challenge: Fix the Buggy Student Discount',
      prompt:
        'The function `calculateDiscount(price, isStudent)` below has TWO bugs: it checks the wrong condition and uses flat subtraction instead of 20% off (`price * 0.8`). Fix it so students get 20% off and non-students pay full `price`.',
      starterCode: `function calculateDiscount(price, isStudent) {
  // Bug 1: condition is backwards!
  if (isStudent === false) {
    // Bug 2: subtracts 20 instead of taking 20% off (price * 0.8)
    return price - 20;
  }
  return price;
}`,
      solutionCode: `function calculateDiscount(price, isStudent) {
  if (isStudent === true) {
    return price * 0.8;
  }
  return price;
}`,
      hint: 'Check `if (isStudent === true)` and return `price * 0.8` inside that block.',
      tests: [
        {
          id: 't1',
          label: 'Student buying ₹500 item pays ₹400',
          testCode: '__expectEqual(calculateDiscount(500, true), 400)',
        },
        {
          id: 't2',
          label: 'Student buying ₹100 item pays ₹80',
          testCode: '__expectEqual(calculateDiscount(100, true), 80)',
        },
        {
          id: 't3',
          label: 'Non-student buying ₹500 item pays ₹500',
          testCode: '__expectEqual(calculateDiscount(500, false), 500)',
        },
      ],
    },
    quiz: {
      prompt: 'Your function runs without any red error, but returns 120 instead of 80. What is your smartest first step?',
      options: [
        'Delete the whole file and start over',
        'Add console.log() inside the function to inspect what inputs and variables actually hold',
        'Change const to var everywhere randomly',
        'Ignore it and hope the next test passes',
      ],
      correctIndex: 1,
      explanation:
        'Observing actual variable values right where the math happens reveals wrong assumptions immediately.',
    },
    takeaway:
      'Bugs are normal. Compare Expected vs. Got, trace actual values with console.log, and fix one root cause at a time.',
  },

  // =========================================================================
  // MODULE 3: LOOPS, FUNCTIONS & DATA COLLECTIONS
  // =========================================================================
  {
    id: 'beg-07',
    slug: 'loops-stop-repeating',
    moduleId: 'mod-3-loops-functions-data',
    order: 7,
    title: 'Loops: Stop Repeating Yourself',
    tagline: 'How one 3-line loop does work 10,000 times without getting tired.',
    durationMinutes: 9,
    xp: 90,
    csDegreeTag: 'CS 101 · Iteration & Linear Complexity O(n)',
    hook: 'If you had to greet 5 students, copy-pasting 5 lines is annoying. For 5,000,000 students, copy-pasting is impossible. Loops let computers repeat work effortlessly.',
    sections: [
      {
        heading: '1. Anatomy of a for loop',
        simpleBody:
          'A `for` loop has three mini-parts inside parentheses: (1) where to start (`let i = 1`), (2) when to keep going (`i <= 5`), and (3) how to step forward (`i = i + 1`, or `i++`).',
        engineerBody:
          'A for-loop encapsulates initialization, a loop continuation predicate checked before each iteration, and a post-iteration step update. Doing constant work inside a loop running N times gives O(n) linear time complexity.',
        analogy:
          'Doing 10 jumping jacks: start count at 1, keep jumping while count <= 10, add 1 after each jump.',
        codeExample: {
          title: 'Adding numbers 1 to 4',
          language: 'javascript',
          code: `let total = 0;
for (let i = 1; i <= 4; i++) {
  total = total + i;
}
console.log(total);`,
          output: '10',
        },
        commonMistake:
          'Off-by-one bug: writing `i < n` when you meant `i <= n`, which stops one number too early!',
      },
    ],
    challenge: {
      title: 'Challenge: Sum Numbers 1 to n',
      prompt:
        'Write `sumUpTo(n)` using a `for` loop that adds every integer from 1 up to `n` (inclusive) and returns the total. If `n <= 0`, return 0.',
      starterCode: `function sumUpTo(n) {
  let total = 0;
  // Loop from 1 up to n and add each number to total

  return total;
}`,
      solutionCode: `function sumUpTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total = total + i;
  }
  return total;
}`,
      hint: 'Use `for (let i = 1; i <= n; i++) { total = total + i; }`. If n is 0 or negative, the loop runs 0 times and returns 0 automatically!',
      tests: [
        {
          id: 't1',
          label: 'sumUpTo(5) -> 15',
          testCode: '__expectEqual(sumUpTo(5), 15)',
        },
        {
          id: 't2',
          label: 'sumUpTo(1) -> 1',
          testCode: '__expectEqual(sumUpTo(1), 1)',
        },
        {
          id: 't3',
          label: 'sumUpTo(0) -> 0',
          testCode: '__expectEqual(sumUpTo(0), 0)',
        },
        {
          id: 't4',
          label: 'sumUpTo(10) -> 55',
          testCode: '__expectEqual(sumUpTo(10), 55)',
        },
      ],
    },
    quiz: {
      prompt: 'How many times does the loop body run in: for (let i = 0; i < 4; i++) { ... } ?',
      options: ['3 times', '4 times (i = 0, 1, 2, 3)', '5 times (i = 0, 1, 2, 3, 4)', 'Infinite times'],
      correctIndex: 1,
      explanation:
        'Starting at 0 and stopping when i < 4 runs for 0, 1, 2, and 3—that is 4 iterations total.',
    },
    takeaway:
      'Loops automate repetition cleanly. Watch your start number and < vs <= so you never hit an off-by-one bug.',
  },

  {
    id: 'beg-08',
    slug: 'functions-build-commands',
    moduleId: 'mod-3-loops-functions-data',
    order: 8,
    title: 'Functions: Build Your Own Commands',
    tagline: 'Package reusable logic into named machines with inputs and clean outputs.',
    durationMinutes: 9,
    xp: 90,
    csDegreeTag: 'CS 101 · Abstraction, Parameters & Pure Functions',
    hook: 'You do not rebuild a blender from copper wire every time you want a smoothie. Functions let you build a logic machine once, name it, and reuse it anywhere.',
    sections: [
      {
        heading: '1. Inputs (Parameters) → Output (return)',
        simpleBody:
          'A function takes inputs inside its parentheses, runs steps on them, and hands back a finished answer with `return`. Important rule: `return` sends the answer back to your code; `console.log` only prints on screen.',
        engineerBody:
          'Functions establish procedural abstraction and push stack frames onto the call stack. Pure functions—those that depend solely on their parameters and cause no side effects—are dramatically easier to test and compose.',
        analogy:
          'Think of a toaster: bread goes in (parameter), toasted bread pops out (`return`). If you only take a photo of the toast (`console.log`) without returning it, you stay hungry!',
        codeExample: {
          title: 'Reusable helper',
          language: 'javascript',
          code: `function doublePoints(points) {
  return points * 2;
}

const bonus = doublePoints(35);
console.log(bonus);`,
          output: '70',
        },
        commonMistake:
          'Putting `console.log(...)` instead of `return ...` inside a function, which causes the caller to receive `undefined`!',
      },
    ],
    challenge: {
      title: 'Challenge: Scoreboard Formatter',
      prompt:
        'Write `formatScore(name, points)` that returns a string like `"Aarav: 120 XP"`. Make sure to `return` the string (not just log it).',
      starterCode: `function formatScore(name, points) {
  // Return "<name>: <points> XP"
}`,
      solutionCode: `function formatScore(name, points) {
  return name + ": " + points + " XP";
}`,
      hint: 'Return `name + ": " + points + " XP"` (or template string `` `${name}: ${points} XP` ``).',
      tests: [
        {
          id: 't1',
          label: 'formatScore("Aarav", 120) -> "Aarav: 120 XP"',
          testCode: '__expectEqual(formatScore("Aarav", 120), "Aarav: 120 XP")',
        },
        {
          id: 't2',
          label: 'formatScore("Meera", 0) -> "Meera: 0 XP"',
          testCode: '__expectEqual(formatScore("Meera", 0), "Meera: 0 XP")',
        },
      ],
    },
    quiz: {
      prompt: 'If a function has console.log(10) inside it, and NO return statement, what value does `const x = myFunc();` store in `x`?',
      options: ['10', '0', 'undefined', 'null'],
      correctIndex: 2,
      explanation:
        'Without an explicit `return` statement, every JavaScript function returns `undefined`. console.log only displays text; it does not return data.',
    },
    takeaway:
      'Use functions to name reusable logic. Take inputs as parameters and hand back results with return.',
  },

  {
    id: 'beg-09',
    slug: 'arrays-and-objects',
    moduleId: 'mod-3-loops-functions-data',
    order: 9,
    title: 'Lists (Arrays) & Profiles (Objects)',
    tagline: 'How real apps organize lists of items and structured user profiles.',
    durationMinutes: 10,
    xp: 95,
    csDegreeTag: 'CS 102 · Arrays, Hash Objects & JSON',
    hook: 'Real apps do not make 500 variables named student1, student2, student3. They use Arrays for ordered lists and Objects for labeled records.',
    sections: [
      {
        heading: '1. Arrays: Numbered lockers starting at 0',
        simpleBody:
          'An array holds many values in order inside square brackets: `["Math", "Code", "Science"]`. Watch out: programmers start counting positions (indexes) at 0! So index 0 is the first item, and `list.length` tells you how many items exist.',
        engineerBody:
          'Arrays are zero-indexed ordered sequences with O(1) index access and `.length` tracking. Iterating with `for (let i = 0; i < arr.length; i++)` visits every element safely without stepping out of bounds.',
        codeExample: {
          title: 'Looping through a list',
          language: 'javascript',
          code: `const marks = [82, 45, 91];
console.log(marks[0]);       // 82
console.log(marks.length);   // 3`,
          output: '82\n3',
        },
      },
      {
        heading: '2. Objects: Key-Value ID Cards',
        simpleBody:
          'An object groups facts about ONE thing inside curly braces `{ }`, like a student ID card: `{ name: "Zoya", grade: 6, xp: 240 }`. You read fields with a dot: `student.name`.',
        engineerBody:
          'Objects map string keys to values (conceptually similar to hash maps/dictionaries). Combining Arrays + Objects gives JSON, the universal data format exchanged by web APIs and mobile apps.',
        commonMistake:
          'Looping up to `i <= arr.length` instead of `i < arr.length`. On a 3-item array, indexes are 0, 1, 2—index 3 is `undefined`!',
      },
    ],
    challenge: {
      title: 'Challenge: Count Passing Scores',
      prompt:
        'Write `countPassing(scores)` that takes an array of numbers (like `[40, 75, 50, 32]`) and returns how many scores are `>= 50`.',
      starterCode: `function countPassing(scores) {
  let passed = 0;
  // Loop over scores and increment passed whenever scores[i] >= 50

  return passed;
}`,
      solutionCode: `function countPassing(scores) {
  let passed = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= 50) {
      passed = passed + 1;
    }
  }
  return passed;
}`,
      hint: 'Loop with `for (let i = 0; i < scores.length; i++)` and check `if (scores[i] >= 50) { passed++; }`.',
      tests: [
        {
          id: 't1',
          label: '[40, 75, 50, 32, 90] -> 3 passing',
          testCode: '__expectEqual(countPassing([40, 75, 50, 32, 90]), 3)',
        },
        {
          id: 't2',
          label: '[10, 20] -> 0 passing',
          testCode: '__expectEqual(countPassing([10, 20]), 0)',
        },
        {
          id: 't3',
          label: 'Empty array [] -> 0 passing',
          testCode: '__expectEqual(countPassing([]), 0)',
        },
      ],
    },
    quiz: {
      prompt: 'Given `const items = ["pen", "book", "bag"];`, what does `items[1]` give?',
      options: ['"pen"', '"book"', '"bag"', 'undefined'],
      correctIndex: 1,
      explanation:
        'Array indexes start at 0 ("pen"), so index 1 is the second item ("book").',
    },
    takeaway:
      'Arrays hold ordered lists (starting at index 0). Objects hold named details (`user.name`). Together they power almost all app data.',
  },

  // =========================================================================
  // MODULE 4: HOW THE INTERNET & APPS ACTUALLY WORK
  // =========================================================================
  {
    id: 'beg-10',
    slug: 'internet-http-basics',
    moduleId: 'mod-4-how-web-works',
    order: 10,
    title: 'Browser, Server & HTTP in 5 Minutes',
    tagline: 'What really happens in the split second after you tap a link or submit a form.',
    durationMinutes: 8,
    xp: 85,
    csDegreeTag: 'CS 201 · Client-Server Architecture & HTTP',
    hook: 'When you open Instagram or CodexBase, your phone does not store every user in the world inside its memory. Instead, it politely asks a distant computer (a server) for data over HTTP.',
    sections: [
      {
        heading: '1. The Restaurant Model: Client, Waiter (HTTP), Kitchen (Server)',
        simpleBody:
          'Your browser or mobile app is the Customer sitting at a table. The Server is the Kitchen where data and food live. HTTP is the Waiter carrying your order (`GET` me my profile, or `POST` my new quiz score) and bringing back a tray with a status stamp.',
        engineerBody:
          'Modern apps follow a client-server architecture over HTTP/HTTPS. Clients resolve domains via DNS, establish a TCP/TLS connection, and send stateless HTTP requests (method + path + headers + optional body) receiving status codes (2xx success, 4xx client error, 5xx server error) and JSON payloads.',
        analogy:
          '200 OK = "Here is your pizza!" | 404 Not Found = "That dish is not on our menu." | 500 Server Error = "Something broke in the kitchen!"',
      },
      {
        heading: '2. Why websites and mobile apps share the same server',
        simpleBody:
          'Notice how our Waiter brings back clean JSON data (Arrays & Objects). That means a website in Chrome AND a future mobile app on Android/iOS can ask the exact same server for the exact same data!',
        engineerBody:
          'Decoupling the JSON API backend from presentation clients lets web (Next.js) and native/cross-platform mobile apps consume identical domain contracts and database policies.',
      },
    ],
    lab: 'http-flow',
    quiz: {
      prompt: 'Your app asks a server for `/api/unknown-page` and the server replies with status `404`. What does 404 mean?',
      options: [
        'Everything succeeded and data was saved',
        'The requested resource could not be found on the server',
        'Your internet cable is unplugged',
        'The password is wrong',
      ],
      correctIndex: 1,
      explanation:
        '404 Not Found means the server understood your request, looked for that path or item, and could not find it.',
    },
    takeaway:
      'Apps work via Requests and Responses: Clients send GET/POST requests over HTTP, and Servers reply with status codes + JSON data.',
  },

  {
    id: 'beg-11',
    slug: 'html-css-js-trio',
    moduleId: 'mod-4-how-web-works',
    order: 11,
    title: 'HTML, CSS & JavaScript: Skeleton, Style, Brain',
    tagline: 'How every screen you see on the web separates structure, design, and logic.',
    durationMinutes: 8,
    xp: 85,
    csDegreeTag: 'CS 201 · Separation of Concerns & DOM',
    hook: 'Every website—from Google to YouTube—is built out of the same three teammates working together.',
    sections: [
      {
        heading: '1. Three Jobs, One Screen',
        simpleBody:
          'HTML is the skeleton (headings, buttons, images). CSS is the wardrobe and paint (colors, spacing, dark mode, layout). JavaScript is the brain (what happens when you click, run code, or check a quiz).',
        engineerBody:
          'Web UI enforces separation of concerns: HTML parses into the DOM tree, CSS builds the CSSOM and layout/paint styles, and JavaScript mutates state or handles user events on the browser main thread.',
        analogy:
          'Building a house: HTML = brick walls and doors, CSS = wall paint and furniture, JavaScript = electricity, switches, and smart locks.',
      },
      {
        heading: '2. Data drives the screen',
        simpleBody:
          'In modern frameworks (like React and Next.js, which power CodexBase!), JavaScript prepares clean text and numbers first, and the UI displays them neatly.',
        engineerBody:
          'Declarative UI frameworks map pure state/data transformations directly into rendered components, keeping business logic testable independently of DOM rendering.',
        codeExample: {
          title: 'Preparing UI text cleanly in JS',
          language: 'javascript',
          code: `function makeLessonLabel(order, title) {
  return "#" + order + " · " + title;
}
console.log(makeLessonLabel(11, "HTML, CSS & JS"));`,
          output: '#11 · HTML, CSS & JS',
        },
      },
    ],
    challenge: {
      title: 'Challenge: Build a UI Badge Formatter',
      prompt:
        'Write `createBadgeText(title, level)` that returns `"[BEGINNER] Variables"` when given `("Variables", "beginner")`—notice `level` must be converted to UPPERCASE using `.toUpperCase()`!',
      starterCode: `function createBadgeText(title, level) {
  // Hint: level.toUpperCase() turns "beginner" into "BEGINNER"
  return "";
}`,
      solutionCode: `function createBadgeText(title, level) {
  return "[" + level.toUpperCase() + "] " + title;
}`,
      hint: 'Combine `"[" + level.toUpperCase() + "] " + title`.',
      tests: [
        {
          id: 't1',
          label: 'createBadgeText("Variables", "beginner") -> "[BEGINNER] Variables"',
          testCode: '__expectEqual(createBadgeText("Variables", "beginner"), "[BEGINNER] Variables")',
        },
        {
          id: 't2',
          label: 'createBadgeText("System Design", "pro") -> "[PRO] System Design"',
          testCode: '__expectEqual(createBadgeText("System Design", "pro"), "[PRO] System Design")',
        },
      ],
    },
    quiz: {
      prompt: 'Which web technology is responsible for making a button actually calculate and check your quiz when clicked?',
      options: ['HTML', 'CSS', 'JavaScript', 'JPEG'],
      correctIndex: 2,
      explanation:
        'HTML creates the button, CSS styles its colors and rounded corners, and JavaScript handles the click logic.',
    },
    takeaway:
      'HTML builds structure, CSS controls appearance, and JavaScript powers decisions and interactivity.',
  },

  {
    id: 'beg-12',
    slug: 'thinking-in-state',
    moduleId: 'mod-4-how-web-works',
    order: 12,
    title: 'Thinking in Components & State',
    tagline: 'The secret mental model behind React, Next.js, and modern mobile apps.',
    durationMinutes: 9,
    xp: 95,
    csDegreeTag: 'CS 202 · Declarative UI & State Transitions',
    hook: 'How does the Like button on Instagram instantly turn red and jump from 99 to 100? Not by repainting pixels manually—by updating ONE piece of State.',
    sections: [
      {
        heading: '1. Screen = Function of State',
        simpleBody:
          'State is just the current snapshot of data in your app right now: `{ liked: false, count: 99 }`. When you tap the heart, code produces the next state `{ liked: true, count: 100 }`, and the screen automatically redraws to match.',
        engineerBody:
          'Modern UI systems (React, React Native, Flutter, SwiftUI) treat UI as a pure projection of immutable state snapshots: UI = f(state). Returning fresh state objects rather than mutating in place avoids stale renders and makes transitions predictable.',
        analogy:
          'Think of a scoreboard at a cricket match: you do not repaint the whole stadium wall when a 6 is hit—you update the `runs` number, and the display updates automatically.',
        commonMistake:
          'Forgetting the "toggle" back! If a post is ALREADY liked and the user taps again, `liked` should flip back to `false` and `likes` should go down by 1.',
      },
    ],
    challenge: {
      title: 'Challenge: Pure Toggle-Like State Function',
      prompt:
        'Write `toggleLike(post)` where `post` looks like `{ liked: false, likes: 10 }`. Return a NEW object with `liked` flipped (`!post.liked`) and `likes` increased by 1 if now liked, or decreased by 1 if unliked.',
      starterCode: `function toggleLike(post) {
  // Return a new object: { liked: ..., likes: ... }
  // Do not forget both liking (false -> true, +1) and unliking (true -> false, -1)!
  return post;
}`,
      solutionCode: `function toggleLike(post) {
  if (post.liked === true) {
    return { liked: false, likes: post.likes - 1 };
  }
  return { liked: true, likes: post.likes + 1 };
}`,
      hint: 'Check `if (post.liked === true)` to return `{ liked: false, likes: post.likes - 1 }`, otherwise return `{ liked: true, likes: post.likes + 1 }`.',
      tests: [
        {
          id: 't1',
          label: 'Liking { liked: false, likes: 10 } -> { liked: true, likes: 11 }',
          testCode: '__expectEqual(toggleLike({ liked: false, likes: 10 }), { liked: true, likes: 11 })',
        },
        {
          id: 't2',
          label: 'Unliking { liked: true, likes: 11 } -> { liked: false, likes: 10 }',
          testCode: '__expectEqual(toggleLike({ liked: true, likes: 11 }), { liked: false, likes: 10 })',
        },
        {
          id: 't3',
          label: 'Original input object is NOT mutated',
          testCode:
            'const orig = { liked: false, likes: 5 }; const next = toggleLike(orig); __expectEqual(orig.likes, 5); __expectEqual(next.likes, 6);',
        },
      ],
    },
    quiz: {
      prompt: 'In modern web and mobile apps, why do we update State instead of manually editing text in 10 different places on the screen?',
      options: [
        'Because state cannot hold numbers',
        'Because the UI stays automatically in sync with one single source of truth',
        'Because CSS requires it',
        'Because browsers forbid clicking buttons twice',
      ],
      correctIndex: 1,
      explanation:
        'Keeping one source of truth (State) guarantees the heart icon, the counter, and saved progress never disagree with each other.',
    },
    takeaway:
      'Model app behavior as clean State snapshots: (Current State + Action) -> New State. This exact idea works on both web and mobile.',
  },

  // =========================================================================
  // MODULE 5: ENGINEER HABITS, GIT & CAPSTONE BUILD
  // =========================================================================
  {
    id: 'beg-13',
    slug: 'problem-decomposition',
    moduleId: 'mod-5-engineer-habits-capstone',
    order: 13,
    title: 'Breaking Big Problems into Tiny Steps',
    tagline: 'How senior engineers turn vague ideas into rock-solid code without getting overwhelmed.',
    durationMinutes: 9,
    xp: 95,
    csDegreeTag: 'CS 102 · Problem Decomposition & Edge Cases',
    hook: 'Nobody sits down and writes a whole app in one breath. Engineers slice one intimidating problem into 4 tiny pieces, solve one at a time, and test weird inputs.',
    sections: [
      {
        heading: '1. The IPO Checklist: Input → Process → Output',
        simpleBody:
          'Before touching the keyboard, answer three questions in plain English: (1) What Inputs do I get? (2) What Steps turn inputs into the answer? (3) What Output must I return—especially if the list is empty?',
        engineerBody:
          'Problem decomposition breaks requirements into small, single-responsibility steps with explicit preconditions and edge-case handling (empty arrays, null/zero values, ties) before implementation.',
        analogy:
          'Cleaning a messy room is overwhelming until you split it into: 1) books on shelf, 2) clothes in basket, 3) sweep floor.',
        commonMistake:
          'Assuming lists always have at least 1 item! Accessing `students[0]` when `students` is `[]` crashes if you try to read `students[0].name`.',
      },
    ],
    challenge: {
      title: 'Challenge: Find the Top Student Safely',
      prompt:
        'Write `findTopStudent(students)` where each student is `{ name, xp }`. Return the `name` of the student with the highest `xp`. If `students` is empty (`[]`), return `"None"`.',
      starterCode: `function findTopStudent(students) {
  // Edge case: if students.length === 0, return "None"

  // Track best student starting with students[0] and loop from index 1
  return "None";
}`,
      solutionCode: `function findTopStudent(students) {
  if (students.length === 0) {
    return "None";
  }
  let top = students[0];
  for (let i = 1; i < students.length; i++) {
    if (students[i].xp > top.xp) {
      top = students[i];
    }
  }
  return top.name;
}`,
      hint: 'First check `if (students.length === 0) return "None";`. Then set `let top = students[0];` and loop `i = 1` to `students.length - 1`, updating `top` whenever `students[i].xp > top.xp`. Finally return `top.name`.',
      tests: [
        {
          id: 't1',
          label: 'Finds highest XP student',
          testCode:
            '__expectEqual(findTopStudent([{ name: "Asha", xp: 120 }, { name: "Kabir", xp: 340 }, { name: "Leo", xp: 210 }]), "Kabir")',
        },
        {
          id: 't2',
          label: 'Works with single student',
          testCode: '__expectEqual(findTopStudent([{ name: "Zoya", xp: 50 }]), "Zoya")',
        },
        {
          id: 't3',
          label: 'Handles empty array [] safely -> "None"',
          testCode: '__expectEqual(findTopStudent([]), "None")',
        },
      ],
    },
    quiz: {
      prompt: 'Why should you always check what happens with an empty list `[]` when writing a function?',
      options: [
        'Because JavaScript deletes empty lists',
        'Because reading `list[0].name` on an empty list causes a crash (`Cannot read properties of undefined`)',
        'Because empty lists only work on mobile phones',
        'You do not need to check empty lists',
      ],
      correctIndex: 1,
      explanation:
        'Guard clauses at the top of a function (`if (list.length === 0) return ...`) prevent crashes when real-world data is missing or empty.',
    },
    takeaway:
      'Think Input -> Process -> Output, guard against empty/weird inputs first, then solve the main loop step-by-step.',
  },

  {
    id: 'beg-14',
    slug: 'git-and-team-workflow',
    moduleId: 'mod-5-engineer-habits-capstone',
    order: 14,
    title: 'Git, Terminals & How Real Teams Ship',
    tagline: 'Save checkpoints, feature branches, and Pull Requests—how real companies avoid breaking code.',
    durationMinutes: 8,
    xp: 90,
    csDegreeTag: 'CS 202 · Version Control & Engineering Workflow',
    hook: 'Imagine 10 engineers editing the same website at the same time. Without a system, one person would overwrite everyone else’s work. Git solves this.',
    sections: [
      {
        heading: '1. Git = Time-Travel Save Points for Code',
        simpleBody:
          'In a video game, you save before a tough boss fight so you can reload if things go wrong. Git takes snapshots ("commits") of your entire project folder so you can jump back to any working version anytime.',
        engineerBody:
          'Git is a distributed version control system storing immutable content-addressed snapshots (commits) in a DAG. Developers stage verified changes (`git add`), record commits with clear intent (`git commit`), and collaborate safely via branches.',
        analogy:
          'Think of a Google Doc version history that never forgets—except for an entire software codebase.',
      },
      {
        heading: '2. Branches & Pull Requests (Just like this repo!)',
        simpleBody:
          'Rule #1 in real teams: never edit the live `main` version directly. Instead, make a copy lane called a Branch (like `feat/quiz-mode`), test everything there, and open a Pull Request (PR) so teammates can review it before merging.',
        engineerBody:
          'Feature branches isolate unfinished work from `main`. Opening a Pull Request triggers automated checks (TypeScript, tests, builds) and peer code review before production deployment.',
        codeExample: {
          title: 'Daily team Git flow',
          language: 'bash',
          code: `git checkout -b feat/new-lesson
# edit code & run typecheck/tests
git add .
git commit -m "Add binary interactive lab"
git push -u origin feat/new-lesson`,
        },
      },
    ],
    quiz: {
      prompt: 'Why do software teams create a feature branch and open a Pull Request instead of pushing straight to `main`?',
      options: [
        'Because Git cannot save files on `main`',
        'To test changes safely in isolation and let teammates review code before it reaches live users',
        'Because Pull Requests automatically write the code for you',
        'Only senior managers are allowed to use `git commit`',
      ],
      correctIndex: 1,
      explanation:
        'Branches protect `main` from broken half-finished edits, and Pull Requests let automated checks and human reviewers catch bugs before shipping.',
    },
    takeaway:
      'Work on a feature branch, test and typecheck before pushing, and merge cleanly through Pull Requests.',
  },

  {
    id: 'beg-15',
    slug: 'beginner-capstone-grade-engine',
    moduleId: 'mod-5-engineer-habits-capstone',
    order: 15,
    title: 'Capstone: Smart Student XP & Grade Engine',
    tagline: 'Combine everything—variables, conditions, loops, functions, arrays, objects, and edge cases—in one real build.',
    durationMinutes: 15,
    xp: 200,
    csDegreeTag: 'CS Year 1 Capstone · Integrated Systems Logic',
    hook: 'You made it to the Beginner Capstone! No multiple-choice hints here—you are writing a real grading engine that computes class analytics and passes 5 automated tests.',
    sections: [
      {
        heading: 'Your Engineering Spec',
        simpleBody:
          'Given a list of student objects like `[{ name: "Aarav", score: 92 }, { name: "Diya", score: 45 }]`, build `evaluateClass(students)` that returns one clean report object containing the rounded class average, the top performer name, how many students passed (`score >= 50`), and a letter grade list.',
        engineerBody:
          'Implement a deterministic, pure aggregation pipeline handling empty-input boundary conditions (`[]`), floating-point rounding (`Math.round`), linear max-reduction, and domain mapping into a structured DTO.',
        codeExample: {
          title: 'Grade Scale Specification',
          language: 'text',
          code: `score >= 90  -> "A"
score >= 75  -> "B"
score >= 50  -> "C"
score < 50   -> "Needs Help"

Passing threshold: score >= 50`,
        },
      },
    ],
    challenge: {
      title: 'Capstone Build: evaluateClass(students)',
      prompt:
        'Implement `evaluateClass(students)` returning `{ average, topPerformer, passedCount, grades }`. Rules: (1) If `students` is empty, return `{ average: 0, topPerformer: "None", passedCount: 0, grades: [] }`. (2) `average` is `Math.round(sum / students.length)`. (3) `passedCount` counts `score >= 50`. (4) `grades` is an array of `{ name, grade }` using the scale above.',
      starterCode: `function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  if (score >= 50) return "C";
  return "Needs Help";
}

function evaluateClass(students) {
  // 1. Guard empty array
  if (students.length === 0) {
    return { average: 0, topPerformer: "None", passedCount: 0, grades: [] };
  }

  let totalScore = 0;
  let passedCount = 0;
  let topStudent = students[0];
  const grades = [];

  // 2. Loop through students, update totalScore, passedCount, topStudent, and grades.push(...)

  // 3. Compute rounded average and return result object
  return {
    average: 0,
    topPerformer: topStudent.name,
    passedCount: passedCount,
    grades: grades,
  };
}`,
      solutionCode: `function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  if (score >= 50) return "C";
  return "Needs Help";
}

function evaluateClass(students) {
  if (students.length === 0) {
    return { average: 0, topPerformer: "None", passedCount: 0, grades: [] };
  }

  let totalScore = 0;
  let passedCount = 0;
  let topStudent = students[0];
  const grades = [];

  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    totalScore = totalScore + student.score;
    if (student.score >= 50) {
      passedCount = passedCount + 1;
    }
    if (student.score > topStudent.score) {
      topStudent = student;
    }
    grades.push({
      name: student.name,
      grade: getGrade(student.score),
    });
  }

  return {
    average: Math.round(totalScore / students.length),
    topPerformer: topStudent.name,
    passedCount: passedCount,
    grades: grades,
  };
}`,
      hint: 'Inside a `for (let i = 0; i < students.length; i++)` loop: add `students[i].score` to `totalScore`, increment `passedCount` if `>= 50`, update `topStudent` if score is higher, and `grades.push({ name: students[i].name, grade: getGrade(students[i].score) })`. Finally set `average: Math.round(totalScore / students.length)`.',
      tests: [
        {
          id: 't1',
          label: 'Computes rounded class average (77) for sample class',
          testCode:
            'const res = evaluateClass([{ name: "Aarav", score: 92 }, { name: "Diya", score: 80 }, { name: "Kabir", score: 50 }, { name: "Rohan", score: 85 }]); __expectEqual(res.average, 77);',
        },
        {
          id: 't2',
          label: 'Identifies topPerformer ("Aarav")',
          testCode:
            'const res = evaluateClass([{ name: "Kabir", score: 50 }, { name: "Aarav", score: 92 }, { name: "Diya", score: 80 }]); __expectEqual(res.topPerformer, "Aarav");',
        },
        {
          id: 't3',
          label: 'Counts passedCount accurately (score >= 50)',
          testCode:
            'const res = evaluateClass([{ name: "A", score: 49 }, { name: "B", score: 50 }, { name: "C", score: 95 }]); __expectEqual(res.passedCount, 2);',
        },
        {
          id: 't4',
          label: 'Assigns grades A, B, C, and Needs Help correctly',
          testCode:
            'const res = evaluateClass([{ name: "A", score: 90 }, { name: "B", score: 75 }, { name: "C", score: 50 }, { name: "D", score: 30 }]); __expectEqual(res.grades, [{ name: "A", grade: "A" }, { name: "B", grade: "B" }, { name: "C", grade: "C" }, { name: "D", grade: "Needs Help" }]);',
        },
        {
          id: 't5',
          label: 'Handles empty class [] safely',
          testCode:
            '__expectEqual(evaluateClass([]), { average: 0, topPerformer: "None", passedCount: 0, grades: [] });',
        },
      ],
    },
    quiz: {
      prompt: 'In this Capstone, why did we separate `getGrade(score)` into its own small helper function?',
      options: [
        'JavaScript breaks if a function is longer than 5 lines',
        'It makes the grading rules easy to read, test, and update without cluttering the main loop',
        'Because `if` statements cannot be used inside `for` loops',
        'Because arrays require helper functions',
      ],
      correctIndex: 1,
      explanation:
        'Splitting focused jobs into small named functions (decomposition) keeps your main logic clean, readable, and easy to maintain.',
    },
    takeaway:
      'Congratulations—you just built and tested a complete data-processing engine from scratch. You are ready to level up into CS Year 2 (Data Structures & Systems) in the Intermediate Track.',
  },
];
