import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';

import Button from './Button';

function Home() {
  const username = useSelector((state) => state.user.username);
  
  return (
    <div className="relative flex w-full flex-col overflow-hidden px-4 pt-2 pb-20 md:px-12 md:pt-4 lg:px-24 transition-colors duration-300" style={{ backgroundColor: 'var(--bg-color)' }}>
      {/* 🎨 DESIGNER BACKGROUND SYSTEM - Deep Blur & Layered Orbs */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* Glowing Orbs */}
        <div className="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-yellow-400/10 blur-[120px] animate-pulse"></div>
        <div className="absolute top-[20%] right-[5%] h-[400px] w-[400px] rounded-full bg-red-500/10 blur-[150px]" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 left-[20%] h-[600px] w-[600px] rounded-full bg-orange-400/5 blur-[180px]"></div>
        
        {/* Large Decorative Text - Watermark style */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] dark:opacity-[0.05] select-none">
           <h2 className="font-bebas text-[20rem] md:text-[30rem] lg:text-[40rem] leading-none tracking-tighter text-stone-900 dark:text-stone-100 border-none">
              PIZZA
           </h2>
        </div>

        {/* Floating Blurry Elements (Depth of Field) */}
        <div className="animate-float absolute top-1/4 left-10 h-32 w-32 bg-red-600/10 blur-3xl"></div>
        <div className="animate-float absolute bottom-1/4 right-20 h-48 w-48 bg-yellow-500/10 blur-[80px]" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* 🏆 HERO SECTION - Moved higher up */}
      <div className="z-10 flex min-h-[calc(100vh-120px)] flex-col items-center justify-start gap-12 pt-2 lg:flex-row lg:gap-20">
        
        {/* 🖊️ LEFT SIDE: Narrative / Brand Story */}
        <div className="flex flex-col items-center text-center lg:flex-1 lg:items-start lg:text-left">
          <div className="mb-3 flex items-center gap-2">
             <div className="h-px w-8 bg-yellow-600"></div>
             <span className="font-satisfy text-xl text-yellow-600 md:text-2xl">
                Tradition & Passion
             </span>
          </div>
          
          <h1 className="font-bebas mb-4 text-4xl font-black leading-none text-stone-900 dark:text-stone-50 md:text-6xl lg:text-7xl transition-colors duration-300">
            L'EXCELLENCE <span className="text-red-600 ml-3">À CHAQUE PART</span>
          </h1>
          
          <p className="mb-8 max-w-md text-sm font-medium leading-relaxed text-stone-500 md:text-lg">
             Oubliez tout ce que vous savez. Farine bio, levain de 3 jours 
             et cuisson brute au feu de bois. Une expérience sensorielle unique, 
             directement de notre four à votre porte.
          </p>

          {/* Special CTA button if already logged in */}
          {username && (
             <div className="w-full max-w-sm">
                <Button
                  type="primary"
                  to="/menu"
                  className="animate-bounce-in group flex w-full items-center justify-center gap-3 py-5 text-xl font-black tracking-widest shadow-2xl transition-all hover:scale-[1.02]"
                >
                  VOIR LA CARTE 🍕
                  <span className="transition-transform group-hover:translate-x-2">→</span>
                </Button>
                <p className="font-satisfy mt-4 text-center text-lg text-stone-400 dark:text-stone-300 lg:text-left">
                  Ravi de vous revoir, <span className="text-yellow-600 dark:text-yellow-400 font-bold">{username}</span>
                </p>
             </div>
          )}
        </div>

        {/* 📝 RIGHT SIDE: Welcome & Form (Replaces the big Pizza image) */}
        {!username && (
          <div className="relative flex flex-col items-center justify-center lg:flex-1">
             <div className="relative w-full max-w-lg lg:animate-float">
                {/* Visual accents around the form */}
                <img src="/basil.png" alt="" className="animate-float absolute -top-10 -left-6 w-20 rotate-12 opacity-40" />
                <img src="/tomato.png" alt="" className="animate-float absolute -bottom-10 -right-4 w-20 -rotate-12 opacity-40" style={{ animationDelay: '1.5s' }} />
                
                {/* THE WELCOME BOX */}
                <div className="rounded-[2.5rem] border border-stone-200/40 dark:border-stone-800 bg-white/98 dark:bg-stone-900/98 px-4 py-8 shadow-[0_30px_70px_rgba(0,0,0,0.12)] dark:shadow-[0_30px_70px_rgba(0,0,0,0.4)] backdrop-blur-sm md:p-12 transition-colors duration-300">
                   <div className="mb-10 text-center">
                      <h2 className="relative z-20 font-bebas text-3xl font-black leading-tight text-stone-900 dark:text-stone-100 px-10 tracking-normal sm:text-4xl md:text-5xl">
                         BIENVENUE CHEZ <span className="text-red-600">PIZZA CO.</span>
                      </h2>
                      <div className="mx-auto mt-4 h-1 w-16 bg-yellow-500 rounded-full"></div>
                       <p className="font-satisfy mt-3 text-lg text-stone-500 dark:text-stone-300 transition-colors">L'excellence à chaque part</p>
                   </div>

                   <CreateUser />
                                      <p className="font-satisfy mt-8 text-center text-stone-500 dark:text-stone-400 transition-colors italic">
                       "Préparez vos papilles, ça va être grandiose."
                    </p>
                </div>

                {/* Decorative Pizza - Moved further right to avoid clipping title */}
                <div className="absolute -top-12 -right-10 flex h-20 w-20 rotate-12 items-center justify-center rounded-full bg-white p-1.5 shadow-2xl sm:h-32 sm:w-32 lg:-right-12 lg:-top-12">
                   <img src="/hero-pizza.png" alt="" className="h-full w-full rounded-full object-cover" />
                </div>
             </div>
          </div>
        )}
        
        {/* If user is logged in, we keep the pizza on the right but better centered */}
        {username && (
           <div className="relative flex items-center justify-center lg:flex-1 lg:justify-end">
              <div className="animate-float relative">
                <div className="absolute -inset-10 rounded-full bg-orange-400/10 blur-[90px]"></div>
                <img
                  src="/hero-pizza.png"
                  alt="Signature Pizza"
                  className="relative h-80 w-80 rotate-2 rounded-full border-[10px] border-white dark:border-stone-800 object-cover shadow-2xl md:h-[420px] md:w-[420px] lg:h-[500px] lg:w-[500px] transition-colors"
                />
                <img src="/basil.png" alt="" className="animate-float absolute -bottom-8 -left-8 w-24 rotate-45 opacity-60" />
              </div>
           </div>
        )}
      </div>

      {/* 🥖 THE STORY SECTION - Narrative Footer */}
      <div className="mt-24 grid grid-cols-1 gap-12 border-t border-stone-200 dark:border-stone-800 pt-16 md:mt-40 md:grid-cols-2 lg:mt-56 transition-colors duration-300">
         <div className="flex flex-col gap-4">
            <h2 className="font-bebas text-4xl text-stone-800 dark:text-stone-100 md:text-6xl">L'ÉTHIQUE <br/><span className="text-stone-300 dark:text-stone-600">DU GOÛT</span></h2>
            <p className="font-satisfy text-xl text-yellow-600">"Pas de raccourcis, juste du plaisir."</p>
         </div>
         <div className="flex flex-col justify-center gap-6">
            <p className="text-sm italic leading-relaxed text-stone-500 md:text-base">
               Chez Pizza Co., chaque commande est un engagement. Nos producteurs sont locaux, 
               nos maraîchers sont passionnés, et notre four ne s'éteint jamais. 
               C'est au Sénégal que l'on réinvente la tradition italienne, un client à la fois.
            </p>
            <div className="flex items-center gap-4">
               <span className="font-bold text-stone-800 uppercase tracking-widest text-xs">Dakar 2026</span>
               <div className="h-0.5 w-12 bg-red-500"></div>
            </div>
         </div>
      </div>
    </div>
  );
}

export default Home;
