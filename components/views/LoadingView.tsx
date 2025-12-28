import { motion } from "framer-motion";

export default function LoadingView() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        animate={{
          opacity: [0.2, 1, 0.2],
          scale: [0.95, 1, 0.95],
        }}
        transition={{
          duration: 2.5,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="flex flex-col items-center gap-6"
      >
        <div className="w-16 h-[2px] bg-black" />

        <span className="text-xs font-black tracking-[0.4em] text-black uppercase mr-1">
          در حال بارگذاری
        </span>
      </motion.div>
    </motion.div>
  );
}
