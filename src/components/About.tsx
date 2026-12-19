import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import profileImage from "@/assets/Ziii.png";

const strengths = [
  "Clean, maintainable code that the next developer can read",
  "Responsive layouts and accessibility that hold up on a real phone",
  "Fast interfaces: small bundles, lazy images, no layout shift",
  "Motion used on purpose, never as decoration",
];

const portrait = (
  <img
    src={profileImage}
    alt="Ziad Mohamed"
    className="h-full w-full object-cover mix-blend-multiply dark:mix-blend-luminosity"
    style={{ objectPosition: "50% 50%" }}
    loading="lazy"
  />
);

export const About = () => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: anchorRef,
    offset: ["start 0.85", "start 0.4"],
  });
  const size = useTransform(scrollYProgress, [0, 1], [196, 92]);

  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-24">
      <div ref={anchorRef} aria-hidden className="h-0" />
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div className="md:hidden">
            <div className="flex items-center gap-4">
              <motion.div
                style={{ width: size, height: size }}
                className="relative shrink-0"
              >
                <div className="h-full w-full overflow-hidden rounded-full bg-gradient-to-br from-accent/50 via-accent/25 to-primary/25 ring-1 ring-black/5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.5)]">
                  {portrait}
                </div>
              </motion.div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                About me
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto hidden w-full max-w-[19rem] md:mx-0 md:block"
          >
            <div
              aria-hidden
              className="absolute -inset-6 rounded-full blur-2xl"
              style={{ background: "radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.28), transparent 70%)" }}
            />
            <div className="relative aspect-square overflow-hidden rounded-full bg-gradient-to-br from-accent/50 via-accent/25 to-primary/25 ring-1 ring-black/5 shadow-[0_24px_60px_-35px_rgba(0,0,0,0.5)]">
              {portrait}
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
            >
              <p className="mb-3 hidden text-xs font-semibold uppercase tracking-[0.18em] text-primary md:block">
                About me
              </p>
              <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
                I turn a design into something that
                <span className="text-gradient"> actually ships.</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I&apos;m a front-end developer working mostly in React, TypeScript and
              Tailwind. Most of what I build goes live for a real business: a law
              firm, a fashion brand, a perfume house, a clinic that needed its
              records off paper. I care about the parts nobody screenshots: how it
              loads on a cheap phone, how it reads with a screen reader, and
              whether it still works a year later.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-8 grid gap-3 sm:grid-cols-2"
            >
              {strengths.map((strength) => (
                <li
                  key={strength}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-card/60 p-3.5 text-sm leading-snug"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{strength}</span>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
};
