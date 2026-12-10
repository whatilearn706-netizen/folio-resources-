'use client';

import React, { useState } from 'react';
import { BookOpen, ChevronDown, Sparkles } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { LiveCodeRunner } from '@/components/LiveCodeRunner';

const TEMPLATES = [
  {
    id: 'hello',
    label: 'Hello World',
    code: `const name = "Coder";
console.log("Hello, " + name + "!");
console.log("2 + 3 =", 2 + 3);`,
  },
  {
    id: 'pocket-money',
    label: 'Pocket Money Calc',
    code: `const weeklyAllowance = 200;
const spent = 65;
const saved = weeklyAllowance - spent;

console.log("Saved this week:", saved);
if (saved >= 100) {
  console.log("Goal reached!");
} else {
  console.log("Keep saving!");
}`,
  },
  {
    id: 'countdown',
    label: 'Loop Countdown',
    code: `for (let i = 5; i >= 1; i--) {
  console.log("T-minus", i);
}
console.log("Liftoff!");`,
  },
  {
    id: 'scoreboard',
    label: 'Scoreboard Array',
    code: `const players = [
  { name: "Aarav", xp: 140 },
  { name: "Zoya", xp: 210 },
  { name: "Kabir", xp: 175 }
];

for (let i = 0; i < players.length; i++) {
  console.log(players[i].name + " -> " + players[i].xp + " XP");
}`,
  },
  {
    id: 'function-machine',
    label: 'Function Machine',
    code: `function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

console.log("0°C =", celsiusToFahrenheit(0), "°F");
console.log("25°C =", celsiusToFahrenheit(25), "°F");`,
  },
];

const CHEAT_SHEET = [
  { term: 'Variables', snippet: 'const name = "Riya";\nlet score = 0;' },
  { term: 'Decisions', snippet: 'if (score >= 50) {\n  console.log("Pass");\n} else {\n  console.log("Retry");\n}' },
  { term: 'For Loop', snippet: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}' },
  { term: 'Function', snippet: 'function add(a, b) {\n  return a + b;\n}' },
  { term: 'Array', snippet: 'const list = [10, 20, 30];\nconsole.log(list[0], list.length);' },
  { term: 'Object', snippet: 'const user = { name: "Leo", xp: 90 };\nconsole.log(user.name);' },
];

export function PlaygroundClient() {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const [showCheatSheet, setShowCheatSheet] = useState(true);

  const activeTemplate = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>IN-BROWSER SANDBOX</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Beginner JavaScript Playground
            </h1>
            <p className="text-sm text-zinc-400">
              Experiment freely with variables, loops, functions, and objects—zero setup needed.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCheatSheet((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B0D12] border border-white/[0.1] text-xs text-zinc-200 self-start sm:self-auto"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-400" />
            <span>{showCheatSheet ? 'Hide Cheat Sheet' : 'Show Cheat Sheet'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showCheatSheet ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-zinc-500 mr-1">Starter Templates:</span>
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedId(tpl.id)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                tpl.id === selectedId
                  ? 'bg-sky-500/15 border-sky-400/50 text-sky-200'
                  : 'bg-[#0B0D12] border-white/[0.08] text-zinc-300 hover:border-white/[0.2]'
              }`}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        <LiveCodeRunner
          title={`Sandbox · ${activeTemplate.label}`}
          prompt="Edit the code below and click Run Code (or press Cmd/Ctrl + Enter) to see console output."
          starterCode={activeTemplate.code}
          heightClass="h-72"
        />

        {showCheatSheet && (
          <section className="rounded-2xl bg-[#0B0D12] border border-white/[0.09] p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">Beginner Quick Cheat Sheet</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CHEAT_SHEET.map((item) => (
                <div
                  key={item.term}
                  className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08] space-y-2"
                >
                  <div className="text-xs font-mono text-sky-400">{item.term}</div>
                  <pre className="text-[11px] font-mono text-zinc-300 overflow-x-auto leading-relaxed">
                    {item.snippet}
                  </pre>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
