{/**
 * VelynCam
 * Created by VelynTeam Creator lab
 * 2023 Edition
 * All Rights Reserved
 */}
import { Upload, X } from 'lucide-react';

const MinionSVG = ({ size = 52 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 1.35)} viewBox="0 0 80 108" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="lensG" cx="35%" cy="35%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85"/>
        <stop offset="100%" stopColor="#C4E4FF" stopOpacity="0.05"/>
      </radialGradient>
      <radialGradient id="bodyG" cx="60%" cy="30%">
        <stop offset="0%" stopColor="#FFE040"/>
        <stop offset="100%" stopColor="#E8B800"/>
      </radialGradient>
    </defs>
    <rect x="18" y="44" width="44" height="58" rx="22" fill="url(#bodyG)"/>
    <rect x="20" y="65" width="40" height="37" rx="6" fill="#3B6FD4"/>
    <rect x="24" y="61" width="12" height="16" rx="3" fill="#3B6FD4"/>
    <rect x="44" y="61" width="12" height="16" rx="3" fill="#3B6FD4"/>
    <rect x="32" y="71" width="16" height="10" rx="3" fill="#2D58A8"/>
    <rect x="38" y="73" width="4" height="1.5" rx="1" fill="#1e448a"/>
    <line x1="28" y1="65" x2="24" y2="45" stroke="#2D58A8" strokeWidth="3" strokeLinecap="round"/>
    <line x1="52" y1="65" x2="56" y2="45" stroke="#2D58A8" strokeWidth="3" strokeLinecap="round"/>
    <ellipse cx="29" cy="102" rx="13" ry="6.5" fill="#1A1A1A"/>
    <ellipse cx="51" cy="102" rx="13" ry="6.5" fill="#1A1A1A"/>
    <ellipse cx="26" cy="100" rx="5" ry="2.5" fill="#333" opacity="0.5"/>
    <ellipse cx="48" cy="100" rx="5" ry="2.5" fill="#333" opacity="0.5"/>
    <ellipse cx="40" cy="32" rx="26" ry="29" fill="url(#bodyG)"/>
    <ellipse cx="54" cy="26" rx="9" ry="13" fill="#FFE878" opacity="0.35"/>
    <rect x="14" y="24" width="52" height="16" rx="8" fill="#C8C8C8"/>
    <rect x="14" y="25" width="52" height="7" rx="4" fill="#DCDCDC" opacity="0.5"/>
    <circle cx="40" cy="32" r="13" fill="#B0B0B0"/>
    <circle cx="40" cy="32" r="11" fill="#E8F6FF"/>
    <circle cx="40" cy="32" r="11" fill="url(#lensG)"/>
    <circle cx="40" cy="32" r="7" fill="#5C3D1E"/>
    <circle cx="40" cy="32" r="4.2" fill="#111"/>
    <circle cx="42.5" cy="29.5" r="2.2" fill="white"/>
    <circle cx="37.8" cy="34.2" r="1.1" fill="white" opacity="0.55"/>
    <circle cx="16" cy="32" r="2.8" fill="#AAA" stroke="#888" strokeWidth="0.5"/>
    <circle cx="64" cy="32" r="2.8" fill="#AAA" stroke="#888" strokeWidth="0.5"/>
    <path d="M31 49 Q40 58 49 49" stroke="#C07820" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <rect x="35" y="49" width="10" height="5.5" rx="2" fill="white"/>
    <line x1="40" y1="49" x2="40" y2="54.5" stroke="#E0D0B8" strokeWidth="1"/>
    <path d="M33 3 Q37 0 40 2 Q43 0 47 3" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <rect x="4"  y="60" width="12" height="21" rx="6" fill="#F5C800" transform="rotate(-14 10 71)"/>
    <rect x="64" y="60" width="12" height="21" rx="6" fill="#F5C800" transform="rotate(14 70 71)"/>
    <ellipse cx="8"  cy="83" rx="8.5" ry="7" fill="#ECECEC"/>
    <ellipse cx="72" cy="83" rx="8.5" ry="7" fill="#ECECEC"/>
    <line x1="5"  y1="80" x2="7"  y2="87" stroke="#CCC" strokeWidth="1" strokeLinecap="round"/>
    <line x1="8"  y1="79" x2="8"  y2="87" stroke="#CCC" strokeWidth="1" strokeLinecap="round"/>
    <line x1="11" y1="80" x2="9"  y2="87" stroke="#CCC" strokeWidth="1" strokeLinecap="round"/>
    <line x1="69" y1="80" x2="71" y2="87" stroke="#CCC" strokeWidth="1" strokeLinecap="round"/>
    <line x1="72" y1="79" x2="72" y2="87" stroke="#CCC" strokeWidth="1" strokeLinecap="round"/>
    <line x1="75" y1="80" x2="73" y2="87" stroke="#CCC" strokeWidth="1" strokeLinecap="round"/>
  </svg>
);

const BananaSVG = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 1.25)} viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 46 C7 38 5 18 14 7 Q20 1 29 5 C18 9 14 28 23 40 Z" fill="#F5C800"/>
    <path d="M23 40 C32 30 31 12 22 5" stroke="#D09800" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M14 7 Q10 5 10 9" stroke="#7A5C00" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <circle cx="29" cy="5" r="3.5" fill="#4a7c00"/>
    <path d="M17 16 Q15 22 16 28" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
);

