import { useDispatch } from 'react-redux';
import { removeItem } from './CartSlice';

export default function DeleteButton({ itemId }) {
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(removeItem(itemId))}
      className="flex h-10 items-center justify-center rounded-2xl bg-stone-100 px-4 font-bebas text-sm tracking-widest text-stone-400 transition-all hover:bg-red-50 hover:text-red-500 active:scale-95"
    >
      SUPPRIMER
    </button>
  );
}
