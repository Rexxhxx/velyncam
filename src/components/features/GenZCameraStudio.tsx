{/**
 * VelynCam
 * Created by VelynTeam Creator lab
 * 2023 Edition
 * All Rights Reserved
 */}
import { useState, useRef } from 'react';
import { Upload, Download, Sparkles, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { PhotoboxCard, PHOTOBOX_TEMPLATES } from './PhotoboxCard';
import type { PhotoboxTemplate, SlotPhoto } from './PhotoboxCard';

const COUNT_OPTIONS = [
  { count: 1, label: '1', desc: 'single' },
  { count: 2, label: '2', desc: 'pair' },
  { count: 3, label: '3', desc: 'strip' },
  { count: 4, label: '4', desc: 'grid' },
  { count: 5, label: '5', desc: 'dump' },
  { count: 6, label: '6', desc: 'box' },
];

const SVG_MINION = `<svg width="80" height="108" viewBox="0 0 80 108" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bG" cx="60%" cy="30%"><stop offset="0%" stop-color="#FFE040"/><stop offset="100%" stop-color="#E8B800"/></radialGradient>
    <radialGradient id="lG" cx="35%" cy="35%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.85"/><stop offset="100%" stop-color="#C4E4FF" stop-opacity="0.05"/></radialGradient>
  </defs>
  <rect x="18" y="44" width="44" height="58" rx="22" fill="url(#bG)"/>
  <rect x="20" y="65" width="40" height="37" rx="6" fill="#3B6FD4"/>
  <rect x="24" y="61" width="12" height="16" rx="3" fill="#3B6FD4"/>
  <rect x="44" y="61" width="12" height="16" rx="3" fill="#3B6FD4"/>
  <rect x="32" y="71" width="16" height="10" rx="3" fill="#2D58A8"/>
  <line x1="28" y1="65" x2="24" y2="45" stroke="#2D58A8" stroke-width="3" stroke-linecap="round"/>
  <line x1="52" y1="65" x2="56" y2="45" stroke="#2D58A8" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="29" cy="102" rx="13" ry="6.5" fill="#1A1A1A"/>
  <ellipse cx="51" cy="102" rx="13" ry="6.5" fill="#1A1A1A"/>
  <ellipse cx="40" cy="32" rx="26" ry="29" fill="url(#bG)"/>
  <ellipse cx="54" cy="26" rx="9" ry="13" fill="#FFE878" opacity="0.35"/>
  <rect x="14" y="24" width="52" height="16" rx="8" fill="#C8C8C8"/>
  <rect x="14" y="25" width="52" height="7" rx="4" fill="#DCDCDC" opacity="0.5"/>
  <circle cx="40" cy="32" r="13" fill="#B0B0B0"/>
  <circle cx="40" cy="32" r="11" fill="#E8F6FF"/>
  <circle cx="40" cy="32" r="11" fill="url(#lG)"/>
  <circle cx="40" cy="32" r="7" fill="#5C3D1E"/>
  <circle cx="40" cy="32" r="4.2" fill="#111"/>
  <circle cx="42.5" cy="29.5" r="2.2" fill="white"/>
  <circle cx="37.8" cy="34.2" r="1.1" fill="white" opacity="0.55"/>
  <circle cx="16" cy="32" r="2.8" fill="#AAA" stroke="#888" stroke-width="0.5"/>
  <circle cx="64" cy="32" r="2.8" fill="#AAA" stroke="#888" stroke-width="0.5"/>
  <path d="M31 49 Q40 58 49 49" stroke="#C07820" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <rect x="35" y="49" width="10" height="5.5" rx="2" fill="white"/>
  <line x1="40" y1="49" x2="40" y2="54.5" stroke="#E0D0B8" stroke-width="1"/>
  <path d="M33 3 Q37 0 40 2 Q43 0 47 3" stroke="#1A1A1A" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <rect x="4" y="60" width="12" height="21" rx="6" fill="#F5C800" transform="rotate(-14 10 71)"/>
  <rect x="64" y="60" width="12" height="21" rx="6" fill="#F5C800" transform="rotate(14 70 71)"/>
  <ellipse cx="8" cy="83" rx="8.5" ry="7" fill="#ECECEC"/>
  <ellipse cx="72" cy="83" rx="8.5" ry="7" fill="#ECECEC"/>
  <line x1="5" y1="80" x2="7" y2="87" stroke="#CCC" stroke-width="1" stroke-linecap="round"/>
  <line x1="8" y1="79" x2="8" y2="87" stroke="#CCC" stroke-width="1" stroke-linecap="round"/>
  <line x1="11" y1="80" x2="9" y2="87" stroke="#CCC" stroke-width="1" stroke-linecap="round"/>
  <line x1="69" y1="80" x2="71" y2="87" stroke="#CCC" stroke-width="1" stroke-linecap="round"/>
  <line x1="72" y1="79" x2="72" y2="87" stroke="#CCC" stroke-width="1" stroke-linecap="round"/>
  <line x1="75" y1="80" x2="73" y2="87" stroke="#CCC" stroke-width="1" stroke-linecap="round"/>
</svg>`;

const SVG_BANANA = `<svg width="40" height="50" viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 46 C7 38 5 18 14 7 Q20 1 29 5 C18 9 14 28 23 40 Z" fill="#F5C800"/>
  <path d="M23 40 C32 30 31 12 22 5" stroke="#D09800" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <path d="M14 7 Q10 5 10 9" stroke="#7A5C00" stroke-width="2" stroke-linecap="round" fill="none"/>
  <circle cx="29" cy="5" r="3.5" fill="#4a7c00"/>
  <path d="M17 16 Q15 22 16 28" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
</svg>`;

const SVG_SPONGEBOB = `<svg width="80" height="104" viewBox="0 0 80 104" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="sbG" cx="40%" cy="30%"><stop offset="0%" stop-color="#FFE566"/><stop offset="100%" stop-color="#F5C800"/></radialGradient>
    <radialGradient id="eyeW" cx="35%" cy="30%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E8F0FF"/></radialGradient>
  </defs>
  <!-- body -->
  <rect x="14" y="38" width="52" height="60" rx="7" fill="url(#sbG)"/>
  <!-- holes body -->
  <circle cx="22" cy="48" r="3.2" fill="#E8B800" opacity="0.6"/>
  <circle cx="34" cy="52" r="2.5" fill="#E8B800" opacity="0.5"/>
  <circle cx="46" cy="45" r="3.8" fill="#E8B800" opacity="0.55"/>
  <circle cx="58" cy="54" r="2.8" fill="#E8B800" opacity="0.5"/>
  <circle cx="26" cy="64" r="2.2" fill="#E8B800" opacity="0.45"/>
  <circle cx="52" cy="68" r="3" fill="#E8B800" opacity="0.5"/>
  <!-- pants -->
  <rect x="14" y="74" width="52" height="26" rx="5" fill="#8B4513"/>
  <rect x="14" y="74" width="52" height="5" rx="2" fill="#6B3410"/>
  <!-- belt -->
  <rect x="34" y="75" width="12" height="8" rx="2" fill="#C8A000"/>
  <rect x="36" y="77" width="8" height="4" rx="1" fill="#F5C800"/>
  <!-- shirt -->
  <rect x="18" y="62" width="44" height="14" fill="white" opacity="0.9"/>
  <!-- tie -->
  <polygon points="40,60 37,63 40,82 43,63" fill="#CC0000"/>
  <polygon points="40,57 36,63 44,63" fill="#EE1111"/>
  <!-- legs -->
  <rect x="22" y="96" width="13" height="14" rx="4" fill="#F5C800"/>
  <rect x="45" y="96" width="13" height="14" rx="4" fill="#F5C800"/>
  <!-- shoes -->
  <ellipse cx="28" cy="110" rx="14" ry="6" fill="#2B1A0A"/>
  <ellipse cx="52" cy="110" rx="14" ry="6" fill="#2B1A0A"/>
  <!-- arms -->
  <rect x="3" y="50" width="11" height="20" rx="5" fill="#F5C800" transform="rotate(-10 8 60)"/>
  <rect x="66" y="50" width="11" height="20" rx="5" fill="#F5C800" transform="rotate(10 72 60)"/>
  <!-- hands -->
  <ellipse cx="7" cy="72" rx="8" ry="6.5" fill="#F5E040"/>
  <ellipse cx="73" cy="72" rx="8" ry="6.5" fill="#F5E040"/>
  <!-- head -->
  <rect x="12" y="4" width="56" height="38" rx="10" fill="url(#sbG)"/>
  <!-- head holes -->
  <circle cx="20" cy="12" r="2.5" fill="#E8B800" opacity="0.55"/>
  <circle cx="58" cy="10" r="3" fill="#E8B800" opacity="0.5"/>
  <circle cx="64" cy="24" r="2.2" fill="#E8B800" opacity="0.45"/>
  <circle cx="17" cy="28" r="2.8" fill="#E8B800" opacity="0.5"/>
  <!-- eyes white -->
  <ellipse cx="30" cy="19" rx="10" ry="11" fill="url(#eyeW)" stroke="#C8A000" stroke-width="1.2"/>
  <ellipse cx="50" cy="19" rx="10" ry="11" fill="url(#eyeW)" stroke="#C8A000" stroke-width="1.2"/>
  <!-- iris -->
  <circle cx="30" cy="20" r="6.5" fill="#4AA8E8"/>
  <circle cx="50" cy="20" r="6.5" fill="#4AA8E8"/>
  <!-- pupils -->
  <circle cx="30" cy="20" r="3.8" fill="#111"/>
  <circle cx="50" cy="20" r="3.8" fill="#111"/>
  <!-- eye shine -->
  <circle cx="32" cy="17.5" r="2" fill="white"/>
  <circle cx="52" cy="17.5" r="2" fill="white"/>
  <!-- cheeks -->
  <circle cx="20" cy="30" r="5" fill="#FFB3C6" opacity="0.45"/>
  <circle cx="60" cy="30" r="5" fill="#FFB3C6" opacity="0.45"/>
  <!-- smile -->
  <path d="M23 33 Q40 44 57 33" stroke="#8B4000" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  <!-- teeth -->
  <rect x="33" y="33" width="7" height="8" rx="2" fill="white" stroke="#DDD" stroke-width="0.5"/>
  <rect x="40" y="33" width="7" height="8" rx="2" fill="white" stroke="#DDD" stroke-width="0.5"/>
  <!-- eyelashes -->
  <path d="M20 9 Q22 5 26 8" stroke="#C8A000" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M28 7 Q30 3 34 7" stroke="#C8A000" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M36 7 Q38 3 42 7" stroke="#C8A000" stroke-width="1.5" stroke-linecap="round" fill="none"/>
</svg>`;

const SVG_JELLYFISH = `<svg width="40" height="60" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="jelG" cx="40%" cy="30%"><stop offset="0%" stop-color="#FFB3E8" stop-opacity="0.95"/><stop offset="100%" stop-color="#FF6EC7" stop-opacity="0.85"/></radialGradient>
  </defs>
  <ellipse cx="20" cy="18" rx="18" ry="18" fill="url(#jelG)"/>
  <ellipse cx="20" cy="18" rx="18" ry="18" fill="none" stroke="#FF60C0" stroke-width="1"/>
  <ellipse cx="14" cy="14" rx="6" ry="4" fill="white" opacity="0.3"/>
  <path d="M10 35 Q8 42 12 50" stroke="#FF88D0" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M17 36 Q15 44 18 54" stroke="#FF88D0" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M23 36 Q25 44 22 54" stroke="#FF88D0" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M30 35 Q32 42 28 50" stroke="#FF88D0" stroke-width="2" stroke-linecap="round" fill="none"/>
  <circle cx="15" cy="16" r="2.5" fill="#CC2280"/>
  <circle cx="25" cy="16" r="2.5" fill="#CC2280"/>
  <path d="M15 22 Q20 26 25 22" stroke="#CC2280" stroke-width="1.5" stroke-linecap="round" fill="none"/>
</svg>`;

const SVG_PATRICK = `<svg width="76" height="92" viewBox="0 0 76 92" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="patG" cx="40%" cy="30%"><stop offset="0%" stop-color="#F4A0C0"/><stop offset="100%" stop-color="#E06090"/></radialGradient>
  </defs>
  <ellipse cx="38" cy="52" rx="26" ry="30" fill="url(#patG)"/>
  <ellipse cx="10" cy="35" rx="10" ry="6" fill="#E8789A" transform="rotate(-35 10 35)"/>
  <ellipse cx="66" cy="35" rx="10" ry="6" fill="#E8789A" transform="rotate(35 66 35)"/>
  <ellipse cx="5" cy="62" rx="9" ry="5.5" fill="#E8789A" transform="rotate(20 5 62)"/>
  <ellipse cx="71" cy="62" rx="9" ry="5.5" fill="#E8789A" transform="rotate(-20 71 62)"/>
  <ellipse cx="38" cy="82" rx="8" ry="10" fill="#E8789A"/>
  <!-- shorts -->
  <rect x="16" y="58" width="44" height="22" rx="6" fill="#4A8A3C"/>
  <circle cx="24" cy="66" r="4" fill="#FFD700" opacity="0.8"/>
  <circle cx="38" cy="64" r="3.5" fill="#FFD700" opacity="0.8"/>
  <circle cx="52" cy="66" r="4" fill="#FFD700" opacity="0.8"/>
  <circle cx="30" cy="72" r="3" fill="#FFD700" opacity="0.7"/>
  <circle cx="46" cy="73" r="3.5" fill="#FFD700" opacity="0.7"/>
  <!-- face -->
  <ellipse cx="38" cy="36" rx="20" ry="18" fill="#F4A0C0"/>
  <path d="M28 34 Q31 30 34 34" stroke="#3B1A0A" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <path d="M42 34 Q45 30 48 34" stroke="#3B1A0A" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <path d="M26 42 Q38 52 50 42" stroke="#3B1A0A" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <circle cx="38" cy="38" r="2" fill="#D06080" opacity="0.6"/>
  <path d="M30 26 Q38 22 46 26" stroke="#D06080" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.4"/>
</svg>`;

const SVG_PINEAPPLE = `<svg width="48" height="68" viewBox="0 0 48 68" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 14 Q18 2 12 6 Q20 8 24 14Z" fill="#2D8A1E"/>
  <path d="M24 14 Q24 0 18 2 Q22 8 24 14Z" fill="#3DA02E"/>
  <path d="M24 14 Q30 2 36 6 Q28 8 24 14Z" fill="#2D8A1E"/>
  <path d="M24 14 Q24 0 30 2 Q26 8 24 14Z" fill="#3DA02E"/>
  <ellipse cx="24" cy="44" rx="18" ry="22" fill="#F5A800"/>
  <rect x="10" y="24" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 13 28)"/>
  <rect x="19" y="24" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 22 28)"/>
  <rect x="28" y="24" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 31 28)"/>
  <rect x="14" y="33" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 17 37)"/>
  <rect x="23" y="33" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 26 37)"/>
  <rect x="10" y="42" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 13 46)"/>
  <rect x="19" y="42" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 22 46)"/>
  <rect x="28" y="42" width="7" height="7" rx="1" fill="#D08000" opacity="0.35" transform="rotate(45 31 46)"/>
  <ellipse cx="17" cy="32" rx="5" ry="8" fill="white" opacity="0.15" transform="rotate(-10 17 32)"/>
</svg>`;

const SVG_JOLLYROGER = `<svg width="88" height="80" viewBox="0 0 88 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="8" y1="72" x2="80" y2="18" stroke="#e8d5a0" stroke-width="7" stroke-linecap="round" opacity="0.9"/>
  <line x1="80" y1="72" x2="8" y2="18" stroke="#e8d5a0" stroke-width="7" stroke-linecap="round" opacity="0.9"/>
  <circle cx="8" cy="72" r="6" fill="#e8d5a0" stroke="#2a1a08" stroke-width="1.5"/>
  <circle cx="80" cy="72" r="6" fill="#e8d5a0" stroke="#2a1a08" stroke-width="1.5"/>
  <circle cx="8" cy="18" r="6" fill="#e8d5a0" stroke="#2a1a08" stroke-width="1.5"/>
  <circle cx="80" cy="18" r="6" fill="#e8d5a0" stroke="#2a1a08" stroke-width="1.5"/>
  <ellipse cx="44" cy="36" rx="22" ry="24" fill="#F5F0E0" stroke="#2a1a08" stroke-width="2"/>
  <ellipse cx="34" cy="32" rx="7" ry="8" fill="#2a1a08"/>
  <ellipse cx="54" cy="32" rx="7" ry="8" fill="#2a1a08"/>
  <circle cx="31" cy="29" r="2" fill="white" opacity="0.4"/>
  <circle cx="51" cy="29" r="2" fill="white" opacity="0.4"/>
  <path d="M41 42 L44 45 L47 42" stroke="#2a1a08" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <rect x="36" y="48" width="5" height="7" rx="2" fill="#2a1a08"/>
  <rect x="43" y="48" width="5" height="7" rx="2" fill="#2a1a08"/>
  <path d="M28 47 Q44 56 60 47" stroke="#2a1a08" stroke-width="1.5" stroke-linecap="round" fill="none"/>
</svg>`;

const SVG_STRAWHAT = `<svg width="72" height="46" viewBox="0 0 72 46" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="36" cy="34" rx="34" ry="9" fill="rgba(0,0,0,0.2)"/>
  <ellipse cx="36" cy="32" rx="34" ry="10" fill="#D4A832" stroke="#8B6914" stroke-width="1.5"/>
  <path d="M14 32 Q16 6 36 4 Q56 6 58 32 Z" fill="#E8C040" stroke="#8B6914" stroke-width="1.5"/>
  <path d="M20 28 Q22 14 28 8" stroke="#C49020" stroke-width="0.8" stroke-linecap="round" fill="none" opacity="0.5"/>
  <path d="M26 28 Q28 14 34 8" stroke="#C49020" stroke-width="0.8" stroke-linecap="round" fill="none" opacity="0.5"/>
  <path d="M32 28 Q34 14 38 8" stroke="#C49020" stroke-width="0.8" stroke-linecap="round" fill="none" opacity="0.5"/>
  <path d="M15 29 Q36 35 57 29" stroke="#CC2200" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M15 29 Q36 35 57 29" stroke="#FF4422" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.5"/>
</svg>`;

const SVG_SKATEDECK = `<svg width="140" height="52" viewBox="0 0 140 52" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="5" y="7" width="132" height="40" rx="14" fill="rgba(0,0,0,0.35)"/>
  <rect x="2" y="4" width="136" height="42" rx="14" fill="#1a1a1a"/>
  <rect x="2" y="4" width="136" height="42" rx="14" fill="none" stroke="#c8a228" stroke-width="1.2" opacity="0.5"/>
  <rect x="8" y="17" width="32" height="16" rx="4" fill="#606060" opacity="0.7"/>
  <rect x="100" y="17" width="32" height="16" rx="4" fill="#606060" opacity="0.7"/>
  <rect x="6" y="22" width="36" height="6" rx="3" fill="#A0A0A0"/>
  <rect x="98" y="22" width="36" height="6" rx="3" fill="#A0A0A0"/>
  <circle cx="10" cy="25" r="8" fill="#E0E0E0" stroke="#AAA" stroke-width="1.2"/>
  <circle cx="10" cy="25" r="3.2" fill="#888"/>
  <circle cx="48" cy="25" r="8" fill="#E0E0E0" stroke="#AAA" stroke-width="1.2"/>
  <circle cx="48" cy="25" r="3.2" fill="#888"/>
  <circle cx="92" cy="25" r="8" fill="#E0E0E0" stroke="#AAA" stroke-width="1.2"/>
  <circle cx="92" cy="25" r="3.2" fill="#888"/>
  <circle cx="130" cy="25" r="8" fill="#E0E0E0" stroke="#AAA" stroke-width="1.2"/>
  <circle cx="130" cy="25" r="3.2" fill="#888"/>
  <text x="70" y="31" text-anchor="middle" fill="#c8a228" font-size="9" font-family="Courier New,monospace" font-weight="bold" letter-spacing="4" opacity="0.9">STREET</text>
</svg>`;

function svgToImg(svgString: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url  = URL.createObjectURL(blob);
    const img  = new Image();
    img.onload  = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('svg load fail')); };
    img.src = url;
  });
}

