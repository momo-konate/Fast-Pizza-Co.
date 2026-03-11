import { useDarkMode } from '../hooks/useDarkMode';
import SearchOrder from '../features/order/SearchOrder';
import Username from './Username';
import { Link } from 'react-router-dom';

export default function Header() {
  const { isDark, toggleDarkMode } = useDarkMode();

  return (
    <header className="sticky top-0 z-[100] border-b border-yellow-500 bg-yellow-400 dark:bg-stone-900 px-4 py-3 shadow-lg backdrop-blur-md sm:px-8 sm:py-4 transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Logo & Brand */}
        <Link to="/" className="group flex items-center gap-3 transition-transform active:scale-95">
          <div className="relative shrink-0">
             <div className="absolute -inset-2 rounded-full bg-red-600 opacity-20 blur-lg group-hover:opacity-40 transition-opacity"></div>
             <img src="/logo.png" alt="Pizza Co." className="relative h-16 w-16 rounded-full border-2 border-white/40 shadow-xl sm:h-20 sm:w-20" />
          </div>
          <h1 className="font-bebas whitespace-nowrap text-xl tracking-[0.15em] text-stone-900 dark:text-stone-100 sm:text-2xl md:text-3xl transition-colors">
            PIZZA <span className="text-red-600">CO.</span>
          </h1>
        </Link>

        {/* Search - Integrated & Minimal */}
        <div className="hidden flex-1 justify-center md:flex">
          <SearchOrder />
        </div>

        {/* User & Actions */}
        <div className="flex items-center gap-2 sm:gap-6">
           {/* Search Icon for Mobile */}
           <div className="md:hidden">
              <SearchOrder isMobile />
           </div>
           
           <div className="flex items-center gap-3">
              <Username />
              
              {/* Dark Mode Toggle - Now well placed on the right */}
              <button 
                onClick={toggleDarkMode}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-900/10 text-lg transition-all hover:bg-stone-900/20 active:scale-90 dark:bg-white/10 dark:hover:bg-white/20 sm:h-10 sm:w-10 sm:text-xl"
                title={isDark ? "Passer au mode jour" : "Passer au mode sombre"}
              >
                {isDark ? '☀️' : '🌙'}
              </button>
           </div>
        </div>
      </div>
    </header>
  );
}
