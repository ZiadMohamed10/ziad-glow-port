import { ReactNode } from "react";
import { motion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** distance in px the element travels on entry */
  y?: number;
  once?: boolean;
};

/** Consistent scroll-in motion used across every section. */
export const Reveal = ({
  children,
  className = "",
  delay = 0,
  y = 22,
  once = true,
}: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once, amount: 0.25 }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
