{/**
 * VelynCam
 * Created by VelynTeam Creator lab
 * 2023 Edition
 * All Rights Reserved
 */}
import { useEffect, useState } from "react";
import heroBg from '@/assets/hero-bg.jpg';
import { Button } from '@/components/ui/button';
import { ArrowDown, Star } from 'lucide-react';

const animations = `
@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes fadeSlideIn {
  0% { opacity: 0; transform: translateY(8px) scale(0.97); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes fadeSlideUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,210,120,0); }
  50% { box-shadow: 0 0 20px 3px rgba(255,200,80,0.15); }
}
@keyframes sparkSpin {
  0% { transform: rotate(0deg) scale(1); opacity: 0.7; }
  50% { transform: rotate(180deg) scale(1.15); opacity: 1; }
  100% { transform: rotate(360deg) scale(1); opacity: 0.7; }
}
@keyframes dotPulse {
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.1); }
}
@keyframes bounceSlow {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(6px); }
}
`;

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <style>{animations}</style>
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/75 via-foreground/50 to-primary/30" />
      <div className="absolute inset-0 opacity-[0.04] retro-grain pointer-events-none" />
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center flex flex-col items-center">
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,220,100,0.06) 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255,210,120,0.2)",
            borderRadius: "100px",
            padding: "5px 14px 5px 9px",
            marginBottom: "28px",
            cursor: "default",
            userSelect: "none",
            position: "relative",
            overflow: "hidden",
            animation: mounted
              ? "fadeSlideIn 0.6s cubic-bezier(0.22,1,0.36,1) both, pulseGlow 3.5s ease-in-out 0.8s infinite"
              : "none",
            opacity: mounted ? 1 : 0,
          }}
          >
          <div style={{
            position: "absolute",
            inset: 0,
            borderRadius: "100px",
            background: "linear-gradient(105deg, transparent 30%, rgba(255,220,120,0.1) 50%, transparent 70%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 3.5s linear 1s infinite",
            pointerEvents: "none",
          }} />
          <span style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "radial-gradient(circle, #ffd97a 30%, #e8a020 100%)",
            display: "inline-block",
            flexShrink: 0,
            animation: "dotPulse 2.4s ease-in-out infinite",
            boxShadow: "0 0 5px 1px rgba(255,200,80,0.5)",
          }} />
          <svg
            width="11" height="11" viewBox="0 0 24 24" fill="none"
            stroke="rgba(255,215,100,0.85)" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            style={{
              flexShrink: 0,
              animation: "sparkSpin 5s linear infinite",
              filter: "drop-shadow(0 0 3px rgba(255,200,80,0.5))",
            }}
          >
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
          <span style={{
            fontSize: "9.5px",
            fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            background: "linear-gradient(90deg, #f5e6c0 0%, #ffd57a 45%, #e8c87a 100%)",
            backgroundSize: "200% 100%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "shimmer 4s linear 1.5s infinite",
            position: "relative",
            zIndex: 1,
            whiteSpace: "nowrap",
          }}>
            Instant Film Photography -
          </span>
          <span className="text-white font-marker italic">VelynCam</span>
        </div>
        <h1
          className="text-4xl sm:text-5xl lg:text-7xl font-marker text-white leading-none mb-4 drop-shadow-xl"
          style={{
            animation: mounted ? "fadeSlideUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s both" : "none",
          }}
        >
          Capture Every
          <br />
          <span className="text-primary italic">Moment</span>
        </h1>
        <p
          className="text-white/70 text-sm sm:text-base lg:text-lg max-w-xl mx-auto leading-relaxed mb-8"
          style={{
            animation: mounted ? "fadeSlideUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.28s both" : "none",
          }}
        >
          Transform your photos into stunning vintage Polaroid memories. Click, snap, and let AI write the story behind every shot.
        </p>
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12 w-full"
          style={{
            animation: mounted ? "fadeSlideUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.38s both" : "none",
          }}
        >
          <Button
            onClick={() => scrollTo('#studio')}
            size="lg"
            className="rounded-full px-7 py-5 text-sm sm:text-base bg-primary hover:bg-primary/90 text-white font-semibold shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all duration-200 w-full sm:w-auto"
          >
            Open Camera Studio
          </Button>
          <Button
            onClick={() => scrollTo('#services')}
            size="lg"
            variant="outline"
            className="rounded-full px-7 py-5 text-sm sm:text-base bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 font-medium transition-all duration-200 w-full sm:w-auto"
          >
            Explore Services
          </Button>
        </div>
        <div
          className="flex flex-row items-center justify-center gap-8 sm:gap-12"
          style={{
            animation: mounted ? "fadeSlideUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.48s both" : "none",
          }}
        >
          {[
            { value: '50K+', label: 'Photos Created' },
            { value: '4.9', label: 'User Rating', icon: <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 inline-block mr-0.5" /> },
            { value: 'Free', label: 'Always & Forever' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-0.5">
                {stat.icon}{stat.value}
              </div>
              <div className="text-white/50 text-xs uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => scrollTo('#services')}
        className="absolute bottom-8 left-1/2 text-white/50 hover:text-white transition-colors"
        style={{
          transform: "translateX(-50%)",
          animation: "bounceSlow 2s ease-in-out infinite",
        }}
        aria-label="Scroll down"
      >
        <ArrowDown className="w-5 h-5" />
      </button>
    </section>
  );
}