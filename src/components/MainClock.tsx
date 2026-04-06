import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function MainClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const ampm = time.getHours() >= 12 ? 'PM' : 'AM';

  return (
    <section className="relative flex flex-col items-center justify-center py-12">
      <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] rounded-full glass-panel border border-primary/10 shadow-[0_0_80px_rgba(129,236,255,0.15)] flex items-center justify-center overflow-hidden animate-breathing-glow">
        {/* Analog Ticks */}
        <div className="absolute inset-4 rounded-full border border-primary/5"></div>
        <div className="absolute inset-0 p-8 flex flex-wrap content-between justify-between pointer-events-none">
          <span className="text-xs text-primary/40 font-headline">12</span>
          <span className="text-xs text-primary/40 font-headline">03</span>
          <span className="text-xs text-primary/40 font-headline">06</span>
          <span className="text-xs text-primary/40 font-headline">09</span>
        </div>

        {/* 3D Center Hub */}
        <div className="relative z-10 text-center">
          <div className="mb-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-label">Local Time</span>
          </div>
          <div className="text-7xl md:text-9xl font-headline font-bold text-glow tracking-tighter text-on-surface animate-digital-flicker">
            {formatTime(time)}
          </div>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-secondary font-medium font-headline">{ampm}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(129,236,255,1)]"></span>
          </div>
          <div className="mt-8 py-2 px-6 bg-surface-container-lowest/40 rounded-full border border-outline-variant/15">
            <span className="text-xs text-on-surface-variant font-label">San Francisco, CA (GMT-8)</span>
          </div>
        </div>

        {/* Floating Accents */}
        <div className="absolute top-1/4 right-10 w-24 h-24 bg-secondary/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-1/4 left-10 w-32 h-32 bg-primary/5 blur-3xl rounded-full"></div>
      </div>

      {/* Technical Metadata Labels */}
      <div className="absolute top-0 right-0 md:right-10 flex flex-col items-end gap-1 opacity-50">
        <span className="text-[10px] font-label uppercase tracking-widest text-slate-400">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-data-blink mr-2"></span>
          Atmospheric Pressure
        </span>
        <span className="text-sm font-headline text-on-surface">1013.2 hPa</span>
      </div>
    </section>
  );
}
