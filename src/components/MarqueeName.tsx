import { motion } from "framer-motion";

export const MarqueeName = () => {
  const name = "Ziad Mohamed";

  return (
    <div className="pointer-events-none select-none overflow-hidden whitespace-nowrap py-10 sm:py-16">
      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity, repeatType: "loop" }}
      >
        {[0, 1].map((block) => (
          <div key={block} className="flex shrink-0 items-center">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex items-center">
                <span className="font-display text-6xl font-bold uppercase tracking-tighter text-foreground/[0.07] sm:text-8xl md:text-9xl">
                  {name}
                </span>
                <span className="mx-6 h-2 w-2 rounded-full bg-accent/50 sm:mx-10" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
