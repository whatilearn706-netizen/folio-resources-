export type BeginnerLanguage = 'java' | 'python';

export interface TranslatedError {
  raw: string;
  headline: string;
  plainEnglish: string;
  howToFix: string;
}

export interface ExecutionResult {
  logs: string[];
  error: TranslatedError | null;
  durationMs: number;
}

export interface ProblemTestCase {
  id: string;
  label: string;
  fnName: string;
  args: unknown[];
  expected: unknown;
}

export interface TestCaseOutcome {
  id: string;
  label: string;
  passed: boolean;
  expected: string;
  actual: string;
  error: string | null;
}

export interface TestSuiteResult {
  passedCount: number;
  totalCount: number;
  outcomes: TestCaseOutcome[];
  logs: string[];
  error: TranslatedError | null;
  durationMs: number;
}

export function translateBeginnerError(
  language: BeginnerLanguage,
  rawMessage: string
): TranslatedError {
  const msg = rawMessage.trim();

  if (msg.includes('TIME_LIMIT_EXCEEDED')) {
    return {
      raw: 'Execution timed out after 2,000 ms',
      headline: 'Your loop ran forever (infinite loop)',
      plainEnglish:
        'A while or for loop never reached its stop condition, so CodeNapkin paused it safely after 2 seconds to keep your browser smooth.',
      howToFix:
        'Check your loop condition and verify the counter moves toward stopping every turn (e.g., i += 1 in Python or i++ in Java).',
    };
  }

  if (msg.includes('MISSING_COLON')) {
    const linePart = msg.split('|')[1] || '';
    return {
      raw: `SyntaxError: expected ':' ${linePart}`,
      headline: 'Missing colon (:) at the end of a block header',
      plainEnglish:
        'In Python, every def, if, elif, else, for, and while line must end with a colon (:) to tell Python an indented block starts next.',
      howToFix: `Add a colon ":" at the very end of ${linePart || 'that line'}.`,
    };
  }

  if (msg.includes('MISSING_SEMICOLON')) {
    const linePart = msg.split('|')[1] || '';
    return {
      raw: `error: ';' expected ${linePart}`,
      headline: 'Missing semicolon (;) at the end of a Java statement',
      plainEnglish:
        'Java treats a semicolon (;) like a period at the end of a sentence. Without it, the compiler cannot tell where one instruction ends.',
      howToFix: `Add a semicolon ";" at the end of ${linePart || 'the highlighted statement'}.`,
    };
  }

  if (msg.includes('UNBALANCED_BRACES')) {
    return {
      raw: 'error: reached end of file while parsing (missing closing brace)',
      headline: 'A curly brace { was opened without a matching }',
      plainEnglish:
        'Every opening { for a class, method, if block, or loop in Java must have a matching closing }.',
      howToFix:
        'Count your opening { and closing } braces from top to bottom and add the missing closing brace.',
    };
  }

  if (msg.includes('INDENTATION_ERROR')) {
    const linePart = msg.split('|')[1] || '';
    return {
      raw: `IndentationError: unexpected indent ${linePart}`,
      headline: 'Indentation inside your Python block does not line up',
      plainEnglish:
        'Python uses spaces at the start of each line to decide which lines belong inside a function, loop, or if block.',
      howToFix:
        'Use 4 spaces (or 2 spaces consistently) for every line inside a block and keep sibling lines aligned.',
    };
  }

  if (msg.includes('ASSIGN_IN_CONDITION')) {
    return {
      raw: 'SyntaxError: cannot assign inside an if/while condition',
      headline: 'Used single "=" instead of "==" for comparison',
      plainEnglish:
        'A single "=" stores a value into a variable. To compare two values inside an if or while check, you need double "==".',
      howToFix: 'Replace "=" with "==" inside your if / elif / while condition.',
    };
  }

  const refMatch = msg.match(/ReferenceError:\s*([^\s]+)\s+is not defined/i);
  if (refMatch) {
    const name = refMatch[1];
    return {
      raw:
        language === 'python'
          ? `NameError: name '${name}' is not defined`
          : `error: cannot find symbol '${name}'`,
      headline: `"${name}" has not been created yet`,
      plainEnglish: `You tried to use "${name}", but no variable or ${
        language === 'python' ? 'function' : 'method'
      } with that exact name exists in this scope.`,
      howToFix:
        language === 'python'
          ? `Check capitalization/spelling of "${name}", or assign ${name} = ... before reading it.`
          : `Check spelling of "${name}", or declare it first with a type like int ${name} = 0; or String ${name} = "";.`,
    };
  }

  if (/TypeError:.*is not a function/i.test(msg)) {
    return {
      raw: msg,
      headline: 'Tried to call something that is not a function/method',
      plainEnglish:
        'Parentheses () were placed after a value that is not callable, or a method name was misspelled.',
      howToFix:
        language === 'python'
          ? 'Verify function names like print(), len(), range(), and list methods like .append().'
          : 'Check method spelling and capitalization (e.g., System.out.println(), .length(), .toLowerCase()).',
    };
  }

  if (/SyntaxError:/i.test(msg)) {
    return {
      raw: msg,
      headline:
        language === 'python'
          ? 'Python could not read that syntax'
          : 'Java compiler found a syntax mistake',
      plainEnglish:
        'There is a small grammar mistake—most commonly an unclosed quote, missing parenthesis, or typo in a keyword.',
      howToFix:
        'Check the last line you edited for matching quotes ("..."), parentheses (...), and spelling of keywords.',
    };
  }

  return {
    raw: msg,
    headline: 'Your code hit a runtime error',
    plainEnglish:
      'The program started running but stopped early due to an invalid operation or unexpected value.',
    howToFix:
      language === 'python'
        ? 'Add a print(...) line right before the error to inspect what your variables actually hold.'
        : 'Add a System.out.println(...) right before the failing line to inspect your variable values.',
  };
}

