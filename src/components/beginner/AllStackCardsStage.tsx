'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  type CourseTrackMeta,
} from '@/data/beginnerCurriculum';

interface AllStackCardsStageProps {
  completedCheckpoints: string[];
  onSelectLanguage: (lang: CourseLanguageId) => void;
}

const TRACK_EYEBROWS: Record<CourseLanguageId, string> = {
  java: 'Java · Backend & OOP',
  python: 'Python · Automation & AI',
  html: 'HTML · Document Architecture',
  css: 'CSS · Layout & Motion',
  javascript: 'JavaScript · Async Runtime',
  sql: 'SQL · Relational Queries',
  mysql: 'MySQL · Schema & Joins',
  excel: 'Excel · Formulas & Models',
  react: 'React · State & Components',
  cpp: 'C++ · Memory & Systems',
  c: 'C · Pointers & Core',
};

const TOTAL_TRACKS = COURSE_TRACKS.length;

function wrapDelta(idx: number, center: number, count: number): number {
  let d = (((idx - center) % count) + count) % count;
  if (d > count / 2) d -= count;
  return d;
}

function normalizeIdx(raw: number, count: number): number {
  return ((raw % count) + count) % count;
}

// Draw official full-color emblem geometry onto an offscreen texture (128x128 viewBox space)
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

