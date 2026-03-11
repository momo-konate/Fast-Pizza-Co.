import React from 'react';
import Button from '../../ui/Button';
import { decreaseQuantity, increaseQuantity } from './CartSlice';
import { useDispatch } from 'react-redux';

export default function UpdateItemsQuantity({ itemId, currentQuantity }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-2 md:gap-3">
      <Button type="round" onClick={() => dispatch(decreaseQuantity(itemId))}>
        <span className="leading-none">−</span>
      </Button>
      <span className="font-bebas text-lg font-bold text-stone-800 md:text-xl">{currentQuantity}</span>
      <Button type="round" onClick={() => dispatch(increaseQuantity(itemId))}>
        <span className="leading-none">+</span>
      </Button>
    </div>
  );
}
