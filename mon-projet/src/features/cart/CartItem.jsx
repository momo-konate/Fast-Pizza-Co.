import Button from '../../ui/Button';
import { formatCurrency } from '../../utils/helpers';

import DeleteButton from './DeleteButton';
import UpdateItemsQuantity from './UpdateItemsQuantity';

function CartItem({ item }) {
  const { id, name, quantity, totalPrice } = item;

  return (
    <li className="flex items-center justify-between py-6">
      <div className="flex flex-col gap-1">
        <p className="font-bebas text-xl font-bold tracking-wide text-stone-800 dark:text-stone-100 transition-colors">
          <span className="mr-2 text-red-600 opacity-80">{quantity}&times;</span>
          {name}
        </p>
        <span className="font-satisfy text-sm text-stone-400">Recette authentique</span>
      </div>

      <div className="flex items-center gap-6 md:gap-12">
        <p className="hidden text-lg font-black text-stone-900 dark:text-stone-100 md:block transition-colors">
          {formatCurrency(totalPrice)}
        </p>
        <div className="flex items-center gap-3">
           <UpdateItemsQuantity itemId={id} currentQuantity={quantity} />
           <DeleteButton itemId={id} />
        </div>
      </div>
    </li>
  );
}

export default CartItem;