// Photographic warm-stone & limestone studio backdrop matching animmasterlib.dev/webgl,
// leaving only the official language emblem in vivid natural color.
function createTrackTextureCanvas(track: CourseTrackMeta): HTMLCanvasElement {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const horizonY = Math.round(h * 0.67);

  // 1. Matte warm taupe-grey concrete gallery wall (exact neutral tone from animmasterlib.dev/webgl)
  const wallGrad = ctx.createLinearGradient(0, 0, w, horizonY);
  wallGrad.addColorStop(0, '#5A5852');
  wallGrad.addColorStop(0.58, '#4F4E48');
  wallGrad.addColorStop(1, '#262522');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, horizonY);

  // Gentle studio softbox falloff behind right focal area (strictly warm neutral daylight, zero colored glow)
  const softLight = ctx.createRadialGradient(
    w * 0.52,
    h * 0.42,
    20,
    w * 0.56,
    h * 0.46,
    w * 0.48
  );
  softLight.addColorStop(0, 'rgba(255, 253, 248, 0.14)');
  softLight.addColorStop(0.55, 'rgba(235, 232, 224, 0.04)');
  softLight.addColorStop(1, 'rgba(18, 17, 15, 0.25)');
  ctx.fillStyle = softLight;
  ctx.fillRect(0, 0, w, horizonY);

  // Subtle left darkening only on far-left margin so solid white typography reads with razor contrast
  const leftReadability = ctx.createLinearGradient(0, 0, w * 0.26, 0);
  leftReadability.addColorStop(0, 'rgba(38, 37, 34, 0.34)');
  leftReadability.addColorStop(1, 'rgba(38, 37, 34, 0)');
  ctx.fillStyle = leftReadability;
  ctx.fillRect(0, 0, w * 0.26, horizonY);

  // 2. Matte light stone / porcelain tabletop pedestal along lower third
  const stoneGrad = ctx.createLinearGradient(0, horizonY, w, h);
  stoneGrad.addColorStop(0, '#D9D9D7');
  stoneGrad.addColorStop(0.55, '#CFCFCC');
  stoneGrad.addColorStop(1, '#AEAEAB');
  ctx.fillStyle = stoneGrad;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // Soft natural shadow transition where back wall meets stone pedestal
  const seamShadow = ctx.createLinearGradient(0, horizonY - 12, 0, horizonY + 14);
  seamShadow.addColorStop(0, 'rgba(32, 31, 28, 0)');
  seamShadow.addColorStop(0.48, 'rgba(32, 31, 28, 0.24)');
  seamShadow.addColorStop(1, 'rgba(32, 31, 28, 0)');
  ctx.fillStyle = seamShadow;
  ctx.fillRect(0, horizonY - 12, w, 26);

  // 3. Soft realistic directional contact shadow on the stone pedestal beneath the emblem
  const logoX = Math.round(w * 0.67);
  const logoCenterY = Math.round(h * 0.44);
  const emblemSize = 276;

  ctx.save();
  const contactShadow = ctx.createRadialGradient(
    logoX + 12,
    horizonY + 26,
    12,
    logoX + 12,
    horizonY + 26,
    155
  );
  contactShadow.addColorStop(0, 'rgba(28, 28, 26, 0.36)');
  contactShadow.addColorStop(0.55, 'rgba(28, 28, 26, 0.14)');
  contactShadow.addColorStop(1, 'rgba(28, 28, 26, 0)');
  ctx.translate(0, (horizonY + 26) * 0.62);
  ctx.scale(1, 0.38);
  ctx.fillStyle = contactShadow;
  ctx.beginPath();
  ctx.arc(logoX + 12, horizonY + 26, 155, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. Official full-color emblem resting in crisp sculpted lighting
  ctx.save();
  ctx.shadowColor = 'rgba(20, 19, 17, 0.42)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetX = 10;
  ctx.shadowOffsetY = 18;
  ctx.translate(logoX - emblemSize / 2, logoCenterY - emblemSize / 2);
  ctx.scale(emblemSize / 128, emblemSize / 128);
  drawEmblemInViewBox(ctx, track.logo);
  ctx.restore();

  // 5. Isotropic fine organic film grain (xorshift32 prevents vertical striping)
  const imgData = ctx.getImageData(0, 0, w, h);
  const pixels = imgData.data;
  let seed = 0x9e3779b9;
  for (let i = 0; i < pixels.length; i += 4) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const grain = (((seed >>> 24) & 0xff) / 255 - 0.5) * 9;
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

  // Two-stage warp: concave pincushion pinch on scroll/click-start -> smooth full-bleed settle
  vec2 p = local - 0.5;
  float expandPinch = sin(u_expand * 3.14159265) * 0.34;
  float pinch = (u_warp * (1.0 - u_expand) + expandPinch);
  vec2 q = p;
  q.y *= 1.0 + pinch * (1.0 - 3.6 * p.x * p.x);
  q.x *= 1.0 + pinch * 0.45 * (1.0 - 3.6 * p.y * p.y);
  vec2 warpedLocal = q + 0.5;

  float edge = 0.004;
  float maskX = smoothstep(0.0, edge, warpedLocal.x) * (1.0 - smoothstep(1.0 - edge, 1.0, warpedLocal.x));
  float maskY = smoothstep(0.0, edge, warpedLocal.y) * (1.0 - smoothstep(1.0 - edge, 1.0, warpedLocal.y));
  float alpha = mix(maskX * maskY, 1.0, smoothstep(0.86, 1.0, u_expand));

  vec2 lensUV = warpedLocal + p * (pinch * 0.12);
  vec2 mouseShift = (u_mouse - 0.5) * vec2(-0.02, -0.015) * (1.0 - u_expand * 0.35);
  vec3 texCol = sampleBlended(lensUV, mouseShift, u_chroma);

  // Clean obsidian surround matching --cb-surface-rgb (19, 18, 23)
  vec3 bgCol = vec3(19.0 / 255.0, 18.0 / 255.0, 23.0 / 255.0);
  vec3 finalCol = mix(bgCol, texCol, alpha);
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

export function AllStackCardsStage({
  onSelectLanguage,
}: AllStackCardsStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const titleRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [expandingId, setExpandingId] = useState<CourseLanguageId | null>(null);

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

  const focusTrackByIndex = (idx: number, pulseStrength = 0.72) => {
    const cur = targetFloatIdxRef.current;
    const baseMod = normalizeIdx(Math.round(cur), TOTAL_TRACKS);
    const delta = wrapDelta(idx, baseMod, TOTAL_TRACKS);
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
    const textures: WebGLTexture[] = [];
    let uniforms: {
      texA: WebGLUniformLocation | null;
      texB: WebGLUniformLocation | null;
      mix: WebGLUniformLocation | null;
      warp: WebGLUniformLocation | null;
      chroma: WebGLUniformLocation | null;
      expand: WebGLUniformLocation | null;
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
              rect: gl.getUniformLocation(program, 'u_rect'),
              mouse: gl.getUniformLocation(program, 'u_mouse'),
            };

            COURSE_TRACKS.forEach((track) => {
              const texCanvas = createTrackTextureCanvas(track);
              const tex = gl.createTexture();
              if (!tex) return;
              gl.bindTexture(gl.TEXTURE_2D, tex);
              gl.texParameteri(
                gl.TEXTURE_2D,
                gl.TEXTURE_WRAP_S,
                gl.CLAMP_TO_EDGE
              );
              gl.texParameteri(
                gl.TEXTURE_2D,
                gl.TEXTURE_WRAP_T,
                gl.CLAMP_TO_EDGE
              );
              gl.texParameteri(
                gl.TEXTURE_2D,
                gl.TEXTURE_MIN_FILTER,
                gl.LINEAR
              );
              gl.texParameteri(
                gl.TEXTURE_2D,
                gl.TEXTURE_MAG_FILTER,
                gl.LINEAR
              );
              gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA,
                gl.RGBA,
                gl.UNSIGNED_BYTE,
                texCanvas
              );
              textures.push(tex);
            });
          }
        }
      }
    }

    const fallbackCanvases =
      !gl || !program || textures.length === 0
        ? COURSE_TRACKS.map((t) => createTrackTextureCanvas(t))
        : [];
    const ctx2d = fallbackCanvases.length > 0 ? canvas.getContext('2d') : null;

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

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;

      const smooth = prefersReduced ? 1 : Math.min(1, dt * 13);
      const diffIdx = targetFloatIdxRef.current - currentFloatIdxRef.current;
      if (Math.abs(diffIdx) < 0.004) {
        currentFloatIdxRef.current = targetFloatIdxRef.current;
      } else {
        currentFloatIdxRef.current += diffIdx * smooth;
      }

      let targetTexIdx = currentFloatIdxRef.current;
      const curHover = hoveredIdxRef.current;
      if (curHover !== null) {
        const curTexMod = normalizeIdx(
          Math.round(currentTexIdxRef.current),
          TOTAL_TRACKS
        );
        const texDelta = wrapDelta(curHover, curTexMod, TOTAL_TRACKS);
        targetTexIdx = Math.round(currentTexIdxRef.current) + texDelta;
      } else {
        while (targetTexIdx - currentTexIdxRef.current > TOTAL_TRACKS / 2) {
          currentTexIdxRef.current += TOTAL_TRACKS;
          prevTexIdxRef.current += TOTAL_TRACKS;
        }
        while (targetTexIdx - currentTexIdxRef.current < -TOTAL_TRACKS / 2) {
          currentTexIdxRef.current -= TOTAL_TRACKS;
          prevTexIdxRef.current -= TOTAL_TRACKS;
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

      const nearest = normalizeIdx(
        Math.round(currentFloatIdxRef.current),
        TOTAL_TRACKS
      );
      if (nearest !== activeIdxRef.current) {
        activeIdxRef.current = nearest;
        setActiveIdx(nearest);
      }

      // Smooth trailing circular outline cursor matching animmasterlib.dev/webgl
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
        ring.style.opacity = ct.visible && expandProgressRef.current < 0.15 ? '1' : '0';
      }

      // Vertical conveyor spacing matching Barcelona / Málaga / Pamplona (3-4 titles visible at once)
      const stageW = stage.clientWidth || 1200;
      const stageH = stage.clientHeight || 680;
      const isCompact = stageW < 640;
      const rowSpacing = isCompact
        ? 112
        : Math.min(198, Math.max(138, stageH * 0.24));
      const expandVal = expandProgressRef.current;
      const displayedFocus =
        curHover !== null ? curHover : activeIdxRef.current;

      COURSE_TRACKS.forEach((track, i) => {
        const el = titleRefs.current[track.id];
        if (!el) return;

        const baseFloor = Math.floor(currentFloatIdxRef.current);
        const curMod = normalizeIdx(baseFloor, TOTAL_TRACKS);
        const frac = currentFloatIdxRef.current - baseFloor;
        const delta = wrapDelta(i, curMod, TOTAL_TRACKS) - frac;

        const yOffset = delta * rowSpacing;
        const absDelta = Math.abs(delta);
        const isCurrent = i === displayedFocus;
        const isExpandedTarget = pendingSelectRef.current === track.id;

        const opacity = isExpandedTarget
          ? 1
          : expandVal > 0.02
          ? Math.max(0, 1 - expandVal * 2.4)
          : Math.max(0, 1 - Math.max(0, absDelta - 0.95) * 1.1);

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
      const idxA = normalizeIdx(floorIdx, TOTAL_TRACKS);
      const idxB = normalizeIdx(floorIdx + 1, TOTAL_TRACKS);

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

      // Centered showcase frame matching animmasterlib.dev/webgl dimensions (~59% width, ~50% height)
      const baseRect = isCompact
        ? [0.1, 0.26, 0.94, 0.72]
        : [0.205, 0.23, 0.805, 0.74];
      const rx0 = baseRect[0] * (1 - expandVal);
      const ry0 = baseRect[1] * (1 - expandVal);
      const rx1 = baseRect[2] + (1 - baseRect[2]) * expandVal;
      const ry1 = baseRect[3] + (1 - baseRect[3]) * expandVal;

      if (gl && program && uniforms && textures.length === TOTAL_TRACKS) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[idxA]);
        gl.uniform1i(uniforms.texA, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textures[idxB]);
        gl.uniform1i(uniforms.texB, 1);

        gl.uniform1f(uniforms.mix, texMix);
        gl.uniform1f(uniforms.warp, warpAmount);
        gl.uniform1f(uniforms.chroma, chromaAmount);
        gl.uniform1f(uniforms.expand, expandVal);
        gl.uniform4f(uniforms.rect, rx0, ry0, rx1, ry1);
        gl.uniform2f(
          uniforms.mouse,
          mouseNormRef.current.x,
          mouseNormRef.current.y
        );

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (ctx2d && fallbackCanvases.length === TOTAL_TRACKS) {
        const cw = canvas.width;
        const ch = canvas.height;
        ctx2d.fillStyle = '#131217';
        ctx2d.fillRect(0, 0, cw, ch);
        const x = rx0 * cw;
        const y = ry0 * ch;
        const rw = (rx1 - rx0) * cw;
        const rh = (ry1 - ry0) * ch;
        ctx2d.save();
        ctx2d.globalAlpha = 1 - texMix;
        ctx2d.drawImage(fallbackCanvases[idxA], x, y, rw, rh);
        ctx2d.globalAlpha = texMix;
        ctx2d.drawImage(fallbackCanvases[idxB], x, y, rw, rh);
        ctx2d.restore();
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
        textures.forEach((t) => gl.deleteTexture(t));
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

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        hoveredIdxRef.current = null;
        setHoveredIdx(null);
        focusTrackByIndex(
          normalizeIdx(activeIdxRef.current + 1, TOTAL_TRACKS),
          0.78
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        hoveredIdxRef.current = null;
        setHoveredIdx(null);
        focusTrackByIndex(
          normalizeIdx(activeIdxRef.current - 1, TOTAL_TRACKS),
          0.78
        );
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
      const track = COURSE_TRACKS[idx];
      if (track) triggerOpenTrack(track, idx);
    }
  };

  const displayActiveIdx = hoveredIdx ?? activeIdx;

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

      {/* Minimalist Custom Circular Cursor Ring matching animmasterlib.dev/webgl */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 left-0 z-30 w-10 h-10 rounded-full border border-white/75 opacity-0 transition-opacity duration-200 will-change-transform"
      />

      {/* Left-Aligned Kinetic Typographic Index (Hollow Outline -> Solid Active Fill) */}
      <div
        role="listbox"
        aria-label="Choose a programming track"
        className="relative z-20 w-full h-full pointer-events-none"
      >
        {COURSE_TRACKS.map((track, idx) => {
          const isCurrent = idx === displayActiveIdx;
          const isExpanding = expandingId === track.id;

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
                  : '1.35px rgba(232, 232, 236, 0.72)',
              }}
              className="group absolute left-6 sm:left-[10%] lg:left-[11.5%] top-1/2 origin-left text-left cursor-pointer focus:outline-none will-change-transform transition-colors duration-200"
            >
              {/* Eyebrow Label appears only when clicking/expanding (matching "Spain / Navarre" on expand) */}
              <span
                className={`block text-xs sm:text-sm font-medium tracking-[0.02em] mb-2 transition-all duration-300 ${
                  isExpanding
                    ? 'opacity-90 translate-y-0 text-white/85'
                    : 'opacity-0 translate-y-1 pointer-events-none'
                }`}
                style={{ WebkitTextStroke: '0px transparent' }}
              >
                {TRACK_EYEBROWS[track.id]}
              </span>

              <span className="block text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[-0.03em] leading-[1.0]">
                {track.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