// ============================================================================
// PYTHON 3 -> SANDBOXED JS TRANSPILER (Beginner-Complete Subset)
// ============================================================================

function splitTopLevelCommas(str: string): string[] {
  const parts: string[] = [];
  let current = '';
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      current += ch;
      if (ch === quote && str[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      current += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth--;
      current += ch;
    } else if (ch === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function transformPythonExpr(expr: string): string {
  let out = expr;

  // f-strings: f"Hello {name}" or f'Hello {name}'
  out = out.replace(/f"([^"]*)"/g, (_m, inner: string) => {
    const converted = inner.replace(/\{([^}]+)\}/g, (_m2, e: string) => `\${${transformPythonExpr(e)}}`);
    return `\`${converted}\``;
  });
  out = out.replace(/f'([^']*)'/g, (_m, inner: string) => {
    const converted = inner.replace(/\{([^}]+)\}/g, (_m2, e: string) => `\${${transformPythonExpr(e)}}`);
    return `\`${converted}\``;
  });

  // Protect strings while transforming operators & keywords
  const strings: string[] = [];
  out = out.replace(/(`[^`]*`|"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*')/g, (m) => {
    strings.push(m);
    return `__STR_${strings.length - 1}__`;
  });

  // Python boolean / None literals
  out = out.replace(/\bTrue\b/g, 'true');
  out = out.replace(/\bFalse\b/g, 'false');
  out = out.replace(/\bNone\b/g, 'null');

  // Membership: x not in y / x in y
  out = out.replace(
    /([A-Za-z0-9_.\])]+)\s+not\s+in\s+([A-Za-z0-9_.\[\]()]+)/g,
    '(!__pyIn($1, $2))'
  );
  out = out.replace(
    /([A-Za-z0-9_.\])]+)\s+in\s+([A-Za-z0-9_.\[\]()]+)/g,
    '__pyIn($1, $2)'
  );

  // Python inline conditional: a if cond else b -> (cond ? a : b)
  const ternaryMatch = out.match(/^(.+?)\s+if\s+(.+?)\s+else\s+(.+)$/);
  if (ternaryMatch) {
    out = `((${ternaryMatch[2]}) ? (${ternaryMatch[1]}) : (${ternaryMatch[3]}))`;
  }

  // Logical operators
  out = out.replace(/\band\b/g, '&&');
  out = out.replace(/\bor\b/g, '||');
  out = out.replace(/\bnot\s+/g, '!');

  // Floor division //
  out = out.replace(/([A-Za-z0-9_.)\]]+)\s*\/\/\s*([A-Za-z0-9_.(\[]+)/g, 'Math.floor(($1) / ($2))');

  // Python list/string methods -> JS equivalents
  out = out.replace(/\.append\(/g, '.push(');
  out = out.replace(/\.lower\(\)/g, '.toLowerCase()');
  out = out.replace(/\.upper\(\)/g, '.toUpperCase()');
  out = out.replace(/\.strip\(\)/g, '.trim()');
  out = out.replace(/\.startswith\(/g, '.startsWith(');
  out = out.replace(/\.endswith\(/g, '.endsWith(');

  // Negative indexing arr[-1]
  out = out.replace(/([A-Za-z_][A-Za-z0-9_]*)\[\s*(-\d+)\s*\]/g, '$1.at($2)');

  // Restore strings
  out = out.replace(/__STR_(\d+)__/g, (_m, idx: string) => strings[Number(idx)]);

  return out;
}

function transpilePython(source: string): string {
  const rawLines = source.replace(/\r\n/g, '\n').split('\n');
  const jsLines: string[] = [];
  const indentStack: number[] = [0];
  const declaredScopes: Set<string>[] = [new Set()];

  const closeScopesTo = (targetIndent: number) => {
    while (indentStack.length > 1 && indentStack[indentStack.length - 1] > targetIndent) {
      indentStack.pop();
      declaredScopes.pop();
      jsLines.push('  '.repeat(indentStack.length - 1) + '}');
    }
  };

  for (let lineIdx = 0; lineIdx < rawLines.length; lineIdx++) {
    const rawLine = rawLines[lineIdx];
    const strippedComment = rawLine.replace(/#(?=(?:[^"'`]*["'`][^"'`]*["'`])*[^"'`]*$).*$/, '');
    const trimmed = strippedComment.trim();
    if (!trimmed) continue;

    const leadingSpaces = rawLine.match(/^(\s*)/)?.[1].replace(/\t/g, '    ').length ?? 0;
    const currentIndent = indentStack[indentStack.length - 1];

    if (leadingSpaces < currentIndent) {
      closeScopesTo(leadingSpaces);
      if (indentStack[indentStack.length - 1] !== leadingSpaces) {
        throw new Error(`INDENTATION_ERROR|line ${lineIdx + 1}`);
      }
    } else if (leadingSpaces > currentIndent) {
      throw new Error(`INDENTATION_ERROR|line ${lineIdx + 1}`);
    }

    const pad = '  '.repeat(indentStack.length - 1);
    const currentScope = declaredScopes[declaredScopes.length - 1];

    // Check missing colons on block headers
    if (
      /^(def|if|elif|else|for|while)\b/.test(trimmed) &&
      !trimmed.endsWith(':')
    ) {
      throw new Error(`MISSING_COLON|line ${lineIdx + 1}`);
    }

    // def fn(a, b):
    const defMatch = trimmed.match(/^def\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*:$/);
    if (defMatch) {
      const fnName = defMatch[1];
      const params = splitTopLevelCommas(defMatch[2]).map((p) => p.split(':')[0].trim());
      currentScope.add(fnName);
      jsLines.push(`${pad}function ${fnName}(${params.join(', ')}) {`);
      const nextIndent = findNextIndent(rawLines, lineIdx, leadingSpaces);
      indentStack.push(nextIndent);
      declaredScopes.push(new Set(params.map((p) => p.split('=')[0].trim())));
      continue;
    }

    // for var in range(...) / iterable:
    const forRangeMatch = trimmed.match(
      /^for\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+range\(([^)]+)\)\s*:$/
    );
    if (forRangeMatch) {
      const iterVar = forRangeMatch[1];
      const args = splitTopLevelCommas(forRangeMatch[2]).map(transformPythonExpr);
      jsLines.push(`${pad}for (const ${iterVar} of __pyRange(${args.join(', ')})) {`);
      const nextIndent = findNextIndent(rawLines, lineIdx, leadingSpaces);
      indentStack.push(nextIndent);
      declaredScopes.push(new Set([iterVar]));
      continue;
    }

    const forInMatch = trimmed.match(/^for\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+(.+)\s*:$/);
    if (forInMatch) {
      const iterVar = forInMatch[1];
      const iterable = transformPythonExpr(forInMatch[2]);
      jsLines.push(`${pad}for (const ${iterVar} of ${iterable}) {`);
      const nextIndent = findNextIndent(rawLines, lineIdx, leadingSpaces);
      indentStack.push(nextIndent);
      declaredScopes.push(new Set([iterVar]));
      continue;
    }

    // if / elif / else / while
    const ifMatch = trimmed.match(/^(if|elif|while)\s+(.+)\s*:$/);
    if (ifMatch) {
      const kw = ifMatch[1] === 'elif' ? 'else if' : ifMatch[1];
      const condRaw = ifMatch[2];
      if (/[^=!<>]=(?!=)/.test(condRaw)) {
        throw new Error('ASSIGN_IN_CONDITION');
      }
      const cond = transformPythonExpr(condRaw);
      jsLines.push(`${pad}${kw} (${cond}) {`);
      const nextIndent = findNextIndent(rawLines, lineIdx, leadingSpaces);
      indentStack.push(nextIndent);
      declaredScopes.push(new Set());
      continue;
    }

    if (/^else\s*:$/.test(trimmed)) {
      jsLines.push(`${pad}else {`);
      const nextIndent = findNextIndent(rawLines, lineIdx, leadingSpaces);
      indentStack.push(nextIndent);
      declaredScopes.push(new Set());
      continue;
    }

    if (trimmed === 'pass') {
      jsLines.push(`${pad}/* pass */`);
      continue;
    }

    if (trimmed === 'break' || trimmed === 'continue') {
      jsLines.push(`${pad}${trimmed};`);
      continue;
    }

    if (trimmed.startsWith('return')) {
      const expr = trimmed.slice(6).trim();
      jsLines.push(`${pad}return ${expr ? transformPythonExpr(expr) : ''};`);
      continue;
    }

    // Augmented assignment: x += 1, x -= 1, x *= 2
    const augMatch = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=|\/=|%=)\s*(.+)$/);
    if (augMatch) {
      jsLines.push(`${pad}${augMatch[1]} ${augMatch[2]} ${transformPythonExpr(augMatch[3])};`);
      continue;
    }

    // Floor division assignment: n //= 10
    const floorAssignMatch = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*\/\/=\s*(.+)$/);
    if (floorAssignMatch) {
      jsLines.push(
        `${pad}${floorAssignMatch[1]} = Math.floor(${floorAssignMatch[1]} / (${transformPythonExpr(
          floorAssignMatch[2]
        )}));`
      );
      continue;
    }

    // Simple assignment: x = expr (declare with let if not already declared in any outer scope)
    const assignMatch = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(?!=)(.+)$/);
    if (assignMatch) {
      const varName = assignMatch[1];
      const rhs = transformPythonExpr(assignMatch[2]);
      const alreadyDeclared = declaredScopes.some((scope) => scope.has(varName));
      if (!alreadyDeclared) {
        currentScope.add(varName);
        jsLines.push(`${pad}let ${varName} = ${rhs};`);
      } else {
        jsLines.push(`${pad}${varName} = ${rhs};`);
      }
      continue;
    }

    // Statement expression (e.g. print(...), list.append(...))
    jsLines.push(`${pad}${transformPythonExpr(trimmed)};`);
  }

  closeScopesTo(0);

  const pythonRuntimePrelude = `
const print = (...args) => {
  const fmt = (v) => {
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (v === null) return 'None';
    if (typeof v === 'string') return v;
    try { return JSON.stringify(v); } catch { return String(v); }
  };
  console.log(args.map(fmt).join(' '));
};
const len = (x) => (Array.isArray(x) || typeof x === 'string') ? x.length : (x && typeof x === 'object' ? Object.keys(x).length : 0);
const int = (x) => { const n = Math.trunc(Number(x)); if (Number.isNaN(n)) throw new TypeError('ValueError: invalid literal for int(): ' + x); return n; };
const float = (x) => Number(x);
const str = (x) => x === true ? 'True' : x === false ? 'False' : x === null ? 'None' : String(x);
const bool = (x) => Boolean(x);
const abs = (x) => Math.abs(x);
const round = (x, d = 0) => d === 0 ? Math.round(x) : Number(x.toFixed(d));
const min = (...args) => args.length === 1 && Array.isArray(args[0]) ? Math.min(...args[0]) : Math.min(...args);
const max = (...args) => args.length === 1 && Array.isArray(args[0]) ? Math.max(...args[0]) : Math.max(...args);
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const sorted = (arr) => [...arr].sort((a, b) => a - b);
const __pyIn = (needle, haystack) => {
  if (typeof haystack === 'string' || Array.isArray(haystack)) return haystack.includes(needle);
  if (haystack && typeof haystack === 'object') return Object.prototype.hasOwnProperty.call(haystack, needle);
  return false;
};
const __pyRange = (a, b, step = 1) => {
  let start = 0, stop = a;
  if (b !== undefined) { start = a; stop = b; }
  const res = [];
  if (step === 0) throw new RangeError('ValueError: range() arg 3 must not be zero');
  if (step > 0) { for (let i = start; i < stop; i += step) res.push(i); }
  else { for (let i = start; i > stop; i += step) res.push(i); }
  return res;
};
`;

  return `${pythonRuntimePrelude}\n${jsLines.join('\n')}`;
}

