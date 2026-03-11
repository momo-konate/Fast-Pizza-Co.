import { useRouteError, useNavigate } from 'react-router-dom';
import Button from './Button';

function NotFound() {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-4 text-center">
      <div className="relative mb-8">
         <div className="absolute -inset-4 rounded-full bg-red-500/10 blur-2xl"></div>
         <span className="relative text-8xl md:text-9xl">🍕</span>
         <div className="absolute -bottom-2 -right-2 text-4xl">🌫️</div>
      </div>
      
      <h1 className="font-bebas text-5xl font-black tracking-tighter text-stone-900 md:text-7xl">
        OH <span className="text-red-600">NON...</span>
      </h1>
      
      <p className="font-satisfy mt-4 text-xl text-stone-400">
        On dirait que cette pizza a trop cuit. <br/>
        <span className="text-stone-300 italic opacity-60">({error?.data || error.message})</span>
      </p>

      <div className="mt-12 flex gap-4">
         <Button type="secondary" onClick={() => navigate(-1)}>
            &larr; Aller en arrière
         </Button>
         <Button type="primary" to="/">
            Page d'accueil
         </Button>
      </div>
    </div>
  );
}

export default NotFound;
