import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface InputViewProps {
  onSave: (salary: string) => void;
}

export default function InputView({ onSave }: InputViewProps) {
  const [displayValue, setDisplayValue] = useState("");
  const [rawValue, setRawValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove non-numeric characters
    const val = e.target.value.replace(/,/g, "").replace(/\D/g, "");

    // Prevent entering incredibly long numbers (optional cap, e.g., 15 digits)
    if (val.length > 15) return;

    setRawValue(val);
    setDisplayValue(val ? Number(val).toLocaleString() : "");
  };

  // --- Dynamic Font Scaling Logic ---
  // Returns smaller tailwind classes as length increases
  const getDynamicFontSize = (length: number) => {
    if (length > 11) return "text-3xl md:text-6xl"; // > 10 Billion
    if (length > 8) return "text-4xl md:text-7xl"; // > 10 Million
    if (length > 5) return "text-5xl md:text-8xl"; // > 100,000
    return "text-7xl md:text-9xl"; // Default
  };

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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-4" // Changed px-6 to px-4 for more space
      variants={containerVars}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {/* 1. Title */}
      <motion.h1
        variants={itemVars}
        className="text-sm font-black text-black tracking-widest mb-12"
      >
        حقوق ماهانه
      </motion.h1>

      {/* 2. Input Area */}
      <motion.div
        variants={itemVars}
        className="relative w-full flex flex-col items-center"
      >
        <input
          id="salary-input"
          inputMode="numeric"
          pattern="[0-9]*" // Helps mobile keyboards
          autoFocus
          value={displayValue}
          onChange={handleChange}
          placeholder="0"
          // Apply the dynamic class here
          className={`
            w-full max-w-[90vw] bg-transparent text-center font-light text-zinc-900 
            placeholder-zinc-100 focus:outline-none focus:placeholder-zinc-50 
            transition-all duration-300 selection:bg-black selection:text-white font-english
            ${getDynamicFontSize(displayValue.length)}
          `}
          dir="ltr"
          autoComplete="off"
        />

        {/* 3. Toman Label */}
        <div className="h-8 mt-2 flex items-center justify-center">
          <AnimatePresence>
            {displayValue && (
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="text-lg md:text-2xl font-bold text-zinc-400 tracking-tight"
              >
                تومان
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* 4. Action Button */}
      <motion.div variants={itemVars} className="mt-16 h-20">
        <AnimatePresence>
          {rawValue && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSave(rawValue)}
              className="group flex items-center gap-3 bg-black text-white px-8 py-4 md:px-10 md:py-5 rounded-full hover:shadow-2xl transition-all duration-300"
            >
              <span className="text-sm md:text-base font-bold tracking-wide">
                مشاهده نتیجه
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-4 h-4 md:w-5 md:h-5 rtl:-scale-x-100 group-hover:translate-x-1 transition-transform"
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
