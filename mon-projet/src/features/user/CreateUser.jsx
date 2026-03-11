import { useState } from 'react';
import Button from '../../ui/Button';
import { useDispatch } from 'react-redux';
import { updateUser } from './userSlice';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (username === '') return;
    dispatch(updateUser({ username, address: '', phone: '', position: {} }));
    navigate('/menu');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col items-center gap-3 md:gap-4"
    >


      <div className="flex w-full flex-col items-center gap-2">
        <p className="text-sm font-semibold text-stone-700 dark:text-stone-300 md:text-base transition-colors">
          Prêt pour la meilleure expérience ? Dites-nous votre nom ! 👇
        </p>
        <div className="group relative w-full max-w-sm">
          <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 opacity-20 blur transition duration-300 group-focus-within:opacity-50"></div>
          <input
            type="text"
            placeholder="Écrivez votre nom complet ici..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="relative w-full rounded-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 px-6 py-2.5 text-center text-base font-bold text-stone-800 dark:text-stone-100 shadow-lg transition-all outline-none placeholder:font-medium placeholder:text-stone-500 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 dark:focus:ring-red-900/40 md:px-8 md:py-3.5 md:text-lg"
          />
        </div>
      </div>

      {username !== '' && (
        <div className="animate-bounce-in mt-2 flex w-full justify-center">
          <button
            type="submit"
            className="group relative flex w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-red-600 to-red-500 py-4 font-bebas text-xl font-black tracking-[0.2em] text-white shadow-[0_20px_50px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_25px_60px_rgba(220,38,38,0.5)] active:scale-95"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></div>
            
            <span className="relative z-10">C'EST PARTI, JE COMMANDE ! 🔥</span>
          </button>
        </div>
      )}
    </form>
  );
}

export default CreateUser;
