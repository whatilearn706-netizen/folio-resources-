'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  type CourseTrackMeta,
  getCourseModules,
} from '@/data/beginnerCurriculum';

interface AllStackCardsStageProps {
  completedCheckpoints: string[];
  onSelectLanguage: (lang: CourseLanguageId) => void;
}

type TrackCategory = 'all' | 'backend' | 'web' | 'data' | 'systems';

const CATEGORY_TABS: Array<{ id: TrackCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'web', label: 'Web' },
  { id: 'data', label: 'Data' },
  { id: 'systems', label: 'Systems' },
];

const TRACK_CATEGORY: Record<CourseLanguageId, Exclude<TrackCategory, 'all'>> = {
  java: 'backend',
  python: 'backend',
  html: 'web',
  css: 'web',
  javascript: 'web',
  react: 'web',
  sql: 'data',
  mysql: 'data',
  excel: 'data',
  cpp: 'systems',
  c: 'systems',
};

interface TrackBlueprint {
  eyebrow: string;
  fileName: string;
  accentHex: string;
  outputLine: string;
  lines: Array<{ tokens: Array<{ text: string; color: string }> }>;
}

const C_KW = '#E58A6E';
const C_FN = '#7AB8F5';
const C_STR = '#9FD696';
const C_TY = '#E8C56E';
const C_TX = '#E6E4EC';
const C_CM = '#6E6D7A';

const TRACK_BLUEPRINTS: Record<CourseLanguageId, TrackBlueprint> = {
  java: {
    eyebrow: 'Backend · Strongly Typed OOP',
    fileName: 'Lesson01.java',
    accentHex: '#D95B38',
    outputLine: '> Compiled · Output: Hello CodexBase (4ms)',
    lines: [
      { tokens: [{ text: 'public class ', color: C_KW }, { text: 'Main', color: C_TY }, { text: ' {', color: C_TX }] },
      { tokens: [{ text: '  public static void ', color: C_KW }, { text: 'main', color: C_FN }, { text: '(String[] args) {', color: C_TX }] },
      { tokens: [{ text: '    int ', color: C_KW }, { text: 'streak = ', color: C_TX }, { text: '7', color: C_TY }, { text: ';', color: C_TX }] },
      { tokens: [{ text: '    System.out.', color: C_TX }, { text: 'println', color: C_FN }, { text: '("Hello CodexBase");', color: C_STR }] },
      { tokens: [{ text: '  }', color: C_TX }] },
      { tokens: [{ text: '}', color: C_TX }] },
    ],
  },
  python: {
    eyebrow: 'Automation · AI & Scripting',
    fileName: 'pipeline.py',
    accentHex: '#4E88CC',
    outputLine: '> Executed · [2, 4, 6, 8] · 0 errors',
    lines: [
      { tokens: [{ text: 'def ', color: C_KW }, { text: 'scale_batch', color: C_FN }, { text: '(nums: list[int]):', color: C_TX }] },
      { tokens: [{ text: '    # Clean list comprehension', color: C_CM }] },
      { tokens: [{ text: '    return ', color: C_KW }, { text: '[x * ', color: C_TX }, { text: '2', color: C_TY }, { text: ' for x in nums]', color: C_TX }] },
      { tokens: [{ text: '', color: C_TX }] },
      { tokens: [{ text: 'result = ', color: C_TX }, { text: 'scale_batch', color: C_FN }, { text: '([1, 2, 3, 4])', color: C_TX }] },
      { tokens: [{ text: 'print', color: C_FN }, { text: '(f"Batch: {result}")', color: C_STR }] },
    ],
  },
  html: {
    eyebrow: 'Web Structure · Semantic DOM',
    fileName: 'index.html',
    accentHex: '#E35B2B',
    outputLine: '> DOM Ready · 100% Accessible Landmark',
    lines: [
      { tokens: [{ text: '<main ', color: C_KW }, { text: 'class=', color: C_TY }, { text: '"studio-shell"', color: C_STR }, { text: '>', color: C_KW }] },
      { tokens: [{ text: '  <header>', color: C_KW }] },
      { tokens: [{ text: '    <h1>', color: C_KW }, { text: 'Build Semantic UI', color: C_TX }, { text: '</h1>', color: C_KW }] },
      { tokens: [{ text: '  </header>', color: C_KW }] },
      { tokens: [{ text: '  <section ', color: C_KW }, { text: 'aria-label=', color: C_TY }, { text: '"Lessons"', color: C_STR }, { text: ' />', color: C_KW }] },
      { tokens: [{ text: '</main>', color: C_KW }] },
    ],
  },
  css: {
    eyebrow: 'Visual Systems · Layout & Motion',
    fileName: 'studio.css',
    accentHex: '#3B97D8',
    outputLine: '> Layout · Subgrid 60fps Composite',
    lines: [
      { tokens: [{ text: '.studio-grid ', color: C_TY }, { text: '{', color: C_TX }] },
      { tokens: [{ text: '  display: ', color: C_FN }, { text: 'grid', color: C_STR }, { text: ';', color: C_TX }] },
      { tokens: [{ text: '  grid-template-columns: ', color: C_FN }, { text: 'repeat(3, 1fr)', color: C_TY }, { text: ';', color: C_TX }] },
      { tokens: [{ text: '  gap: ', color: C_FN }, { text: '1.25rem', color: C_TY }, { text: ';', color: C_TX }] },
      { tokens: [{ text: '  transition: ', color: C_FN }, { text: 'transform 280ms ease', color: C_STR }, { text: ';', color: C_TX }] },
      { tokens: [{ text: '}', color: C_TX }] },
    ],
  },
  javascript: {
    eyebrow: 'Interactive Web · Async Runtime',
    fileName: 'runtime.js',
    accentHex: '#E0C722',
    outputLine: '> Resolved · 6 modules loaded (11ms)',
    lines: [
      { tokens: [{ text: 'async function ', color: C_KW }, { text: 'loadTrack', color: C_FN }, { text: '(id) {', color: C_TX }] },
      { tokens: [{ text: '  const ', color: C_KW }, { text: 'res = ', color: C_TX }, { text: 'await ', color: C_KW }, { text: 'fetch', color: C_FN }, { text: '(`/api/${id}`);', color: C_STR }] },
      { tokens: [{ text: '  const ', color: C_KW }, { text: 'data = ', color: C_TX }, { text: 'await ', color: C_KW }, { text: 'res.json();', color: C_TX }] },
      { tokens: [{ text: '  return ', color: C_KW }, { text: 'data.modules;', color: C_TX }] },
      { tokens: [{ text: '}', color: C_TX }] },
    ],
  },
  sql: {
    eyebrow: 'Relational Data · Query Engine',
    fileName: 'queries.sql',
    accentHex: '#38BDF8',
    outputLine: '> 3 rows returned · Index Scan (1.2ms)',
    lines: [
      { tokens: [{ text: 'SELECT ', color: C_KW }, { text: 'track, COUNT(*) ', color: C_TX }, { text: 'AS ', color: C_KW }, { text: 'total', color: C_TY }] },
      { tokens: [{ text: 'FROM ', color: C_KW }, { text: 'chapters', color: C_FN }] },
      { tokens: [{ text: 'WHERE ', color: C_KW }, { text: 'mastered = ', color: C_TX }, { text: 'TRUE', color: C_TY }] },
      { tokens: [{ text: 'GROUP BY ', color: C_KW }, { text: 'track', color: C_TX }] },
      { tokens: [{ text: 'ORDER BY ', color: C_KW }, { text: 'total ', color: C_TX }, { text: 'DESC', color: C_KW }, { text: ';', color: C_TX }] },
    ],
  },
  mysql: {
    eyebrow: 'Database Engine · Schema & Joins',
    fileName: 'schema.sql',
    accentHex: '#009BB5',
    outputLine: '> Query OK · Joined 48 rows (0.9ms)',
    lines: [
      { tokens: [{ text: 'SELECT ', color: C_KW }, { text: 'u.name, p.score', color: C_TX }] },
      { tokens: [{ text: 'FROM ', color: C_KW }, { text: 'learners u', color: C_FN }] },
      { tokens: [{ text: 'INNER JOIN ', color: C_KW }, { text: 'progress p', color: C_FN }] },
      { tokens: [{ text: '  ON ', color: C_KW }, { text: 'p.user_id = u.id', color: C_TX }] },
      { tokens: [{ text: 'WHERE ', color: C_KW }, { text: 'p.streak >= ', color: C_TX }, { text: '5', color: C_TY }, { text: ';', color: C_TX }] },
    ],
  },
  excel: {
    eyebrow: 'Analytics · Formulas & Models',
    fileName: 'forecast.xlsx',
    accentHex: '#21A366',
    outputLine: '> Cell D12: $148,200 · Formula Valid',
    lines: [
      { tokens: [{ text: '// Dynamic Lookup & Cohort Sum', color: C_CM }] },
      { tokens: [{ text: '=XLOOKUP', color: C_FN }, { text: '(A2, Tracks[Key], Tracks[Hours])', color: C_TX }] },
      { tokens: [{ text: '=SUMIFS', color: C_FN }, { text: '(Revenue, Region, ', color: C_TX }, { text: '"APAC"', color: C_STR }, { text: ')', color: C_TX }] },
      { tokens: [{ text: '=IFERROR', color: C_FN }, { text: '(B4 / C4, ', color: C_TX }, { text: '0', color: C_TY }, { text: ')', color: C_TX }] },
    ],
  },
  react: {
    eyebrow: 'Component UI · State & Hooks',
    fileName: 'App.tsx',
    accentHex: '#61DAFB',
    outputLine: '> Fast Refresh · Mounted in 3ms',
    lines: [
      { tokens: [{ text: 'export function ', color: C_KW }, { text: 'TrackCard', color: C_TY }, { text: '({ name }) {', color: C_TX }] },
      { tokens: [{ text: '  const ', color: C_KW }, { text: '[done, setDone] = ', color: C_TX }, { text: 'useState', color: C_FN }, { text: '(false);', color: C_TY }] },
      { tokens: [{ text: '  return (', color: C_KW }] },
      { tokens: [{ text: '    <button ', color: C_KW }, { text: 'onClick=', color: C_TY }, { text: '{() => setDone(true)}', color: C_TX }, { text: '>', color: C_KW }] },
      { tokens: [{ text: '      {name}', color: C_STR }] },
      { tokens: [{ text: '    </button>', color: C_KW }] },
      { tokens: [{ text: '  );', color: C_TX }] },
      { tokens: [{ text: '}', color: C_TX }] },
    ],
  },
  cpp: {
    eyebrow: 'Systems · Memory & Speed',
    fileName: 'graph.cpp',
    accentHex: '#659AD2',
    outputLine: '> g++ -O2 · Binary Ready (0.4ms)',
    lines: [
      { tokens: [{ text: '#include ', color: C_KW }, { text: '<vector>', color: C_STR }] },
      { tokens: [{ text: 'int ', color: C_KW }, { text: 'fastSum', color: C_FN }, { text: '(const std::vector<int>& v) {', color: C_TX }] },
      { tokens: [{ text: '  int ', color: C_KW }, { text: 'acc = ', color: C_TX }, { text: '0', color: C_TY }, { text: ';', color: C_TX }] },
      { tokens: [{ text: '  for ', color: C_KW }, { text: '(int x : v) acc += x;', color: C_TX }] },
      { tokens: [{ text: '  return ', color: C_KW }, { text: 'acc;', color: C_TX }] },
      { tokens: [{ text: '}', color: C_TX }] },
    ],
  },
  c: {
    eyebrow: 'Low-Level · Pointers & Core',
    fileName: 'buffer.c',
    accentHex: '#5C77D4',
    outputLine: '> gcc -Wall · 0 warnings · 0 leaks',
    lines: [
      { tokens: [{ text: '#include ', color: C_KW }, { text: '<stdio.h>', color: C_STR }] },
      { tokens: [{ text: 'int ', color: C_KW }, { text: 'main', color: C_FN }, { text: '(void) {', color: C_TX }] },
      { tokens: [{ text: '  int ', color: C_KW }, { text: 'vals[3] = {10, 20, 30};', color: C_TX }] },
      { tokens: [{ text: '  int ', color: C_KW }, { text: '*ptr = vals;', color: C_TX }] },
      { tokens: [{ text: '  printf', color: C_FN }, { text: '("%d\\n", *(ptr + 1));', color: C_STR }] },
      { tokens: [{ text: '  return ', color: C_KW }, { text: '0', color: C_TY }, { text: ';', color: C_TX }] },
      { tokens: [{ text: '}', color: C_TX }] },
    ],
  },
};

