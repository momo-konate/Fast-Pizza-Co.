import { Form, useNavigation, useActionData } from 'react-router-dom';
import Button from '../../ui/Button';
import { useDispatch, useSelector } from 'react-redux';
import {
  getCart,
  getTotalCartPrice,
} from '../cart/CartSlice';
import { formatCurrency } from '../../utils/helpers';
import { useState } from 'react';
import { fetchAddress } from '../user/userSlice';


function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const username = useSelector((state) => state.user.username);
  const navigate = useNavigation();
  const isSubmitting = navigate.state === 'submitting';
  const formErrors = useActionData();
  const cart = useSelector(getCart);
  const TotalCartPrice = useSelector(getTotalCartPrice);
  const priorityPrice = withPriority ? TotalCartPrice * 0.2 : 0;
  const totalPrice = TotalCartPrice + priorityPrice;
  const dispatch = useDispatch();
  const { status, address, position, error } = useSelector(
    (state) => state.user
  );
  const isLoadingAddress = status === 'loading';

  if (!cart || cart.length === 0) {
    return (
      <div className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/5 blur-[100px]"></div>
        <div className="relative z-10 flex flex-col items-center gap-6">
          <span className="text-8xl opacity-20 grayscale">🛒</span>
          <h2 className="font-bebas text-4xl font-black text-stone-800 md:text-6xl">
            VOTRE PANIER <br />
            <span className="text-red-500">EST VIDE</span>
          </h2>
          <Button
            type="primary"
            to="/menu"
            className="mt-4 px-8 py-4 text-lg font-black tracking-widest shadow-xl"
          >
            RETOUR AU MENU →
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto min-h-screen w-full overflow-hidden bg-stone-50 dark:bg-stone-950 px-4 pt-4 pb-20 md:px-8 md:pt-6 lg:px-12 lg:pt-8">
      {/* Background decoration */}
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-yellow-400/5 blur-[120px]"></div>
      <div className="absolute top-[40%] -left-20 h-80 w-80 rounded-full bg-red-500/5 blur-[150px]"></div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header - Single Line & Compact */}
        <div className="mb-4 flex flex-col items-center justify-between gap-2 border-b border-stone-100 pb-4 lg:flex-row lg:items-end">
          <h2 className="font-bebas text-3xl leading-none font-black whitespace-nowrap text-stone-900 md:text-4xl lg:text-5xl">
            FINALISER MA <span className="ml-2 text-red-600">COMMANDE</span>
          </h2>
          <p className="font-satisfy text-stone-400 lg:mb-1">
            Presque fini ! On s'occupe du reste.
          </p>
        </div>

        <Form
          method="post"
          className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]"
        >
          {/* LEFT COLUMN: Delivery Details - Compact Padding */}
          <div className="flex flex-col gap-6 rounded-[2rem] border border-stone-200/50 bg-white/80 dark:bg-stone-900/80 dark:border-stone-800 p-6 shadow-xl backdrop-blur-md md:p-8">
            <h3 className="font-bebas text-xl font-bold text-stone-800 dark:text-stone-100">
              1. VOS COORDONNÉES
            </h3>

            <div className="flex flex-col gap-4">
              {/* First Name */}
              <div className="flex flex-col gap-1">
                <label className="font-bebas text-sm tracking-widest text-stone-400 uppercase">
                  Votre Prénom
                </label>
                <input
                  className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 px-4 py-3 text-sm text-stone-800 dark:text-stone-100 transition-all outline-none focus:border-red-400 focus:ring-4 focus:ring-red-100 dark:focus:ring-red-900"
                  type="text"
                  name="customer"
                  placeholder="Écrivez votre nom ici..."
                  required
                  defaultValue={username}
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1">
                <label className="font-bebas text-sm tracking-widest text-stone-400 uppercase">
                  Numéro de téléphone
                </label>
                <input
                  className={`rounded-xl border bg-white dark:bg-stone-800 px-4 py-3 text-sm text-stone-800 dark:text-stone-100 transition-all outline-none focus:ring-4 ${formErrors?.phone ? 'animate-shake border-red-500 focus:ring-red-100 dark:focus:ring-red-900' : 'border-stone-200 dark:border-stone-700 focus:border-red-400 focus:ring-red-100 dark:focus:ring-red-900'}`}
                  type="tel"
                  name="phone"
                  placeholder="Ex: +221 77..."
                  required
                />
                {formErrors?.phone && (
                  <p className="mt-1 text-[10px] font-bold tracking-wider text-red-500 uppercase">
                    ❌ {formErrors.phone}
                  </p>
                )}
              </div>

              {/* Address */}
              <div className="flex flex-col gap-1">
                <label className="font-bebas text-sm tracking-widest text-stone-400 uppercase">
                  Adresse de livraison
                </label>
                {/* On affiche le bouton UNIQUEMENT s'il n'y a pas encore de position GPS */}
                {!position.latitude && !position.longitude && (
                  <Button
                    type="small"
                    disabled={isLoadingAddress}
                    onClick={(e) => {
                      e.preventDefault();
                      dispatch(fetchAddress());
                    }}
                  >
                    {isLoadingAddress ? 'Localisation...' : 'Me localiser'}
                  </Button>
                )}
                <input
                  className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 px-4 py-3 text-sm text-stone-800 dark:text-stone-100 transition-all outline-none focus:border-red-400 focus:ring-4 focus:ring-red-100 dark:focus:ring-red-900"
                  type="text"
                  name="address"
                  placeholder="Votre adresse complète..."
                  required
                  disabled={isLoadingAddress}
                  defaultValue={address}
                />
                {status === 'error' && (
                  <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                    {error}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-orange-50 p-3 text-orange-700">
              <span className="text-xl">📍</span>
              <p className="text-[10px] leading-tight font-semibold">
                Livraison gratuite dans tout Dakar. Nos livreurs sont les plus
                rapides !
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Order Summary & Submit - Compact Padding */}
          <div className="sticky top-6 flex flex-col gap-4 self-start">
            <div className="rounded-[2rem] border border-stone-200 bg-stone-900 p-6 text-white shadow-2xl md:p-8">
              <h3 className="font-bebas mb-4 text-xl font-bold tracking-wider">
                2. RÉSUMÉ
              </h3>

              {/* Mini Cart Preview - Tighter */}
              <ul className="no-scrollbar mb-6 max-h-[120px] space-y-2 overflow-y-auto border-b border-white/10 pb-4">
                {cart.map((item) => (
                  <li
                    key={item.pizzaId}
                    className="flex justify-between text-xs"
                  >
                    <span className="text-stone-400">
                      <span className="font-bold text-white">
                        {item.quantity}x
                      </span>{' '}
                      {item.name}
                    </span>
                    <span className="font-mono">
                      {formatCurrency(item.totalPrice)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* PRIORITÉ ÉCLAIR ⚡ - High-End Designer Toggle */}
              <div className="mb-6">
                <label className="group relative block cursor-pointer">
                  <input
                    type="checkbox"
                    name="priority"
                    id="priority"
                    className="peer sr-only"
                    checked={withPriority}
                    onChange={(e) => setWithPriority(e.target.checked)}
                  />

                  {/* The Card */}
                  <div
                    className={`relative flex items-center justify-between rounded-2xl border-2 p-4 transition-all duration-500 ${
                      withPriority
                        ? 'border-yellow-400 bg-yellow-400/10 shadow-[0_10px_30px_rgba(250,204,21,0.2)]'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    } `}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div
                          className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-2xl transition-all duration-500 ${withPriority ? 'scale-110 rotate-12 bg-yellow-400 shadow-lg' : 'bg-white/10 text-white/40 grayscale'} `}
                        >
                          ⚡
                        </div>
                        {withPriority && (
                          <div className="absolute inset-0 animate-pulse bg-yellow-400 opacity-30 blur-xl"></div>
                        )}
                      </div>

                      <div className="flex flex-col">
                        <span
                          className={`font-bebas text-lg tracking-wider transition-colors ${withPriority ? 'text-yellow-400' : 'text-stone-400'}`}
                        >
                          PRIORITÉ ÉCLAIR
                        </span>
                        <span className="text-[9px] font-black tracking-[0.2em] text-stone-500 uppercase">
                          Livraison en 20-30 min
                        </span>
                      </div>
                    </div>

                    <div
                      className={`rounded-full px-3 py-1 text-[10px] font-black transition-all duration-500 ${withPriority ? 'scale-105 bg-yellow-400 text-stone-900' : 'bg-white/10 text-stone-400'} `}
                    >
                      +20%
                    </div>

                    {/* Shimmer Effect when active */}
                    {withPriority && (
                      <div className="absolute inset-0 overflow-hidden rounded-2xl">
                        <div className="animate-shimmer absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              {/* Totals - Compact */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-stone-400">
                  <span>Sous-total</span>
                  <span className="font-mono">
                    {formatCurrency(TotalCartPrice)}
                  </span>
                </div>
                {withPriority && (
                  <div className="flex justify-between text-yellow-500">
                    <span>Frais priorité</span>
                    <span className="font-mono">
                      +{formatCurrency(priorityPrice)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-white/20 pt-3">
                  <span className="font-bebas text-xl">TOTAL</span>
                  <span className="font-mono text-2xl font-black text-red-500">
                    {formatCurrency(totalPrice)}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8">
                <input
                  type="hidden"
                  name="items"
                  value={JSON.stringify(cart)}
                />
                <Button
                  disabled={isSubmitting}
                  type="primary"
                  className="group w-full py-4 text-lg font-black tracking-[0.2em] shadow-xl shadow-red-500/30"
                >
                  {isSubmitting ? 'ENVOI...' : `COMMANDER →`}
                </Button>
                <p className="mt-3 text-center text-[8px] font-bold tracking-widest text-stone-600 uppercase">
                  Cash à la réception
                </p>
              </div>
            </div>
          </div>
        </Form>

        {/* Decorative floating ingredients - Adjusted opacity/visibility */}
        <img
          src="/basil.png"
          alt=""
          className="animate-float absolute -right-10 -bottom-4 hidden w-20 rotate-45 opacity-20 lg:block"
        />
        <img
          src="/tomato.png"
          alt=""
          className="animate-float absolute top-0 -left-10 hidden w-16 -rotate-12 opacity-20 lg:block"
          style={{ animationDelay: '1.5s' }}
        />
      </div>
    </div>
  );
}

export default CreateOrder;