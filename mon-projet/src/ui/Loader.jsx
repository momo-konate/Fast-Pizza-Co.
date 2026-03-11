export default function Loader() {
  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-stone-900/40 backdrop-blur-md">
      <div className="loader"></div>
      <p className="font-bebas mt-4 text-xl tracking-[0.3em] text-white animate-pulse">
         CUISSON EN COURS...
      </p>
    </div>
  );
}
