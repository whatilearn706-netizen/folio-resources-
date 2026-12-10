import { CodeTestCase } from '@/data/curriculum';

export interface LogEntry {
  level: 'log' | 'error';
  text: string;
}

export interface TestResult {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface SandboxRunResult {
  logs: LogEntry[];
  error: string | null;
  tests: TestResult[];
  timedOut: boolean;
  durationMs: number;
}

const SANDBOX_SRC_DOC = `<!doctype html>
<html>
  <head><meta charset="utf-8" /></head>
  <body>
    <script>
      function formatValue(val) {
        if (val === null) return 'null';
        if (val === undefined) return 'undefined';
        if (typeof val === 'string') return val;
        if (typeof val === 'number' || typeof val === 'boolean') return String(val);
        if (val instanceof Error) return val.name + ': ' + val.message;
        try {
          return JSON.stringify(val);
        } catch (_e) {
          return String(val);
        }
      }

      function deepEqual(a, b) {
        if (Object.is(a, b)) return true;
        if (typeof a !== typeof b || a === null || b === null) return false;
        if (typeof a !== 'object') return false;
        if (Array.isArray(a) !== Array.isArray(b)) return false;
        if (Array.isArray(a)) {
          if (a.length !== b.length) return false;
          for (var i = 0; i < a.length; i++) {
            if (!deepEqual(a[i], b[i])) return false;
          }
          return true;
        }
        var keysA = Object.keys(a);
        var keysB = Object.keys(b);
        if (keysA.length !== keysB.length) return false;
        for (var j = 0; j < keysA.length; j++) {
          var key = keysA[j];
          if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
          if (!deepEqual(a[key], b[key])) return false;
        }
        return true;
      }

      function pretty(val) {
        if (typeof val === 'string') return JSON.stringify(val);
        return formatValue(val);
      }

      function __expectEqual(actual, expected) {
        if (!deepEqual(actual, expected)) {
          throw new Error('Expected ' + pretty(expected) + ', got ' + pretty(actual));
        }
      }

      function __expectTrue(condition, message) {
        if (!condition) {
          throw new Error(message || 'Expected condition to be true');
        }
      }

      window.addEventListener('message', function (event) {
        var data = event.data;
        if (!data || !data.runId) return;

        var logs = [];
        var rawLogs = [];
        var testResults = [];
        var error = null;

        var sandboxConsole = {
          log: function () {
            var parts = [];
            for (var i = 0; i < arguments.length; i++) {
              parts.push(formatValue(arguments[i]));
            }
            var text = parts.join(' ');
            logs.push({ level: 'log', text: text });
            rawLogs.push(text);
          },
          error: function () {
            var parts = [];
            for (var i = 0; i < arguments.length; i++) {
              parts.push(formatValue(arguments[i]));
            }
            var text = parts.join(' ');
            logs.push({ level: 'error', text: text });
          },
          warn: function () {
            var parts = [];
            for (var i = 0; i < arguments.length; i++) {
              parts.push(formatValue(arguments[i]));
            }
            logs.push({ level: 'log', text: parts.join(' ') });
          }
        };

        try {
          var tests = Array.isArray(data.tests) ? data.tests : [];
          var testBlocks = tests.map(function (t) {
            return (
              'try {\n' +
              '  (function() {\n' +
              '    ' + t.testCode + '\n' +
              '  })();\n' +
              '  __testResults.push({ id: ' + JSON.stringify(t.id) + ', label: ' + JSON.stringify(t.label) + ', passed: true, detail: "Passed" });\n' +
              '} catch (__testErr) {\n' +
              '  __testResults.push({ id: ' + JSON.stringify(t.id) + ', label: ' + JSON.stringify(t.label) + ', passed: false, detail: __testErr && __testErr.message ? __testErr.message : String(__testErr) });\n' +
              '}'
            );
          }).join('\n');

          var fn = new Function(
            'console',
            '__logs',
            '__expectEqual',
            '__expectTrue',
            '__testResults',
            String(data.code || '') + '\n;\n' + testBlocks
          );

          fn(sandboxConsole, rawLogs, __expectEqual, __expectTrue, testResults);
        } catch (err) {
          error = err && err.message ? err.name + ': ' + err.message : String(err);
        }

        event.source.postMessage(
          {
            runId: data.runId,
            logs: logs,
            error: error,
            tests: testResults
          },
          '*'
        );
      });
    </script>
  </body>
</html>`;

export function runJavaScriptInSandbox(
  code: string,
  tests: CodeTestCase[] = [],
  timeoutMs = 2000
): Promise<SandboxRunResult> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve({
      logs: [],
      error: 'Sandbox runner is only available in the browser.',
      tests: [],
      timedOut: false,
      durationMs: 0,
    });
  }

  const startedAt = performance.now();
  const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');

    let settled = false;
    let timerId: number | null = null;

    const cleanup = () => {
      window.removeEventListener('message', onMessage);
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const finish = (result: SandboxRunResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(result);
    };

    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      if (!event.data || event.data.runId !== runId) return;

      const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
      finish({
        logs: Array.isArray(event.data.logs) ? event.data.logs : [],
        error: event.data.error ?? null,
        tests: Array.isArray(event.data.tests) ? event.data.tests : [],
        timedOut: false,
        durationMs,
      });
    };

    window.addEventListener('message', onMessage);

    timerId = window.setTimeout(() => {
      const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
      finish({
        logs: [],
        error: 'Execution timed out after 2 seconds. Check for an infinite loop!',
        tests: [],
        timedOut: true,
        durationMs,
      });
    }, timeoutMs);

    iframe.onload = () => {
      if (settled || !iframe.contentWindow) return;
      iframe.contentWindow.postMessage({ runId, code, tests }, '*');
    };

    iframe.srcdoc = SANDBOX_SRC_DOC;
    document.body.appendChild(iframe);
  });
}