type CanvasAssets = {
  minion?:     HTMLImageElement;
  banana?:     HTMLImageElement;
  spongebob?:  HTMLImageElement;
  jellyfish?:  HTMLImageElement;
  patrick?:    HTMLImageElement;
  pineapple?:  HTMLImageElement;
  jollyRoger?: HTMLImageElement;
  strawHat?:   HTMLImageElement;
  skateDeck?:  HTMLImageElement;
};

async function loadCanvasAssets(templateId: string): Promise<CanvasAssets> {
  const assets: CanvasAssets = {};
  try {
    if (templateId === 'minion-premium') {
      [assets.minion, assets.banana] = await Promise.all([svgToImg(SVG_MINION), svgToImg(SVG_BANANA)]);
    } else if (templateId === 'spongebob') {
      [assets.spongebob, assets.jellyfish] = await Promise.all([svgToImg(SVG_SPONGEBOB), svgToImg(SVG_JELLYFISH)]);
    } else if (templateId === 'bikini-bottom') {
      [assets.patrick, assets.pineapple] = await Promise.all([svgToImg(SVG_PATRICK), svgToImg(SVG_PINEAPPLE)]);
    } else if (templateId === 'onepiece') {
      [assets.jollyRoger, assets.strawHat] = await Promise.all([svgToImg(SVG_JOLLYROGER), svgToImg(SVG_STRAWHAT)]);
    } else if (templateId === 'skate-street') {
      assets.skateDeck = await svgToImg(SVG_SKATEDECK);
    }
  } catch (e) {
    console.warn('Asset load warn:', e);
  }
  return assets;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawTextWrapped(
  ctx: CanvasRenderingContext2D,
  text: string, cx: number, y: number, maxW: number, lineH: number, maxLines = 2
): number {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  const display = lines.slice(0, maxLines);
  display.forEach((l, i) => ctx.fillText(l, cx, y + i * lineH));
  return y + display.length * lineH;
}

function drawWave(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, amplitude: number, color: string, alpha = 0.6) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  ctx.lineCap  = 'round';
  ctx.beginPath();
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const px = x + (width / steps) * i;
    const py = y + Math.sin((i / steps) * Math.PI * 4) * amplitude;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

function drawBubble(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, alpha = 0.45) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#a8edea';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = alpha * 0.35;
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.3, cy - r * 0.3, r * 0.35, r * 0.2, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function getHeaderHeight(t: PhotoboxTemplate, s: number): number {
  switch (t.customRenderer) {
    case 'minion':       return 52 * s;
    case 'skate':        return 30 * s;
    case 'sage':         return 32 * s;
    case 'onepiece':     return 60 * s;
    case 'spongebob':    return 56 * s;
    case 'bikinibottom': return 58 * s;
    default:             return 28 * s;
  }
}

function getCaptionHeight(t: PhotoboxTemplate, s: number): number {
  switch (t.customRenderer) {
    case 'minion':       return 58 * s;
    case 'skate':        return 48 * s;
    case 'sage':         return 52 * s;
    case 'onepiece':     return 56 * s;
    case 'spongebob':    return 54 * s;
    case 'bikinibottom': return 54 * s;
    default:             return 52 * s;
  }
}

interface DrawParams {
  ctx: CanvasRenderingContext2D;
  t:   PhotoboxTemplate;
  cw:  number;
  s:   number;
  assets: CanvasAssets;
}

function drawHeader({ ctx, t, cw, s, assets }: DrawParams): number {
  const H = getHeaderHeight(t, s);
  if (t.customRenderer === 'minion') {
    ctx.fillStyle = '#1B3A72';
    ctx.fillRect(0, 0, cw, H);
    ctx.fillStyle = '#0e2456';
    ctx.fillRect(0, H - 3 * s, cw, 3 * s);
    if (assets.minion) {
      const mH = 46 * s, mW = Math.round(mH * (80 / 108));
      ctx.save(); ctx.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.35))';
      ctx.drawImage(assets.minion, 12 * s, H - mH + 14 * s, mW, mH);
      ctx.restore();
    }
    ctx.fillStyle = '#FFD600';
    ctx.font = `800 ${15 * s}px Nunito, Varela Round, system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('Bello!', cw / 2, H * 0.42);
    ctx.globalAlpha = 0.5;
    ctx.font = `600 ${8 * s}px Nunito, system-ui, sans-serif`;
    ctx.fillText('PHOTOBOX', cw / 2, H * 0.70);
    ctx.globalAlpha = 1;
    if (assets.banana) {
      const bH = 28 * s, bW = Math.round(bH * (40 / 50));
      ctx.drawImage(assets.banana, cw - bW - 14 * s, (H - bH) / 2, bW, bH);
    }
    return H;
  }

  if (t.customRenderer === 'spongebob') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1A7AC8'); grad.addColorStop(1, '#1560A8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, H);
    ctx.fillStyle = '#F5C800';
    ctx.fillRect(0, H - 3 * s, cw, 3 * s);
    if (assets.spongebob) {
      const sbH = 50 * s, sbW = Math.round(sbH * (80 / 104));
      ctx.save(); ctx.filter = 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))';
      ctx.drawImage(assets.spongebob, 10 * s, H - sbH + 18 * s, sbW, sbH);
      ctx.restore();
    }
    ctx.fillStyle = '#FFE566';
    ctx.font = `800 ${14 * s}px Nunito, Varela Round, system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 3 * s;
    ctx.fillText("I'm Ready!", cw / 2, H * 0.40);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 0.6;
    ctx.font = `600 ${7.5 * s}px Nunito, system-ui, sans-serif`;
    ctx.fillText('PHOTOBOX', cw / 2, H * 0.68);
    ctx.globalAlpha = 1;
    if (assets.jellyfish) {
      const jH = 32 * s, jW = Math.round(jH * (40 / 60));
      ctx.save(); ctx.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))';
      ctx.drawImage(assets.jellyfish, cw - jW - 12 * s, H - jH - 2 * s, jW, jH);
      ctx.restore();
    }
    return H;
  }

  if (t.customRenderer === 'bikinibottom') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#062040'); grad.addColorStop(1, '#0a2e5a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, H);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = '#f9c846';
    ctx.fillRect(0, H - 2 * s, cw, 2 * s);
    ctx.globalAlpha = 1;
    if (assets.pineapple) {
      const pH = 36 * s, pW = Math.round(pH * (48 / 68));
      ctx.save(); ctx.filter = 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))';
      ctx.drawImage(assets.pineapple, 10 * s, H - pH - 2 * s, pW, pH);
      ctx.restore();
    }
    ctx.fillStyle = '#f9c846';
    ctx.font = `800 ${11 * s}px Nunito, Varela Round, system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 3 * s;
    ctx.fillText('BIKINI BOTTOM', cw / 2, H * 0.38);
    ctx.shadowBlur = 0;
    drawWave(ctx, cw * 0.25, H * 0.65, cw * 0.5, 2.5 * s, '#a8edea', 0.6);
    if (assets.patrick) {
      const ptrH = 50 * s, ptrW = Math.round(ptrH * (76 / 92));
      ctx.save(); ctx.filter = 'drop-shadow(0 3px 6px rgba(0,0,0,0.3))';
      ctx.drawImage(assets.patrick, cw - ptrW - 8 * s, H - ptrH + 16 * s, ptrW, ptrH);
      ctx.restore();
    }
    return H;
  }

  // ── SKATE ──────────────────────────────────────────────────────────────────
  if (t.customRenderer === 'skate') {
    ctx.fillStyle = '#0c0c0d';
    ctx.fillRect(0, 0, cw, H);
    ctx.globalAlpha = 0.4; ctx.fillStyle = '#c8a228';
    ctx.fillRect(0, H - 1, cw, 1); ctx.globalAlpha = 1;
    ctx.fillStyle = '#c8a228'; ctx.globalAlpha = 0.85;
    const drawBolt = (bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(bx + 3*s, by - 6*s); ctx.lineTo(bx - 2*s, by + 1*s);
      ctx.lineTo(bx + 1*s, by + 1*s); ctx.lineTo(bx - 1*s, by + 6*s);
      ctx.lineTo(bx + 4*s, by - 1*s); ctx.lineTo(bx + 1*s, by - 1*s);
      ctx.closePath(); ctx.fill();
    };
    drawBolt(14 * s, H / 2); drawBolt(cw - 14 * s, H / 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#c8a228';
    ctx.font = `bold ${10 * s}px Courier New, Courier, monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('NO COMPLY', cw / 2, H / 2);
    ctx.globalAlpha = 0.35;
    ctx.font = `${8 * s}px Courier New, Courier, monospace`;
    ctx.textAlign = 'right';
    ctx.fillText('photobox', cw - 10 * s, H / 2);
    ctx.globalAlpha = 1; ctx.textAlign = 'center';
    return H;
  }

  // ── SAGE ───────────────────────────────────────────────────────────────────
  if (t.customRenderer === 'sage') {
    ctx.fillStyle = 'rgba(143,172,138,0.12)';
    ctx.fillRect(0, 0, cw, H);
    ctx.globalAlpha = 0.25; ctx.fillStyle = '#7a9e76';
    ctx.fillRect(0, H - 1, cw, 1); ctx.globalAlpha = 1;
    ctx.font = `${14 * s}px serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left'; ctx.fillText('🕊️', 12 * s, H / 2);
    ctx.textAlign = 'right'; ctx.fillText('🕊️', cw - 12 * s, H / 2);
    ctx.fillStyle = '#5a7c56'; ctx.globalAlpha = 0.7;
    ctx.font = `italic ${10 * s}px Georgia, serif`;
    ctx.textAlign = 'center'; ctx.fillText('just be here', cw / 2, H / 2);
    ctx.globalAlpha = 1;
    return H;
  }

  // ── ONE PIECE ──────────────────────────────────────────────────────────────
  if (t.customRenderer === 'onepiece') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0a1e3d'); grad.addColorStop(1, '#0d2a52');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, cw, H);
    ctx.globalAlpha = 0.5; ctx.fillStyle = '#c8a228';
    ctx.fillRect(0, H - 2, cw, 2); ctx.globalAlpha = 1;

    if (assets.jollyRoger) {
      const jH = 44 * s, jW = Math.round(jH * (88 / 80));
      ctx.drawImage(assets.jollyRoger, 8 * s, (H - jH) / 2, jW, jH);
    }
    if (assets.strawHat) {
      const shW = 42 * s, shH = Math.round(shW * (46 / 72));
      ctx.drawImage(assets.strawHat, cw - shW - 8 * s, (H - shH) / 2, shW, shH);
    }
    ctx.fillStyle = '#e8d5a0';
    ctx.font = `bold ${11 * s}px Georgia, Times New Roman, serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('King of Pirates', cw / 2, H * 0.38);
    drawWave(ctx, cw * 0.2, H * 0.70, cw * 0.6, 3 * s, '#c8a228', 0.55);
    return H;
  }

  // ── GENERIC ────────────────────────────────────────────────────────────────
  ctx.globalAlpha = 0.35; ctx.fillStyle = t.accent;
  ctx.fillRect(0, 0, cw, H); ctx.globalAlpha = 1;
  ctx.fillStyle = t.dark ? 'rgba(255,255,255,0.6)' : 'rgba(55,65,81,0.6)';
  ctx.font = `bold ${10 * s}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(t.watermark, 10 * s, H / 2);
  ctx.textAlign = 'right'; ctx.fillText('photobox', cw - 10 * s, H / 2);
  ctx.textAlign = 'center';
  return H;
}

function drawCaption({ ctx, t, cw, s, assets }: DrawParams, captionY: number, captionText: string): number {
  const H = getCaptionHeight(t, s);
  if (t.customRenderer === 'minion') {
    ctx.fillStyle = '#F2B800'; ctx.fillRect(0, captionY, cw, H);
    ctx.fillStyle = '#0e2456'; ctx.fillRect(0, captionY, cw, 3 * s);
    ctx.font = `${11 * s}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('🍌 ✨ 🍌', cw / 2, captionY + 6 * s);
    ctx.fillStyle = '#1B3A72';
    ctx.font = `700 ${12.5 * s}px Nunito, Varela Round, system-ui, sans-serif`;
    ctx.textBaseline = 'middle';
    drawTextWrapped(ctx, captionText || "it's giving ✨", cw / 2, captionY + 26 * s, cw - 24 * s, 15 * s);
    ctx.globalAlpha = 0.4;
    ctx.font = `600 ${8.5 * s}px Nunito, system-ui, sans-serif`;
    ctx.fillText(`VelynCam · ${new Date().getFullYear()}`, cw / 2, captionY + H - 7 * s);
    ctx.globalAlpha = 1;
    return H;
  }
  if (t.customRenderer === 'spongebob') {
    ctx.fillStyle = '#FFF3A0'; ctx.fillRect(0, captionY, cw, H);
    ctx.fillStyle = '#1A7AC8'; ctx.fillRect(0, captionY, cw, 3 * s);
    drawBubble(ctx, cw * 0.25, captionY + 10 * s, 5 * s, 0.5);
    drawBubble(ctx, cw * 0.40, captionY + 8 * s,  4 * s, 0.4);
    drawBubble(ctx, cw * 0.60, captionY + 11 * s, 6 * s, 0.45);
    drawBubble(ctx, cw * 0.75, captionY + 9 * s,  4 * s, 0.4);
    ctx.font = `${9 * s}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🐚  ⭐  🐚', cw / 2, captionY + 12 * s);
    ctx.fillStyle = '#5D3A00';
    ctx.font = `700 ${12.5 * s}px Nunito, Varela Round, system-ui, sans-serif`;
    drawTextWrapped(ctx, captionText || "I'm ready! are you? ⭐", cw / 2, captionY + 26 * s, cw - 24 * s, 15 * s);
    ctx.globalAlpha = 0.4;
    ctx.font = `600 ${8.5 * s}px Nunito, system-ui, sans-serif`;
    ctx.fillText(`VelynCam · ${new Date().getFullYear()}`, cw / 2, captionY + H - 7 * s);
    ctx.globalAlpha = 1;
    return H;
  }
  if (t.customRenderer === 'bikinibottom') {
    const grad = ctx.createLinearGradient(0, captionY, 0, captionY + H);
    grad.addColorStop(0, '#062040'); grad.addColorStop(1, '#041530');
    ctx.fillStyle = grad; ctx.fillRect(0, captionY, cw, H);
    ctx.globalAlpha = 0.5; ctx.fillStyle = '#f9c846';
    ctx.fillRect(0, captionY, cw, 2 * s); ctx.globalAlpha = 1;
    drawWave(ctx, cw * 0.15, captionY + 12 * s, cw * 0.7, 2.5 * s, '#a8edea', 0.5);
    ctx.fillStyle = '#a8edea';
    ctx.font = `600 ${12 * s}px Nunito, Varela Round, system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    drawTextWrapped(ctx, captionText || 'are you ready kids? 🐠', cw / 2, captionY + 28 * s, cw - 24 * s, 15 * s);
    ctx.globalAlpha = 0.3; ctx.fillStyle = '#f9c846';
    ctx.font = `${8.5 * s}px Nunito, system-ui, sans-serif`;
    ctx.fillText(`VelynCam · ${new Date().getFullYear()}`, cw / 2, captionY + H - 7 * s);
    ctx.globalAlpha = 1;
    return H;
  }
  if (t.customRenderer === 'skate') {
    ctx.fillStyle = '#0c0c0d'; ctx.fillRect(0, captionY, cw, H);
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#c8a228';
    ctx.fillRect(0, captionY, cw, 1); ctx.globalAlpha = 1;
    ctx.fillStyle = '#c8a228';
    ctx.font = `bold ${11 * s}px Courier New, Courier, monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    drawTextWrapped(ctx, (captionText || 'shred the gnar 🛹').toLowerCase(), cw / 2, captionY + 18 * s, cw - 24 * s, 14 * s);
    ctx.globalAlpha = 0.3;
    ctx.font = `${8.5 * s}px Courier New, Courier, monospace`;
    ctx.fillText(`velyncam · ${new Date().getFullYear()}`, cw / 2, captionY + H - 7 * s);
    ctx.globalAlpha = 1;
    return H;
  }
  if (t.customRenderer === 'sage') {
    ctx.fillStyle = '#f5f3ee'; ctx.fillRect(0, captionY, cw, H);
    ctx.globalAlpha = 0.2; ctx.fillStyle = '#7a9e76';
    ctx.fillRect(0, captionY, cw, 1); ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(122,158,118,0.25)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cw * 0.1, captionY + 10 * s); ctx.lineTo(cw * 0.44, captionY + 10 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cw * 0.56, captionY + 10 * s); ctx.lineTo(cw * 0.9, captionY + 10 * s); ctx.stroke();
    ctx.fillStyle = '#7a9e76'; ctx.globalAlpha = 0.55;
    ctx.font = `${9 * s}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('✦', cw / 2, captionY + 10 * s); ctx.globalAlpha = 1;
    ctx.fillStyle = '#3d5c3a';
    ctx.font = `italic ${13 * s}px Georgia, serif`;
    drawTextWrapped(ctx, captionText || 'take it slow, take it easy', cw / 2, captionY + 24 * s, cw - 24 * s, 16 * s);
    ctx.globalAlpha = 0.4; ctx.fillStyle = '#7a9e76';
    ctx.font = `${9 * s}px Georgia, serif`;
    ctx.fillText(`VelynCam · ${new Date().getFullYear()}`, cw / 2, captionY + H - 7 * s);
    ctx.globalAlpha = 1;
    return H;
  }
  if (t.customRenderer === 'onepiece') {
    const grad = ctx.createLinearGradient(0, captionY, 0, captionY + H);
    grad.addColorStop(0, '#091d3a'); grad.addColorStop(1, '#071528');
    ctx.fillStyle = grad; ctx.fillRect(0, captionY, cw, H);
    ctx.globalAlpha = 0.45; ctx.fillStyle = '#c8a228';
    ctx.fillRect(0, captionY, cw, 2); ctx.globalAlpha = 1;
    drawWave(ctx, cw * 0.2, captionY + 12 * s, cw * 0.6, 2.5 * s, '#c8a228', 0.5);
    ctx.fillStyle = '#e8d5a0';
    ctx.font = `italic ${12 * s}px Georgia, Times New Roman, serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    drawTextWrapped(ctx, captionText || 'I will be King of the Pirates ⚓', cw / 2, captionY + 28 * s, cw - 24 * s, 15 * s);
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#c8a228';
    ctx.font = `${8.5 * s}px Georgia, serif`;
    ctx.fillText(`VelynCam · ${new Date().getFullYear()}`, cw / 2, captionY + H - 7 * s);
    ctx.globalAlpha = 1;
    return H;
  }
  ctx.fillStyle = t.captionBg; ctx.fillRect(0, captionY, cw, H);
  ctx.fillStyle = t.captionColor;
  ctx.font = `${13 * s}px Caveat, cursive`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  drawTextWrapped(ctx, captionText || '✨ my photobox VelynCam ✨', cw / 2, captionY + 16 * s, cw - 24 * s, 16 * s);
  ctx.globalAlpha = 0.35;
  ctx.font = `${9 * s}px Inter, system-ui, sans-serif`;
  ctx.fillText(`VelynCam · ${new Date().getFullYear()}`, cw / 2, captionY + H - 8 * s);
  ctx.globalAlpha = 1;
  return H;
}

function drawBgPattern(ctx: CanvasRenderingContext2D, t: PhotoboxTemplate, cw: number, ch: number) {
  if (t.customRenderer === 'skate') {
    ctx.save(); ctx.globalAlpha = 0.022; ctx.strokeStyle = '#c8a228'; ctx.lineWidth = 1;
    for (let x = -ch; x < cw + ch; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + ch, ch); ctx.stroke();
    }
    ctx.restore();
  } else if (t.customRenderer === 'onepiece') {
    const grd = ctx.createRadialGradient(cw / 2, 0, 0, cw / 2, 0, cw * 0.8);
    grd.addColorStop(0, 'rgba(200,162,40,0.08)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, cw, ch);
  } else if (t.customRenderer === 'bikinibottom') {
    const grd1 = ctx.createRadialGradient(cw * 0.3, ch * 0.8, 0, cw * 0.3, ch * 0.8, cw * 0.5);
    grd1.addColorStop(0, 'rgba(168,237,234,0.10)'); grd1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd1; ctx.fillRect(0, 0, cw, ch);
    const grd2 = ctx.createRadialGradient(cw * 0.8, ch * 0.2, 0, cw * 0.8, ch * 0.2, cw * 0.4);
    grd2.addColorStop(0, 'rgba(249,200,70,0.07)'); grd2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd2; ctx.fillRect(0, 0, cw, ch);
  } else if (t.customRenderer === 'spongebob') {
    const grd = ctx.createRadialGradient(cw / 2, 0, 0, cw / 2, 0, cw * 0.7);
    grd.addColorStop(0, 'rgba(26,122,200,0.07)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, cw, ch);
  }
}

function drawDecorations(
  ctx: CanvasRenderingContext2D,
  t: PhotoboxTemplate,
  cw: number,
  headerH: number,
  gridH: number,
  s: number,
  assets: CanvasAssets,
  PAD: number
) {
  const topY = headerH + 6 * s;
  const botY = headerH + PAD + gridH - 18 * s;
  if (t.customRenderer === 'minion') {
    if (assets.banana) {
      const bH = 22 * s, bW = Math.round(bH * (40 / 50));
      ctx.drawImage(assets.banana, cw - bW - 14 * s, headerH + 6 * s, bW, bH);
    }
    return;
  }
  if (t.customRenderer === 'spongebob') {
    drawBubble(ctx, 12 * s, topY + 8 * s, 7 * s, 0.55);
    drawBubble(ctx, 20 * s, topY + 18 * s, 4 * s, 0.4);
    drawBubble(ctx, cw - 12 * s, topY + 8 * s, 8 * s, 0.55);
    drawBubble(ctx, cw - 22 * s, topY + 20 * s, 5 * s, 0.4);
    ctx.font = `${12 * s}px serif`; ctx.textBaseline = 'top'; ctx.globalAlpha = 0.6;
    ctx.textAlign = 'left';  ctx.fillText('🐚', 6 * s,  botY);
    ctx.textAlign = 'right'; ctx.fillText('⭐', cw - 6 * s, botY);
    ctx.globalAlpha = 1; ctx.textAlign = 'center';
    return;
  }
  if (t.customRenderer === 'bikinibottom') {
    drawBubble(ctx, 10 * s, topY + 10 * s, 6 * s, 0.4);
    drawBubble(ctx, 18 * s, topY + 22 * s, 4 * s, 0.3);
    drawWave(ctx, cw - 36 * s, topY + 8 * s, 30 * s, 2 * s, '#a8edea', 0.45);
    ctx.font = `${11 * s}px serif`; ctx.textBaseline = 'top'; ctx.globalAlpha = 0.55;
    ctx.textAlign = 'left';  ctx.fillText('🪸', 6 * s,  botY);
    ctx.textAlign = 'right'; ctx.fillText('🐙', cw - 6 * s, botY);
    ctx.globalAlpha = 1; ctx.textAlign = 'center';
    return;
  }
  if (t.customRenderer === 'skate') {
    return; 
  }
  if (t.customRenderer === 'sage') {
    ctx.font = `${13 * s}px serif`; ctx.textBaseline = 'top'; ctx.globalAlpha = 0.55;
    ctx.textAlign = 'left';  ctx.fillText('🌾', 6 * s,  topY);
    ctx.textAlign = 'right'; ctx.fillText('☕', cw - 6 * s, topY);
    ctx.textAlign = 'left';  ctx.fillText('🍃', 6 * s,  botY);
    ctx.globalAlpha = 1; ctx.textAlign = 'center';
    return;
  }
  if (t.customRenderer === 'onepiece') {
    ctx.font = `${13 * s}px serif`; ctx.textBaseline = 'top'; ctx.globalAlpha = 0.55;
    ctx.textAlign = 'left';  ctx.fillText('⚓', 6 * s,  topY);
    ctx.textAlign = 'right'; ctx.fillText('⚔️', cw - 6 * s, topY);
    ctx.textAlign = 'left';  ctx.fillText('🌊', 6 * s,  botY);
    ctx.textAlign = 'right'; ctx.fillText('🗺️', cw - 6 * s, botY);
    ctx.globalAlpha = 1; ctx.textAlign = 'center';
    drawWave(ctx, 4 * s, botY + 16 * s, 24 * s, 2 * s, '#c8a228', 0.45);
    drawWave(ctx, cw - 28 * s, botY + 16 * s, 24 * s, 2 * s, '#c8a228', 0.45);
    return;
  }
  const decs = t.decorations;
  ctx.font = `${16 * s}px serif`; ctx.textBaseline = 'top'; ctx.globalAlpha = 0.8;
  ctx.textAlign = 'left';  ctx.fillText(decs[0], 6 * s,  topY);
  ctx.textAlign = 'right'; ctx.fillText(decs[1], cw - 6 * s, topY);
  ctx.textAlign = 'left';  ctx.fillText(decs[2], 6 * s,  botY);
  ctx.textAlign = 'right'; ctx.fillText(decs[3], cw - 6 * s, botY);
  ctx.globalAlpha = 1; ctx.textAlign = 'center';
}

async function downloadCardCanvas(
  t: PhotoboxTemplate,
  slots: (SlotPhoto | null)[],
  caption: string,
  templateId: string
): Promise<Blob> {
  const scale = 3;
  const s     = scale;
  const n     = slots.length;
  const assets = await loadCanvasAssets(templateId);
  const CARD_W  = 380 * s;
  const PAD     = 12  * s;
  const GAP     = 8   * s;
  const BORDER  = 3   * s;
  const RADIUS  = 16  * s;
  const cols = n <= 3 ? 1 : 2;
  const rows = n <= 3 ? n : n === 4 ? 2 : Math.ceil(n / 2);
  const photoW = Math.floor((CARD_W - PAD * 2 - GAP * (cols - 1)) / cols);
  const photoH = n === 1
    ? Math.floor(photoW * 4 / 3)
    : n <= 3
    ? Math.floor(photoW * 3 / 4)
    : Math.floor(photoW * 1);
  const headerH  = getHeaderHeight(t, s);
  const captionH = getCaptionHeight(t, s);
  const gridH    = rows * photoH + (rows - 1) * GAP;
  const extraBot = t.customRenderer === 'skate' ? 48 * s : 0;
  const totalH   = headerH + PAD + gridH + PAD + extraBot + captionH;
  const canvas    = document.createElement('canvas');
  canvas.width    = CARD_W;
  canvas.height   = totalH;
  const ctx       = canvas.getContext('2d')!;
  ctx.save();
  roundRect(ctx, 0, 0, CARD_W, totalH, RADIUS);
  ctx.clip();
  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, CARD_W, totalH);
  drawBgPattern(ctx, t, CARD_W, totalH);
  drawHeader({ ctx, t, cw: CARD_W, s, assets });
  for (let i = 0; i < n; i++) {
    const slot        = slots[i];
    const isFullWidth = n === 5 && i === 4;
    const col         = isFullWidth ? 0 : i % cols;
    const row         = isFullWidth ? Math.ceil(i / cols) : Math.floor(i / cols);
    const slotW       = isFullWidth ? CARD_W - PAD * 2 : photoW;
    const slotH       = isFullWidth ? Math.floor((CARD_W - PAD * 2) / 2) : photoH;
    const x           = PAD + col * (photoW + GAP);
    const y           = headerH + PAD + row * (photoH + GAP);
    ctx.fillStyle = (t.customRenderer === 'skate' || t.customRenderer === 'onepiece' || t.customRenderer === 'bikinibottom')
      ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.28)';
    roundRect(ctx, x, y, slotW, slotH, 7 * s);
    ctx.fill();
    ctx.strokeStyle = t.slotBorder;
    ctx.lineWidth   = 2.5 * s;
    roundRect(ctx, x, y, slotW, slotH, 7 * s);
    ctx.stroke();
    if (slot) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => rej(); img.src = slot.dataUrl; });
      const ir = img.width / img.height;
      const tr = slotW / slotH;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (ir > tr) { sw = img.height * tr; sx = (img.width  - sw) / 2; }
      else if (ir < tr) { sh = img.width  / tr; sy = (img.height - sh) / 2; }
      ctx.save();
      roundRect(ctx, x, y, slotW, slotH, 7 * s);
      ctx.clip();
      ctx.drawImage(img, sx, sy, sw, sh, x, y, slotW, slotH);
      ctx.restore();
    } else {
      ctx.fillStyle = t.dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
      roundRect(ctx, x, y, slotW, slotH, 7 * s);
      ctx.fill();
      ctx.font = `${18 * s}px serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('📷', x + slotW / 2, y + slotH / 2);
    }
  }
  if (t.customRenderer === 'skate' && assets.skateDeck) {
    const deckW = 92 * s;
    const deckH = Math.round(deckW * (52 / 140));
    ctx.save(); ctx.globalAlpha = 0.75;
    ctx.drawImage(assets.skateDeck, (CARD_W - deckW) / 2, headerH + PAD + gridH + 4 * s, deckW, deckH);
    ctx.restore();
  }
  drawDecorations(ctx, t, CARD_W, headerH, gridH, s, assets, PAD);
  const captionY = headerH + PAD + gridH + PAD + extraBot;
  drawCaption({ ctx, t, cw: CARD_W, s, assets }, captionY, caption);
  ctx.restore(); 
  ctx.strokeStyle =
    t.customRenderer === 'minion'       ? '#1B3A72'
    : t.customRenderer === 'sage'       ? 'rgba(122,158,118,0.4)'
    : t.customRenderer === 'onepiece'   ? 'rgba(200,162,40,0.55)'
    : t.customRenderer === 'spongebob'  ? '#1A7AC8'
    : t.customRenderer === 'bikinibottom' ? 'rgba(249,200,70,0.6)'
    : t.accent;
  ctx.lineWidth = BORDER;
  roundRect(ctx, BORDER / 2, BORDER / 2, CARD_W - BORDER, totalH - BORDER, RADIUS);
  ctx.stroke();
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => { if (blob) resolve(blob); else reject(new Error('toBlob null')); },
      'image/png', 0.97
    );
  });
}

