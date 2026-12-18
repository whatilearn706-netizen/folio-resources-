import type { TechLogoId } from '@/components/TechLogos';
import {
  EXTENDED_MODULES_MAP,
  EXTENDED_TRACK_METAS,
  type CourseLanguageId,
  type CourseModule,
  type CourseTrackMeta,
} from '@/data/extendedCourses';
import type { BeginnerLanguage, ProblemTestCase } from '@/lib/beginnerRunner';

export type { CourseLanguageId, CourseModule, CourseTrackMeta };

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface VideoCheckpoint {
  id: string;
  title: string;
  creator: string;
  youtubeId: string;
  startSec: number;
  endSec: number;
  timeRangeLabel: string;
  durationLabel: string;
  keyTakeaway: string;
  microTask: {
    id: string;
    prompt: string;
    starterCode: string;
    expectedOutput: string;
    nudge: string;
  };
}

export interface TopicNote {
  heading: string;
  explanation: string;
  codeExample: string;
  watchOut: string;
}

export interface BeginnerProblem {
  id: string;
  language: BeginnerLanguage;
  topicId: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  examples: Array<{ input: string; output: string; why: string }>;
  starterCode: string;
  solutionCode: string;
  hints: {
    nudge: string;
    dryRun: string;
    pseudocode: string;
  };
  tests: ProblemTestCase[];
}

export interface ExternalDrill {
  id: string;
  language: BeginnerLanguage;
  topicId: string;
  title: string;
  difficulty: Difficulty;
  platform: 'LeetCode' | 'Codeforces' | 'CodeChef';
  url: string;
  whyPick: string;
}

export interface SubTopicItem {
  label: string;
  detail: string;
}

export interface ChapterSubTopic {
  id: string;
  indexLabel: string;
  title: string;
  coversSummary: string;
  items: SubTopicItem[];
  explanation: string;
  codeExample: string;
  watchOut: string;
}

export interface BeginnerModule {
  id: string;
  language: BeginnerLanguage;
  indexLabel: string;
  title: string;
  isCapstone?: boolean;
  estimatedMinutes: number;
  whyItMatters: string;
  subTopics: ChapterSubTopic[];
  videoCheckpoints: VideoCheckpoint[];
  notes: TopicNote[];
  starterCode: string;
  problems: BeginnerProblem[];
  externalDrills: ExternalDrill[];
}

export interface ActiveLanguageTrackMeta {
  id: BeginnerLanguage;
  logo: TechLogoId;
  name: string;
  subtitle: string;
  accentHex: string;
  glowRgb: string;
  fileExt: string;
  durationLabel: string;
  idealFor: string;
  summary: string;
}

export interface ComingSoonTrack {
  id: string;
  logo: TechLogoId;
  name: string;
  subtitle: string;
  glowRgb: string;
  plannedModules: string[];
  etaLabel: string;
}

export const ACTIVE_BEGINNER_LANGUAGES: ActiveLanguageTrackMeta[] = [
  {
    id: 'java',
    logo: 'java',
    name: 'Java',
    subtitle: 'OOP, Strong Types & Backend DSA',
    accentHex: '#F89820',
    glowRgb: '248, 152, 32',
    fileExt: '.java',
    durationLabel: '4 Weeks · 6 Modules',
    idealFor: 'CS coursework, placement DSA & enterprise backend engineering',
    summary:
      'Build rock-solid programming habits with strict types, clean methods, loops, arrays, and a guided Score & Grade Analyzer capstone—running right in your browser with zero JDK setup.',
  },
  {
    id: 'python',
    logo: 'python',
    name: 'Python',
    subtitle: 'Clean Logic, Automation & AI Foundations',
    accentHex: '#5A9FD4',
    glowRgb: '90, 159, 212',
    fileExt: '.py',
    durationLabel: '3–4 Weeks · 6 Modules',
    idealFor: 'First-time coders, fast problem solving, scripting & AI/ML paths',
    summary:
      'Go from your very first print() to functions, lists, and a Daily Study Analyzer capstone using crisp readable syntax, instant micro-tasks, and plain-English error help.',
  },
];

export const COMING_SOON_TRACKS: ComingSoonTrack[] = [
  {
    id: 'javascript',
    logo: 'javascript',
    name: 'JavaScript',
    subtitle: 'Browser Logic & Interactive Apps',
    glowRgb: '247, 223, 30',
    etaLabel: 'Next Up',
    plannedModules: [
      'Variables, Template Strings & Type Coercion',
      'Conditionals, Loops & Functions',
      'Arrays, Objects & DOM Events',
      'Capstone: Interactive Habit Dashboard',
    ],
  },
  {
    id: 'web-dev',
    logo: 'web-dev',
    name: 'Web Dev',
    subtitle: 'HTML5, CSS Layout & Responsive UI',
    glowRgb: '239, 101, 42',
    etaLabel: 'Upcoming',
    plannedModules: [
      'Semantic HTML Document Structure',
      'Flexbox & CSS Grid Mental Models',
      'Responsive Breakpoints & Accessibility',
      'Capstone: Personal Developer Portfolio',
    ],
  },
  {
    id: 'cpp',
    logo: 'cpp',
    name: 'C++',
    subtitle: 'Speed, STL & Competitive Coding',
    glowRgb: '101, 154, 210',
    etaLabel: 'Upcoming',
    plannedModules: [
      'Types, Fast I/O & Control Flow',
      'Functions, References & Vectors',
      'STL Sorting, Maps & Two Pointers',
      'Capstone: Contest Problem Toolkit',
    ],
  },
  {
    id: 'c',
    logo: 'c',
    name: 'C',
    subtitle: 'Memory, Pointers & Systems Basics',
    glowRgb: '121, 134, 203',
    etaLabel: 'Upcoming',
    plannedModules: [
      'Compilation Model, printf & Memory Sizes',
      'Loops, Functions & Static Arrays',
      'Pointers, Addresses & Strings',
      'Capstone: Mini Contact Ledger',
    ],
  },
  {
    id: 'sql',
    logo: 'sql',
    name: 'SQL',
    subtitle: 'Queries, Joins & Aggregates',
    glowRgb: '56, 189, 248',
    etaLabel: 'Upcoming',
    plannedModules: [
      'SELECT, WHERE & ORDER BY Fundamentals',
      'GROUP BY, Aggregates & Filtering',
      'Primary Keys, Foreign Keys & JOINs',
      'Capstone: Multi-Table Analytics Queries',
    ],
  },
  {
    id: 'mysql',
    logo: 'mysql',
    name: 'MySQL',
    subtitle: 'Schema Design, Indexes & Transactions',
    glowRgb: '0, 155, 181',
    etaLabel: 'Upcoming',
    plannedModules: [
      'Tables, Data Types & Constraints',
      'Foreign Keys & InnoDB Relationships',
      'B-Tree Indexes & EXPLAIN Query Tuning',
      'Capstone: Production Store Schema',
    ],
  },
  {
    id: 'excel',
    logo: 'excel',
    name: 'Excel',
    subtitle: 'Formulas, XLOOKUP & Pivot Tables',
    glowRgb: '33, 163, 102',
    etaLabel: 'Upcoming',
    plannedModules: [
      'Cell References, SUM, IF & Aggregates',
      'XLOOKUP, VLOOKUP & Logical Functions',
      'Pivot Tables, Filters & Slicers',
      'Capstone: KPI Spreadsheet Dashboard',
    ],
  },
  {
    id: 'react',
    logo: 'react',
    name: 'React',
    subtitle: 'Components, State & Modern UI',
    glowRgb: '97, 218, 251',
    etaLabel: 'Upcoming',
    plannedModules: [
      'JSX, Reusable Components & Props',
      'useState, Events & Controlled Inputs',
      'Effects, Data Fetching & Custom Hooks',
      'Capstone: Interactive Study Tracker UI',
    ],
  },
];

// ============================================================================
// JAVA BEGINNER TRACK (6 FULL MODULES)
// ============================================================================

