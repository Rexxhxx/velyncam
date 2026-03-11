import { Button } from './ui/button';
import { RefObject } from 'react';

interface Camera3DProps {
  onCapture: () => void;
  onUpload: () => void;
  isCapturing: boolean;
  videoRef: RefObject<HTMLVideoElement>;
  isVideoReady: boolean;
  showViewfinder: boolean;
  onVideoReady: () => void;
}

export function Camera3D({ onCapture, onUpload, isCapturing, videoRef, isVideoReady, showViewfinder, onVideoReady }: Camera3DProps) {
  return (
    <div className="relative">
      {/* Polaroid Camera with Live Viewfinder */}
      <div 
        className="relative w-[420px] h-[420px] z-10"
      >
        <img 
          src="https://cdn-ai.onspace.ai/onspace/files/4EweoUHCyFQUbbjU4GP28w/pasted-image-1763707591840-1.png"
          alt="Retro Polaroid Camera"
          className="w-full h-full object-contain drop-shadow-2xl relative z-10"
          draggable={false}
        />
        
        {/* Live Viewfinder - Circular video in lens area - Always render but control visibility */}
        <div 
          className="absolute overflow-hidden z-20"
          style={{
            top: '55%',
            left: '62%',
            transform: 'translate(-50%, -50%)',
            width: '195px',
            height: '195px',
            borderRadius: '50%',
            border: 'none',
            opacity: showViewfinder ? 1 : 0,
            pointerEvents: showViewfinder ? 'auto' : 'none',
            transition: 'opacity 0.3s ease-in-out',
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            onCanPlay={onVideoReady}
            onLoadedMetadata={onVideoReady}
            className="w-full h-full object-cover"
            style={{
              transform: 'scaleX(-1)', // Mirror effect
            }}
          />
          {!isVideoReady && showViewfinder && (
            <div className="absolute inset-0 bg-black flex items-center justify-center">
              <p className="text-white text-xs">Initializing camera...</p>
            </div>
          )}
        </div>

        {/* Pink Shutter Button - Clickable - Enlarged hit area */}
        <button
          onClick={onCapture}
          disabled={isCapturing}
          className="absolute transition-all hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed z-30"
          style={{
            top: '48.5%',
            left: '15%',
            width: '62px',
            height: '62px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
          }}
          title="Click to take photo"
        >
          {/* Invisible button area over pink button */}
          {/* Hover indicator */}
          <div className="absolute inset-0 rounded-full border-2 border-white/0 hover:border-white/50 transition-all" />
        </button>
      </div>

      {/* Upload Button Below Camera */}
      <div className="mt-8 text-center">
        <Button
          onClick={onUpload}
          variant="outline"
          className="gap-2 rounded-full px-6 py-3 shadow-lg bg-white/90 backdrop-blur-sm hover:bg-white"
        >
          Or Upload Photo
        </Button>
      </div>
    </div>
  );
}