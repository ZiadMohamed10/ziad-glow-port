import { motion } from "framer-motion";
import { TiltCard } from "@/components/Tilt";

const skillsData = [
  {
    title: "Frontend",
    note: "What I build with every day",
    skills: [
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Redux Toolkit", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    ],
  },
  {
    title: "Mobile",
    note: "Android, from a past role",
    skills: [
      { name: "Kotlin", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
      { name: "OOP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "REST API", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg" },
      { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
    ],
  },
  {
    title: "Tools",
    note: "How the work gets shipped",
    skills: [
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "npm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "IntelliJ IDEA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg" },
      { name: "Android Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg" },
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Toolkit
          </p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Skills &amp; expertise
          </h2>
          <p className="mt-3 text-muted-foreground">
            The stack I reach for, grouped by where it sits in the work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {skillsData.map((category, index) => (
            <TiltCard key={category.title} delay={index * 0.08} intensity={4}>
            <div
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 surface transition-shadow duration-500 hover:shadow-[0_28px_60px_-40px_hsl(var(--primary)/0.75)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.6), transparent 70%)" }}
              />
              <div className="relative mb-6">
                <h3 className="font-display text-xl font-semibold">{category.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{category.note}</p>
              </div>

              <ul className="relative grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="group/icon flex flex-col items-center gap-2 rounded-xl border border-transparent p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-border hover:bg-secondary/60"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary">
                      <img
                        src={skill.icon}
                        alt=""
                        aria-hidden
                        className="h-6 w-6 object-contain"
                        loading="lazy"
                      />
                    </span>
                    <span className="text-center text-[10.5px] leading-tight text-muted-foreground">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
