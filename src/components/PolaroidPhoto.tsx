import { useState, useEffect, useRef } from 'react';

interface PolaroidPhotoProps {
  imageUrl: string;
  onDropped: (x: number, y: number) => void;
}

export function PolaroidPhoto({ imageUrl, onDropped }: PolaroidPhotoProps) {
  const [isDeveloping, setIsDeveloping] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDeveloping(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [imageUrl]);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    setIsDragging(true);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setIsDragging(false);
    
    const dropTarget = document.elementFromPoint(e.clientX, e.clientY);
    const photoBoard = dropTarget?.closest('.flex-1.relative.overflow-hidden');
    
    if (photoBoard) {
      const rect = photoBoard.getBoundingClientRect();
      const x = e.clientX - rect.left - 128;
      const y = e.clientY - rect.top - 128;
      onDropped(Math.max(0, x), Math.max(0, y));
    }
  };

  return (
    <div
      ref={photoRef}
      className="photo-emerge"
      draggable={!isDeveloping}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className={`relative bg-white film-border polaroid-shadow max-w-md mx-auto transform transition-all duration-300 ${
        isDragging ? 'scale-95 opacity-50 cursor-grabbing' : 'hover:scale-105 cursor-grab'
      }`}>
        {/* Photo */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={imageUrl}
            alt="Polaroid photo"
            className={`w-full h-full object-cover retro-grain ${isDeveloping ? 'photo-develop' : ''}`}
            style={{
              filter: isDeveloping
                ? 'brightness(1.5) contrast(0.8) saturate(0)'
                : 'brightness(1) contrast(1.05) saturate(0.9) sepia(0.1)',
            }}
          />
          {isDeveloping && (
            <div className="absolute inset-0 bg-white/40 animate-pulse" />
          )}
        </div>

        {/* Bottom white space for writing */}
        <div className="h-12 flex items-center justify-center">
          <p className="text-gray-400 font-handwriting text-lg">
            {isDeveloping ? 'Developing...' : new Date().toLocaleDateString('en-US')}
          </p>
        </div>

        {/* Vintage effect overlay */}
        <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/50 via-transparent to-orange-100/50" />
        </div>
      </div>
    </div>
  );
}
