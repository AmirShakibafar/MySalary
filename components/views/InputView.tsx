import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface InputViewProps {
  onSave: (salary: string) => void;
}

export default function InputView({ onSave }: InputViewProps) {
  const [displayValue, setDisplayValue] = useState("");
  const [rawValue, setRawValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/,/g, "");
    if (!/^\d*$/.test(val)) return;

    setRawValue(val);
    setDisplayValue(val ? Number(val).toLocaleString() : "");
  };

  // --- Typed Animation Variants ---
  const containerVars: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  const itemVars: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 40, damping: 15 },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6"
      variants={containerVars}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {/* 1. Title: Bold, Black, Small */}
      <motion.h1
        variants={itemVars}
        className="text-sm font-black text-black tracking-widest mb-12"
      >
        حقوق ماهانه
      </motion.h1>

      {/* 2. Input Area */}
      <motion.div
        variants={itemVars}
        className="relative w-full max-w-4xl flex flex-col items-center"
      >
        <input
          id="salary-input"
          inputMode="numeric"
          autoFocus
          value={displayValue}
          onChange={handleChange}
          placeholder="0"
          // Added font-english for consistent number styling
          className="w-full bg-transparent text-center text-7xl md:text-9xl font-light text-zinc-900 placeholder-zinc-100 focus:outline-none focus:placeholder-zinc-50 transition-all selection:bg-black selection:text-white font-english"
          dir="ltr"
          autoComplete="off"
        />

        {/* 3. Toman Label: Prominent & Centered */}
        <div className="h-10 mt-4 flex items-center justify-center">
          <AnimatePresence>
            {displayValue && (
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="text-xl md:text-2xl font-bold text-zinc-400 tracking-tight"
              >
                تومان
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* 4. Action Button */}
      <motion.div variants={itemVars} className="mt-20 h-20">
        <AnimatePresence>
          {rawValue && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSave(rawValue)}
              className="group flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full hover:shadow-2xl transition-all duration-300"
            >
              <span className="text-base font-bold tracking-wide">
                مشاهده نتیجه
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5 rtl:-scale-x-100 group-hover:translate-x-1 transition-transform"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