// ── SpongeBob SVG ─────────────────────────────────────────────────────────────
const SpongeBobSVG = ({ size = 52 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 1.3)} viewBox="0 0 80 104" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="sbBodyG" cx="40%" cy="30%">
        <stop offset="0%" stopColor="#FFE566"/>
        <stop offset="100%" stopColor="#F5C800"/>
      </radialGradient>
      <radialGradient id="eyeWhiteL" cx="35%" cy="30%">
        <stop offset="0%" stopColor="#FFFFFF"/>
        <stop offset="100%" stopColor="#E8F0FF"/>
      </radialGradient>
    </defs>
    {/* body — rectangular sponge */}
    <rect x="14" y="38" width="52" height="60" rx="7" fill="url(#sbBodyG)"/>
    {/* sponge holes */}
    <circle cx="22" cy="48" r="3.2" fill="#E8B800" opacity="0.6"/>
    <circle cx="34" cy="52" r="2.5" fill="#E8B800" opacity="0.5"/>
    <circle cx="46" cy="45" r="3.8" fill="#E8B800" opacity="0.55"/>
    <circle cx="58" cy="54" r="2.8" fill="#E8B800" opacity="0.5"/>
    <circle cx="26" cy="64" r="2.2" fill="#E8B800" opacity="0.45"/>
    <circle cx="52" cy="68" r="3.0" fill="#E8B800" opacity="0.5"/>
    <circle cx="38" cy="72" r="2.0" fill="#E8B800" opacity="0.4"/>
    {/* pants — brown */}
    <rect x="14" y="74" width="52" height="26" rx="5" fill="#8B4513"/>
    <rect x="14" y="74" width="52" height="5" rx="2" fill="#6B3410"/>
    {/* belt buckle */}
    <rect x="34" y="75" width="12" height="8" rx="2" fill="#C8A000"/>
    <rect x="36" y="77" width="8" height="4" rx="1" fill="#F5C800"/>
    {/* shirt — white */}
    <rect x="18" y="62" width="44" height="14" fill="white" opacity="0.9"/>
    <rect x="18" y="62" width="44" height="1.5" fill="#DDD"/>
    {/* tie — red */}
    <polygon points="40,60 37,63 40,82 43,63" fill="#CC0000"/>
    <polygon points="40,57 36,63 44,63" fill="#EE1111"/>
    {/* legs */}
    <rect x="22" y="96" width="13" height="14" rx="4" fill="#F5C800"/>
    <rect x="45" y="96" width="13" height="14" rx="4" fill="#F5C800"/>
    {/* shoes */}
    <ellipse cx="28" cy="110" rx="14" ry="6" fill="#2B1A0A"/>
    <ellipse cx="52" cy="110" rx="14" ry="6" fill="#2B1A0A"/>
    <ellipse cx="25" cy="108" rx="5" ry="2.5" fill="#3d2510" opacity="0.5"/>
    <ellipse cx="49" cy="108" rx="5" ry="2.5" fill="#3d2510" opacity="0.5"/>
    {/* arms */}
    <rect x="3"  y="50" width="11" height="20" rx="5" fill="#F5C800" transform="rotate(-10 8 60)"/>
    <rect x="66" y="50" width="11" height="20" rx="5" fill="#F5C800" transform="rotate(10 72 60)"/>
    {/* hands */}
    <ellipse cx="7"  cy="72" rx="8" ry="6.5" fill="#F5E040"/>
    <ellipse cx="73" cy="72" rx="8" ry="6.5" fill="#F5E040"/>
    {/* head */}
    <rect x="12" y="4" width="56" height="38" rx="10" fill="url(#sbBodyG)"/>
    {/* head holes */}
    <circle cx="20" cy="12" r="2.5" fill="#E8B800" opacity="0.55"/>
    <circle cx="58" cy="10" r="3.0" fill="#E8B800" opacity="0.5"/>
    <circle cx="64" cy="24" r="2.2" fill="#E8B800" opacity="0.45"/>
    <circle cx="17" cy="28" r="2.8" fill="#E8B800" opacity="0.5"/>
    {/* eyelids */}
    <ellipse cx="30" cy="19" rx="11" ry="12" fill="#C8A800" opacity="0.3"/>
    <ellipse cx="50" cy="19" rx="11" ry="12" fill="#C8A800" opacity="0.3"/>
    {/* eyes white */}
    <ellipse cx="30" cy="19" rx="10" ry="11" fill="url(#eyeWhiteL)"/>
    <ellipse cx="50" cy="19" rx="10" ry="11" fill="url(#eyeWhiteL)"/>
    <ellipse cx="30" cy="19" rx="10" ry="11" fill="none" stroke="#C8A000" strokeWidth="1.2"/>
    <ellipse cx="50" cy="19" rx="10" ry="11" fill="none" stroke="#C8A000" strokeWidth="1.2"/>
    {/* iris blue */}
    <circle cx="30" cy="20" r="6.5" fill="#4AA8E8"/>
    <circle cx="50" cy="20" r="6.5" fill="#4AA8E8"/>
    {/* pupils */}
    <circle cx="30" cy="20" r="3.8" fill="#111"/>
    <circle cx="50" cy="20" r="3.8" fill="#111"/>
    {/* eye shine */}
    <circle cx="32" cy="17.5" r="2" fill="white"/>
    <circle cx="52" cy="17.5" r="2" fill="white"/>
    <circle cx="28.5" cy="22" r="0.9" fill="white" opacity="0.6"/>
    <circle cx="48.5" cy="22" r="0.9" fill="white" opacity="0.6"/>
    {/* nose */}
    <ellipse cx="40" cy="28" rx="3" ry="2.5" fill="#D4A000" opacity="0.7"/>
    {/* cheeks */}
    <circle cx="20" cy="30" r="5" fill="#FFB3C6" opacity="0.4"/>
    <circle cx="60" cy="30" r="5" fill="#FFB3C6" opacity="0.4"/>
    {/* big smile */}
    <path d="M23 33 Q40 44 57 33" stroke="#8B4000" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
    {/* buck teeth */}
    <rect x="33" y="33" width="7"  height="8" rx="2" fill="white" stroke="#DDD" strokeWidth="0.5"/>
    <rect x="40" y="33" width="7"  height="8" rx="2" fill="white" stroke="#DDD" strokeWidth="0.5"/>
    <line x1="40" y1="33" x2="40" y2="41" stroke="#E8E0D0" strokeWidth="0.8"/>
    {/* eyelashes */}
    <path d="M20 9 Q22 5 26 8" stroke="#C8A000" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M28 7 Q30 3 34 7" stroke="#C8A000" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M36 7 Q38 3 42 7" stroke="#C8A000" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
);

// ── Patrick SVG ───────────────────────────────────────────────────────────────
const PatrickSVG = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 1.2)} viewBox="0 0 76 92" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="patG" cx="40%" cy="30%">
        <stop offset="0%" stopColor="#F4A0C0"/>
        <stop offset="100%" stopColor="#E06090"/>
      </radialGradient>
    </defs>
    {/* starfish body */}
    <ellipse cx="38" cy="52" rx="26" ry="30" fill="url(#patG)"/>
    {/* star arms */}
    <ellipse cx="10" cy="35" rx="10" ry="6" fill="#E8789A" transform="rotate(-35 10 35)"/>
    <ellipse cx="66" cy="35" rx="10" ry="6" fill="#E8789A" transform="rotate(35 66 35)"/>
    <ellipse cx="5"  cy="62" rx="9"  ry="5.5" fill="#E8789A" transform="rotate(20 5 62)"/>
    <ellipse cx="71" cy="62" rx="9"  ry="5.5" fill="#E8789A" transform="rotate(-20 71 62)"/>
    <ellipse cx="38" cy="82" rx="8"  ry="10" fill="#E8789A"/>
    {/* shorts — flower pattern */}
    <rect x="16" y="58" width="44" height="22" rx="6" fill="#4A8A3C"/>
    <circle cx="24" cy="66" r="4" fill="#FFD700" opacity="0.8"/>
    <circle cx="38" cy="64" r="3.5" fill="#FFD700" opacity="0.8"/>
    <circle cx="52" cy="66" r="4" fill="#FFD700" opacity="0.8"/>
    <circle cx="30" cy="72" r="3" fill="#FFD700" opacity="0.7"/>
    <circle cx="46" cy="73" r="3.5" fill="#FFD700" opacity="0.7"/>
    {/* face */}
    <ellipse cx="38" cy="36" rx="20" ry="18" fill="#F4A0C0"/>
    {/* eyes closed happy */}
    <path d="M28 34 Q31 30 34 34" stroke="#3B1A0A" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M42 34 Q45 30 48 34" stroke="#3B1A0A" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    {/* big dumb smile */}
    <path d="M26 42 Q38 52 50 42" stroke="#3B1A0A" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M26 42 Q38 48 50 42" fill="#CC5566" opacity="0.3"/>
    {/* nose dot */}
    <circle cx="38" cy="38" r="2" fill="#D06080" opacity="0.6"/>
    {/* forehead wrinkle */}
    <path d="M30 26 Q38 22 46 26" stroke="#D06080" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.4"/>
  </svg>
);

