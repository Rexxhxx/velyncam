import { useState, useRef, useEffect } from 'react';
import { X, Download, Trash2, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Camera3D } from './Camera3D';
import { Input } from './ui/input';
import { toast } from 'sonner';
import { supabase } from '../lib/supabase';
import { FunctionsHttpError } from '@supabase/supabase-js';


interface PhotoItem {
  id: string;
  imageUrl: string;
  x: number;
  y: number;
  rotation: number;
  text: string;
  isEmerging?: boolean;
}

export function RetroCamera() {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [photos, setPhotos] = useState<PhotoItem[]>(() => {
    // Load saved photos from localStorage on init
    try {
      const saved = localStorage.getItem('retro-camera-photos');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Remove isEmerging flag from saved photos
        return parsed.map((p: PhotoItem) => ({ ...p, isEmerging: false }));
      }
    } catch (error) {
      console.error('Failed to load saved photos:', error);
    }
    return [];
  });
  const [photoText, setPhotoText] = useState('');
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [showViewfinder, setShowViewfinder] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  // Save photos to localStorage whenever they change
  useEffect(() => {
    try {
      // Filter out emerging photos before saving (temporary animation state)
      const photosToSave = photos.filter((p) => !p.isEmerging);
      localStorage.setItem('retro-camera-photos', JSON.stringify(photosToSave));
    } catch (error) {
      console.error('Failed to save photos to localStorage:', error);
    }
  }, [photos]);

  const handleVideoReady = () => {
    // Set video as ready when it can truly play
    setIsVideoReady(true);
    console.log('Camera fully ready');
  };

  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast.error('Your browser does not support camera functionality, please use the photo upload feature', { duration: 5000 });
        return;
      }

      // Try with basic constraints first (better Windows compatibility)
      let mediaStream: MediaStream;
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        });
      } catch (firstError: any) {
        console.warn('Failed with ideal constraints, trying basic:', firstError);
        // Fallback to minimal constraints for problematic cameras
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        });
      }

      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.setAttribute('autoplay', 'true');
        
        try {
          await videoRef.current.play();
          setShowViewfinder(true);
          console.log('Camera started successfully');
        } catch (playError) {
          console.error('Video playback failed:', playError);
          toast.error('Video playback failed, please retry');
        }
      }
    } catch (error: any) {
      console.error('Camera access error:', error);

      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        toast.error(
          'Camera permission denied. \n\n' +
          'Windows users: Check System Settings → Privacy → Camera → Allow apps to access camera. \n' +
          'Browser: Click the camera icon in address bar to allow access. \n\n' +
          'Or use the "Upload Photo" feature.',
          { duration: 8000 }
        );
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        toast.error(
          'No camera detected. \n\n' +
          'Windows users: Check Device Manager to ensure camera driver is installed. \n' +
          'Try reconnecting external webcam. \n\n' +
          'Or use the "Upload Photo" feature.',
          { duration: 7000 }
        );
      } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
        toast.error(
          'Camera is in use by another application. \n\n' +
          'Windows users: Close Zoom, Teams, Skype, or other apps using camera. \n' +
          'Check Camera app in Task Manager. \n\n' +
          'Or use the "Upload Photo" feature.',
          { duration: 7000 }
        );
      } else if (error.name === 'SecurityError') {
        toast.error(
          'Security restriction detected. \n\n' +
          'Ensure you are using HTTPS or localhost. \n' +
          'Check browser security settings. \n\n' +
          'Or use the "Upload Photo" feature.',
          { duration: 7000 }
        );
      } else if (error.name === 'OverconstrainedError' || error.name === 'ConstraintNotSatisfiedError') {
        toast.error(
          'Camera does not support required settings. \n\n' +
          'Windows users: Update camera driver to latest version. \n\n' +
          'Or use the "Upload Photo" feature.',
          { duration: 7000 }
        );
      } else {
        toast.error(
          `Camera error: ${error.message || 'Unknown error'}. \n\n` +
          'Windows troubleshooting: \n' +
          '1. Check System Settings → Privacy → Camera \n' +
          '2. Update Windows and camera drivers \n' +
          '3. Restart browser \n\n' +
          'Or use the "Upload Photo" feature.',
          { duration: 8000 }
        );
      }
    }
  };



  const capturePhoto = () => {
    // Detailed camera status check
    if (!videoRef.current) {
      console.error('Video element not found');
      toast.error('Video element failed to load, please refresh the page and retry');
      return;
    }

    if (!canvasRef.current) {
      console.error('Canvas element not found');
      toast.error('Canvas initialization failed, please refresh the page and retry');
      return;
    }

    if (!stream) {
      console.error('Camera stream not started');
      toast.error('Camera not started, please check permissions or refresh the page');
      return;
    }

    if (!isVideoReady) {
      console.log('Video not ready, current status:', { isVideoReady, showViewfinder });
      toast.error('Camera is loading, please wait a moment...', { duration: 2000 });
      return;
    }

    if (videoRef.current.readyState < 2) {
      console.error('Video state abnormal:', videoRef.current.readyState);
      toast.error('Video not ready, please try again later');
      return;
    }

    setIsCapturing(true);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(video, 0, 0);
    context.setTransform(1, 0, 0, 1, 0, 0);

    const imageData = canvas.toDataURL('image/jpeg', 0.9);
    addPhotoToBoard(imageData);

    setTimeout(() => setIsCapturing(false), 600);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      addPhotoToBoard(result);
    };
    reader.readAsDataURL(file);
  };

  const addPhotoToBoard = async (imageUrl: string) => {
    // 1. Immediately create and display photo (no delay)
    const newPhoto: PhotoItem = {
      id: Date.now().toString(),
      imageUrl: imageUrl, // Use base64 first for instant display
      x: Math.random() * 150 + 150,
      y: Math.random() * 100 + 100,
      rotation: Math.random() * 10 - 5,
      text: '',
      isEmerging: true
    };

    setPhotos((prev) => [...prev, newPhoto]);

    // 2. Upload to Storage in background (silent, non-blocking)
    (async () => {
      try {
        // Convert base64 to blob
        let blob: Blob;
        if (imageUrl.startsWith('data:')) {
          const base64Response = await fetch(imageUrl);
          blob = await base64Response.blob();
        } else {
          const response = await fetch(imageUrl);
          blob = await response.blob();
        }
        
        const filename = `photo-${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('photos')
          .upload(filename, blob, {
            contentType: 'image/jpeg',
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          // Silent failure - photo remains with base64 URL
          return;
        }

        const { data: urlData } = supabase.storage
          .from('photos')
          .getPublicUrl(uploadData.path);

        // Update photo URL after upload completes
        setPhotos((prev) =>
          prev.map((p) => p.id === newPhoto.id ? { ...p, imageUrl: urlData.publicUrl } : p)
        );
      } catch (error) {
        // Silent failure - photo remains with base64 URL
      }
    })();

    // 3. Generate AI reflection in background (non-blocking)
    (async () => {
      try {
        const { data, error } = await supabase.functions.invoke('generate-reflection');

        if (error) {
          let errorMessage = error.message;
          if (error instanceof FunctionsHttpError) {
            try {
              const textContent = await error.context?.text();
              errorMessage = textContent || error.message || 'Failed to generate reflection';
            } catch {
              errorMessage = error.message || 'Failed to generate reflection';
            }
          }
          console.error('AI reflection error:', errorMessage);
        } else if (data?.reflection) {
          // Update photo with AI-generated reflection after emerging animation
          setTimeout(() => {
            setPhotos((prev) =>
              prev.map((p) => p.id === newPhoto.id ? { ...p, text: data.reflection, isEmerging: false } : p)
            );
            toast.success('Photo is ready with an AI-generated life reflection!');
          }, 2500);
          return;
        }
      } catch (err) {
        console.error('Unexpected error generating reflection:', err);
      }

      // Fallback if AI fails
      setTimeout(() => {
        setPhotos((prev) =>
          prev.map((p) => p.id === newPhoto.id ? { ...p, isEmerging: false } : p)
        );
        toast.success('Photo is ready, you can drag it to the empty area!');
      }, 2500);
    })();
  };

  const updatePhotoPosition = (id: string, x: number, y: number) => {
    setPhotos((prev) =>
    prev.map((photo) => photo.id === id ? { ...photo, x, y } : photo)
    );
  };

  const updatePhotoText = (id: string, text: string) => {
    setPhotos((prev) =>
    prev.map((photo) => photo.id === id ? { ...photo, text } : photo)
    );
  };

  const deletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((photo) => photo.id !== id));
    toast.success('Photo deleted');
  };

  const downloadAllPhotos = async () => {
    toast.info('Preparing downloads...', { duration: 2000 });
    // Small delay to ensure toast is visible
    await new Promise(resolve => setTimeout(resolve, 300));
    
    try {
      const downloadElements = document.querySelectorAll('[data-photo-id]');
      for (let index = 0; index < downloadElements.length; index++) {
        const element = downloadElements[index] as HTMLElement;
        await downloadPolaroidAsImage(element, `polaroid-photo-${index + 1}.png`);
        // Add delay between downloads
        if (index < downloadElements.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }
      toast.success('All photos downloaded!');
    } catch (error) {
      console.error('Download failed:', error);
      toast.error('Failed to download some photos');
    }
  };

  const downloadPolaroidAsImage = async (element: HTMLElement, filename: string) => {
    try {
      // Get photo data from element
      const photoId = element.getAttribute('data-photo-id');
      const photo = photos.find(p => p.id === photoId);
      if (!photo) throw new Error('Photo not found');

      // Create canvas with FIXED polaroid dimensions
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) throw new Error('Canvas context not available');

      // Standard Polaroid dimensions with white borders
      const scale = 2;
      const BORDER = 12 * scale;           // 24px white border
      const POLAROID_WIDTH = 256 * scale;  // 512px total width
      const PHOTO_SIZE = POLAROID_WIDTH - (BORDER * 2);  // 464px (inner photo area)
      const TEXT_HEIGHT = 64 * scale;      // 128px
      const BOTTOM_BORDER = 16 * scale;    // 32px extra space at bottom
      
      // Set canvas to FIXED size
      canvas.width = POLAROID_WIDTH;
      canvas.height = BORDER + PHOTO_SIZE + TEXT_HEIGHT + BOTTOM_BORDER;  // 24 + 464 + 128 + 32 = 648px

      // Fill entire canvas with white background (this creates the borders)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Load image
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = photo.imageUrl;
      });

      // Calculate how to fit image into SQUARE photo area (object-fit: cover behavior)
      const imgRatio = img.width / img.height;
      let srcX = 0, srcY = 0, srcWidth = img.width, srcHeight = img.height;
      
      if (imgRatio > 1) {
        // Landscape: crop width
        srcWidth = img.height;  // Make it square
        srcX = (img.width - srcWidth) / 2;  // Center horizontally
      } else if (imgRatio < 1) {
        // Portrait: crop height
        srcHeight = img.width;  // Make it square
        srcY = (img.height - srcHeight) / 2;  // Center vertically
      }
      // If imgRatio === 1, image is already square, no cropping needed

      // Draw cropped square image into square photo area (with border offset)
      ctx.drawImage(
        img,
        srcX, srcY, srcWidth, srcHeight,          // Source: cropped square from original
        BORDER, BORDER, PHOTO_SIZE, PHOTO_SIZE    // Destination: square photo area (offset by border)
      );

      // Apply subtle retro filter on photo area only
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(255, 250, 240, 0.15)';
      ctx.fillRect(BORDER, BORDER, PHOTO_SIZE, PHOTO_SIZE);
      ctx.globalCompositeOperation = 'source-over';

      // Text area is already white from initial background fill

      // Draw text if exists
      if (photo.text) {
        // Ensure Caveat font is loaded before drawing
        await document.fonts.load(`${16 * scale}px Caveat`);
        
        ctx.fillStyle = '#6b7280';  // text-gray-500
        ctx.font = `${16 * scale}px Caveat, cursive`;  // Match page font (font-handwriting)
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Simple word wrap
        const maxWidth = POLAROID_WIDTH - (BORDER * 2);
        const words = photo.text.split(' ');
        const lines: string[] = [];
        let currentLine = '';
        
        for (const word of words) {
          const testLine = currentLine + (currentLine ? ' ' : '') + word;
          const metrics = ctx.measureText(testLine);
          
          if (metrics.width > maxWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            currentLine = testLine;
          }
        }
        if (currentLine) lines.push(currentLine);
        
        // Draw lines centered in text area (after border + photo area)
        const lineHeight = 22 * scale;
        const totalHeight = lines.length * lineHeight;
        let startY = BORDER + PHOTO_SIZE + (TEXT_HEIGHT - totalHeight) / 2 + lineHeight / 2;
        
        lines.forEach(line => {
          ctx.fillText(line, POLAROID_WIDTH / 2, startY);
          startY += lineHeight;
        });
      }

      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 'image/png', 0.95);
    } catch (error) {
      console.error('Failed to capture polaroid:', error);
      throw error;
    }
  };

  const downloadSinglePhoto = async (imageUrl: string, filename: string) => {
    try {
      // Fetch image as blob to handle cross-origin resources
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      // Create temporary blob URL
      const blobUrl = URL.createObjectURL(blob);
      
      // Create download link and trigger
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Failed to download photo:', error);
      throw error;
    }
  };

  const clearBoard = () => {
    setPhotos([]);
    localStorage.removeItem('retro-camera-photos');
    toast.success('Photo board cleared');
  };

  return (
    <div className="min-h-screen flex flex-col dot-pattern">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-6">
        <Button
          onClick={() => window.open('https://x.com/onspace_ai', '_blank', 'noopener,noreferrer')}
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-6 font-marker text-sm shadow-lg cursor-pointer">

          FOLLOW ME ON TWITTER @onspace_ai
        </Button>
        
        <div className="flex gap-3">
          {photos.length > 0 &&
          <>
              <Button
              onClick={downloadAllPhotos}
              variant="outline"
              className="rounded-full px-6 py-6 font-bold shadow-lg bg-white">

                DOWNLOAD
              </Button>
            </>
          }
          <Button
            onClick={clearBoard}
            variant="outline"
            className="rounded-full px-6 py-6 font-bold text-red-500 border-red-500 hover:bg-red-50 shadow-lg bg-white">

            RESET
          </Button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-between px-12 pb-12">
        {/* Left Side - Camera */}
        <div className="flex-shrink-0 relative z-10" ref={cameraContainerRef}>
          <Camera3D
            onCapture={capturePhoto}
            onUpload={() => fileInputRef.current?.click()}
            isCapturing={isCapturing}
            videoRef={videoRef}
            isVideoReady={isVideoReady}
            showViewfinder={showViewfinder}
            onVideoReady={handleVideoReady} />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden" />

        </div>

        {/* Right Side - Photo Board */}
        <div className="flex-1 relative h-[600px] ml-12">
          {photos.length === 0 &&
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-muted-foreground text-2xl font-handwriting">
                  Click camera to take photo<br />Photos will appear here
                </p>
              </div>
            </div>
          }

          {photos.map((photo) =>
          <DraggablePhoto
            key={photo.id}
            photo={photo}
            onPositionChange={updatePhotoPosition}
            onTextChange={updatePhotoText}
            onDelete={deletePhoto}
            onDownload={downloadPolaroidAsImage}
            isEmerging={photo.isEmerging}
            cameraContainerRef={cameraContainerRef} />

          )}
        </div>
      </div>

      {/* Bottom Left Link */}
      <div className="absolute bottom-6 left-6">
        






      </div>

      {/* Bottom Right Text */}
      <div className="absolute bottom-6 right-6">
        <p className="text-sm text-muted-foreground">
          Use OnSpace to capture your day<br />
          through everyone's eyes →
        </p>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>);

}

interface DraggablePhotoProps {
  photo: PhotoItem;
  onPositionChange: (id: string, x: number, y: number) => void;
  onTextChange: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onDownload: (element: HTMLElement, filename: string) => Promise<void>;
  isEmerging?: boolean;
  cameraContainerRef: React.RefObject<HTMLDivElement>;
}

function DraggablePhoto({ photo, onPositionChange, onTextChange, onDelete, onDownload, isEmerging, cameraContainerRef }: DraggablePhotoProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isEditingText, setIsEditingText] = useState(false);
  const [emergingStyle, setEmergingStyle] = useState<React.CSSProperties>({});
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isEmerging && cameraContainerRef.current) {
      // Use requestAnimationFrame to ensure DOM is updated
      const updatePosition = () => {
        // Get camera image element inside container
        const cameraImg = cameraContainerRef.current?.querySelector('img');
        if (cameraImg) {
          const cameraRect = cameraImg.getBoundingClientRect();
          const cameraTop = cameraRect.top;
          const cameraCenterX = cameraRect.left + cameraRect.width / 2;

          setEmergingStyle({
            position: 'fixed',
            left: `${cameraCenterX}px`,
            top: `${cameraTop}px`,
            transform: 'translateX(-50%)',
            zIndex: 1
          });
        } else {
          // If image not found, use container position as fallback
          const cameraRect = cameraContainerRef.current.getBoundingClientRect();
          const cameraTop = cameraRect.top;
          const cameraCenterX = cameraRect.left + cameraRect.width / 2;

          setEmergingStyle({
            position: 'fixed',
            left: `${cameraCenterX}px`,
            top: `${cameraTop}px`,
            transform: 'translateX(-50%)',
            zIndex: 1
          });
        }
      };

      // Use requestAnimationFrame to ensure DOM is updated, then calculate position
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          updatePosition();
        });
      });

      // Listen to window resize and scroll events, recalculate position
      const handleResize = () => {
        requestAnimationFrame(updatePosition);
      };
      const handleScroll = () => {
        requestAnimationFrame(updatePosition);
      };

      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', handleScroll, true);

      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleScroll, true);
      };
    } else {
      setEmergingStyle({});
    }
  }, [isEmerging, cameraContainerRef]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isEmerging) return; // Dragging not allowed during photo emerging animation
    if ((e.target as HTMLElement).tagName === 'INPUT') return;
    if (!photoRef.current) return;
    const rect = photoRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (clientX: number, clientY: number) => {
      const parent = photoRef.current?.parentElement;
      if (!parent) return;

      const parentRect = parent.getBoundingClientRect();
      const x = clientX - parentRect.left - dragOffset.x;
      const y = clientY - parentRect.top - dragOffset.y;

      onPositionChange(photo.id, Math.max(0, x), Math.max(0, y));
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleEnd = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleEnd);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleEnd);
    };
  }, [isDragging, dragOffset, photo.id, onPositionChange]);

  const handleDownloadClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!photoRef.current) return;
    try {
      await onDownload(photoRef.current, `polaroid-${photo.id}.png`);
      toast.success('Photo downloaded!');
    } catch (error) {
      toast.error('Failed to download photo');
    }
  };

  return (
    <div
      ref={photoRef}
      data-photo-id={photo.id}
      className={`absolute group ${isEmerging ? 'photo-slide-out' : ''}`}
      style={{
        ...(isEmerging ? emergingStyle : {
          left: `${photo.x}px`,
          top: `${photo.y}px`
        }),
        transform: isEmerging ? emergingStyle.transform || 'translateX(-50%)' : `rotate(${photo.rotation}deg)`,
        cursor: isEmerging ? 'default' : isDragging ? 'grabbing' : 'grab',
        zIndex: isDragging ? 50 : isEmerging ? 1 : 10,
        pointerEvents: isEmerging ? 'none' : 'auto'
      }}
      onMouseDown={handleMouseDown}>

      <div className="relative">
        <div className="bg-white film-border polaroid-shadow w-64 transition-transform hover:scale-105">
          <div className="aspect-square overflow-hidden bg-gray-100">
            <img
              src={photo.imageUrl}
              alt="Photo"
              className="w-full h-full object-cover retro-grain"
              style={{ filter: 'brightness(1) contrast(1.05) saturate(0.9) sepia(0.1)' }}
              draggable={false} />

          </div>
          <div className="h-16 flex items-center justify-center px-3">
            {isEditingText ?
            <Input
              value={photo.text}
              onChange={(e) => onTextChange(photo.id, e.target.value)}
              onBlur={() => setIsEditingText(false)}
              autoFocus
              className="text-center font-handwriting text-lg border-none focus-visible:ring-0 h-auto p-0"
              placeholder="Add text..." /> :


            <p
              onClick={(e) => {
                e.stopPropagation();
                setIsEditingText(true);
              }}
              className="font-handwriting text-lg text-gray-600 cursor-text w-full text-center">

                {photo.text || 'Click to add text...'}
              </p>
            }
          </div>
        </div>
        <div className="absolute -top-2 -right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            onClick={handleDownloadClick}
            variant="default"
            size="icon"
            className="download-btn w-7 h-7 shadow-lg rounded-full bg-blue-500 hover:bg-blue-600">
            <Download className="w-4 h-4" />
          </Button>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(photo.id);
            }}
            variant="destructive"
            size="icon"
            className="delete-btn w-7 h-7 shadow-lg rounded-full">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>);

}