import { toast } from 'react-hot-toast';
import { formatCurrency } from '../../utils/helpers';
import Button from '../../ui/Button';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, getCurrentQuantity } from '../cart/CartSlice';
import DeleteButton from '../cart/DeleteButton';
import UpdateItemsQuantity from '../cart/UpdateItemsQuantity';

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch = useDispatch();
  const currentQuantity = useSelector(getCurrentQuantity(id));
  const handleAddToCart = () => {
    const newItem = {
      id: id,
      name: name,
      unitPrice: unitPrice,
      quantity: 1,
    };
    dispatch(addItem(newItem));
    toast.success(`${name} ajoutée au panier ! 🍕`);
  };

  return (
    <li
      id={`pizza-${id}`}
      className={`group relative flex flex-col overflow-hidden rounded-[2.5rem] border border-stone-200/50 bg-white/80 p-5 shadow-sm transition-all hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-stone-200/50 backdrop-blur-sm dark:border-stone-800 dark:bg-stone-900/90 ${soldOut ? 'opacity-60 saturate-50' : ''}`}
    >
      {/* Pizza Image Section */}
      <div className="relative mb-5 flex h-48 w-full items-center justify-center overflow-hidden rounded-[2rem] bg-stone-100 dark:bg-stone-800 md:h-56">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {soldOut && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
             <span className="font-bebas text-2xl font-black tracking-widest text-white rotate-[-10deg] border-2 border-white/50 px-4 py-1">ÉPUISÉ</span>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="font-bebas text-2xl font-bold tracking-wider text-stone-800 dark:text-stone-100 md:text-3xl transition-colors">
            {name}
          </h3>
          <span className="font-bebas text-xl font-bold text-red-600">
             {formatCurrency(unitPrice)}
          </span>
        </div>

        <p className="font-satisfy text-sm leading-relaxed text-stone-500 dark:text-stone-300 line-clamp-2 transition-colors">
          {ingredients.join(', ')}
        </p>

        {/* Footer Actions - ALWAYS AT THE BOTTOM */}
        <div className="mt-auto flex items-center justify-between pt-6">
          {!soldOut && currentQuantity === 0 && (
            <button 
               onClick={handleAddToCart}
               className="flex-1 rounded-2xl bg-stone-900 dark:bg-red-600 py-4 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-red-600 dark:hover:bg-red-700 active:scale-95 shadow-lg shadow-stone-900/10 dark:shadow-red-900/20"
            >
               AJOUTER AU PANIER
            </button>
          )}

          {currentQuantity > 0 && (
            <div className="flex w-full items-center justify-between gap-4">
               <UpdateItemsQuantity itemId={id} currentQuantity={currentQuantity} />
               <DeleteButton itemId={id} />
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
