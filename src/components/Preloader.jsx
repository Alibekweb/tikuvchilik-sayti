import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div 
      className="fixed inset-0 z-[9999] flex"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="font-headline-lg text-headline-lg text-on-primary text-center">
          Stitch &amp; Soul <br />
          <span className="text-headline-sm font-label-md tracking-widest text-primary-fixed-dim uppercase mt-4 block">
            Nafis Liboslar Atelyesi
          </span>
        </h1>
      </motion.div>
      <motion.div 
        className="flex-1 bg-primary"
        initial={{ x: 0 }}
        animate={{ x: '-100%' }}
        transition={{ duration: 1, delay: 2, ease: [0.77, 0, 0.175, 1] }}
      />
      <motion.div 
        className="flex-1 bg-primary"
        initial={{ x: 0 }}
        animate={{ x: '100%' }}
        transition={{ duration: 1, delay: 2, ease: [0.77, 0, 0.175, 1] }}
      />
    </motion.div>
  );
}
