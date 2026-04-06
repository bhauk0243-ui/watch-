import { Search, PlusCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-slate-900/40 backdrop-blur-xl z-50 flex justify-between items-center px-6 h-20 shadow-[0_48px_48px_rgba(0,229,255,0.08)]">
      <div className="flex items-center gap-4">
        <span className="font-headline tracking-tight text-2xl font-bold text-primary">Chronos Ethereal</span>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/15">
          <Search size={16} className="text-slate-400" />
          <input 
            className="bg-transparent border-none focus:ring-0 text-sm text-on-surface placeholder:text-slate-500 w-48 outline-none" 
            placeholder="Search cities..." 
            type="text"
          />
        </div>
        <button className="hover:bg-primary/10 transition-colors p-2 rounded-full transition-all duration-500 ease-out">
          <PlusCircle size={24} className="text-primary" />
        </button>
      </div>
    </header>
  );
}
