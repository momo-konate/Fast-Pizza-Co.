import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { getTotalCartItems, getTotalCartPrice } from './CartSlice';
import { formatCurrency } from '../../utils/helpers';

function CartOverview() {
  const location = useLocation();
  const totalItems = useSelector(getTotalCartItems);
  const totalPrice = useSelector(getTotalCartPrice);

  if (totalItems === 0 || location.pathname === '/cart') return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transform px-4">
      <Link
        to="/cart"
        className="group flex items-center gap-6 rounded-full border border-yellow-500 bg-yellow-400 p-2 pl-6 pr-2 shadow-[0_20px_50px_rgba(250,204,21,0.3)] transition-all hover:scale-105 hover:bg-yellow-300"
      >
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="font-bebas text-lg leading-none tracking-widest text-stone-900 md:text-xl">
               {totalItems} <span className="text-red-600">PIZZAS</span>
            </span>
            <span className="font-satisfy text-[10px] text-stone-600 lowercase">dans votre sélection</span>
          </div>

          <div className="h-8 w-[1px] bg-stone-900/10"></div>

          <div className="flex flex-col text-right">
             <span className="font-bebas text-lg leading-none text-red-600 md:text-xl">
                {formatCurrency(totalPrice)}
             </span>
             <span className="text-[8px] font-black uppercase tracking-widest text-stone-500">Total</span>
          </div>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-white shadow-lg transition-transform group-hover:rotate-12">
            <span className="text-xl">🛒</span>
        </div>
      </Link>
    </div>
  );
}

export default CartOverview;