const JellyfishSVG = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 1.5)} viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="jellyG" cx="40%" cy="30%">
        <stop offset="0%" stopColor="#FFB3E8" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FF6EC7" stopOpacity="0.85"/>
      </radialGradient>
    </defs>
    <ellipse cx="20" cy="18" rx="18" ry="18" fill="url(#jellyG)"/>
    <ellipse cx="20" cy="18" rx="18" ry="18" fill="none" stroke="#FF60C0" strokeWidth="1"/>
    <ellipse cx="14" cy="14" rx="6" ry="4" fill="white" opacity="0.3"/>
    <path d="M10 35 Q8 42 12 50" stroke="#FF88D0" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M17 36 Q15 44 18 54" stroke="#FF88D0" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M23 36 Q25 44 22 54" stroke="#FF88D0" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M30 35 Q32 42 28 50" stroke="#FF88D0" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <circle cx="15" cy="16" r="2.5" fill="#CC2280"/>
    <circle cx="25" cy="16" r="2.5" fill="#CC2280"/>
    <path d="M15 22 Q20 26 25 22" stroke="#CC2280" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
);

const BubbleSVG = ({ size = 20, opacity = 0.5 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="15" cy="15" r="13" fill="none" stroke="#a8edea" strokeWidth="1.5" opacity={opacity}/>
    <ellipse cx="10" cy="10" rx="4" ry="2.5" fill="white" opacity={opacity * 0.4} transform="rotate(-30 10 10)"/>
  </svg>
);

const PineappleSVG = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 1.4)} viewBox="0 0 48 68" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 14 Q18 2 12 6 Q20 8 24 14Z" fill="#2D8A1E"/>
    <path d="M24 14 Q24 0 18 2 Q22 8 24 14Z" fill="#3DA02E"/>
    <path d="M24 14 Q30 2 36 6 Q28 8 24 14Z" fill="#2D8A1E"/>
    <path d="M24 14 Q24 0 30 2 Q26 8 24 14Z" fill="#3DA02E"/>
    <ellipse cx="24" cy="44" rx="18" ry="22" fill="#F5A800"/>
    {[0,1,2,3].map(row =>
      [0,1,2].map(col => (
        <rect key={`${row}-${col}`}
          x={10 + col*9 + (row%2)*4.5} y={24 + row*9}
          width="7" height="7" rx="1"
          fill="#D08000" opacity="0.35"
          transform={`rotate(45 ${14 + col*9 + (row%2)*4.5} ${28 + row*9})`}
        />
      ))
    )}
    <ellipse cx="17" cy="32" rx="5" ry="8" fill="white" opacity="0.15" transform="rotate(-10 17 32)"/>
  </svg>
);

const SkateDeckSVG = ({ size = 100 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 0.38)} viewBox="0 0 140 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grip3" patternUnits="userSpaceOnUse" width="3" height="3">
        <rect width="3" height="3" fill="#111"/>
        <circle cx="1.5" cy="1.5" r="0.65" fill="#1e1e1e"/>
      </pattern>
    </defs>
    <rect x="5" y="7" width="132" height="40" rx="14" fill="rgba(0,0,0,0.35)"/>
    <rect x="2" y="4" width="136" height="42" rx="14" fill="#C8B890"/>
    <rect x="2" y="4" width="136" height="42" rx="14" fill="url(#grip3)"/>
    <rect x="2" y="4" width="136" height="42" rx="14" fill="none" stroke="#c8a228" strokeWidth="1.2" opacity="0.5"/>
    <rect x="8"  y="17" width="32" height="16" rx="4" fill="#909090" opacity="0.7"/>
    <rect x="100" y="17" width="32" height="16" rx="4" fill="#909090" opacity="0.7"/>
    <rect x="6"  y="22" width="36" height="6" rx="3" fill="#C0C0C0"/>
    <rect x="98" y="22" width="36" height="6" rx="3" fill="#C0C0C0"/>
    {[10,48,92,130].map(cx => (
      <g key={cx}>
        <circle cx={cx} cy="25" r="8" fill="#E8E8E8" stroke="#BBBBBB" strokeWidth="1.2"/>
        <circle cx={cx} cy="25" r="3.2" fill="#AAAAAA"/>
        <circle cx={cx} cy="25" r="1.3" fill="#666"/>
      </g>
    ))}
    {[14,26,114,126].map(cx =>
      [14,36].map(cy =>
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" fill="#888" stroke="#555" strokeWidth="0.5"/>
      )
    )}
    <text x="70" y="31" textAnchor="middle" fill="#c8a228" fontSize="9"
      fontFamily="'Courier New',Courier,monospace" fontWeight="bold" letterSpacing="4" opacity="0.9">STREET</text>
  </svg>
);

const BoltSVG = ({ size = 18, color = '#c8a228' }: { size?: number; color?: string }) => (
  <svg width={size} height={Math.round(size * 1.4)} viewBox="0 0 22 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="13,0 3,16 10,16 7,30 19,13 12,13" fill={color} opacity="0.85"/>
  </svg>
);

const FlameSVG = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 1.3)} viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2C14 2 20 10 18 16C22 12 24 8 22 4C26 8 28 16 24 24C22 28 18 32 14 34C10 32 6 28 4 24C0 16 2 8 6 4C4 8 6 12 10 16C8 10 14 2 14 2Z" fill="#CC5500" opacity="0.9"/>
    <path d="M14 10C14 10 18 16 16 20C18 18 20 14 18 10C20 14 20 20 17 26C16 28 15 30 14 30C13 30 12 28 11 26C8 20 8 14 10 10C8 14 10 18 12 20C10 16 14 10 14 10Z" fill="#E8A000" opacity="0.9"/>
  </svg>
);

const DoveSVG = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 28 C10 24 4 18 6 10 C8 4 14 2 20 6 C16 6 12 10 14 16 L28 10 C26 16 22 20 16 28Z" fill="#8fac8a" opacity="0.8"/>
    <path d="M14 16 L20 12" stroke="#7a9e76" strokeWidth="1" strokeLinecap="round"/>
    <circle cx="21" cy="7" r="2.5" fill="#6a9165"/>
    <circle cx="22" cy="6.5" r="0.8" fill="white" opacity="0.8"/>
  </svg>
);