const JAVA_MODULES: BeginnerModule[] = [
  {
    id: 'java-variables',
    language: 'java',
    indexLabel: '01',
    title: 'Variables, Strong Types & Output',
    estimatedMinutes: 35,
    whyItMatters:
      'Java asks you to name the exact type of every box (int, double, String, boolean) upfront. That discipline catches entire classes of bugs before your program even runs.',
    subTopics: [
      {
        id: 'java-var-types',
        indexLabel: '01.1',
        title: 'Core Data Types',
        coversSummary: 'int, double, boolean, String',
        items: [
          { label: 'int', detail: 'Whole numbers without decimals (42, -7, 0)' },
          { label: 'double', detail: 'Decimal numbers (9.5, 3.14)' },
          { label: 'boolean', detail: 'Logical true or false flags' },
          { label: 'String', detail: 'Text in double quotes ("Java")' },
        ],
        explanation:
          'Every variable in Java declares its type first. Use int for whole numbers (42), double for decimals (9.5), boolean for true/false flags, and capital-S String for text in double quotes.',
        codeExample: `String track = "Java Beginner";\nint lessons = 6;\ndouble hours = 3.5;\nboolean active = true;\nSystem.out.println(track + " · " + lessons + " chapters");`,
        watchOut: 'String always starts with a capital S and uses double quotes ("..."), never single quotes.',
      },
      {
        id: 'java-var-update',
        indexLabel: '01.2',
        title: 'Reassigning & Compound Operators',
        coversSummary: '=, +=, -=, *=',
        items: [
          { label: '=', detail: 'Assigns a new value without repeating the type' },
          { label: '+=', detail: 'Adds and stores back (score += 5)' },
          { label: '-=', detail: 'Subtracts and stores back (lives -= 1)' },
          { label: '*=', detail: 'Scales a value in place (xp *= 2)' },
        ],
        explanation:
          'Once a variable is declared with its type, update it cleanly using score = score + 5; or shorthand score += 5; without repeating int.',
        codeExample: `int points = 10;\npoints += 15;\npoints -= 5;\nSystem.out.println("Updated points: " + points);`,
        watchOut: 'Repeating int points = 25; in the same block causes a duplicate variable compiler error.',
      },
      {
        id: 'java-var-math',
        indexLabel: '01.3',
        title: 'Division & Statement Output',
        coversSummary: 'int / int, 7.0 / 2, ;, println',
        items: [
          { label: 'int / int', detail: 'Drops remainder (7 / 2 gives 3)' },
          { label: '7.0 / 2', detail: 'Decimal literal preserves 3.5' },
          { label: ';', detail: 'Required at the end of every Java line' },
          { label: 'println', detail: 'Prints text or values on a new line' },
        ],
        explanation:
          'Dividing two integers drops any remainder (7 / 2 becomes 3). Convert at least one side to a decimal literal (7.0 / 2) whenever you need fractional accuracy.',
        codeExample: `int whole = 7 / 2;       // 3\ndouble exact = 7.0 / 2;  // 3.5\nSystem.out.println(whole + " vs " + exact);`,
        watchOut: 'Every statement in Java must end with a semicolon (;).',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-java-var-1',
        title: 'Java Data Types & System.out.println',
        creator: 'Bro Code',
        youtubeId: 'xk4_1vDrzzo',
        startSec: 1210,
        endSec: 1620,
        timeRangeLabel: '20:10–27:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Every Java statement ends with a semicolon (;), whole numbers use int, decimals use double, and text uses String in double quotes.',
        microTask: {
          id: 'mt-java-var-1',
          prompt: 'Fix the missing semicolon and print the updated score (25).',
          starterCode: `public class Main {\n  public static void main(String[] args) {\n    int score = 20;\n    score = score + 5\n    System.out.println(score);\n  }\n}`,
          expectedOutput: '25',
          nudge: 'Look closely at line 4 (score = score + 5). What punctuation must end every Java statement?',
        },
      },
    ],
    notes: [
      {
        heading: 'The 4 Beginner Types You Need First',
        explanation:
          'Use int for whole numbers (42), double for decimals (9.5), boolean for true/false flags, and String (capital S!) for text.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    String track = "Java Beginner";\n    int lessons = 6;\n    double hours = 3.5;\n    System.out.println(track + " · " + lessons + " modules · " + hours + " hrs");\n  }\n}`,
        watchOut:
          'String always starts with a capital S in Java, and string values must use double quotes ("..."), not single quotes.',
      },
      {
        heading: 'Updating Variables & Integer Division',
        explanation:
          'You can update an existing variable without repeating its type (score = score + 5; or score += 5;). Dividing two ints drops any remainder (7 / 2 == 3).',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    int points = 10;\n    points += 15;\n    double exact = 7.0 / 2;\n    System.out.println("Points: " + points + " | Half of 7: " + exact);\n  }\n}`,
        watchOut:
          'Use 7.0 / 2 instead of 7 / 2 whenever you need a decimal answer in Java.',
      },
    ],
    starterCode: `public class Main {\n  public static void main(String[] args) {\n    String learner = "Alex";\n    int baseMinutes = 30;\n    int bonus = 15;\n    int total = baseMinutes + bonus;\n    System.out.println(learner + " studied " + total + " minutes today.");\n  }\n}`,
    problems: [
      {
        id: 'prob-java-var-easy',
        language: 'java',
        topicId: 'java-variables',
        title: 'Total Study Minutes',
        difficulty: 'Easy',
        description:
          'Write `public static int totalMinutes(int morning, int evening)` that returns the sum of morning and evening study minutes.',
        examples: [
          { input: 'totalMinutes(25, 35)', output: '60', why: '25 + 35 = 60.' },
          { input: 'totalMinutes(0, 40)', output: '40', why: '0 + 40 = 40.' },
        ],
        starterCode: `public class Main {\n  public static int totalMinutes(int morning, int evening) {\n    // Return the combined study minutes\n    return 0;\n  }\n}`,
        solutionCode: `public class Main {\n  public static int totalMinutes(int morning, int evening) {\n    return morning + evening;\n  }\n}`,
        hints: {
          nudge: 'Add the two int parameters together and return the sum.',
          dryRun: 'morning = 25, evening = 35 -> morning + evening evaluates to 60.',
          pseudocode: 'return morning + evening;',
        },
        tests: [
          { id: 't1', label: 'totalMinutes(25, 35) == 60', fnName: 'totalMinutes', args: [25, 35], expected: 60 },
          { id: 't2', label: 'totalMinutes(0, 40) == 40', fnName: 'totalMinutes', args: [0, 40], expected: 40 },
          { id: 't3', label: 'totalMinutes(15, 15) == 30', fnName: 'totalMinutes', args: [15, 15], expected: 30 },
        ],
      },
      {
        id: 'prob-java-var-medium',
        language: 'java',
        topicId: 'java-variables',
        title: 'Rectangle Perimeter & Area Delta',
        difficulty: 'Medium',
        description:
          'Write `public static int areaMinusPerimeter(int width, int height)` that returns `(width * height) - (2 * (width + height))`.',
        examples: [
          { input: 'areaMinusPerimeter(5, 4)', output: '2', why: 'Area 20 minus perimeter 18 equals 2.' },
        ],
        starterCode: `public class Main {\n  public static int areaMinusPerimeter(int width, int height) {\n    // Compute area and perimeter, then return their difference\n    return 0;\n  }\n}`,
        solutionCode: `public class Main {\n  public static int areaMinusPerimeter(int width, int height) {\n    int area = width * height;\n    int perimeter = 2 * (width + height);\n    return area - perimeter;\n  }\n}`,
        hints: {
          nudge: 'Store area and perimeter in two clear int variables before subtracting.',
          dryRun: 'width=5, height=4 -> area=20, perimeter=18 -> 20 - 18 = 2.',
          pseudocode: 'int area = width * height;\nint perimeter = 2 * (width + height);\nreturn area - perimeter;',
        },
        tests: [
          { id: 't1', label: '5x4 rectangle -> 2', fnName: 'areaMinusPerimeter', args: [5, 4], expected: 2 },
          { id: 't2', label: '4x4 square -> 0', fnName: 'areaMinusPerimeter', args: [4, 4], expected: 0 },
          { id: 't3', label: '2x3 rectangle -> -4', fnName: 'areaMinusPerimeter', args: [2, 3], expected: -4 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-java-lc-2235',
        language: 'java',
        topicId: 'java-variables',
        title: 'Add Two Integers',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/add-two-integers/',
        whyPick: 'Cleanest first Java submission on LeetCode using int parameters.',
      },
      {
        id: 'ext-java-cf-4a',
        language: 'java',
        topicId: 'java-variables',
        title: 'Watermelon (4A)',
        difficulty: 'Easy',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/4/A',
        whyPick: 'Classic starter problem testing even/odd math and edge case n = 2.',
      },
    ],
  },
  {
    id: 'java-conditionals',
    language: 'java',
    indexLabel: '02',
    title: 'Conditionals, Booleans & Guard Clauses',
    estimatedMinutes: 40,
    whyItMatters:
      'Every real Java backend checks permissions, validates input bounds, and branches cleanly using boolean logic and early returns.',
    subTopics: [
      {
        id: 'java-cond-branches',
        indexLabel: '02.1',
        title: 'Conditional Branches',
        coversSummary: 'if, else if, else, >= vs >',
        items: [
          { label: 'if', detail: 'Tests the strictest rule first' },
          { label: 'else if', detail: 'Checks fallback tiers top-down' },
          { label: 'else', detail: 'Default path when prior checks fail' },
          { label: '>= / >', detail: 'Includes vs excludes exact boundary scores' },
        ],
        explanation:
          'Java evaluates if / else if top-down and runs only the first matching block. Place the highest threshold first so values do not get trapped early.',
        codeExample: `int score = 88;\nif (score >= 90) System.out.println("A");\nelse if (score >= 75) System.out.println("B");\nelse System.out.println("Review");`,
        watchOut: 'Using >= vs > decides whether boundary scores like 75 qualify.',
      },
      {
        id: 'java-cond-guards',
        indexLabel: '02.2',
        title: 'Guard Clauses & Early Returns',
        coversSummary: 'range check, early return, ==',
        items: [
          { label: 'range guard', detail: 'Rejects score < 0 || score > 100 upfront' },
          { label: 'early return', detail: 'Exits method right away without deep else' },
          { label: '==', detail: 'Compares primitive ints and booleans' },
        ],
        explanation:
          'Check invalid bounds or edge cases first and return immediately. This removes nested else pyramids and keeps your logic crystal clear.',
        codeExample: `public static String classify(int score) {\n  if (score < 0 || score > 100) return "Invalid";\n  if (score >= 75) return "Pass";\n  return "Retry";\n}\nSystem.out.println(classify(82));`,
        watchOut: 'Writing if (x = 5) instead of if (x == 5) fails compilation in Java.',
      },
      {
        id: 'java-cond-logic',
        indexLabel: '02.3',
        title: 'Logical Operators & Strings',
        coversSummary: '&&, ||, !, .equals()',
        items: [
          { label: '&&', detail: 'True only when both sides hold' },
          { label: '||', detail: 'True if at least one side holds' },
          { label: '!', detail: 'Negates a boolean check' },
          { label: '.equals()', detail: 'Safe String content comparison' },
        ],
        explanation:
          'Combine conditions using && (both must hold) and || (either holds). Compare primitives with ==, but compare Strings with .equals().',
        codeExample: `int age = 19;\nString role = "student";\nif (age >= 18 && role.equals("student")) {\n  System.out.println("Discount unlocked");\n}`,
        watchOut: 'Never compare Strings with == in Java; always write name.equals("Alex").',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-java-cond-1',
        title: 'if, else if, else & Logical Operators',
        creator: 'Bro Code',
        youtubeId: 'xk4_1vDrzzo',
        startSec: 4510,
        endSec: 4930,
        timeRangeLabel: '1:15:10–1:22:10',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Use == for primitives (int, boolean) and .equals() for comparing String values in Java.',
        microTask: {
          id: 'mt-java-cond-1',
          prompt: 'Fix the comparison so score = 75 prints "Pass" (75 or higher passes).',
          starterCode: `public class Main {\n  public static void main(String[] args) {\n    int score = 75;\n    if (score > 75) {\n      System.out.println("Pass");\n    } else {\n      System.out.println("Retry");\n    }\n  }\n}`,
          expectedOutput: 'Pass',
          nudge: 'score > 75 excludes 75 itself. Change > to >=.',
        },
      },
    ],
    notes: [
      {
        heading: 'Early Returns Beat Deep Nesting',
        explanation:
          'Check the highest or invalid condition first and return right away so your method reads cleanly top to bottom.',
        codeExample: `public class Main {\n  public static String grade(int score) {\n    if (score >= 90) return "A";\n    if (score >= 75) return "B";\n    return "C";\n  }\n  public static void main(String[] args) {\n    System.out.println(grade(88));\n  }\n}`,
        watchOut:
          'Writing if (x = 5) instead of if (x == 5) is a syntax error in Java—always double-check ==.',
      },
      {
        heading: 'Combining Conditions with && and ||',
        explanation:
          'Use && (AND) when both rules must hold together, and || (OR) when either rule is enough—such as flagging out-of-range inputs.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    int age = 19;\n    boolean hasId = true;\n    if (age >= 18 && hasId) {\n      System.out.println("Entry approved");\n    }\n  }\n}`,
        watchOut:
          'Never compare Strings with == in Java; always write name.equals("Alex").',
      },
    ],
    starterCode: `public class Main {\n  public static String streakBadge(int days) {\n    if (days >= 30) return "Master";\n    if (days >= 7) return "Consistent";\n    return "Starter";\n  }\n  public static void main(String[] args) {\n    System.out.println(streakBadge(12));\n  }\n}`,
    problems: [
      {
        id: 'prob-java-cond-easy',
        language: 'java',
        topicId: 'java-conditionals',
        title: 'Grade Classifier',
        difficulty: 'Easy',
        description:
          'Write `public static String classifyScore(int score)`: return `"Invalid"` if `score < 0 || score > 100`, `"A"` if `>= 90`, `"B"` if `>= 75`, `"C"` if `>= 50`, else `"Retry"`.',
        examples: [
          { input: 'classifyScore(92)', output: '"A"', why: '92 is >= 90.' },
          { input: 'classifyScore(105)', output: '"Invalid"', why: 'Above 100 is out of range.' },
        ],
        starterCode: `public class Main {\n  public static String classifyScore(int score) {\n    // Add guard clause for invalid scores first\n    return "";\n  }\n}`,
        solutionCode: `public class Main {\n  public static String classifyScore(int score) {\n    if (score < 0 || score > 100) return "Invalid";\n    if (score >= 90) return "A";\n    if (score >= 75) return "B";\n    if (score >= 50) return "C";\n    return "Retry";\n  }\n}`,
        hints: {
          nudge: 'Put the invalid range check (< 0 || > 100) on the very first line.',
          dryRun: 'score = 75 -> skips Invalid & >=90 -> hits >=75 -> returns "B".',
          pseudocode: 'if (score < 0 || score > 100) return "Invalid";\nif (score >= 90) return "A";\nif (score >= 75) return "B";\nif (score >= 50) return "C";\nreturn "Retry";',
        },
        tests: [
          { id: 't1', label: '92 -> A', fnName: 'classifyScore', args: [92], expected: 'A' },
          { id: 't2', label: '75 -> B', fnName: 'classifyScore', args: [75], expected: 'B' },
          { id: 't3', label: '40 -> Retry', fnName: 'classifyScore', args: [40], expected: 'Retry' },
          { id: 't4', label: '105 -> Invalid', fnName: 'classifyScore', args: [105], expected: 'Invalid' },
        ],
      },
      {
        id: 'prob-java-cond-medium',
        language: 'java',
        topicId: 'java-conditionals',
        title: 'Leap Year Validator',
        difficulty: 'Medium',
        description:
          'Write `public static boolean isLeapYear(int year)` returning `true` if `year` is divisible by 400, OR divisible by 4 and not by 100.',
        examples: [
          { input: 'isLeapYear(2024)', output: 'true', why: 'Divisible by 4 and not 100.' },
          { input: 'isLeapYear(1900)', output: 'false', why: 'Divisible by 100 but not 400.' },
        ],
        starterCode: `public class Main {\n  public static boolean isLeapYear(int year) {\n    // Return true if leap year, false otherwise\n    return false;\n  }\n}`,
        solutionCode: `public class Main {\n  public static boolean isLeapYear(int year) {\n    if (year % 400 == 0) return true;\n    if (year % 100 == 0) return false;\n    return year % 4 == 0;\n  }\n}`,
        hints: {
          nudge: 'Check % 400 first, then % 100, then % 4.',
          dryRun: '2000 % 400 == 0 -> true. 1900 % 100 == 0 -> false.',
          pseudocode: 'if (year % 400 == 0) return true;\nif (year % 100 == 0) return false;\nreturn year % 4 == 0;',
        },
        tests: [
          { id: 't1', label: '2024 -> true', fnName: 'isLeapYear', args: [2024], expected: true },
          { id: 't2', label: '1900 -> false', fnName: 'isLeapYear', args: [1900], expected: false },
          { id: 't3', label: '2000 -> true', fnName: 'isLeapYear', args: [2000], expected: true },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-java-lc-412',
        language: 'java',
        topicId: 'java-conditionals',
        title: 'Fizz Buzz',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/fizz-buzz/',
        whyPick: 'Builds clean ordering habits for overlapping boolean conditions.',
      },
      {
        id: 'ext-java-cc-gdturn',
        language: 'java',
        topicId: 'java-conditionals',
        title: 'Good Turn',
        difficulty: 'Easy',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/GDTURN',
        whyPick: 'Quick CodeChef Java warm-up for conditionals.',
      },
    ],
  },
  {
    id: 'java-loops',
    language: 'java',
    indexLabel: '03',
    title: 'Loops, Counters & Accumulators',
    estimatedMinutes: 45,
    whyItMatters:
      'Loops are the heart of DSA and data processing. Mastering start, stop, and step conditions in Java eliminates off-by-one bugs forever.',
    subTopics: [
      {
        id: 'java-loop-for',
        indexLabel: '03.1',
        title: 'Java for Loop Structure',
        coversSummary: 'init, condition, step (i++ / i += 2)',
        items: [
          { label: 'int i = 1', detail: 'Start initializer running once' },
          { label: 'i <= n', detail: 'Stop condition checked before every pass' },
          { label: 'i++ / i+=2', detail: 'Counter update after each pass' },
        ],
        explanation:
          'for (int i = 1; i <= n; i++) initializes once, tests i <= n before every round, and executes i++ after each pass.',
        codeExample: `for (int i = 2; i <= 10; i += 2) {\n  System.out.print(i + " ");\n}`,
        watchOut: 'Moving the counter the wrong way (e.g. i-- when checking i <= 10) creates an infinite loop.',
      },
      {
        id: 'java-loop-acc',
        indexLabel: '03.2',
        title: 'Counters & Accumulators',
        coversSummary: 'int sum = 0, sum += value, count++',
        items: [
          { label: 'sum = 0', detail: 'Declared before the loop begins' },
          { label: 'sum += x', detail: 'Adds each item into running total' },
          { label: 'count++', detail: 'Counts matching passes accurately' },
        ],
        explanation:
          'Declare int sum = 0; before entering the loop so every iteration adds into persistent state instead of resetting on every round.',
        codeExample: `int sum = 0;\nfor (int day = 1; day <= 5; day++) {\n  sum += day * 10;\n}\nSystem.out.println(sum);`,
        watchOut: 'Check <= vs < carefully so the final boundary item is never skipped.',
      },
      {
        id: 'java-loop-while',
        indexLabel: '03.3',
        title: 'while Loops & Halving',
        coversSummary: 'while (n > 1), n /= 2, termination',
        items: [
          { label: 'while (cond)', detail: 'Repeats when step count is unknown' },
          { label: 'n /= 2', detail: 'Shrinks problem size each iteration' },
          { label: 'guard', detail: 'Always progress toward stop condition' },
        ],
        explanation:
          'Choose while when the exact step count is unknown upfront—such as halving a number or peeling digits until num reaches 0.',
        codeExample: `int n = 16, steps = 0;\nwhile (n > 1) {\n  n /= 2;\n  steps++;\n}\nSystem.out.println("Steps: " + steps);`,
        watchOut: 'Ensure the variable checked in while (...) actually moves toward termination each round.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-java-loop-1',
        title: 'Java for Loops & while Loops',
        creator: 'Bro Code',
        youtubeId: 'xk4_1vDrzzo',
        startSec: 5900,
        endSec: 6320,
        timeRangeLabel: '1:38:20–1:45:20',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Declare your accumulator (int sum = 0;) BEFORE the loop, update it inside the body, and check <= vs < carefully.',
        microTask: {
          id: 'mt-java-loop-1',
          prompt: 'Fix the loop condition so it sums 1 through 5 and prints 15.',
          starterCode: `public class Main {\n  public static void main(String[] args) {\n    int sum = 0;\n    for (int i = 1; i < 5; i++) {\n      sum = sum + i;\n    }\n    System.out.println(sum);\n  }\n}`,
          expectedOutput: '15',
          nudge: 'i < 5 stops at 4! Change < to <= to include 5.',
        },
      },
    ],
    notes: [
      {
        heading: 'Three Parts of a Java for Loop',
        explanation:
          'for (int i = 1; i <= n; i++) initializes i once, checks i <= n before every round, and runs i++ at the end of every round.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    int evens = 0;\n    for (int i = 2; i <= 10; i += 2) {\n      evens += i;\n    }\n    System.out.println("Even sum: " + evens);\n  }\n}`,
        watchOut:
          'Make sure your counter moves toward the stop condition—writing i-- when checking i <= 10 creates an infinite loop.',
      },
      {
        heading: 'When to Choose while Over for',
        explanation:
          'Pick a while loop when you do not know the exact step count upfront—like halving a number until it reaches zero.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    int n = 16;\n    int halvings = 0;\n    while (n > 1) {\n      n = n / 2;\n      halvings++;\n    }\n    System.out.println("Halvings: " + halvings);\n  }\n}`,
        watchOut:
          'Always verify the variable in your while condition actually changes inside the loop body.',
      },
    ],
    starterCode: `public class Main {\n  public static void main(String[] args) {\n    int total = 0;\n    for (int day = 1; day <= 5; day++) {\n      total += day * 10;\n    }\n    System.out.println("5-day XP total: " + total);\n  }\n}`,
    problems: [
      {
        id: 'prob-java-loop-easy',
        language: 'java',
        topicId: 'java-loops',
        title: 'Sum From 1 to N',
        difficulty: 'Easy',
        description:
          'Write `public static int sumToN(int n)` that returns `1 + 2 + ... + n` (and returns `0` if `n <= 0`).',
        examples: [
          { input: 'sumToN(5)', output: '15', why: '1+2+3+4+5 = 15.' },
          { input: 'sumToN(0)', output: '0', why: 'Loop never runs when n <= 0.' },
        ],
        starterCode: `public class Main {\n  public static int sumToN(int n) {\n    int sum = 0;\n    // Write your for loop here\n    return sum;\n  }\n}`,
        solutionCode: `public class Main {\n  public static int sumToN(int n) {\n    int sum = 0;\n    for (int i = 1; i <= n; i++) {\n      sum += i;\n    }\n    return sum;\n  }\n}`,
        hints: {
          nudge: 'Loop i from 1 up to and including n (i <= n), adding i into sum.',
          dryRun: 'n=3 -> i=1 (sum=1), i=2 (sum=3), i=3 (sum=6) -> returns 6.',
          pseudocode: 'int sum = 0;\nfor (int i = 1; i <= n; i++) sum += i;\nreturn sum;',
        },
        tests: [
          { id: 't1', label: 'sumToN(5) == 15', fnName: 'sumToN', args: [5], expected: 15 },
          { id: 't2', label: 'sumToN(1) == 1', fnName: 'sumToN', args: [1], expected: 1 },
          { id: 't3', label: 'sumToN(0) == 0', fnName: 'sumToN', args: [0], expected: 0 },
        ],
      },
      {
        id: 'prob-java-loop-hard',
        language: 'java',
        topicId: 'java-loops',
        title: 'Count Divisible Steps',
        difficulty: 'Hard',
        description:
          'Write `public static int stepsToZero(int num)` returning how many steps reduce `num` to `0`: if even, divide by 2; if odd, subtract 1.',
        examples: [
          { input: 'stepsToZero(14)', output: '6', why: '14->7->6->3->2->1->0 takes 6 steps.' },
        ],
        starterCode: `public class Main {\n  public static int stepsToZero(int num) {\n    int steps = 0;\n    // Use a while (num > 0) loop\n    return steps;\n  }\n}`,
        solutionCode: `public class Main {\n  public static int stepsToZero(int num) {\n    int steps = 0;\n    while (num > 0) {\n      if (num % 2 == 0) {\n        num = num / 2;\n      } else {\n        num = num - 1;\n      }\n      steps++;\n    }\n    return steps;\n  }\n}`,
        hints: {
          nudge: 'Use while (num > 0) and increment steps once per iteration.',
          dryRun: 'num=6 -> 3 (1) -> 2 (2) -> 1 (3) -> 0 (4) -> returns 4.',
          pseudocode: 'while (num > 0) {\n  if (num % 2 == 0) num = num / 2;\n  else num = num - 1;\n  steps++;\n}\nreturn steps;',
        },
        tests: [
          { id: 't1', label: 'stepsToZero(14) == 6', fnName: 'stepsToZero', args: [14], expected: 6 },
          { id: 't2', label: 'stepsToZero(8) == 4', fnName: 'stepsToZero', args: [8], expected: 4 },
          { id: 't3', label: 'stepsToZero(0) == 0', fnName: 'stepsToZero', args: [0], expected: 0 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-java-lc-1342',
        language: 'java',
        topicId: 'java-loops',
        title: 'Number of Steps to Reduce a Number to Zero',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/',
        whyPick: 'Directly mirrors the while-loop drill you just mastered.',
      },
    ],
  },
  {
    id: 'java-methods',
    language: 'java',
    indexLabel: '04',
    title: 'Methods, Parameters & Return Types',
    estimatedMinutes: 40,
    whyItMatters:
      'Clean Java engineering breaks big problems into small, testable static methods—each doing one focused job with an explicit return type.',
    subTopics: [
      {
        id: 'java-meth-sig',
        indexLabel: '04.1',
        title: 'Method Signatures & Inputs',
        coversSummary: 'public static, return type, parameters',
        items: [
          { label: 'public static', detail: 'Method callable directly from main()' },
          { label: 'ReturnType', detail: 'int, double, boolean, String, or void' },
          { label: 'Parameters', detail: 'Typed inputs accepted inside ( )' },
        ],
        explanation:
          'Every method declares its return type and typed parameters upfront so Java verifies callers pass compatible values.',
        codeExample: `public static int doublePoints(int solved) {\n  return solved * 20;\n}\nSystem.out.println("Points: " + doublePoints(3));`,
        watchOut: 'Pass arguments in the exact order and type declared in the parameter list.',
      },
      {
        id: 'java-meth-return',
        indexLabel: '04.2',
        title: 'return Values vs void',
        coversSummary: 'return, void, reusable output',
        items: [
          { label: 'return', detail: 'Hands a value back to the caller' },
          { label: 'void', detail: 'Runs an action and returns nothing' },
          { label: 'composition', detail: 'Store or combine returned values in math' },
        ],
        explanation:
          'A void method performs an action and gives nothing back. A typed method returns a value that main() or tests can store and reuse.',
        codeExample: `public static int triple(int x) {\n  return x * 3;\n}\nint out = triple(6) + 2;\nSystem.out.println(out);`,
        watchOut: 'Every branch inside a non-void method must end with a matching return statement.',
      },
      {
        id: 'java-meth-helper',
        indexLabel: '04.3',
        title: 'Focused Helper Methods',
        coversSummary: 'clamp, min bound, max bound',
        items: [
          { label: 'single job', detail: 'One clear responsibility per method' },
          { label: 'min bound', detail: 'if (val < min) return min;' },
          { label: 'max bound', detail: 'if (val > max) return max;' },
        ],
        explanation:
          'Small helper methods like clamp(val, min, max) or square(n) eliminate copy-paste code and make debugging isolated.',
        codeExample: `public static int clamp(int val, int min, int max) {\n  if (val < min) return min;\n  if (val > max) return max;\n  return val;\n}\nSystem.out.println("Clamped: " + clamp(120, 0, 100));`,
        watchOut: 'Keep each helper focused on one clear transformation instead of mixing I/O and math.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-java-meth-1',
        title: 'Writing Reusable Java Methods',
        creator: 'Bro Code',
        youtubeId: 'xk4_1vDrzzo',
        startSec: 9420,
        endSec: 9840,
        timeRangeLabel: '2:37:00–2:44:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'void methods perform an action (like printing); typed methods (int, String, boolean) must return a matching value on every path.',
        microTask: {
          id: 'mt-java-meth-1',
          prompt: 'Fix triple(6) so it returns 18 and prints 18.',
          starterCode: `public class Main {\n  public static int triple(int x) {\n    int result = x * 3;\n    return 0;\n  }\n  public static void main(String[] args) {\n    System.out.println(triple(6));\n  }\n}`,
          expectedOutput: '18',
          nudge: 'Line 4 returns 0 instead of returning result!',
        },
      },
    ],
    notes: [
      {
        heading: 'Method Signature Blueprint',
        explanation:
          'public static <ReturnType> methodName(<Type> param1, <Type> param2) tells both Java and human readers exactly what goes in and what comes out.',
        codeExample: `public class Main {\n  public static int clamp(int val, int min, int max) {\n    if (val < min) return min;\n    if (val > max) return max;\n    return val;\n  }\n  public static void main(String[] args) {\n    System.out.println(clamp(120, 0, 100));\n  }\n}`,
        watchOut:
          'Do not confuse printing inside a method with returning a value—callers cannot do math on a void print!',
      },
      {
        heading: 'Single-Responsibility Helper Methods',
        explanation:
          'Smaller helper methods can be called inside main() or inside other methods—letting you reuse logic cleanly without copy-paste.',
        codeExample: `public class Main {\n  public static int square(int n) {\n    return n * n;\n  }\n  public static int sumOfSquares(int a, int b) {\n    return square(a) + square(b);\n  }\n  public static void main(String[] args) {\n    System.out.println(sumOfSquares(3, 4));\n  }\n}`,
        watchOut:
          'Every non-void branch must end with a return statement matching the declared return type.',
      },
    ],
    starterCode: `public class Main {\n  public static int bonusPoints(int solved, boolean streakActive) {\n    int base = solved * 10;\n    return streakActive ? base + 15 : base;\n  }\n  public static void main(String[] args) {\n    System.out.println(bonusPoints(4, true));\n  }\n}`,
    problems: [
      {
        id: 'prob-java-meth-med',
        language: 'java',
        topicId: 'java-methods',
        title: 'Clamp Value Between Bounds',
        difficulty: 'Medium',
        description:
          'Write `public static int clamp(int value, int min, int max)` keeping `value` inside `[min, max]`.',
        examples: [
          { input: 'clamp(140, 0, 100)', output: '100', why: 'Capped at max 100.' },
          { input: 'clamp(-5, 0, 100)', output: '0', why: 'Raised to min 0.' },
        ],
        starterCode: `public class Main {\n  public static int clamp(int value, int min, int max) {\n    // Return min if below, max if above, else value\n    return value;\n  }\n}`,
        solutionCode: `public class Main {\n  public static int clamp(int value, int min, int max) {\n    if (value < min) return min;\n    if (value > max) return max;\n    return value;\n  }\n}`,
        hints: {
          nudge: 'Check both boundary guards before returning value.',
          dryRun: 'clamp(-5, 0, 100) -> -5 < 0 -> returns 0 immediately.',
          pseudocode: 'if (value < min) return min;\nif (value > max) return max;\nreturn value;',
        },
        tests: [
          { id: 't1', label: 'Above max', fnName: 'clamp', args: [140, 0, 100], expected: 100 },
          { id: 't2', label: 'Below min', fnName: 'clamp', args: [-5, 0, 100], expected: 0 },
          { id: 't3', label: 'Inside bounds', fnName: 'clamp', args: [42, 0, 100], expected: 42 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-java-cf-546a',
        language: 'java',
        topicId: 'java-methods',
        title: 'Soldier and Bananas (546A)',
        difficulty: 'Easy',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/546/A',
        whyPick: 'Great combination of loops and clamping negative values to 0.',
      },
    ],
  },
  {
    id: 'java-arrays',
    language: 'java',
    indexLabel: '05',
    title: 'Arrays, Strings & Linear Scans',
    estimatedMinutes: 50,
    whyItMatters:
      'Arrays are the backbone of Java DSA—every search, sorting algorithm, and interview problem starts with safely traversing an array.',
    subTopics: [
      {
        id: 'java-arr-bounds',
        indexLabel: '05.1',
        title: 'Array Indexing & Bounds',
        coversSummary: 'index 0, .length, length - 1',
        items: [
          { label: 'arr[0]', detail: 'Always points to the first element' },
          { label: '.length', detail: 'Field giving array size (no parentheses)' },
          { label: 'length - 1', detail: 'Highest valid index in any array' },
        ],
        explanation:
          'An array of length N uses indexes 0 through N - 1. Always stop loops at i < arr.length to prevent out-of-bounds crashes.',
        codeExample: `int[] scores = {70, 82, 95};\nint last = scores[scores.length - 1];\nSystem.out.println("Last: " + last);`,
        watchOut: 'Arrays read .length (field), while Strings call .length() (method).',
      },
      {
        id: 'java-arr-loops',
        indexLabel: '05.2',
        title: 'Index Loop vs for-each',
        coversSummary: 'for (int s : arr), for (i = 0...)',
        items: [
          { label: 'for-each', detail: 'Clean read-only scan over values' },
          { label: 'index loop', detail: 'Use when index i position is needed' },
          { label: 'String.length()', detail: 'Method with () for String length' },
        ],
        explanation:
          'Use for (int s : scores) when you only inspect values; use for (int i = 0; i < arr.length; i++) when index position matters.',
        codeExample: `int[] scores = {64, 82, 91};\nint passed = 0;\nfor (int s : scores) {\n  if (s >= 70) passed++;\n}\nSystem.out.println("Passed: " + passed);`,
        watchOut: 'Enhanced for-each gives you a copy of the value—it cannot overwrite array slots.',
      },
      {
        id: 'java-arr-max',
        indexLabel: '05.3',
        title: 'Linear Scan & Max Tracker',
        coversSummary: 'best = nums[0], negative arrays',
        items: [
          { label: 'nums[0]', detail: 'Safe starting value for min or max' },
          { label: 'i = 1', detail: 'Compare remaining slots against best' },
          { label: 'negatives', detail: 'Avoids failing on all-negative inputs' },
        ],
        explanation:
          'Never initialize a max/min tracker to 0 because all-negative arrays would wrongly return 0. Start at nums[0] and scan from index 1.',
        codeExample: `int[] nums = {-12, -3, -20};\nint best = nums[0];\nfor (int i = 1; i < nums.length; i++) {\n  if (nums[i] > best) best = nums[i];\n}\nSystem.out.println("Max: " + best);`,
        watchOut: 'Verify the array is non-empty before reading nums[0].',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-java-arr-1',
        title: 'Java Arrays & Enhanced for-each Loops',
        creator: 'Bro Code',
        youtubeId: 'xk4_1vDrzzo',
        startSec: 7020,
        endSec: 7440,
        timeRangeLabel: '1:57:00–2:04:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Arrays start at index 0 and end at arr.length - 1. Initialize max/min trackers with arr[0], never 0.',
        microTask: {
          id: 'mt-java-arr-1',
          prompt: 'Fix the index so it prints the last element (95) instead of crashing or printing undefined.',
          starterCode: `public class Main {\n  public static void main(String[] args) {\n    int[] scores = {70, 82, 95};\n    System.out.println(scores[scores.length]);\n  }\n}`,
          expectedOutput: '95',
          nudge: 'With 3 elements, valid indexes are 0, 1, 2. Use scores.length - 1.',
        },
      },
    ],
    notes: [
      {
        heading: 'Safe Max-Finder Pattern',
        explanation:
          'Starting best = nums[0] guarantees your scan still works even when every number in the array is negative.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    int[] nums = {12, 48, 19, 31};\n    int best = nums[0];\n    for (int n : nums) {\n      if (n > best) best = n;\n    }\n    System.out.println("Max: " + best);\n  }\n}`,
        watchOut:
          'Remember: arrays use .length (no parentheses), while Strings use .length() (with parentheses).',
      },
      {
        heading: 'Index Loop vs Enhanced for-each Loop',
        explanation:
          'Use "for (int x : arr)" when you only read values, and "for (int i = 0; i < arr.length; i++)" whenever you need the index i.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    String[] topics = {"Variables", "Loops", "Arrays"};\n    for (int i = 0; i < topics.length; i++) {\n      System.out.println((i + 1) + ". " + topics[i]);\n    }\n  }\n}`,
        watchOut:
          'Never touch arr[arr.length]—the highest valid index is always arr.length - 1.',
      },
    ],
    starterCode: `public class Main {\n  public static void main(String[] args) {\n    int[] scores = {64, 88, 91, 73, 55};\n    int passed = 0;\n    for (int s : scores) {\n      if (s >= 70) passed++;\n    }\n    System.out.println("Passing scores: " + passed);\n  }\n}`,
    problems: [
      {
        id: 'prob-java-arr-med',
        language: 'java',
        topicId: 'java-arrays',
        title: 'Maximum Value in Array',
        difficulty: 'Medium',
        description:
          'Write `public static int maxInArray(int[] nums)` returning the largest integer in a non-empty array (including all-negative arrays).',
        examples: [
          { input: 'maxInArray([10, 42, 7])', output: '42', why: '42 is the largest value.' },
          { input: 'maxInArray([-12, -3, -20])', output: '-3', why: 'Handles negative numbers cleanly.' },
        ],
        starterCode: `public class Main {\n  public static int maxInArray(int[] nums) {\n    // Initialize with nums[0] and scan\n    return 0;\n  }\n}`,
        solutionCode: `public class Main {\n  public static int maxInArray(int[] nums) {\n    int best = nums[0];\n    for (int i = 1; i < nums.length; i++) {\n      if (nums[i] > best) {\n        best = nums[i];\n      }\n    }\n    return best;\n  }\n}`,
        hints: {
          nudge: 'Set int best = nums[0]; before your loop, NOT 0.',
          dryRun: 'nums = [-12, -3, -20] -> best starts at -12 -> -3 > -12 -> best = -3.',
          pseudocode: 'int best = nums[0];\nfor (int i = 1; i < nums.length; i++) if (nums[i] > best) best = nums[i];\nreturn best;',
        },
        tests: [
          { id: 't1', label: 'Positive array', fnName: 'maxInArray', args: [[10, 42, 7]], expected: 42 },
          { id: 't2', label: 'All negative array', fnName: 'maxInArray', args: [[-12, -3, -20]], expected: -3 },
          { id: 't3', label: 'Single item', fnName: 'maxInArray', args: [[9]], expected: 9 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-java-lc-1',
        language: 'java',
        topicId: 'java-arrays',
        title: 'Two Sum',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/two-sum/',
        whyPick: 'Essential Java array milestone—solve first with nested loops, then optimize later.',
      },
    ],
  },
  {
    id: 'java-capstone',
    language: 'java',
    indexLabel: '06',
    title: 'Capstone Mini-Build: Student Score Analyzer',
    isCapstone: true,
    estimatedMinutes: 55,
    whyItMatters:
      'Connecting variables, conditionals, loops, methods, and arrays inside one working analyzer bridges the gap between syntax exercises and real engineering.',
    subTopics: [
      {
        id: 'java-cap-guard',
        indexLabel: '06.1',
        title: 'Empty Array Guard',
        coversSummary: 'length == 0, return 0, safe exit',
        items: [
          { label: 'length == 0', detail: 'Detects empty input before any math' },
          { label: 'return 0', detail: 'Prevents divide-by-zero exceptions' },
        ],
        explanation:
          'Check if (scores.length == 0) return 0; on the very first line of any summary method before running loops or dividing.',
        codeExample: `public static int safeCount(int[] scores) {\n  if (scores.length == 0) return 0;\n  return scores.length;\n}\nint[] empty = {};\nSystem.out.println("Empty guard: " + safeCount(empty));`,
        watchOut: 'Dividing by scores.length when empty crashes with ArithmeticException.',
      },
      {
        id: 'java-cap-filter',
        indexLabel: '06.2',
        title: 'Cutoff Filter & Counter',
        coversSummary: 'for-each, s >= cutoff, passed++',
        items: [
          { label: 's >= cutoff', detail: 'Includes exact threshold scores' },
          { label: 'passed++', detail: 'Tallies qualifying students in one scan' },
        ],
        explanation:
          'Loop once over scores, increment passed whenever s >= cutoff, and return the count cleanly to the caller.',
        codeExample: `int[] scores = {50, 75, 90, 60};\nint cutoff = 60, passed = 0;\nfor (int s : scores) {\n  if (s >= cutoff) passed++;\n}\nSystem.out.println("Passed: " + passed);`,
        watchOut: 'Use >= cutoff instead of > cutoff so exact threshold scores pass.',
      },
      {
        id: 'java-cap-round',
        indexLabel: '06.3',
        title: 'Percentage & Rounding',
        coversSummary: '100.0, Math.round(), (int) cast',
        items: [
          { label: '100.0', detail: 'Forces floating-point math before division' },
          { label: 'Math.round', detail: 'Rounds percentage to nearest integer' },
          { label: '(int)', detail: 'Converts long result cleanly to int' },
        ],
        explanation:
          'Multiply passed by 100.0 (a double) before dividing by scores.length, then cast Math.round(...) to int for accurate percentages.',
        codeExample: `int passed = 3, total = 4;\nint pct = (int) Math.round((passed * 100.0) / total);\nSystem.out.println("Rate: " + pct + "%");`,
        watchOut: '(3 / 4) * 100 evaluates to 0 in integer arithmetic!',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-java-cap-1',
        title: 'Combining Methods & Loops Into Mini-Projects',
        creator: 'Bro Code',
        youtubeId: 'xk4_1vDrzzo',
        startSec: 10200,
        endSec: 10620,
        timeRangeLabel: '2:50:00–2:57:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Split a project into small helper methods (count passing, compute average, format summary) so each piece is easy to test.',
        microTask: {
          id: 'mt-java-cap-1',
          prompt: 'Fix the count condition so scores >= 60 are counted (prints 3).',
          starterCode: `public class Main {\n  public static void main(String[] args) {\n    int[] scores = {45, 60, 78, 92};\n    int count = 0;\n    for (int s : scores) {\n      if (s > 80) count++;\n    }\n    System.out.println(count);\n  }\n}`,
          expectedOutput: '3',
          nudge: 'Change s > 80 to s >= 60 so 60, 78, and 92 all count.',
        },
      },
    ],
    notes: [
      {
        heading: 'Capstone Architecture',
        explanation:
          'Your analyzer guards against empty arrays first, sums all scores in a single pass, counts passing students, and returns a clean formatted summary.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    int[] scores = {80, 90, 70};\n    int sum = 0;\n    for (int s : scores) sum += s;\n    int avg = sum / scores.length;\n    System.out.println("Average: " + avg);\n  }\n}`,
        watchOut:
          'Always check if (scores.length == 0) before dividing by scores.length so you never divide by zero.',
      },
      {
        heading: 'Rounding Percentages Accurately',
        explanation:
          'Multiply by 100.0 (a double) before dividing by scores.length, otherwise Java integer division truncates smaller ratios straight to 0.',
        codeExample: `public class Main {\n  public static void main(String[] args) {\n    int passed = 3;\n    int total = 4;\n    int pct = (int) Math.round((passed * 100.0) / total);\n    System.out.println("Pass rate: " + pct + "%");\n  }\n}`,
        watchOut:
          'Writing (3 / 4) * 100 evaluates to 0 because 3 / 4 is 0 in Java integer math!',
      },
    ],
    starterCode: `public class Main {\n  public static int countPassing(int[] scores, int cutoff) {\n    int count = 0;\n    for (int s : scores) {\n      if (s >= cutoff) count++;\n    }\n    return count;\n  }\n  public static void main(String[] args) {\n    int[] batch = {55, 72, 88, 94, 61};\n    System.out.println("Passed (>=70): " + countPassing(batch, 70));\n  }\n}`,
    problems: [
      {
        id: 'prob-java-capstone',
        language: 'java',
        topicId: 'java-capstone',
        title: 'Capstone: Build passingRatePercent(int[] scores, int cutoff)',
        difficulty: 'Hard',
        description:
          'Write `public static int passingRatePercent(int[] scores, int cutoff)` that returns the integer percentage (`Math.round((passed * 100.0) / scores.length)`) of scores `>= cutoff`. Return `0` if `scores.length == 0`.',
        examples: [
          { input: 'passingRatePercent([50, 75, 90, 60], 60)', output: '75', why: '3 of 4 scores >= 60 -> 75%.' },
          { input: 'passingRatePercent([], 60)', output: '0', why: 'Empty array guard returns 0.' },
        ],
        starterCode: `public class Main {\n  public static int passingRatePercent(int[] scores, int cutoff) {\n    // Guard empty array, count passing, return rounded percentage\n    return 0;\n  }\n}`,
        solutionCode: `public class Main {\n  public static int passingRatePercent(int[] scores, int cutoff) {\n    if (scores.length == 0) return 0;\n    int passed = 0;\n    for (int s : scores) {\n      if (s >= cutoff) passed++;\n    }\n    return (int) Math.round((passed * 100.0) / scores.length);\n  }\n}`,
        hints: {
          nudge: 'Handle scores.length == 0 first, then count how many scores satisfy s >= cutoff.',
          dryRun: '[50, 75, 90, 60], cutoff=60 -> passed=3, length=4 -> (3 * 100.0) / 4 = 75.0 -> 75.',
          pseudocode: 'if (scores.length == 0) return 0;\nint passed = 0;\nfor (int s : scores) if (s >= cutoff) passed++;\nreturn (int) Math.round((passed * 100.0) / scores.length);',
        },
        tests: [
          { id: 't1', label: '3 of 4 passing -> 75', fnName: 'passingRatePercent', args: [[50, 75, 90, 60], 60], expected: 75 },
          { id: 't2', label: 'All passing -> 100', fnName: 'passingRatePercent', args: [[80, 95], 70], expected: 100 },
          { id: 't3', label: 'Empty array guard -> 0', fnName: 'passingRatePercent', args: [[], 60], expected: 0 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-java-lc-1480',
        language: 'java',
        topicId: 'java-capstone',
        title: 'Running Sum of 1d Array',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/running-sum-of-1d-array/',
        whyPick: 'Cumulative totals are used in every analytics dashboard and report.',
      },
    ],
  },
];

// ============================================================================
// PYTHON BEGINNER TRACK (6 FULL MODULES)
// ============================================================================

const PYTHON_MODULES: BeginnerModule[] = [
  {
    id: 'py-variables',
    language: 'python',
    indexLabel: '01',
    title: 'Variables, Types & f-Strings',
    estimatedMinutes: 30,
    whyItMatters:
      'Python lets you focus on pure logic from line one—no boilerplate classes or semicolons. Mastering clean variables and f-strings makes every script readable.',
    subTopics: [
      {
        id: 'py-var-snake',
        indexLabel: '01.1',
        title: 'Python Variables & Types',
        coversSummary: 'int, float, bool, str',
        items: [
          { label: 'int', detail: 'Whole numbers like 30 or 0' },
          { label: 'float', detail: 'Decimal numbers like 3.5' },
          { label: 'bool', detail: 'Capitalized True or False values' },
          { label: 'str', detail: 'Text in quotes, named in snake_case' },
        ],
        explanation:
          'Python infers variable types automatically and encourages lowercase snake_case identifiers such as daily_goal and study_minutes.',
        codeExample: `learner = "Maya"\ndaily_goal = 30\ncompleted = 20\nprint(daily_goal - completed)`,
        watchOut: 'Python is case-sensitive: Score and score are separate variables.',
      },
      {
        id: 'py-var-cast',
        indexLabel: '01.2',
        title: 'Type Casting Functions',
        coversSummary: 'int(), float(), str()',
        items: [
          { label: 'int()', detail: 'Converts numeric text "15" into 15' },
          { label: 'float()', detail: 'Converts "9.5" into a decimal number' },
          { label: 'str()', detail: 'Converts numbers back to text' },
        ],
        explanation:
          'Text values cannot be added directly to integers without raising TypeError. Wrap text numbers in int(...) or float(...) first.',
        codeExample: `base = 30\nraw_bonus = "15"\ntotal = base + int(raw_bonus)\nprint(total)  # 45`,
        watchOut: 'Never add an int and a string directly; cast one side explicitly.',
      },
      {
        id: 'py-var-fstr',
        indexLabel: '01.3',
        title: 'Formatted f-Strings',
        coversSummary: 'f"...", {variable}, {expr}',
        items: [
          { label: 'f"..."', detail: 'Leading f enables inline interpolation' },
          { label: '{var}', detail: 'Inserts a variable value cleanly' },
          { label: '{a - b}', detail: 'Evaluates inline math inside braces' },
        ],
        explanation:
          'Prefix a string literal with f to inject variables and inline math directly inside curly braces { } without string concatenation.',
        codeExample: `chapters = 6\ndone = 2\nprint(f"Done {done}/{chapters} ({chapters - done} left)")`,
        watchOut: 'Forgetting the leading f prints literal {done} instead of its value.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-py-var-1',
        title: 'Python Variables, Numbers & f-Strings',
        creator: 'Programming with Mosh',
        youtubeId: '_uQrJ0TkZlc',
        startSec: 780,
        endSec: 1210,
        timeRangeLabel: '13:00–20:10',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Variables in Python do not need type keywords; convert text numbers with int("25") before doing math, and use f"Score: {score}" to print cleanly.',
        microTask: {
          id: 'mt-py-var-1',
          prompt: 'Convert raw_bonus to an int so total prints 35 (not an error or "305").',
          starterCode: `base = 30\nraw_bonus = "5"\ntotal = base + int(raw_bonus)\nprint(total)`,
          expectedOutput: '35',
          nudge: 'Run the code and see how int("5") safely converts text into a number before adding!',
        },
      },
    ],
    notes: [
      {
        heading: 'Clean Variable Names & Type Conversion',
        explanation:
          'Python convention uses snake_case (daily_minutes, user_name). Whenever numeric data arrives as text, wrap it with int(...) or float(...) before adding.',
        codeExample: `learner = "Maya"\nminutes = 25\nminutes += 15\nprint(f"{learner} studied {minutes} mins today")`,
        watchOut:
          'Python is case-sensitive: Score and score are two completely different variables.',
      },
      {
        heading: 'Clean f-String Formatting',
        explanation:
          'Place an f right before the opening quote so you can embed variables or quick expressions inside curly braces { } without clunky + str(...) chains.',
        codeExample: `chapters = 6\ndone = 2\nprint(f"Completed {done}/{chapters} chapters — {chapters - done} left")`,
        watchOut:
          'Forgetting the leading f prints literal {done} instead of its value.',
      },
    ],
    starterCode: `# Zero setup — edit and click Run Code\nlearner = "Maya"\ndaily_goal = 30\ncompleted = 20\nremaining = daily_goal - completed\nprint(f"{learner} has {remaining} minutes left today.")`,
    problems: [
      {
        id: 'prob-py-var-easy',
        language: 'python',
        topicId: 'py-variables',
        title: 'Total Study Minutes',
        difficulty: 'Easy',
        description:
          'Write `def total_minutes(base_text, bonus):` where `base_text` is a numeric string like `"30"` and `bonus` is an int like `15`. Return their numeric sum.',
        examples: [
          { input: 'total_minutes("30", 15)', output: '45', why: 'int("30") + 15 equals 45.' },
        ],
        starterCode: `def total_minutes(base_text, bonus):\n    # Convert base_text with int() and add bonus\n    return 0`,
        solutionCode: `def total_minutes(base_text, bonus):\n    return int(base_text) + bonus`,
        hints: {
          nudge: 'Use int(base_text) to convert the string into a whole number.',
          dryRun: 'base_text="30", bonus=15 -> int("30") is 30 -> 30 + 15 returns 45.',
          pseudocode: 'return int(base_text) + bonus',
        },
        tests: [
          { id: 't1', label: 'total_minutes("30", 15) == 45', fnName: 'total_minutes', args: ['30', 15], expected: 45 },
          { id: 't2', label: 'total_minutes("0", 20) == 20', fnName: 'total_minutes', args: ['0', 20], expected: 20 },
        ],
      },
      {
        id: 'prob-py-var-medium',
        language: 'python',
        topicId: 'py-variables',
        title: 'Format Study Badge',
        difficulty: 'Medium',
        description:
          'Write `def format_badge(name, count):` returning `f"{name}: 1 topic"` when `count == 1`, and `f"{name}: {count} topics"` otherwise.',
        examples: [
          { input: 'format_badge("Sam", 1)', output: '"Sam: 1 topic"', why: 'Singular when count is 1.' },
          { input: 'format_badge("Sam", 4)', output: '"Sam: 4 topics"', why: 'Plural otherwise.' },
        ],
        starterCode: `def format_badge(name, count):\n    # Return singular or plural f-string\n    return ""`,
        solutionCode: `def format_badge(name, count):\n    if count == 1:\n        return f"{name}: 1 topic"\n    return f"{name}: {count} topics"`,
        hints: {
          nudge: 'Check if count == 1 first using an if statement.',
          dryRun: 'count=0 -> "Sam: 0 topics". count=1 -> "Sam: 1 topic".',
          pseudocode: 'if count == 1:\n    return f"{name}: 1 topic"\nreturn f"{name}: {count} topics"',
        },
        tests: [
          { id: 't1', label: 'Singular (1)', fnName: 'format_badge', args: ['Sam', 1], expected: 'Sam: 1 topic' },
          { id: 't2', label: 'Plural (4)', fnName: 'format_badge', args: ['Sam', 4], expected: 'Sam: 4 topics' },
          { id: 't3', label: 'Zero (0)', fnName: 'format_badge', args: ['Sam', 0], expected: 'Sam: 0 topics' },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-py-lc-2235',
        language: 'python',
        topicId: 'py-variables',
        title: 'Add Two Integers',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/add-two-integers/',
        whyPick: 'Fastest Python 3 warm-up on LeetCode.',
      },
      {
        id: 'ext-py-cf-4a',
        language: 'python',
        topicId: 'py-variables',
        title: 'Watermelon (4A)',
        difficulty: 'Easy',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/4/A',
        whyPick: 'Great test of modulo (%) and edge case n = 2.',
      },
    ],
  },
  {
    id: 'py-conditionals',
    language: 'python',
    indexLabel: '02',
    title: 'Conditionals, Indentation & Guard Logic',
    estimatedMinutes: 35,
    whyItMatters:
      'Python uses colons (:) and clean indentation instead of curly braces—teaching you readable, structured decision trees right away.',
    subTopics: [
      {
        id: 'py-cond-indent',
        indexLabel: '02.1',
        title: 'Colons & Indentation',
        coversSummary: 'colon (:), 4 spaces, block scope',
        items: [
          { label: ':', detail: 'Required after every if, elif, or else' },
          { label: '4 spaces', detail: 'Defines lines belonging inside a block' },
        ],
        explanation:
          'Every if, elif, and else header ends with a colon (:), and every statement inside that branch shares the same 4-space indentation.',
        codeExample: `streak = 7\nif streak >= 7:\n    print("Consistent")\nelse:\n    print("Building")`,
        watchOut: 'Missing a colon at the end of if/elif triggers an immediate SyntaxError.',
      },
      {
        id: 'py-cond-elif',
        indexLabel: '02.2',
        title: 'Branch Ordering with elif',
        coversSummary: 'if, elif, else, True / False',
        items: [
          { label: 'if', detail: 'Evaluates top-most condition first' },
          { label: 'elif', detail: 'Stops checking once one branch matches' },
          { label: 'else', detail: 'Runs when no earlier branch matched' },
          { label: 'True/False', detail: 'Always capitalized in Python' },
        ],
        explanation:
          'Using elif stops checking as soon as one condition matches. Order strictest thresholds (>= 30 before >= 7) at the top.',
        codeExample: `days = 14\nif days >= 30:\n    tier = "Unstoppable"\nelif days >= 7:\n    tier = "Consistent"\nelse:\n    tier = "Starting"\nprint(tier)`,
        watchOut: 'Remember True and False always begin with uppercase letters in Python.',
      },
      {
        id: 'py-cond-logic',
        indexLabel: '02.3',
        title: 'Logical Keywords',
        coversSummary: 'and, or, not',
        items: [
          { label: 'and', detail: 'Both conditions must be True' },
          { label: 'or', detail: 'Either condition can be True' },
          { label: 'not', detail: 'Flips a boolean condition' },
        ],
        explanation:
          'Combine boolean checks with English keywords and, or, and not—making compound conditions like leap-year rules easy to verify.',
        codeExample: `year = 2024\nif year % 400 == 0 or (year % 4 == 0 and year % 100 != 0):\n    print(f"{year}: Leap year")`,
        watchOut: 'Never mix tabs and spaces in indentation within the same Python file.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-py-cond-1',
        title: 'if / elif / else & Logical and / or',
        creator: 'Programming with Mosh',
        youtubeId: '_uQrJ0TkZlc',
        startSec: 3480,
        endSec: 3900,
        timeRangeLabel: '58:00–1:05:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Every if, elif, and else ends with a colon (:), and the lines inside must be indented consistently.',
        microTask: {
          id: 'mt-py-cond-1',
          prompt: 'Fix the missing colon so streak = 7 prints "Consistent".',
          starterCode: `streak = 7\nif streak >= 7\n    print("Consistent")\nelse:\n    print("Building")`,
          expectedOutput: 'Consistent',
          nudge: 'Look at the end of line 2 (if streak >= 7). Python requires a colon ":" there.',
        },
      },
    ],
    notes: [
      {
        heading: 'Readable English Keywords (and, or, not)',
        explanation:
          'Python replaces &&, ||, and ! with plain English words: and, or, not. Always check the strictest threshold first.',
        codeExample: `def tier(days):\n    if days >= 30:\n        return "Unstoppable"\n    if days >= 7:\n        return "Consistent"\n    return "Starting"\n\nprint(tier(14))`,
        watchOut:
          'Never mix tabs and spaces in Python indentation—stick to 4 spaces per indent level.',
      },
      {
        heading: 'if vs elif Ordering',
        explanation:
          'Using elif stops checking as soon as one branch matches. If you use separate if statements instead of elif, multiple blocks can run unexpectedly.',
        codeExample: `score = 88\nif score >= 90:\n    print("A")\nelif score >= 75:\n    print("B")\nelse:\n    print("Review")`,
        watchOut:
          'Remember True and False always start with capital letters in Python.',
      },
    ],
    starterCode: `def classify_temp(c):\n    if c >= 30:\n        return "Hot"\n    if c >= 18:\n        return "Comfortable"\n    return "Cool"\n\nprint(classify_temp(24))`,
    problems: [
      {
        id: 'prob-py-cond-easy',
        language: 'python',
        topicId: 'py-conditionals',
        title: 'Streak Tier Classifier',
        difficulty: 'Easy',
        description:
          'Write `def streak_tier(days):` returning `"Unstoppable"` if `days >= 30`, `"Consistent"` if `days >= 7`, `"Starting"` if `days >= 1`, else `"Paused"`.',
        examples: [
          { input: 'streak_tier(30)', output: '"Unstoppable"', why: 'Meets >= 30 threshold.' },
          { input: 'streak_tier(0)', output: '"Paused"', why: 'Zero days means paused.' },
        ],
        starterCode: `def streak_tier(days):\n    # Return tier label based on days\n    return ""`,
        solutionCode: `def streak_tier(days):\n    if days >= 30:\n        return "Unstoppable"\n    if days >= 7:\n        return "Consistent"\n    if days >= 1:\n        return "Starting"\n    return "Paused"`,
        hints: {
          nudge: 'Check >= 30 first so high streaks do not get caught by >= 7.',
          dryRun: 'days=7 -> fails >=30 -> matches >=7 -> returns "Consistent".',
          pseudocode: 'if days >= 30: return "Unstoppable"\nif days >= 7: return "Consistent"\nif days >= 1: return "Starting"\nreturn "Paused"',
        },
        tests: [
          { id: 't1', label: '30 -> Unstoppable', fnName: 'streak_tier', args: [30], expected: 'Unstoppable' },
          { id: 't2', label: '7 -> Consistent', fnName: 'streak_tier', args: [7], expected: 'Consistent' },
          { id: 't3', label: '2 -> Starting', fnName: 'streak_tier', args: [2], expected: 'Starting' },
          { id: 't4', label: '0 -> Paused', fnName: 'streak_tier', args: [0], expected: 'Paused' },
        ],
      },
      {
        id: 'prob-py-cond-med',
        language: 'python',
        topicId: 'py-conditionals',
        title: 'Leap Year Checker',
        difficulty: 'Medium',
        description:
          'Write `def is_leap_year(year):` returning `True` for leap years (divisible by 400, or divisible by 4 and not 100), else `False`.',
        examples: [
          { input: 'is_leap_year(2024)', output: 'True', why: 'Divisible by 4 and not 100.' },
          { input: 'is_leap_year(1900)', output: 'False', why: 'Century year not divisible by 400.' },
        ],
        starterCode: `def is_leap_year(year):\n    # Return True or False\n    return False`,
        solutionCode: `def is_leap_year(year):\n    if year % 400 == 0:\n        return True\n    if year % 100 == 0:\n        return False\n    return year % 4 == 0`,
        hints: {
          nudge: 'Handle % 400 == 0 first, then % 100 == 0, then % 4 == 0.',
          dryRun: '1900 % 400 != 0 -> 1900 % 100 == 0 -> returns False.',
          pseudocode: 'if year % 400 == 0: return True\nif year % 100 == 0: return False\nreturn year % 4 == 0',
        },
        tests: [
          { id: 't1', label: '2024 -> True', fnName: 'is_leap_year', args: [2024], expected: true },
          { id: 't2', label: '1900 -> False', fnName: 'is_leap_year', args: [1900], expected: false },
          { id: 't3', label: '2000 -> True', fnName: 'is_leap_year', args: [2000], expected: true },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-py-lc-412',
        language: 'python',
        topicId: 'py-conditionals',
        title: 'Fizz Buzz',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/fizz-buzz/',
        whyPick: 'Sharpens elif ordering in Python.',
      },
    ],
  },
  {
    id: 'py-loops',
    language: 'python',
    indexLabel: '03',
    title: 'Loops, range() & Accumulators',
    estimatedMinutes: 40,
    whyItMatters:
      'Understanding range(1, n + 1) and while loops lets you automate repetitive calculations and solve core interview patterns in just a few lines.',
    subTopics: [
      {
        id: 'py-loop-range',
        indexLabel: '03.1',
        title: 'for Loops & range()',
        coversSummary: 'range(stop), range(start, stop)',
        items: [
          { label: 'start', detail: 'First number generated (defaults to 0)' },
          { label: 'stop', detail: 'Stops one step BEFORE this number' },
          { label: 'n + 1', detail: 'Required to include n itself' },
        ],
        explanation:
          'range(start, stop) includes start and stops one step before stop. Use range(1, n + 1) whenever n itself must be included.',
        codeExample: `total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)  # 15`,
        watchOut: 'range(1, 5) produces 1, 2, 3, 4—stopping right before 5.',
      },
      {
        id: 'py-loop-step',
        indexLabel: '03.2',
        title: 'Stepping & Accumulation',
        coversSummary: 'step argument, total = 0, total += n',
        items: [
          { label: 'step', detail: 'Third range argument (range(2, 11, 2))' },
          { label: 'total = 0', detail: 'Set accumulator outside the loop' },
        ],
        explanation:
          'Pair a loop with a conditional guard or range step argument (range(2, 11, 2)) to accumulate only numbers matching your rule.',
        codeExample: `evens = 0\nfor n in range(2, 11, 2):\n    evens += n\nprint(evens)`,
        watchOut: 'Initialize accumulators like total = 0 above the loop, never inside it.',
      },
      {
        id: 'py-loop-digits',
        indexLabel: '03.3',
        title: 'while Loops & Digit Math',
        coversSummary: 'while num > 0, % 10, // 10',
        items: [
          { label: '% 10', detail: 'Reads the rightmost digit of an integer' },
          { label: '// 10', detail: 'Drops the last digit with floor division' },
          { label: 'while', detail: 'Runs until num reaches 0' },
        ],
        explanation:
          'In a while num > 0 loop, num % 10 reads the rightmost digit and num //= 10 removes it using exact integer floor division.',
        codeExample: `num = 472\nwhile num > 0:\n    print(num % 10)\n    num //= 10`,
        watchOut: 'Single / yields a float (47.2), whereas // performs integer division (47).',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-py-loop-1',
        title: 'for Loops with range() & while Loops',
        creator: 'Programming with Mosh',
        youtubeId: '_uQrJ0TkZlc',
        startSec: 4860,
        endSec: 5280,
        timeRangeLabel: '1:21:00–1:28:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'range(1, 6) stops right before 6 (giving 1, 2, 3, 4, 5). Use range(1, n + 1) whenever you want n included.',
        microTask: {
          id: 'mt-py-loop-1',
          prompt: 'Fix range(1, 5) so it includes 5 and prints 15.',
          starterCode: `total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)`,
          expectedOutput: '15',
          nudge: 'range(1, 5) stops at 4! Change 5 to 6 so 5 is included.',
        },
      },
    ],
    notes: [
      {
        heading: 'The Half-Open Rule of range()',
        explanation:
          'range(start, stop) includes start and stops one step BEFORE stop. That is why range(0, 5) produces exactly 5 numbers: 0, 1, 2, 3, 4.',
        codeExample: `even_sum = 0\nfor n in range(2, 11, 2):\n    even_sum += n\nprint("Evens:", even_sum)`,
        watchOut:
          'Do not forget the third step argument in range(2, 11, 2) when skipping by 2s.',
      },
      {
        heading: 'Peeling Digits With % 10 and // 10',
        explanation:
          'Integer floor division (// 10) removes the last digit of a number, while modulo (% 10) reads the last digit—essential for digit-reversal problems.',
        codeExample: `num = 472\nwhile num > 0:\n    print("Last digit:", num % 10)\n    num //= 10`,
        watchOut:
          'Single / gives a float (47.2), whereas // gives an exact integer (47).',
      },
    ],
    starterCode: `# Sum multiples of 3 from 1 to 15\ntotal = 0\nfor n in range(1, 16):\n    if n % 3 == 0:\n        total += n\nprint("Sum of multiples of 3:", total)`,
    problems: [
      {
        id: 'prob-py-loop-easy',
        language: 'python',
        topicId: 'py-loops',
        title: 'Sum Up To N',
        difficulty: 'Easy',
        description:
          'Write `def sum_to_n(n):` returning `1 + 2 + ... + n` (or `0` when `n <= 0`).',
        examples: [
          { input: 'sum_to_n(5)', output: '15', why: '1 + 2 + 3 + 4 + 5 = 15.' },
        ],
        starterCode: `def sum_to_n(n):\n    total = 0\n    # Loop from 1 to n inclusive\n    return total`,
        solutionCode: `def sum_to_n(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total`,
        hints: {
          nudge: 'Use range(1, n + 1) so n itself is included.',
          dryRun: 'n=3 -> i=1 (1), i=2 (3), i=3 (6) -> returns 6.',
          pseudocode: 'total = 0\nfor i in range(1, n + 1):\n    total += i\nreturn total',
        },
        tests: [
          { id: 't1', label: 'sum_to_n(5) == 15', fnName: 'sum_to_n', args: [5], expected: 15 },
          { id: 't2', label: 'sum_to_n(0) == 0', fnName: 'sum_to_n', args: [0], expected: 0 },
        ],
      },
      {
        id: 'prob-py-loop-hard',
        language: 'python',
        topicId: 'py-loops',
        title: 'Reverse Integer Digits',
        difficulty: 'Hard',
        description:
          'Write `def reverse_digits(num):` that reverses the digits of a non-negative integer using a `while` loop and `// 10` (e.g. `1200` -> `21`).',
        examples: [
          { input: 'reverse_digits(1234)', output: '4321', why: 'Digits reversed cleanly.' },
          { input: 'reverse_digits(1200)', output: '21', why: 'Leading zeros disappear in an integer.' },
        ],
        starterCode: `def reverse_digits(num):\n    rev = 0\n    # Use while num > 0 with % 10 and // 10\n    return rev`,
        solutionCode: `def reverse_digits(num):\n    rev = 0\n    while num > 0:\n        digit = num % 10\n        rev = rev * 10 + digit\n        num //= 10\n    return rev`,
        hints: {
          nudge: 'num % 10 extracts the last digit; num //= 10 removes the last digit.',
          dryRun: '123 -> digit=3, rev=3, num=12 -> digit=2, rev=32, num=1 -> digit=1, rev=321.',
          pseudocode: 'rev = 0\nwhile num > 0:\n    rev = rev * 10 + (num % 10)\n    num //= 10\nreturn rev',
        },
        tests: [
          { id: 't1', label: '1234 -> 4321', fnName: 'reverse_digits', args: [1234], expected: 4321 },
          { id: 't2', label: '1200 -> 21', fnName: 'reverse_digits', args: [1200], expected: 21 },
          { id: 't3', label: '0 -> 0', fnName: 'reverse_digits', args: [0], expected: 0 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-py-lc-1342',
        language: 'python',
        topicId: 'py-loops',
        title: 'Number of Steps to Reduce a Number to Zero',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/',
        whyPick: 'Clean Python while-loop practice.',
      },
    ],
  },
  {
    id: 'py-functions',
    language: 'python',
    indexLabel: '04',
    title: 'Functions, Parameters & Return Values',
    estimatedMinutes: 35,
    whyItMatters:
      'Reusable functions stop copy-paste sprawl and let you test every piece of logic independently.',
    subTopics: [
      {
        id: 'py-fn-def',
        indexLabel: '04.1',
        title: 'Functions & Parameters',
        coversSummary: 'def, parameters, calling',
        items: [
          { label: 'def', detail: 'Keyword that defines a reusable function' },
          { label: 'params', detail: 'Inputs accepted inside ( )' },
          { label: 'call', detail: 'Runs the block with fresh values' },
        ],
        explanation:
          'def creates a named block accepting parameters inside parentheses. Callers supply fresh inputs without duplicating formulas.',
        codeExample: `def celsius_to_f(c):\n    return (c * 9) / 5 + 32\n\nprint(celsius_to_f(25))`,
        watchOut: 'Arguments map by position unless explicitly named as keywords.',
      },
      {
        id: 'py-fn-return',
        indexLabel: '04.2',
        title: 'return vs print()',
        coversSummary: 'return, print(), None',
        items: [
          { label: 'return', detail: 'Sends a computed value back to callers' },
          { label: 'print()', detail: 'Only writes text onto the console' },
          { label: 'None', detail: 'Default result when return is omitted' },
        ],
        explanation:
          'print() only writes text to the console; return passes a value back to the caller. Omitting return causes a function to yield None.',
        codeExample: `def double(n):\n    return n * 2\n\nresult = double(9) + 2\nprint(result)`,
        watchOut: 'Code placed after an executed return statement inside the same branch is skipped.',
      },
      {
        id: 'py-fn-clamp',
        indexLabel: '04.3',
        title: 'Built-In Clamping',
        coversSummary: 'min(), max(), pure logic',
        items: [
          { label: 'min(a, b)', detail: 'Enforces an upper cap in one call' },
          { label: 'max(0, x)', detail: 'Prevents negative numbers below zero' },
        ],
        explanation:
          'Combine min(raw, cap) and max(0, remaining) to enforce upper limits and non-negative floors cleanly in two readable lines.',
        codeExample: `discount = min(50, 30)\nfinal = max(0, 200 - discount)\nprint(final)  # 170`,
        watchOut: 'Never name your own variables min or max—it shadows Python built-ins.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-py-fn-1',
        title: 'def, Parameters & return vs print',
        creator: 'Programming with Mosh',
        youtubeId: '_uQrJ0TkZlc',
        startSec: 8400,
        endSec: 8820,
        timeRangeLabel: '2:20:00–2:27:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'print() only writes to the screen; return hands the answer back to your program. Forgetting return makes a function give back None.',
        microTask: {
          id: 'mt-py-fn-1',
          prompt: 'Add the missing return keyword so double(9) prints 18 instead of None.',
          starterCode: `def double(n):\n    answer = n * 2\n\nprint(double(9))`,
          expectedOutput: '18',
          nudge: 'Add "return answer" indented inside double(n).',
        },
      },
    ],
    notes: [
      {
        heading: 'Small Pure Functions',
        explanation:
          'A function that takes inputs and returns a result without modifying outer variables is easy to understand and never breaks silently.',
        codeExample: `def discounted_price(price, percent):\n    off = (price * percent) / 100\n    return price - off\n\nprint(discounted_price(200, 15))`,
        watchOut:
          'Lines after a return inside the same branch never run.',
      },
      {
        heading: 'Clamping Values With min() and max()',
        explanation:
          'Python built-ins min() and max() eliminate nested if-checks when enforcing upper caps or zero floors.',
        codeExample: `discount = min(65, 30)\nremaining = max(0, 20 - discount)\nprint(f"Applied: {discount}, Left: {remaining}")`,
        watchOut:
          'Do not name your own variable min or max—it shadows Python built-in functions.',
      },
    ],
    starterCode: `def celsius_to_f(c):\n    return (c * 9) / 5 + 32\n\nprint("25C =", celsius_to_f(25), "F")`,
    problems: [
      {
        id: 'prob-py-fn-med',
        language: 'python',
        topicId: 'py-functions',
        title: 'Capped Coupon Discount',
        difficulty: 'Medium',
        description:
          'Write `def final_price(price, percent, max_off):` applying `percent`% off `price`, capped at `max_off`, and never returning below `0`.',
        examples: [
          { input: 'final_price(200, 25, 30)', output: '170', why: '25% of 200 is 50, capped at 30 -> 170.' },
        ],
        starterCode: `def final_price(price, percent, max_off):\n    # Compute capped discount and return remaining price\n    return price`,
        solutionCode: `def final_price(price, percent, max_off):\n    raw = (price * percent) / 100\n    applied = min(raw, max_off)\n    return max(0, price - applied)`,
        hints: {
          nudge: 'Python built-ins min(raw, max_off) and max(0, ...) make capping effortless.',
          dryRun: 'price=200, 25% -> raw=50 -> min(50,30)=30 -> 200-30=170.',
          pseudocode: 'raw = (price * percent) / 100\napplied = min(raw, max_off)\nreturn max(0, price - applied)',
        },
        tests: [
          { id: 't1', label: 'Capped at 30', fnName: 'final_price', args: [200, 25, 30], expected: 170 },
          { id: 't2', label: 'Uncapped', fnName: 'final_price', args: [100, 10, 30], expected: 90 },
          { id: 't3', label: 'Never negative', fnName: 'final_price', args: [20, 150, 50], expected: 0 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-py-cc-gdturn',
        language: 'python',
        topicId: 'py-functions',
        title: 'Good Turn',
        difficulty: 'Easy',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/GDTURN',
        whyPick: 'Practice structuring clean Python helper functions.',
      },
    ],
  },
  {
    id: 'py-lists-strings',
    language: 'python',
    indexLabel: '05',
    title: 'Lists, Strings & Iteration',
    estimatedMinutes: 45,
    whyItMatters:
      'Lists and strings appear in nearly every Python automation script, API response, and coding interview question.',
    subTopics: [
      {
        id: 'py-list-index',
        indexLabel: '05.1',
        title: 'List Indexing & Sizes',
        coversSummary: '[0], [-1], len()',
        items: [
          { label: 'items[0]', detail: 'Reads the first item in a list' },
          { label: 'items[-1]', detail: 'Reads the last item from the end' },
          { label: 'len(items)', detail: 'Returns total element count' },
        ],
        explanation:
          'Python lets you count backward from the end using negative indexes: items[-1] always reads the final item without manual length math.',
        codeExample: `langs = ["Java", "C++", "Python"]\nprint(langs[0], langs[-1], len(langs))`,
        watchOut: 'Accessing an index >= len(items) raises IndexError.',
      },
      {
        id: 'py-list-str',
        indexLabel: '05.2',
        title: 'Strings & Membership',
        coversSummary: 'for ch in text, .lower(), in',
        items: [
          { label: '.lower()', detail: 'Normalizes uppercase characters first' },
          { label: 'for ch', detail: 'Iterates directly character by character' },
          { label: 'in', detail: 'Checks membership inside strings or lists' },
        ],
        explanation:
          'Normalize text with .lower() once, then iterate directly ("for ch in text:") and check membership ("if ch in \"aeiou\":").',
        codeExample: `vowels = 0\nfor ch in "CodexBase".lower():\n    if ch in "aeiou":\n        vowels += 1\nprint("Vowels:", vowels)`,
        watchOut: 'Without .lower(), uppercase vowels like A or E are skipped.',
      },
      {
        id: 'py-list-append',
        indexLabel: '05.3',
        title: 'Filtering Lists',
        coversSummary: 'result = [], .append()',
        items: [
          { label: 'result = []', detail: 'Starts a fresh empty output list' },
          { label: '.append()', detail: 'Adds matching items onto the end' },
        ],
        explanation:
          'Initialize result = [] before iterating, then append matching elements inside the loop without mutating the source list.',
        codeExample: `high = []\nfor s in [72, 85, 91, 60]:\n    if s >= 80:\n        high.append(s)\nprint(high)`,
        watchOut: '.append() adds a single element to the end and returns None—never write x = x.append(y).',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-py-list-1',
        title: 'Python Lists, len(), .append() & Negative Indexing',
        creator: 'Programming with Mosh',
        youtubeId: '_uQrJ0TkZlc',
        startSec: 6360,
        endSec: 6780,
        timeRangeLabel: '1:46:00–1:53:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'items[0] is the first element, items[-1] is the last element, and "for item in items:" loops cleanly without index errors.',
        microTask: {
          id: 'mt-py-list-1',
          prompt: 'Fix the index so it prints the last language ("Python").',
          starterCode: `langs = ["Java", "C++", "Python"]\nprint(langs[1])`,
          expectedOutput: 'Python',
          nudge: 'Use langs[-1] or langs[2] to read the final element.',
        },
      },
    ],
    notes: [
      {
        heading: 'Clean Loop Over Characters & Lists',
        explanation:
          'Python lets you loop directly over characters in a string ("for ch in text.lower():") and test membership with "in".',
        codeExample: `word = "CodexBase"\nvowels = 0\nfor ch in word.lower():\n    if ch in "aeiou":\n        vowels += 1\nprint("Vowels:", vowels)`,
        watchOut:
          'Normalize case once with .lower() so uppercase A/E/I/O/U are never missed.',
      },
      {
        heading: 'Building Filtered Lists With .append()',
        explanation:
          'Start with an empty result = [] list, loop through items, and call result.append(item) whenever an element matches your rule.',
        codeExample: `nums = [4, 15, 8, 23, 12]\nbig = []\nfor n in nums:\n    if n >= 10:\n        big.append(n)\nprint("Filtered:", big)`,
        watchOut:
          'len(items) gives total count, while items[-1] reads the last element safely.',
      },
    ],
    starterCode: `scores = [72, 85, 91, 60, 88]\nhigh = []\nfor s in scores:\n    if s >= 80:\n        high.append(s)\nprint("High scores count:", len(high))`,
    problems: [
      {
        id: 'prob-py-list-med',
        language: 'python',
        topicId: 'py-lists-strings',
        title: 'Count Vowels in Text',
        difficulty: 'Medium',
        description:
          'Write `def count_vowels(text):` returning how many vowels (`a, e, i, o, u`) appear in `text`, ignoring case.',
        examples: [
          { input: 'count_vowels("CodexBase")', output: '4', why: 'o, e, a, e -> 4 vowels.' },
        ],
        starterCode: `def count_vowels(text):\n    count = 0\n    # Loop through text.lower()\n    return count`,
        solutionCode: `def count_vowels(text):\n    count = 0\n    for ch in text.lower():\n        if ch in "aeiou":\n            count += 1\n    return count`,
        hints: {
          nudge: 'Call text.lower() and check `if ch in "aeiou":`.',
          dryRun: '"CodexBase" -> "codexbase" -> hits o, e, a, e -> count = 4.',
          pseudocode: 'count = 0\nfor ch in text.lower():\n    if ch in "aeiou":\n        count += 1\nreturn count',
        },
        tests: [
          { id: 't1', label: 'Mixed case', fnName: 'count_vowels', args: ['CodexBase'], expected: 4 },
          { id: 't2', label: 'No vowels', fnName: 'count_vowels', args: ['rhythm'], expected: 0 },
          { id: 't3', label: 'Uppercase', fnName: 'count_vowels', args: ['AEIOU'], expected: 5 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-py-lc-125',
        language: 'python',
        topicId: 'py-lists-strings',
        title: 'Valid Palindrome',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/valid-palindrome/',
        whyPick: 'Great string cleaning and comparison exercise in Python.',
      },
    ],
  },
  {
    id: 'py-capstone',
    language: 'python',
    indexLabel: '06',
    title: 'Capstone Mini-Build: Daily Study & Expense Engine',
    isCapstone: true,
    estimatedMinutes: 50,
    whyItMatters:
      'Put everything together—variables, guards, loops, functions, and lists—to build a real data-summary function you could ship inside a tracker app.',
    subTopics: [
      {
        id: 'py-cap-filter',
        indexLabel: '06.1',
        title: 'Filtering Active Days',
        coversSummary: 'm > 0, total += m, active += 1',
        items: [
          { label: 'm > 0', detail: 'Skips 0-minute rest entries cleanly' },
          { label: 'active += 1', detail: 'Counts genuine study days separately' },
        ],
        explanation:
          'Ignore 0-minute rest entries during accumulation so only genuine study days contribute to both total minutes and active day count.',
        codeExample: `total, active = 0, 0\nfor m in [30, 0, 50, 40]:\n    if m > 0:\n        total += m\n        active += 1\nprint(f"Total: {total}, Active days: {active}")`,
        watchOut: 'Always separate total items in the list from active items where m > 0.',
      },
      {
        id: 'py-cap-guard',
        indexLabel: '06.2',
        title: 'Zero-Division Guard',
        coversSummary: 'active == 0, return 0',
        items: [
          { label: 'active == 0', detail: 'Handles empty and all-zero weeks safely' },
          { label: 'return 0', detail: 'Prevents ZeroDivisionError crash' },
        ],
        explanation:
          'Test if active == 0 before calling round(total / active) so empty lists or all-rest weeks never crash.',
        codeExample: `def safe_avg(total, active):\n    if active == 0:\n        return 0\n    return round(total / active)\n\nprint("Zero guard:", safe_avg(0, 0))`,
        watchOut: 'Checking len(week) == 0 alone misses the [0, 0, 0] edge case!',
      },
      {
        id: 'py-cap-pure',
        indexLabel: '06.3',
        title: 'Pure Summary Function',
        coversSummary: 'round(), pure output, unit tests',
        items: [
          { label: 'round()', detail: 'Returns clean integer average' },
          { label: 'pure helper', detail: 'Takes parameter input and returns result' },
        ],
        explanation:
          'Accept the dataset as a parameter and return the rounded integer metric so automated tests and UI trackers share one source of truth.',
        codeExample: `def active_average(week_minutes):\n    total = sum(m for m in week_minutes if m > 0)\n    active = sum(1 for m in week_minutes if m > 0)\n    return 0 if active == 0 else round(total / active)\n\nprint("Active avg:", active_average([30, 0, 50, 40]))`,
        watchOut: 'Avoid printing inside calculation helpers—return values and format at the edge.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-py-cap-1',
        title: 'Structuring Clean Python Mini-Projects',
        creator: 'Programming with Mosh',
        youtubeId: '_uQrJ0TkZlc',
        startSec: 9120,
        endSec: 9540,
        timeRangeLabel: '2:32:00–2:39:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Guard empty inputs first, separate filtering from averaging, and return structured values your UI or tests can verify.',
        microTask: {
          id: 'mt-py-cap-1',
          prompt: 'Fix the active-day filter so days with > 0 minutes are counted (prints 3).',
          starterCode: `week = [30, 0, 45, 0, 25]\nactive = 0\nfor m in week:\n    if m > 40:\n        active += 1\nprint(active)`,
          expectedOutput: '3',
          nudge: 'Change m > 40 to m > 0 so 30, 45, and 25 all count as active days.',
        },
      },
    ],
    notes: [
      {
        heading: 'Safe Active-Day Averaging',
        explanation:
          'When tracking habits, rest days (0 minutes) should not drag down your active-session average—and an all-zero week should return 0 instead of crashing on division by zero.',
        codeExample: `minutes = [30, 0, 50, 40]\nactive_days = 0\ntotal = 0\nfor m in minutes:\n    if m > 0:\n        active_days += 1\n        total += m\navg = round(total / active_days) if active_days > 0 else 0\nprint(f"Active avg: {avg} mins")`,
        watchOut:
          'Always check active_days == 0 before dividing!',
      },
      {
        heading: 'Separating Accumulation From Formatting',
        explanation:
          'Keep computation inside a pure function that returns a number (e.g., active_average) so both UI cards and automated unit tests can verify it.',
        codeExample: `def summarize(days):\n    done = sum(1 for d in days if d > 0)\n    return done\n\nprint("Active days:", summarize([25, 0, 30, 45]))`,
        watchOut:
          'Avoid hardcoding test arrays inside your helper—accept the list as a parameter.',
      },
    ],
    starterCode: `def active_average(week_minutes):\n    total = 0\n    active = 0\n    for m in week_minutes:\n        if m > 0:\n            total += m\n            active += 1\n    if active == 0:\n        return 0\n    return round(total / active)\n\nprint("Average active session:", active_average([30, 0, 50, 40]))`,
    problems: [
      {
        id: 'prob-py-capstone',
        language: 'python',
        topicId: 'py-capstone',
        title: 'Capstone: Build active_average(week_minutes)',
        difficulty: 'Hard',
        description:
          'Write `def active_average(week_minutes):` returning the rounded average (`round(total / active_days)`) of all days where `minutes > 0`. Return `0` if there are no active days.',
        examples: [
          { input: 'active_average([30, 0, 50, 40])', output: '40', why: '(30 + 50 + 40) / 3 = 40.' },
          { input: 'active_average([0, 0])', output: '0', why: 'Zero active days guard returns 0.' },
        ],
        starterCode: `def active_average(week_minutes):\n    # Sum positive minutes, count active days, guard 0, return rounded avg\n    return 0`,
        solutionCode: `def active_average(week_minutes):\n    total = 0\n    active = 0\n    for m in week_minutes:\n        if m > 0:\n            total += m\n            active += 1\n    if active == 0:\n        return 0\n    return round(total / active)`,
        hints: {
          nudge: 'Only add m to total and increment active when m > 0.',
          dryRun: '[30, 0, 50, 40] -> total=120, active=3 -> round(120 / 3) = 40.',
          pseudocode: 'total = 0; active = 0\nfor m in week_minutes:\n    if m > 0:\n        total += m\n        active += 1\nif active == 0: return 0\nreturn round(total / active)',
        },
        tests: [
          { id: 't1', label: 'Mixed active & rest days', fnName: 'active_average', args: [[30, 0, 50, 40]], expected: 40 },
          { id: 't2', label: 'All rest days guard', fnName: 'active_average', args: [[0, 0, 0]], expected: 0 },
          { id: 't3', label: 'Empty list guard', fnName: 'active_average', args: [[]], expected: 0 },
        ],
      },
    ],
    externalDrills: [
      {
        id: 'ext-py-lc-1480',
        language: 'python',
        topicId: 'py-capstone',
        title: 'Running Sum of 1d Array',
        difficulty: 'Easy',
        platform: 'LeetCode',
        url: 'https://leetcode.com/problems/running-sum-of-1d-array/',
        whyPick: 'Cumulative totals are essential for growth graphs and streak engines.',
      },
    ],
  },
];

export const BEGINNER_MODULES: Record<BeginnerLanguage, BeginnerModule[]> = {
  java: [
    {
      id: 'java-what-is-java',
      language: 'java',
      indexLabel: '01',
      title: 'What is Java?',
      estimatedMinutes: 25,
      whyItMatters:
        'Java powers billions of devices—from Android apps to global banking backends—because you compile your code once into bytecode and run it anywhere on the JVM.',
      subTopics: [
        {
          id: 'java-intro-wora',
          indexLabel: '01.1',
          title: 'Write Once, Run Anywhere & The JVM',
          coversSummary: 'JDK, JVM, Bytecode, WORA',
          items: [
            {
              label: 'JDK',
              detail: 'Java Development Kit — includes the javac compiler and tools to build Java apps',
            },
            {
              label: 'Bytecode',
              detail: 'Platform-independent .class instructions generated from your .java file',
            },
            {
              label: 'JVM',
              detail: 'Java Virtual Machine — executes bytecode on Windows, macOS, or Linux',
            },
            {
              label: 'WORA',
              detail: '"Write Once, Run Anywhere" — compile once, run on any machine with a JVM',
            },
          ],
          explanation:
            'Instead of compiling directly to one OS, Java compiles your .java source file into universal bytecode (.class). Each operating system has a Java Virtual Machine (JVM) that runs that same bytecode reliably.',
          codeExample: `// Same Java code runs on Windows, macOS, and Linux\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println("Write Once, Run Anywhere!");\n  }\n}`,
          watchOut:
            'You need the JDK (not just the JRE) to compile Java programs with javac.',
        },
        {
          id: 'java-intro-anatomy',
          indexLabel: '01.2',
          title: 'Anatomy of Your First Java Program',
          coversSummary: 'class Main, main(), println, ;',
          items: [
            {
              label: 'public class Main',
              detail: 'Every Java program lives inside a class matching its file name (Main.java)',
            },
            {
              label: 'main(String[] args)',
              detail: 'The exact entry point where the JVM starts running your program',
            },
            {
              label: 'System.out.println',
              detail: 'Prints a line of text to the console output',
            },
            {
              label: ';',
              detail: 'Semicolon required at the end of every Java statement',
            },
          ],
          explanation:
            'Java is object-oriented from line one: your code sits inside a class, and execution always begins inside public static void main(String[] args).',
          codeExample: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}`,
          watchOut:
            'Java is case-sensitive: System and String must start with capital letters, and main must be lowercase.',
        },
        {
          id: 'java-intro-pipeline',
          indexLabel: '01.3',
          title: 'How Java Compiles & Runs',
          coversSummary: '.java -> javac -> .class -> java',
          items: [
            {
              label: 'Source (.java)',
              detail: 'Human-readable Java code you write and save',
            },
            {
              label: 'javac Main.java',
              detail: 'Checks syntax & types, then compiles into Main.class bytecode',
            },
            {
              label: 'java Main',
              detail: 'Starts the JVM to execute your compiled Main.class',
            },
            {
              label: 'Compile-Time Safety',
              detail: 'Catches typos and type mismatches before your program ever runs',
            },
          ],
          explanation:
            'Java runs in two steps: first javac checks your code and produces .class bytecode; then the java command launches the JVM to execute it.',
          codeExample: `// Step 1: javac Main.java  -> produces Main.class\n// Step 2: java Main        -> runs on the JVM\nSystem.out.println("Compiled and running on JVM");`,
          watchOut:
            'Always pass the class name (java Main), not the .class extension, when running on the command line.',
        },
      ],
      videoCheckpoints: [
        {
          id: 'cp-java-intro-1',
          title: 'What is Java & How the JVM Works',
          creator: 'Bro Code',
          youtubeId: 'xk4_1vDrzzo',
          startSec: 0,
          endSec: 420,
          timeRangeLabel: '00:00–07:00',
          durationLabel: '7 min clip',
          keyTakeaway:
            'Java compiles .java source code via javac into platform-independent bytecode (.class), which the JVM executes on any operating system.',
          microTask: {
            id: 'mt-java-intro-1',
            prompt: 'Complete the println statement to output Hello, Java!',
            starterCode: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}`,
            expectedOutput: 'Hello, Java!',
            nudge: 'Make sure the text inside double quotes matches Hello, Java! and ends with a semicolon.',
          },
        },
      ],
      notes: [
        {
          heading: 'JDK vs. JRE vs. JVM',
          explanation:
            'The JVM runs bytecode, the JRE bundles the JVM with core libraries to run Java apps, and the JDK includes everything in the JRE plus the javac compiler for developers.',
          codeExample: `// Check your installed Java & compiler versions:\n// java -version\n// javac -version`,
          watchOut:
            'On modern Java (JDK 11+), installing the JDK gives you both javac and the runtime.',
        },
        {
          heading: 'Why Java Uses main(String[] args)',
          explanation:
            'When you launch a Java program, the JVM looks for public static void main(String[] args) as the single starting point.',
          codeExample: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Entry point ready");\n  }\n}`,
          watchOut:
            'Forgetting static or writing Main instead of main prevents the JVM from starting your program.',
        },
      ],
      starterCode: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}`,
      problems: [
        {
          id: 'prob-java-intro-1',
          language: 'java',
          topicId: 'java-what-is-java',
          title: 'Return Java Launch Year',
          difficulty: 'Easy',
          description:
            'Complete javaLaunchYear() so it returns 1995 — the year Java was first released.',
          examples: [
            {
              input: 'javaLaunchYear()',
              output: '1995',
              why: 'Java launched publicly in 1995.',
            },
          ],
          starterCode: `public class Main {\n  public static int javaLaunchYear() {\n    // return 1995\n    return 0;\n  }\n}`,
          solutionCode: `public class Main {\n  public static int javaLaunchYear() {\n    return 1995;\n  }\n}`,
          hints: {
            nudge: 'Replace return 0; with return 1995;.',
            dryRun: 'javaLaunchYear() returns the integer 1995.',
            pseudocode: 'return 1995;',
          },
          tests: [
            {
              id: 't-java-intro-1',
              label: 'javaLaunchYear() == 1995',
              fnName: 'javaLaunchYear',
              args: [],
              expected: 1995,
            },
          ],
        },
      ],
      externalDrills: [],
    },
  ],
  python: [],
};

export function getModulesForLanguage(lang: BeginnerLanguage): BeginnerModule[] {
  return BEGINNER_MODULES[lang];
}

export function getAllProblemsForLanguage(lang: BeginnerLanguage): BeginnerProblem[] {
  return BEGINNER_MODULES[lang].flatMap((m) => m.problems);
}

export function getAllExternalDrillsForLanguage(lang: BeginnerLanguage): ExternalDrill[] {
  return BEGINNER_MODULES[lang].flatMap((m) => m.externalDrills);
}

export const COURSE_TRACKS: CourseTrackMeta[] = [
  {
    id: 'java',
    logo: 'java',
    name: 'Java',
    shortLabel: 'Java',
    subtitle: ACTIVE_BEGINNER_LANGUAGES[0].subtitle,
    accentHex: ACTIVE_BEGINNER_LANGUAGES[0].accentHex,
    glowRgb: '234, 88, 12',
    bannerTop: '#9E0B0B',
    bannerMid: '#4A0808',
    bannerLow: 'rgba(28, 7, 7, 0.92)',
    fileExt: ACTIVE_BEGINNER_LANGUAGES[0].fileExt,
    durationLabel: ACTIVE_BEGINNER_LANGUAGES[0].durationLabel,
    idealFor: ACTIVE_BEGINNER_LANGUAGES[0].idealFor,
    history:
      'Conceived in 1991 by James Gosling and the Green Team at Sun Microsystems (originally named Oak for set-top boxes), Java launched in 1995 with “Write Once, Run Anywhere”—powering Android, cloud backends, and financial systems worldwide.',
    summary: ACTIVE_BEGINNER_LANGUAGES[0].summary,
    runnableMode: 'java',
  },
  {
    id: 'python',
    logo: 'python',
    name: 'Python',
    shortLabel: 'Py',
    subtitle: ACTIVE_BEGINNER_LANGUAGES[1].subtitle,
    accentHex: ACTIVE_BEGINNER_LANGUAGES[1].accentHex,
    glowRgb: '59, 130, 246',
    bannerTop: '#1346A8',
    bannerMid: '#0C255A',
    bannerLow: 'rgba(11, 19, 36, 0.92)',
    fileExt: ACTIVE_BEGINNER_LANGUAGES[1].fileExt,
    durationLabel: ACTIVE_BEGINNER_LANGUAGES[1].durationLabel,
    idealFor: ACTIVE_BEGINNER_LANGUAGES[1].idealFor,
    history:
      'Started as a holiday project by Guido van Rossum at CWI in Amsterdam in 1989 and named after Monty Python, Python prioritized human readability—growing from simple scripts into the backbone of modern AI, automation, and data science.',
    summary: ACTIVE_BEGINNER_LANGUAGES[1].summary,
    runnableMode: 'python',
  },
  ...EXTENDED_TRACK_METAS,
];

export function normalizeCourseLanguageId(
  raw: string | null | undefined
): CourseLanguageId | null {
  if (!raw) return null;
  if (raw === 'web-dev') return 'html';
  if (raw === 'sql-mysql') return 'sql';
  return COURSE_TRACKS.some((t) => t.id === raw)
    ? (raw as CourseLanguageId)
    : null;
}

export function getCourseTrackMeta(lang: CourseLanguageId): CourseTrackMeta {
  return COURSE_TRACKS.find((t) => t.id === lang) || COURSE_TRACKS[0];
}

export function getCourseModules(lang: CourseLanguageId): CourseModule[] {
  if (lang === 'java' || lang === 'python') {
    return BEGINNER_MODULES[lang];
  }
  return [];
}
