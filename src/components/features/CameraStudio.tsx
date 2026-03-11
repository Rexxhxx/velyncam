{/**
 * VelynCam
 * Created by VelynTeam Creator lab
 * 2023 Edition
 * All Rights Reserved
 */}
import { useState, useRef } from 'react';
import { Upload, X, Download, Sparkles, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { FunctionsHttpError } from '@supabase/supabase-js';

const CAMERA_STYLES = [
  {
    id: 'classic',
    name: 'Instant Classic',
    description: 'Timeless white borders with warm sepia tones',
    accent: 'bg-amber-100 border-amber-300',
    previewBg: 'bg-gradient-to-br from-amber-50 to-orange-100',
    labelClass: 'text-amber-700',
    border: '#fdfcf8',
    filter: 'brightness(1) contrast(1.05) saturate(0.85) sepia(0.18)',
    borderWidth: { top: 14, sides: 14, bottom: 52 },
  },
  {
    id: 'noir',
    name: 'Noir Edition',
    description: 'Dramatic black frame with high contrast B&W',
    accent: 'bg-gray-100 border-gray-300',
    previewBg: 'bg-gradient-to-br from-gray-800 to-gray-950',
    labelClass: 'text-gray-700',
    border: '#1a1a1a',
    filter: 'brightness(0.95) contrast(1.15) saturate(0) sepia(0)',
    borderWidth: { top: 14, sides: 14, bottom: 52 },
  },
  {
    id: 'pastel',
    name: 'Pastel Dream',
    description: 'Soft pink borders with dreamy colour wash',
    accent: 'bg-pink-100 border-pink-300',
    previewBg: 'bg-gradient-to-br from-pink-50 to-rose-100',
    labelClass: 'text-pink-700',
    border: '#fce7f3',
    filter: 'brightness(1.05) contrast(0.95) saturate(1.1) hue-rotate(330deg)',
    borderWidth: { top: 14, sides: 14, bottom: 52 },
  },
  {
    id: 'vintage',
    name: 'Vintage Green',
    description: 'Retro olive frame with faded film look',
    accent: 'bg-lime-100 border-lime-300',
    previewBg: 'bg-gradient-to-br from-lime-50 to-emerald-100',
    labelClass: 'text-lime-700',
    border: '#d9e8c4',
    filter: 'brightness(0.98) contrast(1.08) saturate(0.75) sepia(0.12)',
    borderWidth: { top: 14, sides: 14, bottom: 52 },
  },
];

const PHOTO_COUNT_OPTIONS = [
  {
    count: 1,
    label: '1 Photo',
    description: 'Single focal moment',
    grid: 'grid-cols-1',
    icon: '□',
    aspect: 'aspect-square',
  },
  {
    count: 2,
    label: '2 Photos',
    description: 'A perfect pair',
    grid: 'grid-cols-2',
    icon: '□□',
    aspect: 'aspect-[2/1]',
  },
  {
    count: 3,
    label: '3 Photos',
    description: 'Tell a story',
    grid: 'grid-cols-3',
    icon: '□□□',
    aspect: 'aspect-[3/1]',
  },
  {
    count: 4,
    label: '4 Photos',
    description: 'Full collage',
    grid: 'grid-cols-2',
    icon: '□□\n□□',
    aspect: 'aspect-square',
  },
];

interface StudioPhoto {
  id: string;
  dataUrl: string;
}

// Helper: load an HTMLImageElement from a data URL
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new HTMLImageElement();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

export function CameraStudio() {
  const [selectedStyle, setSelectedStyle] = useState(CAMERA_STYLES[0]);
  const [selectedCount, setSelectedCount] = useState(PHOTO_COUNT_OPTIONS[0]);
  const [photos, setPhotos] = useState<StudioPhoto[]>([]);
  const [reflection, setReflection] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeSlotRef = useRef<number>(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleSlotClick = (index: number) => {
    activeSlotRef.current = index;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPhotos((prev) => {
        const next = [...prev];
        const idx = activeSlotRef.current;
        const existing = next.findIndex((p) => p.id === `slot-${idx}`);
        const newPhoto = { id: `slot-${idx}`, dataUrl };
        if (existing >= 0) {
          next[existing] = newPhoto;
        } else {
          next.push(newPhoto);
        }
        return next;
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const removePhoto = (slotIndex: number) => {
    setPhotos((prev) => prev.filter((p) => p.id !== `slot-${slotIndex}`));
  };

  const slots = Array.from({ length: selectedCount.count }, (_, i) => {
    const photo = photos.find((p) => p.id === `slot-${i}`);
    return photo ?? null;
  });

  const filledCount = slots.filter(Boolean).length;

  const generateReflection = async () => {
    if (filledCount === 0) {
      toast.error('Add at least one photo first');
      return;
    }
    setIsGenerating(true);
    setReflection('');
    try {
      const { data, error } = await supabase.functions.invoke('generate-reflection');
      if (error) {
        let msg = error.message;
        if (error instanceof FunctionsHttpError) {
          try {
            msg = (await error.context?.text()) || msg;
          } catch {
            // ignore parse error
          }
        }
        toast.error(`Could not generate reflection: ${msg}`);
      } else if (data?.reflection) {
        setReflection(data.reflection);
        toast.success('AI reflection generated!');
      }
    } catch {
      toast.error('Unexpected error generating reflection');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadCard = async () => {
    if (filledCount === 0) {
      toast.error('Add at least one photo to download');
      return;
    }
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) throw new Error('Canvas unavailable');

      const scale = 2;
      const CARD_W = 480 * scale;
      const BORDER = 14 * scale;
      const BOTTOM = 60 * scale;
      const GAP = 4 * scale;
      const count = selectedCount.count;

      const cols = count === 4 ? 2 : count;
      const rows = count === 4 ? 2 : 1;
      const PHOTO_W = Math.floor((CARD_W - BORDER * 2 - GAP * (cols - 1)) / cols);
      const PHOTO_H = PHOTO_W;

      canvas.width = CARD_W;
      canvas.height = BORDER + rows * PHOTO_H + (rows - 1) * GAP + BOTTOM;

      ctx.fillStyle = selectedStyle.border;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        if (!slot) continue;

        const col = i % cols;
        const row = Math.floor(i / cols);
        const dx = BORDER + col * (PHOTO_W + GAP);
        const dy = BORDER + row * (PHOTO_H + GAP);

        // FIX: use the loadImage helper instead of `new Promise` inline
        const img = await loadImage(slot.dataUrl);

        const ir = img.width / img.height;
        let sx = 0, sy = 0, sw = img.width, sh = img.height;
        if (ir > 1) { sw = img.height; sx = (img.width - sw) / 2; }
        else if (ir < 1) { sh = img.width; sy = (img.height - sh) / 2; }

        ctx.drawImage(img, sx, sy, sw, sh, dx, dy, PHOTO_W, PHOTO_H);

        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle =
          selectedStyle.id === 'noir'   ? 'rgba(20,20,20,0.15)'    :
          selectedStyle.id === 'pastel' ? 'rgba(255,200,220,0.12)' :
          selectedStyle.id === 'vintage'? 'rgba(200,230,180,0.10)' :
                                          'rgba(255,240,210,0.12)';
        ctx.fillRect(dx, dy, PHOTO_W, PHOTO_H);
        ctx.globalCompositeOperation = 'source-over';
      }

      // Caption text
      const textY = BORDER + rows * PHOTO_H + (rows - 1) * GAP;
      const textAreaH = BOTTOM;
      const textContent =
        reflection ||
        new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });

      await document.fonts.load(`${14 * scale}px Caveat`);
      ctx.fillStyle = selectedStyle.id === 'noir' ? '#aaaaaa' : '#6b7280';
      ctx.font = `${14 * scale}px Caveat, cursive`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const maxW = CARD_W - BORDER * 4;
      const words = textContent.split(' ');
      const lines: string[] = [];
      let cur = '';
      for (const w of words) {
        const test = cur + (cur ? ' ' : '') + w;
        if (ctx.measureText(test).width > maxW && cur) {
          lines.push(cur);
          cur = w;
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);

      const lh = 18 * scale;
      const totalH = lines.length * lh;
      let startY = textY + (textAreaH - totalH) / 2 + lh / 2;
      lines.forEach((l) => {
        ctx.fillText(l, CARD_W / 2, startY);
        startY += lh;
      });

      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `retrocam-${selectedStyle.id}-${Date.now()}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          toast.success('Card downloaded!');
        },
        'image/png',
        0.95,
      );
    } catch (err) {
      console.error(err);
      toast.error('Download failed, please try again');
    }
  };

  const gridClass =
    selectedCount.count === 1 ? 'grid-cols-1' :
    selectedCount.count === 2 ? 'grid-cols-2' :
    selectedCount.count === 3 ? 'grid-cols-3' :
    'grid-cols-2';

  return (
    <section id="studio" className="py-24 lg:py-32 bg-background dot-pattern">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-5">
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">Camera Studio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-marker text-foreground mb-5">
            Create Your
            <br />
            <span className="text-primary italic">Perfect Card</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            Choose a style, select how many photos, upload your shots and generate an instant card to download and share.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Controls */}
          <div className="space-y-8">
            {/* Style selector */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                Camera Style
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {CAMERA_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style)}
                    className={`relative border-2 rounded-2xl p-4 text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                      selectedStyle.id === style.id
                        ? `${style.accent} ring-2 ring-offset-2 ring-primary/50`
                        : 'border-border bg-white hover:border-primary/30'
                    }`}
                  >
                    <div className={`w-full aspect-video rounded-lg mb-3 ${style.previewBg} overflow-hidden relative`}>
                      <div
                        className="absolute inset-2 rounded"
                        style={{ background: style.border, padding: '6%' }}
                      >
                        <div className="w-full aspect-square bg-gray-300/50 rounded-sm" />
                      </div>
                    </div>
                    <p className={`text-sm font-bold ${style.labelClass}`}>{style.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{style.description}</p>
                    {selectedStyle.id === style.id && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Photo count selector */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                Number of Photos
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PHOTO_COUNT_OPTIONS.map((opt) => (
                  <button
                    key={opt.count}
                    onClick={() => {
                      setSelectedCount(opt);
                      setPhotos([]);
                    }}
                    className={`border-2 rounded-2xl p-3.5 text-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                      selectedCount.count === opt.count
                        ? 'border-primary bg-primary/5 ring-2 ring-offset-1 ring-primary/30'
                        : 'border-border bg-white hover:border-primary/30'
                    }`}
                  >
                    <div className="text-2xl font-bold text-primary mb-1">{opt.count}</div>
                    <div className="text-xs font-semibold text-foreground">{opt.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{opt.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={generateReflection}
                disabled={isGenerating || filledCount === 0}
                variant="outline"
                className="flex-1 rounded-full gap-2 h-12 font-semibold border-primary text-primary hover:bg-primary/5"
              >
                <Sparkles className="w-4 h-4" />
                {isGenerating ? 'Generating...' : 'AI Reflection'}
              </Button>
              <Button
                onClick={downloadCard}
                disabled={filledCount === 0}
                className="flex-1 rounded-full gap-2 h-12 font-semibold bg-primary hover:bg-primary/90 shadow-lg hover:shadow-primary/40 transition-all"
              >
                <Download className="w-4 h-4" />
                Download Card
              </Button>
            </div>
          </div>

          {/* Card Preview */}
          <div className="flex flex-col items-center gap-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground self-start lg:self-center">
              Preview
            </h3>

            <div
              ref={cardRef}
              className="w-full max-w-sm mx-auto polaroid-shadow transition-all duration-300"
              style={{
                background: selectedStyle.border,
                padding: `14px 14px 52px 14px`,
                borderRadius: '4px',
              }}
            >
              <div className={`grid ${gridClass} gap-1`}>
                {slots.map((photo, i) => (
                  <div
                    key={i}
                    className="relative aspect-square bg-gray-100 overflow-hidden cursor-pointer group"
                    onClick={() => !photo && handleSlotClick(i)}
                  >
                    {photo ? (
                      <>
                        <img
                          src={photo.dataUrl}
                          alt={`Slot ${i + 1}`}
                          className="w-full h-full object-cover"
                          style={{ filter: selectedStyle.filter }}
                          draggable={false}
                        />
                        <button
                          onClick={(e) => { e.stopPropagation(); removePhoto(i); }}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                        >
                          <X className="w-3 h-3 text-white" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleSlotClick(i)}
                        className="w-full h-full flex flex-col items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                        aria-label={`Upload photo ${i + 1}`}
                      >
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <Upload className="w-5 h-5 text-gray-400" />
                        </div>
                        <span className="text-xs text-gray-400 font-medium">Upload {i + 1}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Caption */}
              <div className="h-12 flex items-center justify-center px-2 mt-1">
                <p
                  className="font-handwriting text-base text-center leading-snug"
                  style={{ color: selectedStyle.id === 'noir' ? '#888' : '#6b7280' }}
                >
                  {reflection ||
                    new Date().toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                </p>
              </div>
            </div>

            {/* Upload progress */}
            <div className="flex items-center gap-2">
              {slots.map((photo, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${photo ? 'bg-primary' : 'bg-border'}`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">
                {filledCount}/{selectedCount.count} uploaded
              </span>
            </div>

            {filledCount === 0 && (
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Image className="w-4 h-4" />
                Click any slot above to upload photos
              </div>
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