const JollyRogerSVG = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 0.9)} viewBox="0 0 88 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="8"  y1="72" x2="80" y2="18" stroke="#e8d5a0" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
    <line x1="80" y1="72" x2="8"  y2="18" stroke="#e8d5a0" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
    {([[8,72],[80,72],[8,18],[80,18]] as [number,number][]).map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="6" fill="#e8d5a0" stroke="#2a1a08" strokeWidth="1.5"/>
    ))}
    <ellipse cx="44" cy="36" rx="22" ry="24" fill="#F5F0E0"/>
    <ellipse cx="44" cy="36" rx="22" ry="24" fill="none" stroke="#2a1a08" strokeWidth="2"/>
    <ellipse cx="34" cy="32" rx="7" ry="8" fill="#2a1a08"/>
    <ellipse cx="54" cy="32" rx="7" ry="8" fill="#2a1a08"/>
    <circle cx="31" cy="29" r="2" fill="white" opacity="0.4"/>
    <circle cx="51" cy="29" r="2" fill="white" opacity="0.4"/>
    <path d="M41 42 L44 45 L47 42" stroke="#2a1a08" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <rect x="36" y="48" width="5"  height="7" rx="2" fill="#2a1a08"/>
    <rect x="43" y="48" width="5"  height="7" rx="2" fill="#2a1a08"/>
    <path d="M28 47 Q44 56 60 47" stroke="#2a1a08" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M22 28 Q24 20 30 18" stroke="#2a1a08" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.3"/>
    <path d="M66 28 Q64 20 58 18" stroke="#2a1a08" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.3"/>
  </svg>
);

const StrawHatSVG = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 0.65)} viewBox="0 0 72 46" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="36" cy="34" rx="34" ry="9" fill="rgba(0,0,0,0.2)"/>
    <ellipse cx="36" cy="32" rx="34" ry="10" fill="#D4A832"/>
    <ellipse cx="36" cy="32" rx="34" ry="10" fill="none" stroke="#8B6914" strokeWidth="1.5"/>
    <path d="M14 32 Q16 6 36 4 Q56 6 58 32 Z" fill="#E8C040"/>
    <path d="M14 32 Q16 6 36 4 Q56 6 58 32" stroke="#8B6914" strokeWidth="1.5" fill="none"/>
    {[0,1,2,3,4].map(i => (
      <path key={i} d={`M${20+i*6} 28 Q${22+i*6} 14 ${28+i*4} 8`} stroke="#C49020" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.5"/>
    ))}
    <path d="M15 29 Q36 35 57 29" stroke="#CC2200" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M15 29 Q36 35 57 29" stroke="#FF4422" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5"/>
  </svg>
);

