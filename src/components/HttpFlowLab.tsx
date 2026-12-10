'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Globe, Send, Server, Smartphone } from 'lucide-react';
import { DepthMode } from '@/data/curriculum';

interface HttpScenario {
  id: string;
  label: string;
  method: 'GET' | 'POST';
  path: string;
  requestBody?: string;
  status: number;
  statusText: string;
  responseJson: string;
  simpleSummary: string;
  engineerSummary: string;
}

const SCENARIOS: HttpScenario[] = [
  {
    id: 'profile',
    label: 'Fetch User Profile',
    method: 'GET',
    path: '/api/profile',
    status: 200,
    statusText: '200 OK',
    responseJson: `{
  "name": "Aarav",
  "track": "beginner",
  "xp": 340
}`,
    simpleSummary:
      'Browser asks the server for Aarav’s profile. The kitchen finds it and replies 200 OK with clean JSON data.',
    engineerSummary:
      'Idempotent GET request returns HTTP 200 OK with Content-Type: application/json payload.',
  },
  {
    id: 'missing',
    label: 'Open Missing Route',
    method: 'GET',
    path: '/api/secret-level',
    status: 404,
    statusText: '404 Not Found',
    responseJson: `{
  "error": "Route not found"
}`,
    simpleSummary:
      'Browser asks for `/api/secret-level`, which does not exist on the server. Server politely sends back 404 Not Found.',
    engineerSummary:
      'Server router found no matching handler and returned HTTP 404 client error without crashing.',
  },
  {
    id: 'save-score',
    label: 'Submit Quiz Score',
    method: 'POST',
    path: '/api/quiz-score',
    requestBody: '{ "score": 100 }',
    status: 201,
    statusText: '201 Created',
    responseJson: `{
  "saved": true,
  "newXp": 365
}`,
    simpleSummary:
      'Browser sends NEW score data (`POST`) to save it in the database. Server saves it and replies 201 Created.',
    engineerSummary:
      'POST mutates server state (persisting quiz result) and returns HTTP 201 Created with updated resource summary.',
  },
];

export function HttpFlowLab({ depthMode }: { depthMode: DepthMode }) {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const [stage, setStage] = useState<'idle' | 'requesting' | 'processing' | 'done'>('idle');
  const timersRef = useRef<number[]>([]);

  const scenario = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerRequest = () => {
    clearTimers();
    setStage('requesting');
    const t1 = window.setTimeout(() => setStage('processing'), 450);
    const t2 = window.setTimeout(() => setStage('done'), 900);
    timersRef.current = [t1, t2];
  };

  const selectScenario = (id: string) => {
    clearTimers();
    setSelectedId(id);
    setStage('idle');
  };

  const isErrorStatus = scenario.status >= 400;

  return (
    <div className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
            <Globe className="w-3.5 h-3.5" />
            <span>INTERACTIVE LAB · CLIENT ↔ SERVER SIMULATOR</span>
          </div>
          <h3 className="text-base font-semibold text-white">
            Send a Real-Style HTTP Request
          </h3>
        </div>

        <button
          type="button"
          onClick={triggerRequest}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#050608] text-xs font-semibold self-start sm:self-auto cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send Request</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectScenario(item.id)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
              item.id === selectedId
                ? 'bg-sky-500/15 border-sky-400/50 text-sky-200'
                : 'bg-[#050608] border-white/[0.08] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {item.method} {item.path}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div
          className={`p-4 rounded-xl bg-[#050608] border transition-colors space-y-2 ${
            stage === 'requesting' ? 'border-sky-400/60' : 'border-white/[0.08]'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <Smartphone className="w-4 h-4 text-sky-400" />
            <span>1. CLIENT (BROWSER / APP)</span>
          </div>
          <div className="text-xs font-mono text-sky-300">
            {scenario.method} {scenario.path}
          </div>
          {scenario.requestBody && (
            <pre className="text-[11px] font-mono text-zinc-400 bg-white/[0.03] p-2 rounded-lg overflow-x-auto">
              Body: {scenario.requestBody}
            </pre>
          )}
        </div>

        <div
          className={`p-4 rounded-xl bg-[#050608] border transition-colors flex flex-col justify-center space-y-2 ${
            stage === 'processing' ? 'border-amber-400/60' : 'border-white/[0.08]'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <Server className="w-4 h-4 text-amber-400" />
            <span>2. SERVER (KITCHEN)</span>
          </div>
          <p className="text-xs text-zinc-400">
            {stage === 'idle' && 'Waiting for your request...'}
            {stage === 'requesting' && 'Waiter carrying HTTP request across the internet...'}
            {stage === 'processing' && 'Server checking route, rules, and database...'}
            {stage === 'done' && 'Reply prepared and sent back!'}
          </p>
        </div>

        <div
          className={`p-4 rounded-xl bg-[#050608] border transition-colors space-y-2 ${
            stage === 'done'
              ? isErrorStatus
                ? 'border-rose-400/50'
                : 'border-emerald-400/50'
              : 'border-white/[0.08]'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-300">3. RESPONSE</span>
            {stage === 'done' && (
              <span
                className={`px-2 py-0.5 rounded ${
                  isErrorStatus
                    ? 'bg-rose-500/15 text-rose-300'
                    : 'bg-emerald-500/15 text-emerald-300'
                }`}
              >
                {scenario.statusText}
              </span>
            )}
          </div>
          {stage === 'done' ? (
            <pre className="text-[11px] font-mono text-zinc-200 bg-white/[0.03] p-2.5 rounded-lg overflow-x-auto">
              {scenario.responseJson}
            </pre>
          ) : (
            <p className="text-xs text-zinc-500 italic">Click &quot;Send Request&quot; to see JSON output.</p>
          )}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-xs sm:text-sm text-zinc-200">
        {depthMode === 'simple' ? scenario.simpleSummary : scenario.engineerSummary}
      </div>
    </div>
  );
}
