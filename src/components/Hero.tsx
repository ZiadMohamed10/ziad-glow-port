import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { ArrowRight, Mail, MapPin, Globe2, Sparkles } from "lucide-react";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const meta = [
  { icon: MapPin, label: "New Damietta, Egypt" },
  { icon: Globe2, label: "Remote friendly" },
  { icon: Sparkles, label: "Open to freelance" },
];

const codeLines: Array<Array<[string, string]>> = [
  [["const", "kw"], [" Project", "id"], [" = ", "op"], ["() => {", "pun"]],
  [["  ", "op"], ["const", "kw"], [" [open, setOpen] = ", "id"], ["useState", "fn"], ["(false);", "pun"]],
  [["  ", "op"], ["return", "kw"], [" (", "pun"]],
  [["    <", "pun"], ["motion", "tag"], ["section", "tag"]],
  [["      ", "op"], ["whileInView", "attr"], ["={{ opacity: 1 }}", "val"]],
  [["      ", "op"], ["className", "attr"], ["=", "op"], ['"grid gap-6"', "str"]],
  [["    >", "pun"]],
  [["      <", "pun"], ["h2", "tag"], [">Built to ship.</", "txt"], ["</", "pun"], ["h2", "tag"], [">", "pun"]],
  [["    </", "pun"], ["motion", "tag"], ["section", "tag"], [">", "pun"]],
  [["  );", "op"]],
  [["};", "pun"]],
];

const tokenColor: Record<string, string> = {
  kw: "text-[#c084fc]",
  fn: "text-[#7dd3fc]",
  tag: "text-[#f0a97a]",
  attr: "text-[#9fd6b4]",
  str: "text-[#e8c07d]",
  val: "text-[#c9b8a8]",
  txt: "text-foreground/90",
  id: "text-foreground/80",
  op: "text-muted-foreground/70",
  pun: "text-muted-foreground/50",
};

export const Hero = () => {
  const wrapRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });

  const rotateY = useTransform(sx, [0, 1], [10, -10]);
  const rotateX = useTransform(sy, [0, 1], [-8, 8]);
  const shiftX = useTransform(sx, [0, 1], [14, -14]);
  const shiftY = useTransform(sy, [0, 1], [10, -10]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <section
      ref={wrapRef}
      onMouseMove={onMove}
      className="relative px-4 pb-10 pt-28 sm:px-6 sm:pb-14 sm:pt-32"
    >
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for new work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Ziad
            <br />
            <span className="text-gradient">Mohamed</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            Front-end developer. I build fast, accessible interfaces in React and
            TypeScript, and ship them for real clients, not just for a portfolio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <button
              onClick={() => scrollTo("work")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_hsl(var(--primary)/0.95)]"
            >
              See the work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground"
          >
            {meta.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 text-primary" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformStyle: "preserve-3d" }}
            className="relative h-[380px] w-full"
          >
            <div
              className="absolute inset-x-0 bottom-[96px] top-2 rounded-[1.5rem] border-2 border-primary/25 bg-gradient-to-br from-primary/[0.16] to-accent/[0.22]"
              style={{ transform: "translateZ(-110px) rotate(-6deg)" }}
            />
            <div
              className="absolute inset-x-3 bottom-[88px] top-6 rounded-[1.25rem] border border-border bg-card/70 backdrop-blur-[2px]"
              style={{ transform: "translateZ(-55px) rotate(3.5deg)" }}
            />

            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-6 top-0 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-32px_rgba(0,0,0,0.4)]"
              style={{ transform: "translateZ(40px) rotate(-2deg)" }}
            >
              <div className="flex items-center gap-1.5 border-b border-border bg-secondary/70 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[10px] text-muted-foreground">Project.tsx</span>
              </div>
              <pre className="overflow-hidden px-4 py-3 font-mono text-[10.5px] leading-[1.6]">
                {codeLines.map((line, i) => (
                  <div key={i} className="flex gap-2.5">
                    <span className="w-3 select-none text-right text-muted-foreground/30">{i + 1}</span>
                    <span className="whitespace-pre">
                      {line.map(([text, kind], j) => (
                        <span key={j} className={tokenColor[kind]}>
                          {text}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </pre>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute bottom-0 left-0 rounded-2xl border border-border bg-card px-4 py-2.5 shadow-[0_20px_40px_-22px_rgba(0,0,0,0.35)]"
              style={{ transform: "translateZ(95px)" }}
            >
              <p className="font-display text-base font-bold leading-none">2</p>
              <p className="mt-1 text-[10px] text-muted-foreground">client projects delivered</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="absolute bottom-6 right-0 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-medium shadow-[0_16px_30px_-18px_rgba(0,0,0,0.3)]"
              style={{ transform: "translateZ(120px)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              React · TypeScript
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
