import { Link } from 'react-router-dom';
import LinkButton from '../../ui/LinkButton';
import Button from '../../ui/Button';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, getCartItems, getTotalCartPrice } from './CartSlice';
import EmptyCart from './EmptyCart';
import { formatCurrency } from '../../utils/helpers';


function Cart() {
  const dispatch = useDispatch();
  const username = useSelector((state) => state.user.username);
  const cart = useSelector(getCartItems);
  const totalPrice = useSelector(getTotalCartPrice);

  const handleClearCart = () => {
    if (window.confirm('Voulez-vous vraiment vider votre panier ?')) {
      dispatch(clearCart());
    }
  };

  if (cart.length === 0) return <EmptyCart />;

  return (
    <div className="relative mx-auto min-h-screen max-w-7xl px-4 py-8 md:py-16">
      {/* Background decoration */}
      <div className="absolute top-20 -left-10 h-64 w-64 rounded-full bg-yellow-400/5 blur-3xl"></div>

      <div className="relative z-10 grid grid-cols-1 gap-12 md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_380px]">
        {/* Left Column: Header + Items */}
        <div className="flex flex-col">
          {/* Header */}
          <div className="relative z-10 mb-10 flex flex-col items-start gap-4">
            <Link to="/menu" className="group flex items-center gap-2 text-stone-400 transition-all hover:text-stone-800">
               <span className="text-xl transition-transform group-hover:-translate-x-1">&larr;</span>
               <span className="font-bebas text-sm tracking-widest uppercase">Continuer mes achats</span>
            </Link>
            <h2 className="font-bebas text-4xl font-black tracking-tight text-stone-900 dark:text-stone-100 md:text-6xl transition-colors">
              MON <span className="text-red-600">PANIER</span>
            </h2>
            <p className="font-satisfy text-xl text-stone-400 dark:text-stone-500 transition-colors">
               Une sélection préparée pour <span className="text-yellow-600 dark:text-yellow-400 font-bold">{username}</span>
            </p>
          </div>

          {/* Cart Items List */}
          <div className="flex flex-col gap-6">
            <ul className="divide-y divide-stone-200 dark:divide-stone-800 border-b border-t border-stone-200 dark:border-stone-800 transition-colors">
              {cart.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
            
            <button
              onClick={handleClearCart}
              className="self-start text-xs font-bold uppercase tracking-widest text-stone-400 transition-all hover:text-red-500"
            >
              🗑 Vider mon panier
            </button>
          </div>
        </div>

        {/* Right Column: Order Summary Sidebar */}
        <div className="sticky top-10 self-start md:top-16">
           <div className="rounded-[2.5rem] bg-stone-900 p-8 text-white shadow-2xl">
              <h3 className="font-bebas mb-8 text-2xl font-bold tracking-widest border-b border-white/10 pb-4">RÉSUMÉ</h3>
              
              <div className="space-y-4 pb-8 text-sm md:text-base border-b border-white/10">
                 <div className="flex justify-between text-stone-400">
                    <span>Sous-total</span>
                    <span className="font-mono">{formatCurrency(totalPrice)}</span>
                 </div>
                 <div className="flex justify-between text-stone-400">
                    <span>Livraison</span>
                    <span className="text-green-500 font-bold uppercase tracking-widest text-[10px]">OFFERTE</span>
                 </div>
              </div>

              <div className="mt-8">
                 <div className="flex flex-col gap-1">
                    <span className="font-bebas text-lg text-stone-400 tracking-wider text-xs md:text-sm">TOTAL À RÉGLER</span>
                    <span className="font-bebas text-5xl font-black text-red-500 leading-none">
                       {formatCurrency(totalPrice)}
                    </span>
                 </div>
                 
                 {/* 🛡️ TRUST BADGE: Payment on Delivery */}
                 <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/5 p-4 border border-white/10 transition-all hover:bg-white/10">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-2xl shadow-lg shadow-yellow-400/20">
                       🤝
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-[0.15em] text-stone-200">
                          Paiement à réception
                       </p>
                       <p className="text-[8px] font-bold uppercase tracking-widest text-yellow-500">
                          Dakar & Alentours
                       </p>
                    </div>
                 </div>

                 <Button to="/order/new" type="primary" className="mt-6 w-full py-4 text-xl font-black tracking-widest shadow-xl shadow-red-500/20">
                    COMMANDER →
                 </Button>
              </div>
           </div>
           
           {/* Decorative floating leaf */}
           <img src="/basil.png" alt="" className="animate-float absolute -bottom-10 -right-6 w-20 rotate-12 opacity-30" />
        </div>
      </div>
    </div>
  );
}

export default Cart;