function findNextIndent(rawLines: string[], currentIdx: number, currentIndent: number): number {
  for (let i = currentIdx + 1; i < rawLines.length; i++) {
    const stripped = rawLines[i].replace(/#.*$/, '').trim();
    if (!stripped) continue;
    const indent = rawLines[i].match(/^(\s*)/)?.[1].replace(/\t/g, '    ').length ?? 0;
    if (indent <= currentIndent) {
      throw new Error(`INDENTATION_ERROR|line ${i + 1}`);
    }
    return indent;
  }
  return currentIndent + 4;
}

// ============================================================================
// JAVA -> SANDBOXED JS TRANSPILER (Beginner-Complete Subset)
// ============================================================================

function validateJavaSyntax(source: string): void {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  let braceBalance = 0;

  for (let i = 0; i < lines.length; i++) {
    const cleaned = lines[i].replace(/\/\/.*$/, '').trim();
    if (!cleaned) continue;

    for (const ch of cleaned) {
      if (ch === '{') braceBalance++;
      if (ch === '}') braceBalance--;
    }

    // Check statements that obviously miss a trailing semicolon
    const isBlockHeader =
      /^(public|private|protected|class|if|else|for|while|switch|try|catch|finally)\b/.test(
        cleaned
      ) ||
      cleaned.endsWith('{') ||
      cleaned.endsWith('}') ||
      cleaned.startsWith('/*') ||
      cleaned.startsWith('*') ||
      cleaned.endsWith('*/') ||
      cleaned.startsWith('@');

    if (!isBlockHeader && !cleaned.endsWith(';')) {
      throw new Error(`MISSING_SEMICOLON|line ${i + 1}`);
    }

    // Check accidental single = inside if (...)
    const ifCond = cleaned.match(/^(?:else\s+)?if\s*\((.+)\)\s*\{?$/);
    if (ifCond && /[^=!<>]=(?!=)/.test(ifCond[1])) {
      throw new Error('ASSIGN_IN_CONDITION');
    }
  }

  if (braceBalance !== 0) {
    throw new Error('UNBALANCED_BRACES');
  }
}

function transpileJava(source: string, runMainIfPresent: boolean): string {
  validateJavaSyntax(source);

  let code = source.replace(/\r\n/g, '\n');

  // Remove package / import lines
  code = code.replace(/^\s*(package|import)\s+[^;]+;\s*$/gm, '');

  // Unwrap `public class Main { ... }` or `class Main { ... }`
  const classMatch = code.match(/(?:public\s+)?class\s+[A-Za-z_][A-Za-z0-9_]*\s*\{([\s\S]*)\}\s*$/);
  if (classMatch) {
    code = classMatch[1];
  }

  // Convert System.out.println / print
  code = code.replace(/System\.out\.println\s*\(/g, '__javaPrintln(');
  code = code.replace(/System\.out\.print\s*\(/g, '__javaPrintln(');

  // Convert static method declarations: public static int add(int a, int b) {
  code = code.replace(
    /(?:public\s+|private\s+|protected\s+)?(?:static\s+)?(?:void|int|long|double|float|boolean|char|String|Object|int\[\]|double\[\]|String\[\])\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*\{/g,
    (_m, name: string, rawParams: string) => {
      const cleanedParams = rawParams
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const tokens = p.split(/\s+/);
          return tokens[tokens.length - 1].replace(/\[\]$/, '');
        });
      return `function ${name}(${cleanedParams.join(', ')}) {`;
    }
  );

  // Enhanced for-each loop: for (int x : nums)
  code = code.replace(
    /for\s*\(\s*(?:final\s+)?(?:int|long|double|float|boolean|char|String|var)\s+([A-Za-z_][A-Za-z0-9_]*)\s*:\s*([^)]+)\)/g,
    'for (let $1 of $2)'
  );

  // Array literals: new int[]{1, 2, 3} or int[] arr = {1, 2, 3}
  code = code.replace(/new\s+(?:int|long|double|float|String|boolean)\[\]\s*\{([^}]*)\}/g, '[$1]');
  code = code.replace(
    /(?:final\s+)?(?:int|long|double|float|boolean|char|String)\s*\[\]\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*\{([^}]*)\}/g,
    'let $1 = [$2]'
  );
  code = code.replace(
    /(?:final\s+)?(?:int|long|double|float|boolean|char|String)\s*\[\]\s+([A-Za-z_][A-Za-z0-9_]*)\s*=/g,
    'let $1 ='
  );

  // Typed variable declarations (including inside for loops)
  code = code.replace(
    /\bfinal\s+(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)/g,
    'const $1'
  );
  code = code.replace(
    /\b(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)/g,
    'let $1'
  );

  // Java helper APIs -> JS
  code = code.replace(/Integer\.parseInt\s*\(/g, 'parseInt(');
  code = code.replace(/Double\.parseDouble\s*\(/g, 'parseFloat(');
  code = code.replace(/String\.valueOf\s*\(/g, 'String(');
  code = code.replace(/\.equals\s*\(([^)]+)\)/g, ' === ($1)');
  code = code.replace(/\.equalsIgnoreCase\s*\(([^)]+)\)/g, '.toLowerCase() === ($1).toLowerCase()');
  code = code.replace(/\.length\(\)/g, '.length');
  code = code.replace(/\.contains\(/g, '.includes(');
  code = code.replace(/\.indexOf\(/g, '.indexOf(');
  code = code.replace(/\.substring\(/g, '.slice(');

  // Handle simple integer casts (int) expr
  code = code.replace(/\(int\)\s*([A-Za-z0-9_.\(\)\s\/+*%-]+)/g, 'Math.trunc($1)');

  const javaPrelude = `
const __javaPrintln = (...args) => {
  const fmt = (v) => {
    if (v === undefined) return '';
    if (Array.isArray(v)) return '[' + v.join(', ') + ']';
    return String(v);
  };
  console.log(args.map(fmt).join(' '));
};
`;

  const mainTrigger = runMainIfPresent
    ? `\nif (typeof main === 'function') { main([]); }`
    : '';

  return `${javaPrelude}\n${code}\n${mainTrigger}`;
}

// ============================================================================
// ISOLATED WEB WORKER RUNNER (2-SECOND INFINITE LOOP GUARD)
// ============================================================================

function runTranspiledInWorker(
  language: BeginnerLanguage,
  jsCode: string,
  timeoutMs = 2000
): Promise<ExecutionResult> {
  return new Promise((resolve) => {
    const start = performance.now();
    const workerSource = `
      self.onmessage = function(event) {
        const logs = [];
        const consoleProxy = {
          log: (...args) => logs.push(args.map((a) => typeof a === 'string' ? a : JSON.stringify(a)).join(' ')),
          warn: (...args) => logs.push(args.join(' ')),
          error: (...args) => logs.push(args.join(' ')),
        };
        try {
          const fn = new Function('console', event.data.code);
          fn(consoleProxy);
          self.postMessage({ ok: true, logs });
        } catch (err) {
          const formatted = err && err.name ? (err.name + ': ' + err.message) : String(err);
          self.postMessage({ ok: false, logs, error: formatted });
        }
      };
    `;

    const blob = new Blob([workerSource], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    let done = false;

    const cleanup = () => {
      worker.terminate();
      URL.revokeObjectURL(url);
    };

    const timer = window.setTimeout(() => {
      if (done) return;
      done = true;
      cleanup();
      resolve({
        logs: [],
        error: translateBeginnerError(language, 'TIME_LIMIT_EXCEEDED'),
        durationMs: timeoutMs,
      });
    }, timeoutMs);

    worker.onmessage = (event) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      cleanup();
      const durationMs = Math.max(1, Math.round(performance.now() - start));
      if (event.data.ok) {
        resolve({ logs: event.data.logs || [], error: null, durationMs });
      } else {
        resolve({
          logs: event.data.logs || [],
          error: translateBeginnerError(language, event.data.error || 'Runtime error'),
          durationMs,
        });
      }
    };

    worker.onerror = (err) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      cleanup();
      const durationMs = Math.max(1, Math.round(performance.now() - start));
      resolve({
        logs: [],
        error: translateBeginnerError(language, err.message || 'SyntaxError'),
        durationMs,
      });
    };

    worker.postMessage({ code: jsCode });
  });
}

export async function runBeginnerCode(
  language: BeginnerLanguage,
  sourceCode: string
): Promise<ExecutionResult> {
  const start = performance.now();
  try {
    const transpiled =
      language === 'python'
        ? transpilePython(sourceCode)
        : transpileJava(sourceCode, true);
    return await runTranspiledInWorker(language, transpiled);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      logs: [],
      error: translateBeginnerError(language, msg),
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }
}

export async function runJavaScriptSnippet(
  sourceCode: string
): Promise<ExecutionResult> {
  return runTranspiledInWorker('python', sourceCode);
}

export async function runBeginnerTests(
  language: BeginnerLanguage,
  sourceCode: string,
  tests: ProblemTestCase[],
  timeoutMs = 2500
): Promise<TestSuiteResult> {
  const start = performance.now();
  let transpiled = '';
  try {
    transpiled =
      language === 'python'
        ? transpilePython(sourceCode)
        : transpileJava(sourceCode, false);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      passedCount: 0,
      totalCount: tests.length,
      outcomes: tests.map((t) => ({
        id: t.id,
        label: t.label,
        passed: false,
        expected: JSON.stringify(t.expected),
        actual: 'Compile Error',
        error: msg,
      })),
      logs: [],
      error: translateBeginnerError(language, msg),
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }

  return new Promise((resolve) => {
    const workerSource = `
      function deepEqual(a, b) {
        if (Object.is(a, b)) return true;
        if (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-6) return true;
        if (typeof a !== typeof b || a === null || b === null) return false;
        if (Array.isArray(a) && Array.isArray(b)) {
          if (a.length !== b.length) return false;
          return a.every((v, i) => deepEqual(v, b[i]));
        }
        return false;
      }
      const fmtVal = (v) => {
        if (v === undefined) return 'undefined';
        if (v === null) return 'null';
        try { return JSON.stringify(v); } catch { return String(v); }
      };
      self.onmessage = function(event) {
        const { code, tests } = event.data;
        const logs = [];
        const consoleProxy = {
          log: (...args) => logs.push(args.join(' ')),
          warn: (...args) => logs.push(args.join(' ')),
          error: (...args) => logs.push(args.join(' ')),
        };
        try {
          const factory = new Function('console', code + '\\n;return (fnName, args) => { const fn = eval(fnName); return fn(...args); };');
          const caller = factory(consoleProxy);
          const outcomes = tests.map((t) => {
            try {
              const actual = caller(t.fnName, t.args);
              const passed = deepEqual(actual, t.expected);
              return {
                id: t.id,
                label: t.label,
                passed,
                expected: fmtVal(t.expected),
                actual: fmtVal(actual),
                error: null,
              };
            } catch (err) {
              const formatted = err && err.name ? (err.name + ': ' + err.message) : String(err);
              return {
                id: t.id,
                label: t.label,
                passed: false,
                expected: fmtVal(t.expected),
                actual: 'Error',
                error: formatted,
              };
            }
          });
          self.postMessage({ ok: true, outcomes, logs });
        } catch (err) {
          const formatted = err && err.name ? (err.name + ': ' + err.message) : String(err);
          self.postMessage({ ok: false, logs, error: formatted });
        }
      };
    `;

    const blob = new Blob([workerSource], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    let done = false;

    const cleanup = () => {
      worker.terminate();
      URL.revokeObjectURL(url);
    };

    const timer = window.setTimeout(() => {
      if (done) return;
      done = true;
      cleanup();
      resolve({
        passedCount: 0,
        totalCount: tests.length,
        outcomes: tests.map((t) => ({
          id: t.id,
          label: t.label,
          passed: false,
          expected: JSON.stringify(t.expected),
          actual: 'Timed out',
          error: 'TIME_LIMIT_EXCEEDED',
        })),
        logs: [],
        error: translateBeginnerError(language, 'TIME_LIMIT_EXCEEDED'),
        durationMs: timeoutMs,
      });
    }, timeoutMs);

    worker.onmessage = (event) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      cleanup();
      const durationMs = Math.max(1, Math.round(performance.now() - start));
      if (event.data.ok) {
        const outcomes: TestCaseOutcome[] = event.data.outcomes;
        const passedCount = outcomes.filter((o) => o.passed).length;
        const firstErr = outcomes.find((o) => o.error)?.error;
        resolve({
          passedCount,
          totalCount: tests.length,
          outcomes,
          logs: event.data.logs || [],
          error: firstErr ? translateBeginnerError(language, firstErr) : null,
          durationMs,
        });
      } else {
        resolve({
          passedCount: 0,
          totalCount: tests.length,
          outcomes: [],
          logs: event.data.logs || [],
          error: translateBeginnerError(language, event.data.error || 'SyntaxError'),
          durationMs,
        });
      }
    };

    worker.onerror = (err) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      cleanup();
      const durationMs = Math.max(1, Math.round(performance.now() - start));
      resolve({
        passedCount: 0,
        totalCount: tests.length,
        outcomes: [],
        logs: [],
        error: translateBeginnerError(language, err.message || 'SyntaxError'),
        durationMs,
      });
    };

    worker.postMessage({ code: transpiled, tests });
  });
}