function wrapDelta(idx: number, center: number, count: number): number {
  if (count <= 0) return 0;
  let d = (((idx - center) % count) + count) % count;
  if (d > count / 2) d -= count;
  return d;
}

function normalizeIdx(raw: number, count: number): number {
  if (count <= 0) return 0;
  return ((raw % count) + count) % count;
}

function drawEmblemInViewBox(
  ctx: CanvasRenderingContext2D,
  logoId: CourseTrackMeta['logo']
) {
  switch (logoId) {
    case 'java': {
      const steamGrad = ctx.createLinearGradient(50, 12, 78, 64);
      steamGrad.addColorStop(0, '#F55924');
      steamGrad.addColorStop(1, '#B44522');
      ctx.fillStyle = steamGrad;
      ctx.fill(
        new Path2D(
          'M67.2 14.5c7.2 8.2-8.8 14.4-3.7 24.8 3.5 7.2 12.2 10.2 6.8 19.7-1.4 2.3-3.9 4-3.9 4s8.3-4.1 9.5-12c1.4-9.9-8.3-14.6-6.8-23.2 1-5.8 5.8-10 5.8-10s-4.6-5.7-7.7-3.3Z'
        )
      );
      ctx.fill(
        new Path2D(
          'M53.5 22.8c5.6 6.5-7.2 11.7-2.8 20.4 2.9 5.6 9.7 8.2 5.2 15.8-1.1 1.9-3.1 3.2-3.1 3.2s6.7-3.3 7.6-9.8c1.1-8.1-6.7-12-5.3-19 .9-4.6 4.6-7.9 4.6-7.9s-3.5-4.6-6.2-2.7Z'
        )
      );
      const cupGrad = ctx.createLinearGradient(32, 64, 94, 108);
      cupGrad.addColorStop(0, '#6FA5CE');
      cupGrad.addColorStop(1, '#3B6B91');
      ctx.fillStyle = cupGrad;
      ctx.fill(
        new Path2D(
          'M40.5 67.5h41.8c4 0 6.8 2.8 6.8 6.6 0 3.9-2.8 6.8-6.8 6.8h-5.4c-2.8 9.2-10.7 14.3-19.9 14.3-10.6 0-16.5-6.7-16.5-17.9v-9.8Zm41.8 4.4H77v4.5h5.3c1.5 0 2.6-.9 2.6-2.2s-1.1-2.3-2.6-2.3Z'
        )
      );
      ctx.fill(
        new Path2D(
          'M27.5 96.4c-4.7 2.4 2.8 6.7 31 6.7 24.2 0 34.1-3.6 30.9-6.5-2-1.8-6.5-2.3-11.1-2.5 11.7 1.5 9.1 5.3-19.3 5.3-23.8 0-29.5-2.2-31.5-3Z'
        )
      );
      ctx.fill(
        new Path2D(
          'M33.5 105.6c6.4 2.7 39.4 3.5 50.3-.2 3.5-1.2 5.4-2.8 3.6-4.1-6.1 2.7-23.2 4-36.3 3.5-8.3-.3-15.3-1.2-17.6.8Z'
        )
      );
      ctx.fillStyle = steamGrad;
      ctx.fill(
        new Path2D(
          'M27 111.5c13.6 4.1 51.2 4.1 66.5-.8 2.4-.8 4.1-2.1 2.5-3.1-9.4 3.5-30.7 5.2-49.2 4.3-8.7-.4-16.6-1.5-19.8-.4Z'
        )
      );
      break;
    }
    case 'python': {
      const pyBlue = ctx.createLinearGradient(20, 18, 78, 78);
      pyBlue.addColorStop(0, '#589CD4');
      pyBlue.addColorStop(1, '#366F9E');
      ctx.fillStyle = pyBlue;
      ctx.fill(
        new Path2D(
          'M63.4 18c-21.2 0-19.9 9.2-19.9 9.2v9.6h20.3v2.9H35.5S22 38.1 22 59.4c0 21.4 11.9 20.6 11.9 20.6h7.1V70s-.4-11.9 11.7-11.9h20.1s11.3.2 11.3-10.9V29S85.6 18 63.4 18ZM52.1 24.3a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2Z'
        )
      );
      const pyGold = ctx.createLinearGradient(50, 50, 108, 110);
      pyGold.addColorStop(0, '#FFE468');
      pyGold.addColorStop(1, '#F2C330');
      ctx.fillStyle = pyGold;
      ctx.fill(
        new Path2D(
          'M64.6 110c21.2 0 19.9-9.2 19.9-9.2v-9.6H64.2v-2.9h28.3S106 89.9 106 68.6c0-21.4-11.9-20.6-11.9-20.6h-7.1V58s.4 11.9-11.7 11.9H55.2s-11.3-.2-11.3 10.9V99S42.4 110 64.6 110Zm11.3-6.3a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Z'
        )
      );
      break;
    }
    case 'html':
      ctx.fillStyle = '#E34F26';
      ctx.fill(new Path2D('M24 18h80l-7.2 81.4L64 113l-32.8-13.6L24 18Z'));
      ctx.fillStyle = '#EF652A';
      ctx.fill(new Path2D('M64 25v80.8l26.5-7.4L96.4 25H64Z'));
      ctx.fillStyle = '#EBEBEB';
      ctx.fill(
        new Path2D(
          'M64 54.8H49l-1-11.8h16V31.5H36.6l.3 3.2 2.7 30.1H64V54.8Zm0 30.2h-.1l-11.3-3-.7-8.1H40.3l1.3 15.7 22.3 6.2h.1V85Z'
        )
      );
      ctx.fillStyle = '#FFFFFF';
      ctx.fill(
        new Path2D(
          'M63.9 54.8v9.8h13.7l-1.3 14.5-12.4 3.4v12.1l22.4-6.2.2-1.9 2.6-28.8.2-2.9H63.9Zm0-23.3V43h26.2l.2-2.5.5-5.4.3-3.6H63.9Z'
        )
      );
      break;
    case 'css':
      ctx.fillStyle = '#1572B6';
      ctx.fill(new Path2D('M24 18h80l-7.2 81.4L64 113l-32.8-13.6L24 18Z'));
      ctx.fillStyle = '#33A9DC';
      ctx.fill(new Path2D('M64 25v80.8l26.5-7.4L96.4 25H64Z'));
      ctx.fillStyle = '#EBEBEB';
      ctx.fill(
        new Path2D(
          'M64 54.8H49.4l-1-11.8H64V31.5H36.6l.3 3.2 2.7 30.1H64V54.8Zm0 30.2h-.1l-11.3-3-.7-8.1H40.3l1.3 15.7 22.3 6.2h.1V85Z'
        )
      );
      ctx.fillStyle = '#FFFFFF';
      ctx.fill(
        new Path2D(
          'M63.9 54.8v9.8h13.7l-1.3 14.5-12.4 3.4v12.1l22.4-6.2.2-1.9 2.6-28.8.2-2.9H63.9Zm0-23.3V43h26.2l.2-2.5.5-5.4.3-3.6H63.9Z'
        )
      );
      break;
    case 'javascript':
      ctx.fillStyle = '#F2DC1E';
      ctx.beginPath();
      ctx.roundRect(18, 18, 92, 92, 16);
      ctx.fill();
      ctx.fillStyle = '#111111';
      ctx.fill(
        new Path2D(
          'M62.8 87.2c0 8.9-5.2 13.1-12.9 13.1-7 0-11-3.6-13-8l7.1-4.3c1.3 2.4 2.5 4.5 5.6 4.5 2.8 0 4.6-1.1 4.6-5.5V57.2h8.6v30Zm35.9.4c0 7.8-6.1 12.7-15.1 12.7-8.1 0-13.3-3.9-15.9-8.9l7.1-4.1c1.8 3 4.2 5.3 8.4 5.3 3.6 0 5.9-1.8 5.9-4.3 0-3-2.4-4-6.3-5.8l-2.2-.9c-6.3-2.7-10.6-6-10.6-13.1 0-6.5 5-11.5 12.8-11.5 5.5 0 9.6 1.9 12.4 7l-6.8 4.3c-1.5-2.7-3.1-3.7-5.6-3.7-2.6 0-4.1 1.6-4.1 3.7 0 2.6 1.6 3.7 5.4 5.3l2.2.9c7.4 3.2 12.4 6.4 12.4 13Z'
        )
      );
      break;
    case 'sql': {
      ctx.lineWidth = 3.8;
      ctx.strokeStyle = '#38BDF8';
      ctx.fillStyle = '#075985';
      const p1 = new Path2D('M28 76v20c0 8.2 16.1 14.8 36 14.8S100 104.2 100 96V76');
      ctx.fill(p1);
      ctx.stroke(p1);
      ctx.fillStyle = '#0369A1';
      const p2 = new Path2D('M28 55v21c0 8.2 16.1 14.8 36 14.8S100 84.2 100 76V55');
      ctx.fill(p2);
      ctx.stroke(p2);
      ctx.fillStyle = '#0284C7';
      ctx.strokeStyle = '#7DD3FC';
      const p3 = new Path2D('M28 34v21c0 8.2 16.1 14.8 36 14.8S100 63.2 100 55V34');
      ctx.fill(p3);
      ctx.stroke(p3);
      const topGrad = ctx.createLinearGradient(28, 20, 100, 48);
      topGrad.addColorStop(0, '#38BDF8');
      topGrad.addColorStop(1, '#0369A1');
      ctx.fillStyle = topGrad;
      ctx.strokeStyle = '#BAE6FD';
      ctx.beginPath();
      ctx.ellipse(64, 34, 36, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(224,242,254,0.28)';
      ctx.beginPath();
      ctx.ellipse(64, 34, 20, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'mysql': {
      const mGrad = ctx.createLinearGradient(20, 24, 104, 94);
      mGrad.addColorStop(0, '#009BB5');
      mGrad.addColorStop(1, '#006077');
      ctx.fillStyle = mGrad;
      ctx.fill(
        new Path2D(
          'M104 88c-11.2-3.7-18.3-10.9-23.4-21.6-5.2-11-9-24.8-21.2-32.8-6.6-4.3-15.9-5.3-24.5-2.1-7 2.6-12.3 8.1-15 15.1-1 2.6.2 4.5 2.4 4.1 4.9-.9 9.5-.1 13.6 2.7-2.7-5 .9-10.5 7.6-11.2 6.6-.7 12.2 3.1 15.9 8.9 4.7 7.3 7.2 17.3 12.7 25.4 5.7 8.4 13.2 13.9 23.1 16.7 3.7 1 7.4 1.4 10.7.8 2.5-.5 2.1-3.9-2-3.2Z'
        )
      );
      ctx.strokeStyle = '#F29111';
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke(new Path2D('M54.5 33.5c3.7-5.2 9.7-8.1 15.7-7-3.1 2.8-5.1 6-5.9 9.8'));
      ctx.stroke(new Path2D('M24 98.5h80'));
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath();
      ctx.arc(38, 43, 2.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'excel': {
      ctx.fillStyle = '#185C37';
      ctx.beginPath();
      ctx.roundRect(40, 20, 66, 88, 10);
      ctx.fill();
      ctx.fillStyle = '#21A366';
      ctx.fill(new Path2D('M40 20h33v22H40V20Z'));
      ctx.fillStyle = '#33C481';
      ctx.fill(new Path2D('M73 20h33v22H73V20Z'));
      ctx.fillStyle = '#107C41';
      ctx.fill(new Path2D('M40 42h33v22H40V42Z'));
      ctx.fillStyle = '#21A366';
      ctx.fill(new Path2D('M73 42h33v22H73V42Z'));
      ctx.fillStyle = '#185C37';
      ctx.fill(new Path2D('M40 64h33v22H40V64Z'));
      ctx.fillStyle = '#107C41';
      ctx.fill(new Path2D('M73 64h33v22H73V64Z'));
      ctx.fillStyle = '#0E4728';
      ctx.fill(new Path2D('M40 86h66v12a10 10 0 0 1-10 10H40V86Z'));
      ctx.fillStyle = '#107C41';
      ctx.beginPath();
      ctx.roundRect(18, 36, 54, 56, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(51,196,129,0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill(
        new Path2D(
          'M34.5 50.5 45 63.8l-10.5 13.7h7.3l6.8-9.2 6.8 9.2h7.3L52.2 63.8l10.5-13.3h-7.2L48.7 59.3l-6.8-8.8h-7.4Z'
        )
      );
      break;
    }
    case 'react': {
      ctx.fillStyle = 'rgba(97,218,251,0.2)';
      ctx.fill(new Path2D('M64 45L81 55L81 73L64 83L47 73L47 55Z'));
      ctx.fillStyle = '#61DAFB';
      ctx.beginPath();
      ctx.arc(64, 64, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#61DAFB';
      ctx.lineWidth = 5.2;
      for (const deg of [0, 60, 120]) {
        ctx.save();
        ctx.translate(64, 64);
        ctx.rotate((deg * Math.PI) / 180);
        ctx.beginPath();
        ctx.ellipse(0, 0, 44, 17, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'cpp':
      ctx.fillStyle = '#00599C';
      ctx.fill(new Path2D('M64 17L104 40L104 88L64 111L24 88L24 40Z'));
      ctx.fillStyle = '#004482';
      ctx.fill(new Path2D('M64 64L104 40L104 88L64 111Z'));
      ctx.fillStyle = 'rgba(101,154,210,0.45)';
      ctx.fill(new Path2D('M24 88L64 64L104 88L64 111Z'));
      ctx.fillStyle = '#FFFFFF';
      ctx.fill(
        new Path2D(
          'M70.5 75.5a18 18 0 1 1 0-23l-8.5 6.3a7.8 7.8 0 1 0 0 10.4l8.5 6.3Z'
        )
      );
      ctx.fill(
        new Path2D(
          'M75.5 61.8h3.8V58h3.3v3.8h3.8v3.3h-3.8v3.8h-3.3v-3.8h-3.8v-3.3Z'
        )
      );
      ctx.fill(
        new Path2D(
          'M89.2 61.8H93V58h3.3v3.8h3.8v3.3h-3.8v3.8H93v-3.8h-3.8v-3.3Z'
        )
      );
      break;
    case 'c':
    default:
      ctx.fillStyle = '#3949AB';
      ctx.fill(new Path2D('M64 17L104 40L104 88L64 111L24 88L24 40Z'));
      ctx.fillStyle = '#283593';
      ctx.fill(new Path2D('M64 64L104 40L104 88L64 111Z'));
      ctx.fillStyle = 'rgba(121,134,203,0.4)';
      ctx.fill(new Path2D('M24 88L64 64L104 88L64 111Z'));
      ctx.fillStyle = '#FFFFFF';
      ctx.fill(
        new Path2D(
          'M82 79a23.8 23.8 0 1 1 0-30l-10.5 7.8a11 11 0 1 0 0 14.4L82 79Z'
        )
      );
      break;
  }
}

// Dark-glass interactive IDE blueprint + glowing track emblem for WebGL sampling
function createTrackTextureCanvas(
  track: CourseTrackMeta,
  bp: TrackBlueprint
): HTMLCanvasElement {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // 1. Smoked dark-glass IDE backdrop
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#16151C');
  bg.addColorStop(0.55, '#111016');
  bg.addColorStop(1, '#0B0A0E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural drafting grid lines inside the glass panel
  ctx.strokeStyle = 'rgba(255,255,255,0.032)';
  ctx.lineWidth = 1;
  for (let gx = 128; gx < w; gx += 128) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 128; gy < h; gy += 128) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Soft track-accent spotlight strictly behind emblem on right half
  const emblemCenterX = w * 0.78;
  const emblemCenterY = h * 0.48;
  const spot = ctx.createRadialGradient(
    emblemCenterX,
    emblemCenterY,
    24,
    emblemCenterX,
    emblemCenterY,
    290
  );
  spot.addColorStop(0, `${bp.accentHex}38`);
  spot.addColorStop(0.55, `${bp.accentHex}12`);
  spot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, w, h);

  // 2. IDE Window Header Bar (top chrome)
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  ctx.fillRect(0, 0, w, 58);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(0, 58);
  ctx.lineTo(w, 58);
  ctx.stroke();

  // Right-aligned file pill & LIVE COMPILER badge in chrome bar
  ctx.font = '500 16px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.62)';
  ctx.textAlign = 'left';
  ctx.fillText(bp.fileName, 240, 35);

  // Live indicator dot + status
  ctx.fillStyle = '#34D399';
  ctx.beginPath();
  ctx.arc(w - 178, 29, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.56)';
  ctx.textAlign = 'right';
  ctx.fillText('LIVE COMPILER', w - 42, 34);

  // 3. Syntax-Highlighted Code Block (starts at x=240 so left-side display title stays 100% crisp)
  const codeStartX = 240;
  const codeStartY = 128;
  const lineHeight = 46;

  bp.lines.forEach((line, idx) => {
    const y = codeStartY + idx * lineHeight;
    ctx.font = '500 15px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.textAlign = 'right';
    ctx.fillText(String(idx + 1).padStart(2, '0'), codeStartX - 20, y);

    ctx.textAlign = 'left';
    ctx.font = '500 20px ui-monospace, SFMono-Regular, Menlo, monospace';
    let curX = codeStartX;
    for (const tok of line.tokens) {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, curX, y);
      curX += ctx.measureText(tok.text).width;
    }
  });

  // 4. Sculpted Official Emblem anchored right
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  const emblemSize = 204;
  ctx.translate(emblemCenterX - emblemSize / 2, emblemCenterY - emblemSize / 2);
  ctx.scale(emblemSize / 128, emblemSize / 128);
  drawEmblemInViewBox(ctx, track.logo);
  ctx.restore();

  // 5. Execution Output Console Bar at bottom
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.fillRect(0, h - 68, w, 68);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(0, h - 68);
  ctx.lineTo(w, h - 68);
  ctx.stroke();

  ctx.font = '500 16px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(167, 243, 208, 0.85)';
  ctx.textAlign = 'left';
  ctx.fillText(bp.outputLine, 240, h - 28);

  // Subtle dark left readability gradient so large white display title overlaps cleanly
  const leftShade = ctx.createLinearGradient(0, 0, w * 0.25, 0);
  leftShade.addColorStop(0, 'rgba(12, 11, 16, 0.72)');
  leftShade.addColorStop(1, 'rgba(12, 11, 16, 0)');
  ctx.fillStyle = leftShade;
  ctx.fillRect(0, 0, w * 0.25, h);

  // Glass border rim
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  // Fine isotropic film grain (xorshift32)
  const imgData = ctx.getImageData(0, 0, w, h);
  const pixels = imgData.data;
  let seed = 0x9e3779b9;
  for (let i = 0; i < pixels.length; i += 4) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const grain = (((seed >>> 24) & 0xff) / 255 - 0.5) * 6;
    pixels[i] = Math.max(0, Math.min(255, pixels[i] + grain));
    pixels[i + 1] = Math.max(0, Math.min(255, pixels[i + 1] + grain));
    pixels[i + 2] = Math.max(0, Math.min(255, pixels[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);

  return canvas;
}

const VERTEX_SHADER_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `
precision mediump float;
varying vec2 v_uv;

uniform sampler2D u_texA;
uniform sampler2D u_texB;
uniform float u_mix;
uniform float u_warp;
uniform float u_chroma;
uniform float u_expand;
uniform float u_time;
uniform vec4 u_rect;
uniform vec2 u_mouse;

vec3 sampleBlended(vec2 uv, vec2 mouseOffset, float chromaOffset) {
  vec2 uvA = clamp(uv + mouseOffset + vec2(0.0, -u_mix * 0.085), 0.0, 1.0);
  vec2 uvB = clamp(uv + mouseOffset + vec2(0.0, (1.0 - u_mix) * 0.085), 0.0, 1.0);

  vec2 cOff = vec2(chromaOffset * 0.65, chromaOffset);
  vec3 colA = vec3(
    texture2D(u_texA, clamp(uvA + cOff, 0.0, 1.0)).r,
    texture2D(u_texA, uvA).g,
    texture2D(u_texA, clamp(uvA - cOff, 0.0, 1.0)).b
  );
  vec3 colB = vec3(
    texture2D(u_texB, clamp(uvB + cOff, 0.0, 1.0)).r,
    texture2D(u_texB, uvB).g,
    texture2D(u_texB, clamp(uvB - cOff, 0.0, 1.0)).b
  );
  return mix(colA, colB, u_mix);
}

void main() {
  vec2 rectMin = u_rect.xy;
  vec2 rectMax = u_rect.zw;
  vec2 rectSize = max(rectMax - rectMin, vec2(0.001));
  vec2 local = (v_uv - rectMin) / rectSize;

  // Dynamic concave pincushion warp + live cursor liquid lens refraction
  vec2 p = local - 0.5;
  float expandPinch = sin(u_expand * 3.14159265) * 0.34;
  float idleBreath = sin(u_time * 1.15) * 0.012;
  float pinch = (u_warp * (1.0 - u_expand) + expandPinch + idleBreath * (1.0 - u_expand));

  vec2 q = p;
  q.y *= 1.0 + pinch * (1.0 - 3.6 * p.x * p.x);
  q.x *= 1.0 + pinch * 0.45 * (1.0 - 3.6 * p.y * p.y);
  vec2 warpedLocal = q + 0.5;

  float edge = 0.004;
  float maskX = smoothstep(0.0, edge, warpedLocal.x) * (1.0 - smoothstep(1.0 - edge, 1.0, warpedLocal.x));
  float maskY = smoothstep(0.0, edge, warpedLocal.y) * (1.0 - smoothstep(1.0 - edge, 1.0, warpedLocal.y));
  float alpha = mix(maskX * maskY, 1.0, smoothstep(0.86, 1.0, u_expand));

  // Cursor-driven subtle liquid ripple around pointer inside the frame
  vec2 localMouse = (u_mouse - rectMin) / rectSize;
  vec2 toMouse = warpedLocal - localMouse;
  float distM = length(toMouse);
  float ripple = exp(-distM * 7.5) * 0.014 * (1.0 - u_expand);
  vec2 lensUV = warpedLocal + p * (pinch * 0.1) + normalize(toMouse + vec2(0.0001)) * ripple;

  vec2 mouseShift = (u_mouse - 0.5) * vec2(-0.022, -0.016) * (1.0 - u_expand * 0.35);
  float liveChroma = u_chroma + ripple * 0.25;
  vec3 texCol = sampleBlended(lensUV, mouseShift, liveChroma);

  vec3 bgCol = vec3(19.0 / 255.0, 18.0 / 255.0, 23.0 / 255.0);
  vec3 finalCol = mix(bgCol, texCol, alpha);
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

export function AllStackCardsStage({
  completedCheckpoints,
  onSelectLanguage,
}: AllStackCardsStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const titleRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [category, setCategory] = useState<TrackCategory>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [expandingId, setExpandingId] = useState<CourseLanguageId | null>(null);

  const visibleTracks = useMemo(() => {
    if (category === 'all') return COURSE_TRACKS;
    return COURSE_TRACKS.filter((t) => TRACK_CATEGORY[t.id] === category);
  }, [category]);

  const visibleTracksRef = useRef<CourseTrackMeta[]>(visibleTracks);
  visibleTracksRef.current = visibleTracks;

  const trackStatsMap = useMemo(() => {
    const map: Record<string, { modules: number; completed: number }> = {};
    COURSE_TRACKS.forEach((t) => {
      const mods = getCourseModules(t.id);
      const completed = mods.filter((m) =>
        m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
      ).length;
      map[t.id] = { modules: mods.length, completed };
    });
    return map;
  }, [completedCheckpoints]);

  const targetFloatIdxRef = useRef(0);
  const currentFloatIdxRef = useRef(0);
  const currentTexIdxRef = useRef(0);
  const prevTexIdxRef = useRef(0);
  const velocityRef = useRef(0);
  const warpPulseRef = useRef(0);
  const mouseNormRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const cursorTargetRef = useRef<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });
  const cursorRenderRef = useRef<{ x: number; y: number; scale: number }>({
    x: 0,
    y: 0,
    scale: 1,
  });
  const expandTargetRef = useRef(0);
  const expandProgressRef = useRef(0);
  const pendingSelectRef = useRef<CourseLanguageId | null>(null);
  const activeIdxRef = useRef(0);
  const hoveredIdxRef = useRef<number | null>(null);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    lastY: number;
    movedPx: number;
  }>({ active: false, lastY: 0, movedPx: 0 });

  const handleSelectCategory = (nextCat: TrackCategory) => {
    if (expandingId) return;
    setCategory(nextCat);
    setActiveIdx(0);
    activeIdxRef.current = 0;
    setHoveredIdx(null);
    hoveredIdxRef.current = null;
    targetFloatIdxRef.current = 0;
    currentFloatIdxRef.current = 0;
    currentTexIdxRef.current = 0;
    prevTexIdxRef.current = 0;
    warpPulseRef.current = 0.65;
  };

  const focusTrackByIndex = (idx: number, pulseStrength = 0.72) => {
    const count = visibleTracksRef.current.length;
    const cur = targetFloatIdxRef.current;
    const baseMod = normalizeIdx(Math.round(cur), count);
    const delta = wrapDelta(idx, baseMod, count);
    targetFloatIdxRef.current = Math.round(cur) + delta;
    warpPulseRef.current = Math.max(warpPulseRef.current, pulseStrength);
  };

  const triggerOpenTrack = (track: CourseTrackMeta, idx: number) => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      onSelectLanguage(track.id);
      return;
    }

    hoveredIdxRef.current = idx;
    setHoveredIdx(idx);
    focusTrackByIndex(idx, 1.0);
    setActiveIdx(idx);
    activeIdxRef.current = idx;
    setExpandingId(track.id);
    expandTargetRef.current = 1;
    pendingSelectRef.current = track.id;

    window.setTimeout(() => {
      if (pendingSelectRef.current === track.id) {
        onSelectLanguage(track.id);
      }
    }, 420);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });

    let program: WebGLProgram | null = null;
    const textureById: Record<string, WebGLTexture> = {};
    let uniforms: {
      texA: WebGLUniformLocation | null;
      texB: WebGLUniformLocation | null;
      mix: WebGLUniformLocation | null;
      warp: WebGLUniformLocation | null;
      chroma: WebGLUniformLocation | null;
      expand: WebGLUniformLocation | null;
      time: WebGLUniformLocation | null;
      rect: WebGLUniformLocation | null;
      mouse: WebGLUniformLocation | null;
    } | null = null;

    if (gl) {
      const compile = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };
      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
              gl.STATIC_DRAW
            );
            const loc = gl.getAttribLocation(program, 'a_pos');
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

            uniforms = {
              texA: gl.getUniformLocation(program, 'u_texA'),
              texB: gl.getUniformLocation(program, 'u_texB'),
              mix: gl.getUniformLocation(program, 'u_mix'),
              warp: gl.getUniformLocation(program, 'u_warp'),
              chroma: gl.getUniformLocation(program, 'u_chroma'),
              expand: gl.getUniformLocation(program, 'u_expand'),
              time: gl.getUniformLocation(program, 'u_time'),
              rect: gl.getUniformLocation(program, 'u_rect'),
              mouse: gl.getUniformLocation(program, 'u_mouse'),
            };

            COURSE_TRACKS.forEach((track) => {
              const texCanvas = createTrackTextureCanvas(
                track,
                TRACK_BLUEPRINTS[track.id]
              );
              const tex = gl.createTexture();
              if (!tex) return;
              gl.bindTexture(gl.TEXTURE_2D, tex);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
              gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA,
                gl.RGBA,
                gl.UNSIGNED_BYTE,
                texCanvas
              );
              textureById[track.id] = tex;
            });
          }
        }
      }
    }

    const fallbackById: Record<string, HTMLCanvasElement> = {};
    if (!gl || !program || Object.keys(textureById).length === 0) {
      COURSE_TRACKS.forEach((t) => {
        fallbackById[t.id] = createTrackTextureCanvas(
          t,
          TRACK_BLUEPRINTS[t.id]
        );
      });
    }
    const ctx2d =
      Object.keys(fallbackById).length > 0 ? canvas.getContext('2d') : null;

    const syncCanvasResolution = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(320, stage.clientWidth);
      const h = Math.max(320, stage.clientHeight);
      if (
        canvas.width !== Math.round(w * dpr) ||
        canvas.height !== Math.round(h * dpr)
      ) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };
    syncCanvasResolution();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(syncCanvasResolution)
        : null;
    ro?.observe(stage);

    let rafId = 0;
    let lastNow = performance.now();
    const startClock = lastNow;

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;
      const elapsedSec = prefersReduced ? 0 : (now - startClock) / 1000;

      const list = visibleTracksRef.current;
      const count = Math.max(1, list.length);

      const smooth = prefersReduced ? 1 : Math.min(1, dt * 13);
      const diffIdx = targetFloatIdxRef.current - currentFloatIdxRef.current;
      if (Math.abs(diffIdx) < 0.004) {
        currentFloatIdxRef.current = targetFloatIdxRef.current;
      } else {
        currentFloatIdxRef.current += diffIdx * smooth;
      }

      let targetTexIdx = currentFloatIdxRef.current;
      const curHover = hoveredIdxRef.current;
      if (curHover !== null && curHover < count) {
        const curTexMod = normalizeIdx(
          Math.round(currentTexIdxRef.current),
          count
        );
        const texDelta = wrapDelta(curHover, curTexMod, count);
        targetTexIdx = Math.round(currentTexIdxRef.current) + texDelta;
      } else {
        while (targetTexIdx - currentTexIdxRef.current > count / 2) {
          currentTexIdxRef.current += count;
          prevTexIdxRef.current += count;
        }
        while (targetTexIdx - currentTexIdxRef.current < -count / 2) {
          currentTexIdxRef.current -= count;
          prevTexIdxRef.current -= count;
        }
      }

      const diffTex = targetTexIdx - currentTexIdxRef.current;
      if (Math.abs(diffTex) < 0.004) {
        currentTexIdxRef.current = targetTexIdx;
      } else {
        currentTexIdxRef.current += diffTex * Math.min(1, dt * 13);
      }

      const rawVel =
        (currentTexIdxRef.current - prevTexIdxRef.current) /
        Math.max(0.008, dt);
      prevTexIdxRef.current = currentTexIdxRef.current;

      velocityRef.current +=
        (rawVel - velocityRef.current) * Math.min(1, dt * 14);
      if (Math.abs(velocityRef.current) < 0.01) velocityRef.current = 0;
      warpPulseRef.current *= Math.pow(0.015, dt);
      if (warpPulseRef.current < 0.005) warpPulseRef.current = 0;

      const diffExpand = expandTargetRef.current - expandProgressRef.current;
      if (Math.abs(diffExpand) < 0.004) {
        expandProgressRef.current = expandTargetRef.current;
      } else {
        expandProgressRef.current += diffExpand * Math.min(1, dt * 7.5);
      }

      const nearest = normalizeIdx(Math.round(currentFloatIdxRef.current), count);
      if (nearest !== activeIdxRef.current) {
        activeIdxRef.current = nearest;
        setActiveIdx(nearest);
      }

      const ring = cursorRingRef.current;
      if (ring && !prefersReduced) {
        const ct = cursorTargetRef.current;
        const cr = cursorRenderRef.current;
        cr.x += (ct.x - cr.x) * Math.min(1, dt * 18);
        cr.y += (ct.y - cr.y) * Math.min(1, dt * 18);
        const targetScale = curHover !== null ? 1.32 : 1;
        cr.scale += (targetScale - cr.scale) * Math.min(1, dt * 14);
        ring.style.transform = `translate3d(${cr.x.toFixed(1)}px, ${cr.y.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${cr.scale.toFixed(3)})`;
        ring.style.opacity =
          ct.visible && expandProgressRef.current < 0.15 ? '1' : '0';
      }

      const stageW = stage.clientWidth || 1200;
      const stageH = stage.clientHeight || 680;
      const isCompact = stageW < 640;
      const rowSpacing = isCompact
        ? 108
        : Math.min(176, Math.max(128, stageH * 0.21));
      const expandVal = expandProgressRef.current;

      list.forEach((track, i) => {
        const el = titleRefs.current[track.id];
        if (!el) return;

        const baseFloor = Math.floor(currentFloatIdxRef.current);
        const curMod = normalizeIdx(baseFloor, count);
        const frac = currentFloatIdxRef.current - baseFloor;
        const delta = wrapDelta(i, curMod, count) - frac;

        const yOffset = delta * rowSpacing;
        const absDelta = Math.abs(delta);
        const isExpandedTarget = pendingSelectRef.current === track.id;

        const opacity = isExpandedTarget
          ? 1
          : expandVal > 0.02
          ? Math.max(0, 1 - expandVal * 2.4)
          : Math.max(0, 1 - Math.max(0, absDelta - 1.0) * 1.05);

        el.style.transform = `translate3d(0, calc(-50% + ${yOffset.toFixed(
          1
        )}px), 0)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents =
          opacity > 0.15 && expandVal < 0.25 ? 'auto' : 'none';
      });

      const floatVal = currentTexIdxRef.current;
      const floorIdx = Math.floor(floatVal);
      const texMix = floatVal - floorIdx;
      const idxA = normalizeIdx(floorIdx, count);
      const idxB = normalizeIdx(floorIdx + 1, count);
      const trackA = list[idxA] || COURSE_TRACKS[0];
      const trackB = list[idxB] || trackA;

      const warpAmount = prefersReduced
        ? 0
        : Math.min(
            0.34,
            Math.abs(velocityRef.current) * 0.036 + warpPulseRef.current * 0.18
          );
      const chromaAmount = prefersReduced
        ? 0
        : Math.min(
            0.03,
            Math.abs(velocityRef.current) * 0.0022 +
              warpPulseRef.current * 0.009 +
              expandVal * (1 - expandVal) * 0.034
          );

      const baseRect = isCompact
        ? [0.08, 0.25, 0.95, 0.72]
        : [0.195, 0.21, 0.855, 0.77];
      const rx0 = baseRect[0] * (1 - expandVal);
      const ry0 = baseRect[1] * (1 - expandVal);
      const rx1 = baseRect[2] + (1 - baseRect[2]) * expandVal;
      const ry1 = baseRect[3] + (1 - baseRect[3]) * expandVal;

      const texA = textureById[trackA.id];
      const texB = textureById[trackB.id];

      if (gl && program && uniforms && texA && texB) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texA);
        gl.uniform1i(uniforms.texA, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, texB);
        gl.uniform1i(uniforms.texB, 1);

        gl.uniform1f(uniforms.mix, texMix);
        gl.uniform1f(uniforms.warp, warpAmount);
        gl.uniform1f(uniforms.chroma, chromaAmount);
        gl.uniform1f(uniforms.expand, expandVal);
        gl.uniform1f(uniforms.time, elapsedSec);
        gl.uniform4f(uniforms.rect, rx0, ry0, rx1, ry1);
        gl.uniform2f(
          uniforms.mouse,
          mouseNormRef.current.x,
          mouseNormRef.current.y
        );

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (ctx2d) {
        const cw = canvas.width;
        const ch = canvas.height;
        ctx2d.fillStyle = '#131217';
        ctx2d.fillRect(0, 0, cw, ch);
        const cA = fallbackById[trackA.id];
        const cB = fallbackById[trackB.id];
        if (cA && cB) {
          const x = rx0 * cw;
          const y = ry0 * ch;
          const rw = (rx1 - rx0) * cw;
          const rh = (ry1 - ry0) * ch;
          ctx2d.save();
          ctx2d.globalAlpha = 1 - texMix;
          ctx2d.drawImage(cA, x, y, rw, rh);
          ctx2d.globalAlpha = texMix;
          ctx2d.drawImage(cB, x, y, rw, rh);
          ctx2d.restore();
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      ro?.disconnect();
      if (gl) {
        Object.values(textureById).forEach((t) => gl.deleteTexture(t));
        if (program) gl.deleteProgram(program);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scheduleSnapToNearest = () => {
    if (wheelSnapTimerRef.current !== null) {
      window.clearTimeout(wheelSnapTimerRef.current);
    }
    wheelSnapTimerRef.current = window.setTimeout(() => {
      targetFloatIdxRef.current = Math.round(targetFloatIdxRef.current);
    }, 110);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (expandingId) return;
    if (hoveredIdxRef.current !== null) {
      hoveredIdxRef.current = null;
      setHoveredIdx(null);
    }
    const primary =
      Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(primary) < 0.5) return;
    targetFloatIdxRef.current += primary * 0.004;
    warpPulseRef.current = Math.min(
      1,
      warpPulseRef.current + Math.min(0.45, Math.abs(primary) * 0.004)
    );
    scheduleSnapToNearest();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (expandingId) return;
    dragStateRef.current = {
      active: true,
      lastY: e.clientY,
      movedPx: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (stage) {
      const rect = stage.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      if (!cursorTargetRef.current.visible) {
        cursorRenderRef.current.x = localX;
        cursorRenderRef.current.y = localY;
      }
      cursorTargetRef.current = {
        x: localX,
        y: localY,
        visible: e.pointerType !== 'touch',
      };
      mouseNormRef.current = {
        x: Math.max(0, Math.min(1, localX / rect.width)),
        y: Math.max(0, Math.min(1, localY / rect.height)),
      };
    }

    if (!dragStateRef.current.active || expandingId) return;
    const dy = e.clientY - dragStateRef.current.lastY;
    dragStateRef.current.lastY = e.clientY;
    dragStateRef.current.movedPx += Math.abs(dy);
    if (dragStateRef.current.movedPx > 4 && hoveredIdxRef.current !== null) {
      hoveredIdxRef.current = null;
      setHoveredIdx(null);
    }
    targetFloatIdxRef.current -= dy * 0.008;
    warpPulseRef.current = Math.min(
      1,
      warpPulseRef.current + Math.min(0.45, Math.abs(dy) * 0.015)
    );
  };

  const handlePointerUp = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    targetFloatIdxRef.current = Math.round(targetFloatIdxRef.current);
  };

  useEffect(() => {
    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (expandingId) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const count = visibleTracksRef.current.length;
      if (count === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        hoveredIdxRef.current = null;
        setHoveredIdx(null);
        focusTrackByIndex(normalizeIdx(activeIdxRef.current + 1, count), 0.78);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        hoveredIdxRef.current = null;
        setHoveredIdx(null);
        focusTrackByIndex(normalizeIdx(activeIdxRef.current - 1, count), 0.78);
      }
    };
    window.addEventListener('keydown', onWindowKeyDown);
    return () => window.removeEventListener('keydown', onWindowKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expandingId]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (expandingId) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      const idx = hoveredIdx ?? activeIdx;
      const track = visibleTracks[idx];
      if (track) triggerOpenTrack(track, idx);
    }
  };

  const displayActiveIdx =
    hoveredIdx !== null && hoveredIdx < visibleTracks.length
      ? hoveredIdx
      : Math.min(activeIdx, Math.max(0, visibleTracks.length - 1));
  const activeTrack = visibleTracks[displayActiveIdx] || visibleTracks[0];
  const activeStats = activeTrack ? trackStatsMap[activeTrack.id] : null;
  const activeProgressPct =
    visibleTracks.length > 0
      ? ((displayActiveIdx + 1) / visibleTracks.length) * 100
      : 100;

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={() => {
        handlePointerUp();
        cursorTargetRef.current.visible = false;
        if (!expandingId) {
          hoveredIdxRef.current = null;
          setHoveredIdx(null);
        }
      }}
      onKeyDown={handleKeyDown}
      aria-label="Interactive programming stack showcase"
      className="relative w-full h-[calc(100dvh-64px)] min-h-[540px] flex items-center overflow-hidden select-none bg-[#131217] focus:outline-none cursor-default"
    >
      {/* Full-Stage Real-Time WebGL Shader Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full block"
      />

      {/* Custom Trailing Circular Cursor Ring */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 left-0 z-30 w-10 h-10 rounded-full border border-white/75 opacity-0 transition-opacity duration-200 will-change-transform"
      />

      {/* Editorial Perimeter Frame: Top-Left Category Filter Pills */}
      {!expandingId && (
        <div
          role="tablist"
          aria-label="Filter stacks by discipline"
          className="absolute top-4 left-6 sm:left-[10%] lg:left-[11.5%] z-30 inline-flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.08] p-1 backdrop-blur-md"
        >
          {CATEGORY_TABS.map((tab) => {
            const isTabActive = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                onClick={() => handleSelectCategory(tab.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium tracking-wide transition-colors cursor-pointer ${
                  isTabActive
                    ? 'bg-white text-[#111015]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Left-Aligned Kinetic Typographic Index (Hollow Outline -> Solid Active Fill) */}
      <div
        role="listbox"
        aria-label="Choose a programming track"
        className="relative z-20 w-full h-full pointer-events-none"
      >
        {visibleTracks.map((track, idx) => {
          const isCurrent = idx === displayActiveIdx;
          const isExpanding = expandingId === track.id;
          const stats = trackStatsMap[track.id] || { modules: 0, completed: 0 };

          return (
            <button
              key={track.id}
              ref={(el) => {
                titleRefs.current[track.id] = el;
              }}
              type="button"
              role="option"
              aria-selected={isCurrent}
              aria-label={`Open ${track.name}`}
              onMouseEnter={() => {
                if (expandingId) return;
                hoveredIdxRef.current = idx;
                setHoveredIdx(idx);
                warpPulseRef.current = Math.max(warpPulseRef.current, 0.72);
              }}
              onMouseLeave={() => {
                if (expandingId) return;
                if (hoveredIdxRef.current === idx) {
                  hoveredIdxRef.current = null;
                  setHoveredIdx(null);
                  warpPulseRef.current = Math.max(warpPulseRef.current, 0.45);
                }
              }}
              onFocus={() => {
                if (expandingId) return;
                hoveredIdxRef.current = idx;
                setHoveredIdx(idx);
                focusTrackByIndex(idx, 0.55);
              }}
              onClick={() => {
                if (dragStateRef.current.movedPx > 8 || expandingId) return;
                triggerOpenTrack(track, idx);
              }}
              style={{
                color: isCurrent ? '#FFFFFF' : 'transparent',
                WebkitTextStroke: isCurrent
                  ? '0px transparent'
                  : '1.35px rgba(232, 232, 236, 0.62)',
              }}
              className="group absolute left-6 sm:left-[10%] lg:left-[11.5%] top-1/2 origin-left text-left cursor-pointer focus:outline-none will-change-transform transition-colors duration-200"
            >
              {/* Eyebrow Metadata (index + outcome + modules) */}
              <span
                className={`block font-mono text-[11px] uppercase tracking-[0.18em] mb-1.5 transition-all duration-300 ${
                  isCurrent
                    ? 'opacity-80 translate-y-0 text-white/75'
                    : 'opacity-0 translate-y-1 pointer-events-none'
                }`}
                style={{ WebkitTextStroke: '0px transparent' }}
              >
                {String(idx + 1).padStart(2, '0')} · {TRACK_BLUEPRINTS[track.id].eyebrow} ·{' '}
                {stats.completed}/{stats.modules} ch
              </span>

              <span className="inline-flex items-center gap-3 text-5xl sm:text-7xl lg:text-[78px] font-bold tracking-[-0.03em] leading-[1.0]">
                <span>{track.name}</span>
                {isCurrent && !isExpanding && (
                  <ArrowUpRight
                    style={{ WebkitTextStroke: '0px transparent' }}
                    className="w-6 h-6 sm:w-8 sm:h-8 text-white/75 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Bottom Perimeter Bar: Outcome Meta + Progress Hairline + Index */}
      {!expandingId && activeTrack && activeStats && (
        <div className="pointer-events-none absolute inset-x-6 sm:inset-x-[10%] lg:inset-x-[11.5%] bottom-5 z-20 flex items-center justify-between gap-6 text-[11px] font-mono tracking-[0.14em] uppercase text-white/45">
          <div className="hidden sm:flex items-center gap-3 truncate">
            <span className="text-white/75">{activeTrack.name} Track</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>{activeStats.modules} Modules · Live Compiler · Practice Labs</span>
          </div>

          <div className="flex items-center gap-3 ml-auto shrink-0">
            <div className="w-20 h-[2px] bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-white/80 transition-all duration-300"
                style={{ width: `${activeProgressPct}%` }}
              />
            </div>
            <span className="tabular-nums text-white/85">
              {String(displayActiveIdx + 1).padStart(2, '0')} /{' '}
              {String(visibleTracks.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
