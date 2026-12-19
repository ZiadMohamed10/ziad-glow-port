/** Two slow-drifting colour fields behind the whole page. Fixed, so every
 *  section scrolls over a subtly moving background. */
export const Ambient = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <div
      className="absolute -left-1/4 top-[-10%] h-[60vmax] w-[60vmax] rounded-full opacity-[0.35] blur-[140px] animate-drift-a"
      style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.55), transparent 62%)" }}
    />
    <div
      className="absolute -right-1/4 top-[35%] h-[55vmax] w-[55vmax] rounded-full opacity-[0.30] blur-[150px] animate-drift-b"
      style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.45), transparent 62%)" }}
    />
    <div
      className="absolute bottom-[-20%] left-[25%] h-[45vmax] w-[45vmax] rounded-full opacity-[0.22] blur-[150px] animate-drift-a"
      style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.5), transparent 65%)" }}
    />
  </div>
);
