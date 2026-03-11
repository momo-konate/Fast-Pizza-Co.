import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  disabled,
  children,
  to,
  type,
  onClick,
  className: customClassName,
}) {
  const base =
    'inline-block font-bebas tracking-[0.15em] uppercase transition-all duration-300 disabled:cursor-not-allowed active:scale-95';
    
  const styles = {
    primary: `${base} rounded-full bg-red-600 px-6 py-3.5 text-lg font-black text-white shadow-xl shadow-red-500/20 hover:bg-red-700 hover:shadow-red-500/40`,
    small: `${base} rounded-xl bg-stone-900 px-4 py-2.5 text-xs text-white shadow-lg hover:bg-stone-800`,
    round: `aspect-square h-10 w-10 p-0 text-xl font-black flex items-center justify-center rounded-full bg-stone-900 text-white hover:bg-red-600 transition-all shadow-md focus:outline-none disabled:opacity-40`,
    secondary:
      `${base} rounded-full border-2 border-stone-200 bg-transparent px-6 py-3 text-stone-400 hover:border-stone-800 hover:text-stone-800`,
  };
  const className = `${styles[type] || base} ${customClassName || ''}`;
  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button className={className} disabled={disabled} onClick={onClick}>
        {children}
      </button>
    );
  }

  return (
    <button className={className} disabled={disabled}>
      {children}
    </button>
  );
}