const WavesSVG = ({ width = 120, color = '#1a4a8a' }: { width?: number; color?: string }) => (
  <svg width={width} height={14} viewBox={`0 0 ${width} 14`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d={`M0 7 Q${width*0.1} 2 ${width*0.2} 7 Q${width*0.3} 12 ${width*0.4} 7 Q${width*0.5} 2 ${width*0.6} 7 Q${width*0.7} 12 ${width*0.8} 7 Q${width*0.9} 2 ${width} 7`}
      stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"/>
    <path d={`M0 11 Q${width*0.1} 6 ${width*0.2} 11 Q${width*0.3} 14 ${width*0.4} 11 Q${width*0.5} 6 ${width*0.6} 11 Q${width*0.7} 14 ${width*0.8} 11 Q${width*0.9} 6 ${width} 11`}
      stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.35"/>
  </svg>
);

export interface PhotoboxTemplate {
  id: string;
  name: string;
  emoji: string;
  bg: string;
  accent: string;
  slotBorder: string;
  captionBg: string;
  captionColor: string;
  decorations: string[];
  watermark: string;
  dark?: boolean;
  bgPattern?: string;
  customRenderer?: 'minion' | 'skate' | 'sage' | 'onepiece' | 'spongebob' | 'bikinibottom';
}

export interface SlotPhoto {
  id: string;
  dataUrl: string;
}

export const PHOTOBOX_TEMPLATES: PhotoboxTemplate[] = [
  {
    id: 'lavender',
    name: '🌸 Lavender OMG',
    emoji: '🌸',
    bg: '#d8b4fe',
    accent: '#86efac',
    slotBorder: '#ffffff',
    captionBg: '#f3e8ff',
    captionColor: '#7c3aed',
    decorations: ['🌺', '😊', '🌿', '✨'],
    watermark: 'OMG!',
  },
  {
    id: 'sky',
    name: '☁️ Sky Pixel',
    emoji: '☁️',
    bg: '#38bdf8',
    accent: '#fbbf24',
    slotBorder: '#ffffff',
    captionBg: '#e0f2fe',
    captionColor: '#0369a1',
    decorations: ['☁️', '🐱', '❤️', '🌤️'],
    watermark: '📷',
  },
  {
    id: 'noir',
    name: '🖤 Noir Dot',
    emoji: '🖤',
    bg: '#1c1c1c',
    accent: '#f5f5f5',
    slotBorder: '#e5e5e5',
    captionBg: '#111111',
    captionColor: '#d4d4d4',
    decorations: ['👁️', '🦋', '🤍', '⚡'],
    watermark: '✦',
    dark: true,
  },
  {
    id: 'teal',
    name: '⭐ Star Teal',
    emoji: '⭐',
    bg: '#134e4a',
    accent: '#f9a8d4',
    slotBorder: '#f0fdf4',
    captionBg: '#0f3d39',
    captionColor: '#f9a8d4',
    decorations: ['✦', '⭐', '✦', '⭐'],
    watermark: '★',
    dark: true,
  },
  {
    id: 'sakura',
    name: '🌷 Sakura Pop',
    emoji: '🌷',
    bg: '#fce7f3',
    accent: '#f9a8d4',
    slotBorder: '#ffffff',
    captionBg: '#fdf2f8',
    captionColor: '#be185d',
    decorations: ['🌸', '💗', '🌸', '💫'],
    watermark: '♡',
  },
  {
    id: 'butter',
    name: '🌻 Butter Soft',
    emoji: '🌻',
    bg: '#fef3c7',
    accent: '#fcd34d',
    slotBorder: '#ffffff',
    captionBg: '#fffbeb',
    captionColor: '#92400e',
    decorations: ['🌻', '☀️', '🍯', '✨'],
    watermark: '☀',
  },
  {
    id: 'spongebob',
    name: '🧽 SpongeBob Vibes',
    emoji: '🧽',
    bg: '#FFF8C0',
    accent: '#29B6F6',
    slotBorder: '#ffffff',
    captionBg: '#FFF3A0',
    captionColor: '#5D3A00',
    decorations: ['🧽', '🐚', '⭐', '🫧'],
    watermark: "I'm Ready!",
    customRenderer: 'spongebob',
  },
  {
    id: 'bikini-bottom',
    name: '🐠 Bikini Bottom',
    emoji: '🐠',
    bg: '#0d4f8b',
    accent: '#f9c846',
    slotBorder: '#a8edea',
    captionBg: '#083a6b',
    captionColor: '#a8edea',
    decorations: ['🐠', '🐙', '🦀', '🌊'],
    watermark: 'are you ready kids?',
    dark: true,
    customRenderer: 'bikinibottom',
    bgPattern: `radial-gradient(ellipse at 30% 80%, rgba(168,237,234,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(249,200,70,0.08) 0%, transparent 50%)`,
  },
  {
    id: 'minion-premium',
    name: '🍌 Bello Minion',
    emoji: '🍌',
    bg: '#FAC800',
    accent: '#1B3A72',
    slotBorder: '#fffde0',
    captionBg: '#F2B800',
    captionColor: '#1B3A72',
    decorations: ['🍌', '🥽', '💛', '🍌'],
    watermark: 'Bello Minion!',
    customRenderer: 'minion',
  },
  {
    id: 'skate-street',
    name: '🛹 Skate Street',
    emoji: '🛹',
    bg: '#1a1a1c',
    accent: '#c8a228',
    slotBorder: '#c8a228',
    captionBg: '#111112',
    captionColor: '#c8a228',
    decorations: ['🛹', '🔥', '⚡', '🔥'],
    watermark: 'no comply',
    dark: true,
    customRenderer: 'skate',
    bgPattern: `repeating-linear-gradient(135deg,transparent,transparent 20px,rgba(200,162,40,0.02) 20px,rgba(200,162,40,0.02) 22px)`,
  },
  {
    id: 'sage-journal',
    name: '🍃 Sage Journal',
    emoji: '🍃',
    bg: '#eef0eb',
    accent: '#7a9e76',
    slotBorder: '#ffffff',
    captionBg: '#f5f3ee',
    captionColor: '#3d5c3a',
    decorations: ['🍃', '🕊️', '🌾', '☕'],
    watermark: 'just be here',
    customRenderer: 'sage',
  },
  {
    id: 'onepiece',
    name: '🏴‍☠️ One Piece',
    emoji: '🏴‍☠️',
    bg: '#0d2a52',
    accent: '#c8a228',
    slotBorder: '#c8a228',
    captionBg: '#091d3a',
    captionColor: '#e8d5a0',
    decorations: ['⚓', '🌊', '⚔️', '🗺️'],
    watermark: 'King of Pirates',
    dark: true,
    customRenderer: 'onepiece',
    bgPattern: `radial-gradient(ellipse at 50% 0%, rgba(200,162,40,0.08) 0%, transparent 70%)`,
  },
  {
    id: 'film-moody',
    name: '🎞️ Moody Film',
    emoji: '🎞️',
    bg: '#2c1a0e',
    accent: '#e8c9a0',
    slotBorder: '#e8c9a0',
    captionBg: '#1e1208',
    captionColor: '#e8c9a0',
    decorations: ['🎞️', '🌙', '✦', '🕯️'],
    watermark: '35mm ✦',
    dark: true,
  },
  {
    id: 'cotton-cloud',
    name: '🩵 Cotton Cloud',
    emoji: '🩵',
    bg: '#dbeeff',
    accent: '#a8d4f5',
    slotBorder: '#ffffff',
    captionBg: '#eef6ff',
    captionColor: '#2d6a9f',
    decorations: ['🩵', '🕊️', '💭', '🌙'],
    watermark: 'soft hours',
  },
  {
    id: 'candy',
    name: '🍭 Candy Dream',
    emoji: '🍭',
    bg: '#ffb3d9',
    accent: '#a8edea',
    slotBorder: '#fff0f6',
    captionBg: '#ffe4f0',
    captionColor: '#c2185b',
    decorations: ['🍭', '🍬', '🌈', '💖'],
    watermark: '♡ sweet',
  },
  {
    id: 'froggy',
    name: '🐸 Froggy Forest',
    emoji: '🐸',
    bg: '#bbf7d0',
    accent: '#fb923c',
    slotBorder: '#ffffff',
    captionBg: '#dcfce7',
    captionColor: '#166534',
    decorations: ['🐸', '🍄', '🌿', '🌸'],
    watermark: 'ribbit~',
  },
];

function MinionHeader() {
  return (
    <div style={{
      background: '#1B3A72',
      padding: '5px 12px 3px',
      borderBottom: '3px solid #0e2456',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      minHeight: 50,
    }}>
      <div style={{ marginBottom: -14, zIndex: 20, position: 'relative', filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.3))' }}>
        <MinionSVG size={44} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 5, gap: 1 }}>
        <span style={{ fontFamily: "'Nunito','Varela Round','DM Sans',system-ui,sans-serif", fontSize: 15, color: '#FFD600', letterSpacing: 1.5, fontWeight: 800 }}>Bello!</span>
        <span style={{ fontFamily: "'Nunito','Varela Round',system-ui,sans-serif", fontSize: 8, color: '#FFD600', opacity: 0.5, letterSpacing: 2, fontWeight: 600, textTransform: 'uppercase' }}>photobox</span>
      </div>
      <div style={{ marginBottom: -4, zIndex: 20, position: 'relative' }}>
        <BananaSVG size={26} />
      </div>
    </div>
  );
}

function MinionCaption({ caption }: { caption: string }) {
  return (
    <div style={{ background: '#F2B800', padding: '6px 16px 8px', borderTop: '3px solid #0e2456' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginBottom: 3 }}>
        {['🍌', '✨', '🍌'].map((b, i) => <span key={i} style={{ fontSize: 11 }}>{b}</span>)}
      </div>
      <p style={{ fontFamily: "'Nunito','Varela Round','DM Sans',system-ui,sans-serif", color: '#1B3A72', fontSize: 12.5, textAlign: 'center', fontWeight: 700, letterSpacing: 0.3, lineHeight: 1.45 }}>
        {caption || "it's giving ✨"}
      </p>
      <p style={{ textAlign: 'center', fontSize: 8.5, color: '#1B3A72', opacity: 0.4, marginTop: 3, letterSpacing: 1.5, fontFamily: "'Nunito',system-ui,sans-serif", fontWeight: 600, textTransform: 'uppercase' }}>
        VelynCam · {new Date().getFullYear()}
      </p>
    </div>
  );
}

