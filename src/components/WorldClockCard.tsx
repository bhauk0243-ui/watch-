import { Sun, Moon } from 'lucide-react';
import { WorldCity } from '../types';
import { useEffect, useState } from 'react';

interface WorldClockCardProps {
  city: WorldCity;
  key?: string | number;
}

export default function WorldClockCard({ city }: WorldClockCardProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getCityTime = () => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: city.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(time);
  };

  // Calculate rotation for hands
  const cityDate = new Date(time.toLocaleString('en-US', { timeZone: city.timezone }));
  const hours = cityDate.getHours();
  const minutes = cityDate.getMinutes();
  
  const hourRotate = (hours % 12) * 30 + minutes * 0.5;
  const minRotate = minutes * 6;

  return (
    <div className="group relative overflow-hidden rounded-3xl p-6 bg-surface-container-high transition-all hover:bg-surface-container-highest border border-transparent hover:border-primary/20 transition-all duration-500 ease-out hover:-translate-y-2">
      <div className="flex justify-between items-start mb-8">
        <div className="space-y-1">
          <h3 className="text-xl font-headline font-bold text-on-surface">{city.name}</h3>
          <p className="text-xs text-on-surface-variant font-label tracking-wide uppercase">{city.country}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-headline font-medium text-on-surface">{getCityTime()}</div>
          <span className="text-[10px] text-primary font-bold">{city.offsetLabel}</span>
        </div>
      </div>

      <div className="relative h-24 flex items-center justify-center">
        {/* Mini Analog Clock */}
        <div className="w-20 h-20 rounded-full bg-surface-container-low inner-glow flex items-center justify-center relative border border-primary/5">
          <div 
            className="absolute w-0.5 h-6 bg-primary/40 rounded-full origin-bottom"
            style={{ transform: `rotate(${hourRotate}deg)`, bottom: '50%' }}
          ></div>
          <div 
            className="absolute w-0.5 h-8 bg-secondary/40 rounded-full origin-bottom"
            style={{ transform: `rotate(${minRotate}deg)`, bottom: '50%' }}
          ></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary z-10 shadow-sm"></div>
        </div>
      </div>

      <div className="mt-6 flex justify-between items-center text-[10px] uppercase tracking-widest text-on-surface-variant">
        <span>{city.abbreviation}</span>
        <span className="flex items-center gap-1">
          {city.sunset ? (
            <>
              <Sun size={12} /> Sunset {city.sunset}
            </>
          ) : (
            <>
              <Moon size={12} /> Sunrise {city.sunrise}
            </>
          )}
        </span>
      </div>
    </div>
  );
}
