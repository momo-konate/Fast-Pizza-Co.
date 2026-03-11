import { useFetcher, useLoaderData } from 'react-router-dom';
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from '../../utils/helpers';
import { useEffect } from 'react';
import OrderItem from './OrderItem';
import UpdateOrder from './UpdateOrder';

function Order() {
  const order = useLoaderData();
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);
  const fetcher = useFetcher();
  useEffect(() => {
    // 1. On vérifie si on n'est pas déjà en train de charger
    // 2. On vérifie si les données n'existent pas encore
    if (fetcher.state === 'idle' && !fetcher.data) {
      fetcher.load('/menu'); // Appelle la route /menu (son loader)
    }
  }, [fetcher]);
  return (
    <div className="relative mx-auto min-h-screen max-w-3xl px-4 py-12 md:py-20">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 h-64 w-64 rounded-full bg-green-500/5 blur-3xl"></div>

      {/* Success Header */}
      <div className="relative z-10 mb-12 flex flex-col items-center text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600 shadow-xl shadow-green-500/10">
          ✓
        </div>
        <h2 className="font-bebas text-5xl font-black tracking-tight text-stone-900 dark:text-stone-100 uppercase md:text-6xl transition-colors">
          COMMANDE <span className="font-black text-red-600">CONFIRMÉE</span>
        </h2>
        <div className="mt-4 flex flex-col items-center gap-2">
          <p className="font-satisfy text-xl text-stone-400">
            Merci pour votre confiance ! Votre numéro est le :
          </p>
          <div className="inline-block rotate-[-1deg] rounded-2xl bg-stone-900 px-6 py-2 shadow-xl shadow-stone-900/20 transition-transform hover:rotate-0">
            <span className="font-bebas text-3xl font-bold tracking-[0.2em] text-yellow-400 md:text-4xl">
              {id}
            </span>
          </div>
          <p className="mt-3 text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">
            GARDER CE CODE POUR RETROUVER VOTRE COMMANDE 🔍
          </p>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        {/* Main Status & Details */}
        <div className="space-y-8">
          {/* Live Status Card */}
          <div className="overflow-hidden rounded-[2.5rem] border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/90 p-8 shadow-2xl transition-colors">
            <div className="mb-8 flex items-center justify-between border-b border-stone-100 dark:border-stone-700 pb-6">
              <div>
                <p className="text-[10px] font-black tracking-[0.2em] text-stone-400 dark:text-stone-500 uppercase">
                  Statut actuel
                </p>
                <h3 className="font-bebas text-3xl font-bold text-stone-800 dark:text-stone-100 transition-colors">
                  {status === 'preparing'
                    ? 'EN PRÉPARATION 👨‍🍳'
                    : status === 'delivering'
                      ? 'EN ROUTE 🛵'
                      : 'REÇUE ✅'}
                </h3>
              </div>
              {priority && (
                <span className="animate-pulse rounded-full bg-red-600 px-4 py-2 text-[10px] font-black tracking-widest text-white uppercase shadow-lg shadow-red-500/20">
                  Prioritaire
                </span>
              )}
            </div>

            {/* Countdown / Delivery Info */}
            <div className="flex flex-col items-center justify-center rounded-[2rem] bg-stone-50 dark:bg-stone-800/50 py-10 text-center transition-colors">
              <span className="font-bebas text-6xl font-black text-stone-900 dark:text-stone-100 md:text-8xl transition-colors">
                {deliveryIn > 0 ? deliveryIn : 'LIVE'}
              </span>
              <p className="font-satisfy mt-1 text-xl text-stone-400">
                {deliveryIn > 0
                  ? "minutes restantes avant d'être servi"
                  : 'Votre pizza est arrivée !'}
              </p>
              <p className="mt-4 text-[10px] font-bold tracking-widest text-stone-300 uppercase">
                Arrivée estimée : {formatDate(estimatedDelivery)}
              </p>
            </div>
          </div>

          {/* Order Items */}
          <div className="space-y-4">
            <h3 className="font-bebas pl-4 text-xl tracking-widest text-stone-400 uppercase">
              DÉTAILS DU PANIER
            </h3>
            <ul className="divide-y divide-stone-100 dark:divide-stone-800 rounded-[2.5rem] border border-stone-200 dark:border-stone-800 bg-white/50 dark:bg-stone-900/40 px-8 backdrop-blur-sm transition-colors">
              {order.cart.map((item) => (
                <OrderItem
                  item={item}
                  key={item.pizzaId}
                  // On vérifie si le menu est en cours de chargement
                  isLoadingIngredients={fetcher.state === 'loading'}
                  // On cherche la pizza correspondante dans le menu pour extraire ses ingrédients
                  ingredients={
                    fetcher.data?.find((el) => el.id === item.pizzaId)
                      ?.ingredients ?? []
                  }
                />
              ))}
            </ul>
          </div>
        </div>

        {/* Financial Recap Sidebar */}
        <div className="sticky top-24 self-start">
          <div className="rounded-[2.5rem] bg-stone-900 p-8 text-white shadow-2xl">
            <h3 className="font-bebas mb-8 border-b border-white/10 pb-4 text-2xl font-bold tracking-widest">
              REÇU FISCAL
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-stone-400">
                <span>Menu Pizza</span>
                <span className="font-mono">{formatCurrency(orderPrice)}</span>
              </div>
              {priority && (
                <div className="flex justify-between text-yellow-500">
                  <span>Option Priorité (+20%)</span>
                  <span className="font-mono">
                    {formatCurrency(priorityPrice)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-stone-400">
                <span>Service Livraison</span>
                <span className="font-bold text-green-500 uppercase">
                  Gratuit
                </span>
              </div>

              <div className="mt-8 border-t border-white/20 pt-6">
                <div className="flex flex-col gap-1">
                  <span className="font-bebas text-lg text-stone-400">
                    TOTAL À PAYER
                  </span>
                  <span className="font-bebas text-5xl font-black text-red-500">
                    {formatCurrency(orderPrice + priorityPrice)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center gap-4 text-center opacity-50">
              <img src="/logo.png" alt="" className="h-8 w-8 grayscale" />
              <p className="text-[8px] font-bold tracking-[0.2em] uppercase">
                Paiement à réception • Merci de préparer la monnaie
              </p>
            </div>
          </div>
        </div>
      </div>
      {!priority && <UpdateOrder order={order} />}
    </div>
  );
}

export default Order;
