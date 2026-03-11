import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchOrder({ isMobile }) {
  const [searchTerm, setSearchTerm] = useState('');
  const Navigation = useNavigate();

  function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!searchTerm) return;
    Navigation(`/order/${searchTerm}`);
    setSearchTerm('');
  }

  return (
    <form onSubmit={handleSubmit} className="relative group max-w-xs w-full lg:max-w-md transition-all duration-300">
       <div className={`relative flex items-center ${isMobile ? 'scale-90 origin-right' : ''}`}>
          <div className="absolute left-4 z-10 flex items-center justify-center transition-transform group-focus-within:scale-110">
             <svg 
                className="h-4 w-4 text-stone-500 group-focus-within:text-red-600 transition-colors" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
             >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
             </svg>
          </div>
          <input
            className="w-full rounded-full border border-stone-900/10 bg-white/30 py-2.5 pl-12 pr-12 text-sm font-medium text-stone-900 transition-all placeholder:text-stone-500/70 focus:bg-white/60 focus:ring-8 focus:ring-red-500/10 focus:outline-none shadow-inner"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isMobile ? "Suivi..." : "Code de commande (Ex: IKZCX5)..."}
          />
          <button 
            type="submit"
            className="absolute right-1.5 h-8 w-8 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg transition-all hover:bg-red-700 active:scale-90"
          >
             <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
             </svg>
          </button>
       </div>
    </form>
  );
}

export default SearchOrder;
