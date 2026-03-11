{/**
 * VelynCam
 * Created by VelynTeam Creator lab
 * 2023 Edition
 * All Rights Reserved
 */}
import { useState } from 'react';
import { Upload, X } from 'lucide-react';

export interface PolaroidTheme {
  id: string;
  name: string;
  borderColor: string;
  captionColor: string;
  filter: string;
  tape: string;    
  sticker: string; 
}

interface PolaroidCardProps {
  photo: string | null;
  slotIndex: number;
  theme: PolaroidTheme;
  caption?: string;
  rotation?: number;
  size?: 'sm' | 'md' | 'lg';
  showTape?: boolean;
  tapePosition?: 'top-left' | 'top-right' | 'top-center';
  onUpload: (index: number) => void;
  onRemove: (index: number) => void;
  animDelay?: number;
}

const TAPE_POSITIONS = {
  'top-left': 'top-0 left-4 -translate-y-1/2 -rotate-12',
  'top-right': 'top-0 right-4 -translate-y-1/2 rotate-12',
  'top-center': 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-3',
};

export function PolaroidCard({
  photo,
  slotIndex,
  theme,
  caption = '',
  rotation = 0,
  size = 'md',
  showTape = true,
  tapePosition = 'top-center',
  onUpload,
  onRemove,
  animDelay = 0,
}: PolaroidCardProps) {
  const [hovered, setHovered] = useState(false);
  const sizeConfig = {
    sm: { card: 'w-36', photo: 'h-32', caption: 'h-9 text-[10px]', tape: 'w-10 h-3.5' },
    md: { card: 'w-48', photo: 'h-44', caption: 'h-12 text-xs', tape: 'w-14 h-4' },
    lg: { card: 'w-64', photo: 'h-60', caption: 'h-14 text-sm', tape: 'w-16 h-4.5' },
  };
  const cfg = sizeConfig[size];
  return (
    <div
      className="relative group inline-block"
      style={{
        transform: `rotate(${hovered ? rotation * 0.5 : rotation}deg) scale(${hovered ? 1.04 : 1})`,
        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        animation: `polaroid-drop 0.5s cubic-bezier(0.34,1.56,0.64,1) ${animDelay}ms both`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {showTape && (
        <div
          className={`absolute z-20 rounded-sm opacity-80 pointer-events-none ${cfg.tape} ${TAPE_POSITIONS[tapePosition]}`}
          style={{
            background: theme.tape,
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
        />
      )}
      <div
        className={`${cfg.card} rounded-sm relative`}
        style={{
          background: theme.borderColor,
          padding: '8px 8px 0 8px',
          boxShadow: hovered
            ? '0 20px 40px rgba(0,0,0,0.18), 0 8px 16px rgba(0,0,0,0.12)'
            : '0 8px 20px rgba(0,0,0,0.12), 0 3px 6px rgba(0,0,0,0.08)',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <div className={`${cfg.photo} w-full overflow-hidden bg-gray-100 relative`}>
          {photo ? (
            <>
              <img
                src={photo}
                alt={`Photo ${slotIndex + 1}`}
                className="w-full h-full object-cover"
                style={{ filter: theme.filter }}
                draggable={false}
              />
              <button
                onClick={(e) => { e.stopPropagation(); onRemove(slotIndex); }}
                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 z-10"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </>
          ) : (
            <button
              onClick={() => onUpload(slotIndex)}
              className="w-full h-full flex flex-col items-center justify-center gap-1.5 hover:bg-gray-50 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                <Upload className="w-4 h-4 text-pink-400" />
              </div>
              <span className="text-[10px] text-pink-300 font-medium font-handwriting">
                tap to add ♡
              </span>
            </button>
          )}
        </div>
        <div
          className={`${cfg.caption} w-full flex items-center justify-center px-2 pb-1`}
          style={{ background: theme.borderColor }}
        >
          <p
            className="font-handwriting text-center leading-tight line-clamp-2 w-full"
            style={{ color: theme.captionColor, fontSize: size === 'sm' ? '9px' : size === 'md' ? '11px' : '12px' }}
          >
            {caption || '✨ my memory ✨'}
          </p>
        </div>
      </div>
      <div
        className="absolute -bottom-2 -right-2 text-base pointer-events-none select-none z-10"
        style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.15))' }}
      >
        {theme.sticker}
      </div>
    </div>
  );
}