import { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowNotification(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {showNotification && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 0.5,
              repeat: isOnline ? 0 : Infinity,
              repeatType: "reverse",
            }}
            className={`px-6 py-4 rounded-xl shadow-2xl backdrop-blur-lg border-2 flex items-center gap-3 ${
              isOnline
                ? 'bg-green-500/20 border-green-500 text-green-300'
                : 'bg-red-500/20 border-red-500 text-red-300'
            }`}
          >
            <motion.div
              animate={!isOnline ? { rotate: [0, -10, 10, -10, 0] } : {}}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              {isOnline ? (
                <Wifi className="text-green-400" size={24} />
              ) : (
                <WifiOff className="text-red-400" size={24} />
              )}
            </motion.div>
            <div>
              <p className={isOnline ? 'text-green-200' : 'text-red-200'}>
                {isOnline ? '✅ Back Online!' : '⚠️ Network Issue!'}
              </p>
              <p className="text-sm opacity-80">
                {isOnline ? 'Connection restored' : 'Please check your connection'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
