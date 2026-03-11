import Button from '../../ui/Button';

function EmptyCart() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-yellow-400/5 blur-[100px]"></div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="relative">
           <span className="text-[10rem] leading-none opacity-20 grayscale">🍕</span>
           <span className="font-satisfy absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-2xl font-bold text-stone-300">
              Oops ! C'est un peu vide ici...
           </span>
        </div>

        <h2 className="font-bebas text-4xl font-black tracking-tight text-stone-800 dark:text-stone-100 md:text-6xl transition-colors">
           VOTRE <span className="text-red-600">PANIER</span> <br/> EST VIDE
        </h2>
        
        <p className="max-w-xs text-sm font-medium leading-relaxed text-stone-400 md:text-base">
           Ne laissez pas votre estomac gronder. Nos pizzas artisanales n'attendent que vous.
        </p>

        <Button to="/menu" type="primary" className="mt-4 px-8 py-4 text-lg font-black tracking-widest shadow-xl">
           DÉCOUVRIR LE MENU →
        </Button>
      </div>

      {/* Decorative floating ingredients */}
      <img src="/basil.png" alt="" className="animate-float absolute top-[20%] left-[10%] w-16 rotate-45 opacity-20" />
      <img src="/tomato.png" alt="" className="animate-float absolute bottom-[20%] right-[10%] w-20 -rotate-12 opacity-20" />
    </div>
  );
}

export default EmptyCart;
