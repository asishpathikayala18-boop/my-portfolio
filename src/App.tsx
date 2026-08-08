import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MainLayout from './components/MainLayout';
import OpeningAnimation from './components/OpeningAnimation';

export default function App() {
  const [opened, setOpened] = useState(false);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#f4ecd8' }}>
      <AnimatePresence mode="wait">
        {!opened ? (
          <OpeningAnimation key="opening" onComplete={() => setOpened(true)} />
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ width: '100%', height: '100%' }}
          >
            <MainLayout />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
