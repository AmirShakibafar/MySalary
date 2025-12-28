// components/views/ResultView.tsx
import { motion, Variants } from "framer-motion";

interface ResultViewProps {
  salaryToman: number;
  dollarRate: number | null;
  onReset: () => void;
}

export default function ResultView({
  salaryToman,
  dollarRate,
  onReset,
}: ResultViewProps) {
  // --- Error State (Premium Minimalist Card) ---
  if (!dollarRate) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-zinc-50 px-6">
        <div className="flex flex-col items-center space-y-6">
          <div className="h-px w-12 bg-zinc-900/20" />
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-900">
            عدم دسترسی به شبکه
          </h2>
          <button
            onClick={() => window.location.reload()}
            className="text-xs font-medium text-zinc-400 border-b border-transparent hover:border-zinc-900 hover:text-zinc-900 transition-all duration-300 pb-0.5"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  // Logic
  const salaryInUSD = (salaryToman / dollarRate).toFixed(2);
  const [usdInteger, usdDecimal] = salaryInUSD.split(".");

  // --- Animations ---
  const containerVars: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      filter: "blur(10px)",
      scale: 0.98,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  const itemVars: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 20, // Smoother, less bouncy ("Premium" feel)
        mass: 1.2,
      },
    },
  };

  return (
    <motion.div
      // Use 100dvh (Dynamic Viewport Height) for perfect mobile fit
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-white px-6 py-12 selection:bg-zinc-900 selection:text-white"
      variants={containerVars}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {/* 1. Top Section: Context */}
      {/* Absolute positioning on desktop, flow on mobile for spacing */}
      <motion.div
        variants={itemVars}
        className="flex flex-col items-center space-y-3 mb-12 md:mb-20"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">
          حقوق تومانی شما
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-light text-zinc-400">تومان</span>
          <span className="font-english tabular-nums text-xl md:text-2xl font-medium text-zinc-600 tracking-tight">
            {salaryToman.toLocaleString()}
          </span>
        </div>
      </motion.div>

      {/* 2. Middle Section: The Hero Number */}
      <motion.div
        variants={itemVars}
        className="relative flex items-baseline justify-center w-full mb-16 md:mb-24"
        dir="ltr"
      >
        {/* Dollar Sign - Bigger on mobile now */}
        <span className="font-english text-5xl sm:text-6xl md:text-7xl font-thin text-zinc-200 mr-2 sm:mr-4 select-none -translate-y-1 sm:-translate-y-2">
          $
        </span>

        <div className="flex items-baseline font-english tabular-nums tracking-tighter">
          {/* Integer Part: INCREASED mobile size (text-7xl -> text-8xl) */}
          {/* Added 'break-all' just in case of massive numbers on tiny screens */}
          <span className="text-8xl sm:text-9xl md:text-[10rem] lg:text-[12rem] font-black text-zinc-950 leading-[0.8]">
            {Number(usdInteger).toLocaleString()}
          </span>

          {/* Decimal Part: Scaled up to match */}
          <span className="text-3xl sm:text-4xl md:text-5xl font-light text-zinc-300 ml-1 sm:ml-2">
            .{usdDecimal}
          </span>
        </div>
      </motion.div>

      {/* 3. Bottom Section: Action & Info */}
      <motion.div
        variants={itemVars}
        className="flex flex-col items-center gap-8"
      >
        <button
          onClick={onReset}
          className="group relative flex items-center justify-center gap-3 bg-zinc-950 text-zinc-50 px-8 py-4 md:px-10 md:py-5 rounded-full transition-all duration-500 ease-out hover:scale-105 active:scale-95"
        >
          {/* Subtle glow effect behind button */}
          <div className="absolute inset-0 rounded-full bg-zinc-900 blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5} // Thinner stroke for elegance
            stroke="currentColor"
            className="w-5 h-5 transition-transform duration-700 ease-out group-hover:-rotate-180"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>

          <span className="relative text-sm font-bold tracking-widest uppercase">
            محاسبه مجدد
          </span>
        </button>

        {/* Footer Rate - Mono font for technical feel */}
        <div className="flex flex-col items-center space-y-1 opacity-40 hover:opacity-100 transition-opacity duration-300">
          <div className="h-px w-8 bg-zinc-400 mb-2" />
          <span className="text-[10px] text-zinc-500 tracking-[0.2em] font-english uppercase">
            Rate: {dollarRate.toLocaleString()}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