function SpongeBobHeader() {
  return (
    <div style={{
      background: 'linear-gradient(to bottom, #1A7AC8, #1560A8)',
      padding: '6px 14px 4px',
      borderBottom: '3px solid #F5C800',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      minHeight: 52,
    }}>
      <div style={{ marginBottom: -16, zIndex: 20, position: 'relative', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))' }}>
        <SpongeBobSVG size={46} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 4, gap: 1 }}>
        <span style={{
          fontFamily: "'Fredoka One','Nunito','Varela Round',system-ui,sans-serif",
          fontSize: 14,
          color: '#FFE566',
          letterSpacing: 1.2,
          fontWeight: 800,
          textShadow: '0 1px 3px rgba(0,0,0,0.4)',
        }}>I'm Ready!</span>
        <span style={{
          fontFamily: "'Nunito',system-ui,sans-serif",
          fontSize: 7.5,
          color: '#FFE566',
          opacity: 0.6,
          letterSpacing: 2.5,
          fontWeight: 600,
          textTransform: 'uppercase',
        }}>photobox</span>
      </div>
      <div style={{ marginBottom: -8, zIndex: 20, position: 'relative', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}>
        <JellyfishSVG size={30} />
      </div>
    </div>
  );
}

function SpongeBobCaption({ caption }: { caption: string }) {
  return (
    <div style={{ background: '#FFF3A0', padding: '6px 16px 8px', borderTop: '3px solid #1A7AC8' }}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginBottom: 3 }}>
        <BubbleSVG size={14} opacity={0.6}/>
        <span style={{ fontSize: 10 }}>🧽</span>
        <BubbleSVG size={10} opacity={0.5}/>
        <span style={{ fontSize: 10 }}>🐚</span>
        <BubbleSVG size={14} opacity={0.6}/>
      </div>
      <p style={{
        fontFamily: "'Nunito','Varela Round',system-ui,sans-serif",
        color: '#5D3A00',
        fontSize: 12.5,
        textAlign: 'center',
        fontWeight: 700,
        letterSpacing: 0.3,
        lineHeight: 1.45,
      }}>
        {caption || 'Im ready! are you?'}
      </p>
      <p style={{
        textAlign: 'center', fontSize: 8.5, color: '#5D3A00', opacity: 0.4,
        marginTop: 3, letterSpacing: 1.5,
        fontFamily: "'Nunito',system-ui,sans-serif",
        fontWeight: 600, textTransform: 'uppercase',
      }}>
        VelynCam · {new Date().getFullYear()}
      </p>
    </div>
  );
}

function BikiniBottomHeader() {
  return (
    <div style={{
      background: 'linear-gradient(to bottom, #062040, #0a2e5a)',
      padding: '7px 12px 4px',
      borderBottom: '2.5px solid rgba(249,200,70,0.6)',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      minHeight: 54,
    }}>
      <div style={{ marginBottom: -12, zIndex: 20, position: 'relative', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))' }}>
        <PineappleSVG size={30} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 4, gap: 2 }}>
        <span style={{
          fontFamily: "'Nunito','Varela Round',system-ui,sans-serif",
          fontSize: 11,
          color: '#f9c846',
          letterSpacing: 2,
          fontWeight: 800,
          textTransform: 'uppercase',
          textShadow: '0 1px 4px rgba(0,0,0,0.5)',
        }}>Bikini Bottom</span>
        <WavesSVG width={80} color="#a8edea" />
      </div>
      <div style={{ marginBottom: -14, zIndex: 20, position: 'relative', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.3))' }}>
        <PatrickSVG size={44} />
      </div>
    </div>
  );
}

