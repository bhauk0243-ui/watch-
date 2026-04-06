import { Clock, Hourglass, AlarmClock, Settings } from 'lucide-react';
import { NavigationItem } from '../types';

interface SidebarProps {
  activeItem: NavigationItem;
  onItemClick: (item: NavigationItem) => void;
}

export default function Sidebar({ activeItem, onItemClick }: SidebarProps) {
  const navItems: { name: NavigationItem; icon: any }[] = [
    { name: 'Clock', icon: Clock },
    { name: 'Timer', icon: Hourglass },
    { name: 'Alarms', icon: AlarmClock },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col py-8 z-40 h-full w-72 fixed left-0 top-0 bg-[#060e20] pt-24">
      <div className="px-8 mb-12">
        <h2 className="text-xl font-black text-primary font-headline">Chronos</h2>
        <p className="text-slate-500 text-xs font-headline font-medium">The Temporal Monolith</p>
      </div>
      
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onItemClick(item.name)}
              className={`w-full flex items-center gap-4 px-8 py-4 transition-all duration-500 ease-out font-headline font-medium text-left ${
                isActive 
                  ? 'text-primary bg-primary/10 rounded-r-full' 
                  : 'text-slate-500 hover:text-primary/70'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-8 mt-auto flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-primary/20 overflow-hidden">
          <img 
            alt="User profile" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQmRJG2xhaM_j2FMqym8RCdOwELB89vVGBep0Pi4q7l5tUsoI3DybaM1GDPp16lvFBqQ8D6iPrClLr0LuzFq6G_UT6akdWEqd2J7TnLTfxWP_iroik3caQIFoFcrXk55ORglTBQppG9TtFlFrg9DeR-lU1ejdT1icJlIQ9azG1mHb3lBnzwRht7t7ZllqdA5FWyVj-k4EjaVyVZcr1BI0rs9e859ee9J7bn2tQxPHoWHtkxj8r0m8od5I34_oIo3VvMZRxBYXvNVBG"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-on-surface">Alex Mercer</span>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">Chrononaut</span>
        </div>
      </div>
    </aside>
  );
}
