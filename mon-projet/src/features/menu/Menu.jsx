/* eslint-disable react-refresh/only-export-components */
import { useLoaderData } from 'react-router-dom';
import { getMenu } from '../../services/apiRestaurant';
import MenuItem from './MenuItem';

function Menu() {
  const menu = useLoaderData();

  return (
    <div className="relative mx-auto max-w-7xl px-4 py-8 md:py-16">
      {/* Background decoration */}
      <div className="absolute top-40 -left-20 h-96 w-96 rounded-full bg-red-500/5 blur-[120px]"></div>
      
      {/* Header Section */}
      <div className="relative z-10 mb-12 flex flex-col items-center text-center">
        <span className="font-satisfy text-xl text-yellow-600 md:text-2xl">Découvrez nos saveurs</span>
        <h2 className="font-bebas mt-2 text-5xl font-black tracking-tight text-stone-900 dark:text-stone-100 md:text-7xl transition-colors duration-300">
          LA <span className="text-red-600">CARTE</span>
        </h2>
        <div className="mt-4 h-1 w-20 rounded-full bg-red-600"></div>
        <p className="mt-6 max-w-2xl text-stone-500 dark:text-stone-400 leading-relaxed transition-colors duration-300">
          Chaque pizza est préparée à la commande avec des ingrédients frais, une farine bio moulue à la pierre et une fermentation lente de 48 heures.
        </p>
      </div>

      {/* Menu Grid */}
      <ul className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {menu.map((pizza) => (
          <MenuItem key={pizza.id} pizza={pizza} />
        ))}
      </ul>

      {/* Footer Decoration */}
      <div className="mt-20 flex flex-col items-center gap-4 text-center opacity-30">
        <img src="/logo.png" alt="" className="h-12 w-12 grayscale" />
        <p className="font-bebas text-sm tracking-widest text-stone-400 uppercase">Artisans Pizzaiolos depuis 1994</p>
      </div>
    </div>
  );
}

export async function loader() {
  // Ici, on pourrait faire un fetch pour récupérer le menu depuis une API
  const menu = await getMenu();

  // Et ensuite retourner le menu pour qu'il soit disponible dans le composant Menu via useLoaderData()
  return menu; // Placeholder, à remplacer par les données réelles du menu
}

export default Menu;
