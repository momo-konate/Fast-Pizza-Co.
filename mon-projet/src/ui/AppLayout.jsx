import { Outlet, useNavigation, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import CartOverview from '../features/cart/CartOverview';
import Loader from './Loader';

export default function AppLayout() {
  const navigate = useNavigation();
  const location = useLocation();
  const isLoading = navigate.state === 'loading';

  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto] transition-colors duration-300" style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}>
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--bg-color)',
            color: 'var(--text-color)',
            border: '1px solid var(--grid-color)',
            borderRadius: '1rem',
            fontFamily: 'Bebas Neue',
            letterSpacing: '0.05em',
          },
          success: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      {isLoading && <Loader />}
      <Header />
      
      <div className="overflow-y-auto no-scrollbar">
        <main className="mx-auto max-w-6xl px-4 md:px-6">
          <AnimatePresence mode="wait">
            <Motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </Motion.div>
          </AnimatePresence>
        </main>
      </div>
      
      <CartOverview />
    </div>
  );
}
