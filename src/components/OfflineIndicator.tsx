import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, WifiOff } from "lucide-react";

const OfflineIndicator = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="fixed top-20 left-0 right-0 z-40"
        >
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <WifiOff className="w-5 h-5 text-yellow-600 animate-pulse" />
                <span className="text-sm font-semibold text-yellow-800">
                  You're offline - browsing cached content
                </span>
              </div>
              <span className="text-xs text-yellow-700">Some features may be limited</span>
            </div>
          </div>
        </motion.div>
      )}
      {isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="fixed top-20 left-0 right-0 z-40"
        >
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 2 }}
              className="flex items-center justify-center gap-3 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/30"
            >
              <Wifi className="w-4 h-4 text-green-600" />
              <span className="text-xs font-semibold text-green-700">Connected</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OfflineIndicator;
