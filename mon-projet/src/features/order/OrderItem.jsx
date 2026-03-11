import { formatCurrency } from '../../utils/helpers';

function OrderItem({ item, isLoadingIngredients, ingredients }) {
  const { quantity, name, totalPrice } = item;

  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-bold dark:text-stone-100 transition-colors">
            <span>{quantity}&times;</span> {name}
          </p>

          <p className="text-sm text-stone-500 dark:text-stone-300 capitalize italic transition-colors">
            {isLoadingIngredients ? 'Chargement...' : ingredients?.join(', ')}
          </p>
        </div>

        <p className="font-bold dark:text-stone-100 transition-colors">{formatCurrency(totalPrice)}</p>
      </div>
    </li>
  );
}
export default OrderItem;
