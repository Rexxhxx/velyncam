{/**
 * VelynCam
 * Created by VelynTeam Creator lab
 * 2023 Edition
 * All Rights Reserved
 */}
import { Camera, Sparkles, Download, Layers, Zap, Share2 } from 'lucide-react';

const services = [
  {
    icon: Camera,
    title: 'Instant Capture',
    description:
      'Use your device camera to snap photos in real-time with live viewfinder. Captures the perfect moment every time.',
    color: 'bg-pink-50 text-primary border-pink-100',
    iconBg: 'bg-primary/10',
  },
  {
    icon: Sparkles,
    title: 'AI Reflections',
    description:
      'Every photo gets a unique, AI-generated life reflection — short, heartfelt quotes that give meaning to your memories.',
    color: 'bg-amber-50 text-amber-700 border-amber-100',
    iconBg: 'bg-amber-100',
  },
  {
    icon: Layers,
    title: 'Multi-Photo Cards',
    description:
      'Choose from stunning card layouts — single, duo, trio, or quad. Present multiple photos in one elegant frame.',
    color: 'bg-violet-50 text-violet-700 border-violet-100',
    iconBg: 'bg-violet-100',
  },
  {
    icon: Download,
    title: 'One-Click Export',
    description:
      'Download your polaroid creations as high-resolution PNG files, ready for printing, sharing, or framing.',
    color: 'bg-teal-50 text-teal-700 border-teal-100',
    iconBg: 'bg-teal-100',
  },
  {
    icon: Zap,
    title: 'Vintage Filters',
    description:
      'Film grain, sepia tones, and authentic polaroid borders — real analog aesthetics applied instantly to every shot.',
    color: 'bg-orange-50 text-orange-700 border-orange-100',
    iconBg: 'bg-orange-100',
  },
  {
    icon: Share2,
    title: 'Cloud Gallery',
    description:
      'Photos are automatically saved to your personal gallery. Access and share your collection from any device.',
    color: 'bg-blue-50 text-blue-700 border-blue-100',
    iconBg: 'bg-blue-100',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-5">
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">
              What We Offer
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-marker text-foreground mb-4">
            Everything You Need to
            <br />
            <span className="text-primary italic">Create Memories</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-xl mx-auto leading-relaxed">
            A complete suite of tools to capture, beautify, and preserve your most treasured moments.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative border rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${service.color}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${service.iconBg}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                <div className="absolute bottom-0 left-7 right-7 h-0.5 bg-current opacity-0 group-hover:opacity-20 transition-opacity rounded-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}