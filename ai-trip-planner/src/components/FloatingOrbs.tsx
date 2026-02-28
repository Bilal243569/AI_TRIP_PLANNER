import { motion } from "framer-motion";

const FloatingOrbs = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large sunset orb */}
      <motion.div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(circle, hsl(25 100% 55% / 0.4) 0%, hsl(280 80% 60% / 0.15) 50%, transparent 70%)",
        }}
        animate={{
          y: [0, -40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Violet orb */}
      <motion.div
        className="absolute top-1/2 -left-32 w-[400px] h-[400px] rounded-full blur-3xl opacity-15"
        style={{
          background: "radial-gradient(circle, hsl(280 80% 55% / 0.5) 0%, hsl(260 60% 40% / 0.2) 50%, transparent 70%)",
        }}
        animate={{
          y: [0, 30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Warm amber orb */}
      <motion.div
        className="absolute bottom-20 right-1/4 w-[200px] h-[200px] rounded-full blur-2xl opacity-25"
        style={{
          background: "radial-gradient(circle, hsl(35 95% 50% / 0.5) 0%, hsl(25 100% 55% / 0.2) 50%, transparent 70%)",
        }}
        animate={{
          y: [0, -25, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
    </div>
  );
};

export default FloatingOrbs;