export function GenZCameraStudio() {
  const [selectedTemplate, setSelectedTemplate] = useState<PhotoboxTemplate>(PHOTOBOX_TEMPLATES[0]);
  const [selectedCount,    setSelectedCount]    = useState(COUNT_OPTIONS[0]);
  const [photos,           setPhotos]           = useState<SlotPhoto[]>([]);
  const [caption,          setCaption]          = useState('');
  const [isGenerating,     setIsGenerating]     = useState(false);
  const [isDownloading,    setIsDownloading]    = useState(false);

  const fileInputRef  = useRef<HTMLInputElement>(null);
  const activeSlotRef = useRef<number>(0);

  const handleUpload = (index: number) => {
    activeSlotRef.current = index;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Pilih file gambar ya bestie!'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPhotos((prev) => {
        const next = [...prev];
        const idx  = activeSlotRef.current;
        const existing = next.findIndex((p) => p.id === `slot-${idx}`);
        const newPhoto: SlotPhoto = { id: `slot-${idx}`, dataUrl };
        if (existing >= 0) next[existing] = newPhoto; else next.push(newPhoto);
        return next;
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemove = (index: number) => {
    setPhotos((prev) => prev.filter((p) => p.id !== `slot-${index}`));
  };

  const slots: (SlotPhoto | null)[] = Array.from(
    { length: selectedCount.count },
    (_, i) => photos.find((p) => p.id === `slot-${i}`) ?? null
  );
  const filledCount = slots.filter(Boolean).length;

  const generateCaption = async () => {
    if (filledCount === 0) { toast.error('Upload a photo first'); return; }
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-reflection');
      if (error) {
        let msg = error.message;
        if (error instanceof FunctionsHttpError) {
          try { msg = (await error.context?.text()) || msg; } catch { /* ignore */ }
        }
        toast.error(`Oops: ${msg}`);
      } else if (data?.reflection) {
        setCaption(data.reflection as string);
        toast.success('Caption random generated! ✨');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadCard = async () => {
    if (filledCount === 0) { toast.error('Upload your photo first bestie!'); return; }
    setIsDownloading(true);
    try {
      const blob = await downloadCardCanvas(selectedTemplate, slots, caption, selectedTemplate.id);
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href     = url;
      a.download = `velyncam-${selectedTemplate.id}-${Date.now()}.png`;
      document.body.appendChild(a); a.click();
      document.body.removeChild(a); URL.revokeObjectURL(url);
      toast.success('Downloaded! 📸✨');
    } catch (err) {
      console.error(err);
      toast.error('Download error, try again~');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section id="studio" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 genz-bg pointer-events-none" />
      <div className="absolute top-16 left-8 w-56 h-56 rounded-full opacity-25 blur-3xl bg-pink-300 pointer-events-none" />
      <div className="absolute bottom-16 right-8 w-72 h-72 rounded-full opacity-20 blur-3xl bg-purple-300 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-pink-200 rounded-full px-4 py-1.5 mb-4 shadow-sm">
            <Camera className="w-3.5 h-3.5 text-pink-500" />
            <span className="text-pink-600 text-xs font-semibold tracking-widest uppercase">Photobox Studio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-marker text-foreground mb-3">
            Create Your <span className="text-primary italic">Photobox✨</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto font-handwriting leading-relaxed">
            choose template · upload photo · download instantly!
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-14 items-start">
          {/* ── Left panel ── */}
          <div className="space-y-5">

            {/* Template selector */}
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-3">
                🎨 Select a template
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PHOTOBOX_TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTemplate(t)}
                    className={`relative rounded-xl p-2.5 text-center transition-all duration-200 hover:scale-[1.03] active:scale-95 border-2 ${
                      selectedTemplate.id === t.id
                        ? 'border-pink-400 ring-2 ring-pink-200 ring-offset-1 bg-white shadow-md'
                        : 'border-transparent bg-white/60 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <div
                      className="w-full aspect-[3/4] rounded-lg mb-1.5 relative overflow-hidden flex flex-col gap-0.5 p-1"
                      style={{ background: t.bg, border: `2px solid ${t.accent}` }}
                    >
                      {[0, 1].map((j) => (
                        <div key={j} className="flex-1 rounded-sm" style={{ background: t.slotBorder, opacity: 0.9 }} />
                      ))}
                      <div className="h-2.5 rounded-sm mt-0.5" style={{ background: t.captionBg }} />
                    </div>
                    <p className="text-[11px] font-semibold text-foreground/80 leading-tight">{t.name}</p>
                    {selectedTemplate.id === t.id && (
                      <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-pink-500 flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Count selector */}
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">
                Numbers of photos
              </h3>
              <div className="grid grid-cols-6 gap-1.5">
                {COUNT_OPTIONS.map((opt) => (
                  <button
                    key={opt.count}
                    onClick={() => { setSelectedCount(opt); setPhotos([]); }}
                    className={`rounded-xl py-2.5 px-1 text-center transition-all duration-200 hover:scale-[1.05] active:scale-95 border-2 ${
                      selectedCount.count === opt.count
                        ? 'border-purple-400 bg-purple-50 ring-2 ring-purple-200 ring-offset-1 shadow-md'
                        : 'border-transparent bg-white/60 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <div className="text-base font-bold text-purple-600">{opt.label}</div>
                    <div className="text-[9px] text-muted-foreground">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Caption */}
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-3">Caption</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="write your caption..."
                  maxLength={80}
                  className="flex-1 bg-white/80 border border-sky-200 rounded-xl px-3.5 py-2 text-sm font-handwriting placeholder:text-sky-300/70 text-foreground focus:outline-none focus:ring-2 focus:ring-sky-300/50 focus:border-sky-300 transition-all"
                />
                <Button
                  onClick={generateCaption}
                  disabled={isGenerating || filledCount === 0}
                  size="sm"
                  className="rounded-xl bg-gradient-to-r from-sky-400 to-purple-400 hover:from-sky-500 hover:to-purple-500 text-white shadow-md border-0 px-3.5 disabled:opacity-50 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </Button>
              </div>
              {isGenerating && (
                <p className="text-xs text-sky-400 mt-2 font-handwriting animate-pulse">AI is writing random caption... ✨</p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  const nextEmpty = slots.findIndex((s) => !s);
                  handleUpload(nextEmpty >= 0 ? nextEmpty : 0);
                }}
                variant="outline"
                className="flex-1 rounded-xl h-11 gap-2 font-semibold text-sm border-2 border-pink-200 text-pink-500 hover:bg-pink-50 hover:border-pink-300 bg-white/70 backdrop-blur-sm transition-all"
              >
                <Upload className="w-4 h-4" />
                Upload photo
              </Button>
              <Button
                onClick={downloadCard}
                disabled={filledCount === 0 || isDownloading}
                className="flex-1 rounded-xl h-11 gap-2 font-bold text-sm bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-lg hover:shadow-pink-300/40 transition-all border-0 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                {isDownloading ? 'Saving...' : 'Download'}
              </Button>
            </div>

            {/* Slot indicators */}
            <div className="flex items-center justify-center gap-1.5">
              {slots.map((photo, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all duration-300 ${
                    photo ? 'w-3 h-3 bg-pink-400 shadow-sm shadow-pink-200' : 'w-2 h-2 bg-pink-200'
                  }`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-2 font-handwriting">
                {filledCount}/{selectedCount.count} photo ✓
              </span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 w-full">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-pink-200" />
              <span className="text-xs font-bold uppercase tracking-widest text-pink-400">Preview</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-pink-200" />
            </div>
            <div className="w-full max-w-[280px] sm:max-w-[320px]">
              <PhotoboxCard
                slots={slots}
                template={selectedTemplate}
                caption={caption}
                onUpload={handleUpload}
                onRemove={handleRemove}
              />
            </div>
            {filledCount === 0 && (
              <p className="text-xs text-muted-foreground/70 font-handwriting text-center animate-pulse">
                click the photo slot to upload ♡
              </p>
            )}
          </div>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </section>
  );
}