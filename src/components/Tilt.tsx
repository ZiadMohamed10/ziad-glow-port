import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** maximum rotation in degrees */
  intensity?: number;
};

/**
 * Mouse-following 3D tilt. Wraps any card so it leans toward the cursor.
 * Springs back to flat on leave.
 */
export const Tilt = ({ children, className = "", intensity = 7 }: TiltProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const sx = useSpring(px, { stiffness: 220, damping: 22, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 220, damping: 22, mass: 0.4 });

  const rotateY = useTransform(sx, [0, 1], [-intensity, intensity]);
  const rotateX = useTransform(sy, [0, 1], [intensity, -intensity]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  intensity?: number;
};

/** Scroll-reveal + 3D tilt in one wrapper, for grids of cards. */
export const TiltCard = ({
  children,
  className = "",
  delay = 0,
  intensity = 5,
}: TiltCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    className="h-full"
  >
    <Tilt intensity={intensity} className="h-full">
      {children}
    </Tilt>
  </motion.div>
);
