import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);
  const [expand, setExpand] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((v) => {
        if (v >= 100) {
          clearInterval(timer);

          setTimeout(() => setShowWelcome(true), 300);
          setTimeout(() => setExpand(true), 1200);
          setTimeout(() => onFinish(), 2000);

          return 100;
        }
        return v + 1;
      });
    }, 18);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-[#d7dfdc] flex items-center justify-center overflow-hidden z-50"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{
          opacity: 0,
          filter: "blur(12px)",
          transition: { duration: 0.8, ease: "easeInOut" },
        }}
      >
        <motion.div
          className="bg-black text-green-400 border border-green-400 rounded-full text-xl tracking-[0.25em] shadow-2xl flex items-center justify-center"
          style={{
            minWidth: "240px",
            minHeight: "80px",
          }}
          animate={
            expand
              ? {
                  width: "100vw",
                  height: "100vh",
                  borderRadius: "0px",
                }
              : {}
          }
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <AnimatePresence mode="wait">
            {!showWelcome ? (
              <motion.span
                key="loading"
                className="w-full h-full flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                LOADING {progress}%
              </motion.span>
            ) : (
              <motion.span
                key="welcome"
                className="w-full h-full flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                WELCOME
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}