function BikiniBottomCaption({ caption }: { caption: string }) {
  return (
    <div style={{
      background: 'linear-gradient(to bottom, #062040, #041530)',
      padding: '7px 16px 8px',
      borderTop: '2.5px solid rgba(249,200,70,0.5)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
        <WavesSVG width={70} color="#a8edea" />
      </div>
      <p style={{
        fontFamily: "'Nunito','Varela Round',system-ui,sans-serif",
        color: '#a8edea',
        fontSize: 12,
        textAlign: 'center',
        fontWeight: 600,
        letterSpacing: 0.4,
        lineHeight: 1.5,
      }}>
        {caption || 'are you ready kids? 🐠'}
      </p>
      <p style={{
        textAlign: 'center', fontSize: 8.5, color: '#f9c846', opacity: 0.3,
        marginTop: 3, letterSpacing: 2,
        fontFamily: "'Nunito',system-ui,sans-serif",
        textTransform: 'uppercase',
      }}>
        VelynCam · {new Date().getFullYear()}
      </p>
    </div>
  );
}

function SkateHeader() {
  return (
    <div style={{ background: '#0f0f10', padding: '7px 14px', borderBottom: '1px solid rgba(200,162,40,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <BoltSVG size={13} color="#c8a228" />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
        <span style={{ fontFamily: "'Courier New',Courier,monospace", fontSize: 10, letterSpacing: 4, color: '#c8a228', fontWeight: 'bold', textTransform: 'uppercase' }}>no comply</span>
      </div>
      <span style={{ fontFamily: "'Courier New',Courier,monospace", fontSize: 8, color: '#c8a228', opacity: 0.35, letterSpacing: 1.5 }}>photobox</span>
    </div>
  );
}

function SkateCaption({ caption }: { caption: string }) {
  return (
    <div style={{ background: '#0f0f10', padding: '8px 16px 9px', borderTop: '1px solid rgba(200,162,40,0.35)', marginTop: 4 }}>
      <p style={{ fontFamily: "'Courier New',Courier,monospace", color: '#c8a228', fontSize: 11, textAlign: 'center', letterSpacing: 2, fontWeight: 'bold', textTransform: 'lowercase' }}>
        {caption || 'shred the gnar 🛹'}
      </p>
      <p style={{ textAlign: 'center', fontSize: 8.5, color: '#c8a228', opacity: 0.3, marginTop: 4, letterSpacing: 2.5, fontFamily: "'Courier New',Courier,monospace" }}>
        velyncam · {new Date().getFullYear()}
      </p>
    </div>
  );
}

function SageHeader() {
  return (
    <div style={{ background: 'rgba(143,172,138,0.12)', padding: '8px 16px', borderBottom: '1px solid rgba(122,158,118,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <DoveSVG size={19} />
      <span style={{ fontFamily: "'EB Garamond','Playfair Display',Georgia,serif", fontSize: 10, letterSpacing: 5, color: '#5a7c56', fontStyle: 'italic', opacity: 0.7 }}>just be here</span>
      <DoveSVG size={19} />
    </div>
  );
}

function SageCaption({ caption }: { caption: string }) {
  return (
    <div style={{ background: '#f5f3ee', padding: '9px 18px 8px', borderTop: '1px solid rgba(122,158,118,0.2)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
        <div style={{ flex: 1, height: 1, background: 'rgba(122,158,118,0.25)' }}/>
        <span style={{ fontSize: 9, color: '#7a9e76', opacity: 0.55 }}>✦</span>
        <div style={{ flex: 1, height: 1, background: 'rgba(122,158,118,0.25)' }}/>
      </div>
      <p style={{ fontFamily: "'EB Garamond','Playfair Display',Georgia,serif", color: '#3d5c3a', fontSize: 13, textAlign: 'center', fontStyle: 'italic', letterSpacing: 0.2, lineHeight: 1.55 }}>
        {caption || 'take it slow, take it easy'}
      </p>
      <p style={{ textAlign: 'center', fontSize: 9, color: '#7a9e76', opacity: 0.4, marginTop: 4, letterSpacing: 3, fontFamily: 'Georgia,serif' }}>
        VelynCam · {new Date().getFullYear()}
      </p>
    </div>
  );
}

function OnePieceHeader() {
  return (
    <div style={{ background: 'linear-gradient(to bottom, #0a1e3d, #0d2a52)', padding: '8px 14px 6px', borderBottom: '2px solid rgba(200,162,40,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>
        <JollyRogerSVG size={40} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: 12, color: '#e8d5a0', letterSpacing: 2, fontWeight: 'bold', textTransform: 'uppercase', opacity: 0.9 }}>King of Pirates</span>
        <WavesSVG width={90} color="#c8a228" />
      </div>
      <div style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))' }}>
        <StrawHatSVG size={34} />
      </div>
    </div>
  );
}

function OnePieceCaption({ caption }: { caption: string }) {
  return (
    <div style={{ background: 'linear-gradient(to bottom, #091d3a, #071528)', padding: '8px 16px 9px', borderTop: '2px solid rgba(200,162,40,0.45)' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 5 }}>
        <WavesSVG width={80} color="#c8a228" />
      </div>
      <p style={{ fontFamily: "Georgia,'Times New Roman',serif", color: '#e8d5a0', fontSize: 12, textAlign: 'center', fontStyle: 'italic', letterSpacing: 0.5, lineHeight: 1.5 }}>
        {caption || 'I will be King of the Pirates ⚓'}
      </p>
      <p style={{ textAlign: 'center', fontSize: 8.5, color: '#c8a228', opacity: 0.35, marginTop: 4, letterSpacing: 2.5, fontFamily: "Georgia,serif", textTransform: 'uppercase' }}>
        VelynCam · {new Date().getFullYear()}
      </p>
    </div>
  );
}

function getLayout(n: number) {
  if (n <= 3) return { cols: 1 };
  if (n === 4) return { cols: 2 };
  return { cols: 2 };
}

interface PhotoboxCardProps {
  slots: (SlotPhoto | null)[];
  template: PhotoboxTemplate;
  caption: string;
  onUpload: (index: number) => void;
  onRemove: (index: number) => void;
}

export function PhotoboxCard({ slots, template, caption, onUpload, onRemove }: PhotoboxCardProps) {
  const n = slots.length;
  const layout = getLayout(n);
  const isMinion      = template.customRenderer === 'minion';
  const isSkate       = template.customRenderer === 'skate';
  const isSage        = template.customRenderer === 'sage';
  const isOnePiece    = template.customRenderer === 'onepiece';
  const isSpongeBob   = template.customRenderer === 'spongebob';
  const isBikiniBottom = template.customRenderer === 'bikinibottom';
  const hasCustomRenderer = isMinion || isSkate || isSage || isOnePiece || isSpongeBob || isBikiniBottom;
  const renderSlots = () =>
    slots.map((photo, i) => {
      const isFullWidth = n === 5 && i === 4;
      return (
        <div
          key={i}
          className={`relative rounded-xl overflow-hidden group cursor-pointer transition-all duration-200 hover:brightness-95${isFullWidth ? ' col-span-2' : ''}`}
          style={{
            border: `2.5px solid ${template.slotBorder}`,
            background: (isSkate || isOnePiece || isBikiniBottom)
              ? 'rgba(255,255,255,0.03)'
              : isSpongeBob
              ? 'rgba(255,255,255,0.35)'
              : 'rgba(255,255,255,0.28)',
            boxShadow: (isSkate || isOnePiece || isBikiniBottom)
              ? '0 2px 10px rgba(0,0,0,0.5)'
              : isSpongeBob
              ? '0 2px 8px rgba(25,120,200,0.15)'
              : '0 2px 8px rgba(0,0,0,0.1)',
            aspectRatio: isFullWidth ? '2/1' : n === 1 ? '3/4' : n <= 3 ? '4/3' : '1/1',
          }}
          onClick={() => !photo && onUpload(i)}
        >
          {photo ? (
            <>
              <img src={photo.dataUrl} alt={`slot ${i + 1}`} className="w-full h-full object-cover" draggable={false}/>
              <button
                onClick={(e) => { e.stopPropagation(); onRemove(i); }}
                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 z-10"
              >
                <X className="w-3.5 h-3.5 text-white" />
              </button>
            </>
          ) : (
            <button
              className="w-full h-full flex flex-col items-center justify-center gap-1.5 hover:bg-white/10 transition-colors"
              onClick={() => onUpload(i)}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: template.slotBorder + '33' }}>
                <Upload className="w-4 h-4" style={{ color: template.dark ? '#ffffff55' : '#9ca3af' }}/>
              </div>
              <span style={{
                color: template.dark ? '#ffffff38' : isSpongeBob ? '#5D3A0066' : '#9ca3af',
                fontSize: 10,
                fontFamily: isSkate
                  ? "'Courier New',Courier,monospace"
                  : isSage
                  ? 'Georgia,serif'
                  : isOnePiece
                  ? "Georgia,'Times New Roman',serif"
                  : (isSpongeBob || isBikiniBottom)
                  ? "'Nunito','Varela Round',system-ui,sans-serif"
                  : undefined,
                letterSpacing: isSkate ? 1.5 : undefined,
                fontStyle: (isSage || isOnePiece) ? 'italic' : undefined,
                fontWeight: (isSpongeBob || isBikiniBottom) ? 600 : undefined,
              }}>
                {isSkate       ? `slide ${i + 1}`    :
                 isSage        ? `frame ${i + 1}`    :
                 isOnePiece    ? `memory ${i + 1}`   :
                 isSpongeBob   ? `foto ${i + 1} 🧽`  :
                 isBikiniBottom ? `foto ${i + 1} 🐠`  :
                                  `photo slide ${i + 1}`}
              </span>
            </button>
          )}
        </div>
      );
    });
  const gridCols = layout.cols === 1 ? 'grid-cols-1' : 'grid-cols-2';
  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden select-none"
      style={{
        background: template.bgPattern
          ? `${template.bgPattern}, ${template.bg}`
          : template.bg,
        border: isMinion
          ? '3.5px solid #1B3A72'
          : isSage
          ? '1.5px solid rgba(122,158,118,0.4)'
          : isOnePiece
          ? '2px solid rgba(200,162,40,0.55)'
          : isSpongeBob
          ? '3px solid #1A7AC8'
          : isBikiniBottom
          ? '2.5px solid rgba(249,200,70,0.6)'
          : `3.5px solid ${template.accent}`,
        boxShadow: isOnePiece
          ? '0 10px 36px rgba(0,0,0,0.7), inset 0 1px 0 rgba(200,162,40,0.08)'
          : isSkate
          ? '0 10px 36px rgba(0,0,0,0.75)'
          : isMinion
          ? '0 8px 24px rgba(27,58,114,0.28)'
          : isSage
          ? '0 6px 22px rgba(61,92,58,0.1)'
          : isSpongeBob
          ? '0 8px 28px rgba(26,122,200,0.2)'
          : isBikiniBottom
          ? '0 10px 36px rgba(6,32,64,0.7)'
          : '0 8px 32px rgba(0,0,0,0.14)',
      }}
    >
      {isMinion      ? <MinionHeader />      :
       isSkate       ? <SkateHeader />       :
       isSage        ? <SageHeader />        :
       isOnePiece    ? <OnePieceHeader />    :
       isSpongeBob   ? <SpongeBobHeader />   :
       isBikiniBottom ? <BikiniBottomHeader /> : (
        <div className="w-full flex items-center justify-between px-3 py-2"
          style={{ background: template.accent + '55' }}>
          <span className="text-xs font-bold opacity-60" style={{ color: template.dark ? '#fff' : '#374151' }}>{template.watermark}</span>
          <span className="text-xs font-bold opacity-60" style={{ color: template.dark ? '#fff' : '#374151' }}>photobox</span>
        </div>
      )}
      {isMinion && (
        <div style={{ position: 'absolute', top: 8, right: 13, zIndex: 10, opacity: 0.85 }}>
          <BananaSVG size={22} />
        </div>
      )}
      {isSkate && (
        <>
          <div style={{ position: 'absolute', top: 38, left: 5, zIndex: 10 }}><BoltSVG size={13} color="#c8a228" /></div>
          <div style={{ position: 'absolute', top: 37, right: 5, zIndex: 10 }}><FlameSVG size={15} /></div>
          <div style={{ position: 'absolute', bottom: 42, left: '50%', transform: 'translateX(-50%)', zIndex: 10, opacity: 0.75 }}>
            <SkateDeckSVG size={80} />
          </div>
        </>
      )}
      {isSage && (
        <>
          <div style={{ position: 'absolute', top: 36, left: 5, zIndex: 10, opacity: 0.6 }}><DoveSVG size={18}/></div>
          <div style={{ position: 'absolute', top: 36, right: 6, zIndex: 10, fontSize: 14, opacity: 0.5 }}>🌾</div>
          <div style={{ position: 'absolute', bottom: 40, left: 6, zIndex: 10, fontSize: 12, opacity: 0.5 }}>☕</div>
          <div style={{ position: 'absolute', bottom: 40, right: 5, zIndex: 10, fontSize: 12, opacity: 0.5 }}>🍃</div>
        </>
      )}
      {isOnePiece && (
        <>
          <div style={{ position: 'absolute', top: 60, left: 4, zIndex: 10, fontSize: 13, opacity: 0.55 }}>⚓</div>
          <div style={{ position: 'absolute', top: 60, right: 4, zIndex: 10, fontSize: 13, opacity: 0.55 }}>⚔️</div>
          <div style={{ position: 'absolute', bottom: 42, left: 4, zIndex: 10 }}><WavesSVG width={30} color="#c8a228" /></div>
          <div style={{ position: 'absolute', bottom: 42, right: 4, zIndex: 10 }}><WavesSVG width={30} color="#c8a228" /></div>
        </>
      )}
      {isSpongeBob && (
        <>
          <div style={{ position: 'absolute', top: 54, left: 4, zIndex: 10, opacity: 0.7 }}><BubbleSVG size={16} opacity={0.55}/></div>
          <div style={{ position: 'absolute', top: 62, left: 14, zIndex: 10, opacity: 0.6 }}><BubbleSVG size={10} opacity={0.45}/></div>
          <div style={{ position: 'absolute', top: 54, right: 5, zIndex: 10, opacity: 0.7 }}><BubbleSVG size={18} opacity={0.55}/></div>
          <div style={{ position: 'absolute', top: 64, right: 16, zIndex: 10, opacity: 0.5 }}><BubbleSVG size={10} opacity={0.4}/></div>
          <div style={{ position: 'absolute', bottom: 42, left: 4, zIndex: 10, fontSize: 12, opacity: 0.55 }}>🐚</div>
          <div style={{ position: 'absolute', bottom: 42, right: 4, zIndex: 10, fontSize: 12, opacity: 0.55 }}>⭐</div>
        </>
      )}
      {isBikiniBottom && (
        <>
          <div style={{ position: 'absolute', top: 58, left: 5, zIndex: 10, opacity: 0.5 }}><BubbleSVG size={14} opacity={0.4}/></div>
          <div style={{ position: 'absolute', top: 68, left: 16, zIndex: 10, opacity: 0.4 }}><BubbleSVG size={9} opacity={0.35}/></div>
          <div style={{ position: 'absolute', top: 58, right: 5, zIndex: 10 }}><WavesSVG width={28} color="#a8edea" /></div>
          <div style={{ position: 'absolute', bottom: 42, left: 4, zIndex: 10, fontSize: 11, opacity: 0.5 }}>🪸</div>
          <div style={{ position: 'absolute', bottom: 42, right: 4, zIndex: 10, fontSize: 11, opacity: 0.5 }}>🐙</div>
        </>
      )}
      {!hasCustomRenderer && (
        <>
          <div className="absolute top-8 left-1.5 text-lg pointer-events-none select-none z-10 opacity-80">{template.decorations[0]}</div>
          <div className="absolute top-8 right-1.5 text-lg pointer-events-none select-none z-10 opacity-80">{template.decorations[1]}</div>
          <div className="absolute bottom-12 left-1.5 text-lg pointer-events-none select-none z-10 opacity-80">{template.decorations[2]}</div>
          <div className="absolute bottom-12 right-1.5 text-lg pointer-events-none select-none z-10 opacity-80">{template.decorations[3]}</div>
        </>
      )}
      <div
        className={`grid ${gridCols} gap-2.5 px-3 py-2`}
        style={{ paddingBottom: isSkate ? 54 : undefined }}
      >
        {renderSlots()}
      </div>
      {isMinion      ? <MinionCaption      caption={caption} /> :
       isSkate       ? <SkateCaption       caption={caption} /> :
       isSage        ? <SageCaption        caption={caption} /> :
       isOnePiece    ? <OnePieceCaption    caption={caption} /> :
       isSpongeBob   ? <SpongeBobCaption   caption={caption} /> :
       isBikiniBottom ? <BikiniBottomCaption caption={caption} /> : (
        <div className="w-full px-4 py-2.5 mt-1" style={{ background: template.captionBg }}>
          <p
            className="font-handwriting text-center text-sm leading-snug overflow-hidden"
            style={{
              color: template.captionColor,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              wordBreak: 'break-word',
              maxHeight: '2.8em',
            }}
          >
            {caption || '✨ my photobox VelynCam ✨'}
          </p>
          <p className="text-center text-[10px] mt-0.5 opacity-40 font-sans truncate" style={{ color: template.captionColor }}>
            VelynCam · {new Date().getFullYear()}
          </p>
        </div>
      )}
    </div>
  );
}