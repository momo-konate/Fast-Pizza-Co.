import React from 'react';
import { useSelector } from 'react-redux';

export default function Username() {
  const username = useSelector((state) => state.user.username);
  if (!username) return null;
  return (
     <div className="flex flex-col items-end leading-none transition-colors duration-300">
        <span className="font-satisfy text-[10px] text-stone-600/60 dark:text-stone-400 lowercase whitespace-nowrap">Bienvenue,</span>
        <span className="font-bebas text-sm tracking-widest text-stone-900 dark:text-stone-100 md:text-base">
           {username}
        </span>
     </div>
  );
}
