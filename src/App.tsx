import { useState } from 'react';
import { Plus } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MainClock from './components/MainClock';
import WorldClockCard from './components/WorldClockCard';
import { WorldCity, NavigationItem } from './types';

const WORLD_CITIES: WorldCity[] = [
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    timezone: 'Europe/London',
    offsetLabel: '+8 HRS',
    abbreviation: 'BST (GMT+1)',
    sunset: '20:42',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    timezone: 'Asia/Tokyo',
    offsetLabel: '+16 HRS',
    abbreviation: 'JST (GMT+9)',
    sunrise: '04:30',
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'USA',
    timezone: 'America/New_York',
    offsetLabel: '+3 HRS',
    abbreviation: 'EDT (GMT-4)',
    sunset: '19:15',
  },
];

export default function App() {
  const [activeNav, setActiveNav] = useState<NavigationItem>('Clock');

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header />
      <Sidebar activeItem={activeNav} onItemClick={setActiveNav} />

      <main className="md:pl-72 pt-24 pb-20 px-6 min-h-screen">
        <div className="max-w-6xl mx-auto space-y-12">
          {activeNav === 'Clock' && (
            <>
              <MainClock />
              
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                {WORLD_CITIES.map((city) => (
                  <WorldClockCard key={city.id} city={city} />
                ))}
              </section>
            </>
          )}

          {activeNav !== 'Clock' && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <h2 className="text-4xl font-headline font-bold text-primary/40 mb-4">{activeNav}</h2>
              <p className="text-on-surface-variant">This module is currently in temporal stasis.</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-primary text-on-primary shadow-[0_0_24px_rgba(129,236,255,0.4)] flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-50 transition-all duration-500 ease-out">
        <Plus size={28} />
      </button>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 h-16 flex justify-around items-center px-8 bg-slate-950/80 backdrop-blur-md border-t border-primary/10">
        <button 
          onClick={() => setActiveNav('Clock')}
          className={`flex flex-col items-center gap-1 transition-all duration-500 ease-out ${activeNav === 'Clock' ? 'text-primary' : 'text-slate-500'}`}
        >
          <span className="font-headline text-[10px] uppercase tracking-widest">Local Time</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500 transition-all duration-500 ease-out">
          <span className="font-headline text-[10px] uppercase tracking-widest">Connectivity</span>
        </button>
      </nav>
    </div>
  );
}
