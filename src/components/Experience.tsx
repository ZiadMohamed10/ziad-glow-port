import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { TiltCard } from "@/components/Tilt";

const experiences = [
  {
    role: "Front-end Developer",
    company: "Freelance · Remote",
    period: "2024 — Present",
    description:
      "Building and shipping websites and web apps for clients: law firm, fashion, perfume, hospitality, and a clinic records system. React, TypeScript and Tailwind, from design handoff to deployment.",
    tags: ["React", "TypeScript", "Tailwind", "Deployment"],
  },
  {
    role: "Android Developer",
    company: "Systemira",
    period: "Mar 2026 — Jun 2026",
    description:
      "Android application development, building and maintaining mobile features alongside the development team.",
    tags: ["Kotlin", "Android", "REST"],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Track record
          </p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Experience</h2>
        </motion.div>

        <div className="relative ml-1 border-l border-border pl-6 sm:ml-2 sm:pl-10">
          {experiences.map((exp, index) => (
            <TiltCard key={exp.role + exp.company} delay={index * 0.1} intensity={3}>
            <div className="relative pb-10 last:pb-0">
              <span className="absolute -left-[31px] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-background bg-primary sm:-left-[47px]" />

              <div className="rounded-2xl border border-border bg-card p-6 surface transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_28px_60px_-40px_hsl(var(--primary)/0.8)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{exp.role}</h3>
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-primary">
                  <Briefcase className="h-3.5 w-3.5" />
                  {exp.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-secondary/60 px-2 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
