import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Dumbbell,
  Hotel,
  Scale,
  SprayCan,
  Stethoscope,
} from "lucide-react";
import { Tilt } from "@/components/Tilt";
import rightsImage from "@/assets/Rights.png";
import elshibliImage from "@/assets/Elshibli.png";
import hermedImage from "@/assets/Hermed.png";
import vyronImage from "@/assets/Vyron.png";
import elixirImage from "@/assets/Elixir.png";
import hotelbookingImage from "@/assets/Hotelbooking.png";
import elazzounyclinicImage from "@/assets/elazzounyclinic.png";

type Project = {
  title: string;
  description: string;
  icon: typeof Scale;
  technologies: string[];
  image: string;
  liveUrl?: string;
  status?: string;
};

const projects: Project[] = [
  {
    title: "Rights Group",
    description:
      "A full-stack law firm platform with structured service pages, a client inquiry flow and a responsive interface built to make a serious practice look serious online.",
    icon: Scale,
    technologies: ["React", "TypeScript", "Tailwind CSS", "TanStack Query", ".NET", "SQL Server"],
    image: rightsImage,
    liveUrl: "https://www.rightsgrp.com",
  },
  {
    title: "El-Azzouny Clinic Records",
    description:
      "A patient records system for a neurology and physiotherapy clinic. The reception desk works on a PC and the doctor from his phone, on the same data, with nothing to install. Arabic and right-to-left, on one Cloudflare Worker with a serverless SQL database.",
    icon: Stethoscope,
    technologies: ["Cloudflare Workers", "D1", "R2", "Vanilla JavaScript", "HTML/CSS", "Cron jobs"],
    image: elazzounyclinicImage,
    liveUrl: "https://elazzouny-clinic.ziadhamed635.workers.dev/",
  },
  {
    title: "Vyron",
    description:
      "An e-commerce site for Vyron, a compression-wear and sweatpants brand. Clean product browsing, smooth motion and a layout that holds up on every screen.",
    icon: Dumbbell,
    technologies: ["React", "TypeScript", "Vite", "React Router", "Tailwind CSS", "shadcn/ui"],
    image: vyronImage,
    liveUrl: "https://vyron-rho.vercel.app/",
  },
  {
    title: "Elixir",
    description:
      "A perfume brand site built around the product photography: quiet type, generous space and just enough motion to feel expensive.",
    icon: SprayCan,
    technologies: ["React 19", "TypeScript", "TanStack Start", "Tailwind CSS", "Supabase", "Cloudflare"],
    image: elixirImage,
    liveUrl: "https://elixir.website",
  },
  {
    title: "Hotel Booking",
    description:
      "A booking platform for browsing rooms, reading the details that matter and reserving without friction.",
    icon: Hotel,
    technologies: ["React 19", "Vite", "React Router", "JavaScript", "Tailwind CSS", "Clerk"],
    image: hotelbookingImage,
    liveUrl: "https://hotel-booking-bice-seven.vercel.app/",
  },
  {
    title: "Hermed",
    description:
      "A catalogue and ordering platform for premium dental instruments and supplies, with a product catalogue, an ordering flow and a customer portal.",
    icon: Stethoscope,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: hermedImage,
    status: "In progress",
  },
  {
    title: "El Shibli Group",
    description:
      "A corporate portal for a construction and development company, presenting their services, past projects and numbers in one place.",
    icon: Building2,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: elshibliImage,
    status: "In progress",
  },
];

const filters = ["All", "Live", "In progress"] as const;
type Filter = (typeof filters)[number];

const StatusBadge = ({ status }: { status?: string }) => {
  if (!status) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {status}
    </span>
  );
};

const TechPills = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((tech) => (
      <span
        key={tech}
        className="rounded-md border border-border bg-secondary/60 px-2 py-1 text-[11px] font-medium text-muted-foreground"
      >
        {tech}
      </span>
    ))}
  </div>
);

const FeaturedCard = ({ project }: { project: Project }) => {
  const Icon = project.icon;
  return (
    <Tilt intensity={3} className="md:col-span-2">
      <div className="group relative grid overflow-hidden rounded-3xl border border-border bg-card surface transition-shadow duration-500 hover:shadow-[0_30px_70px_-40px_hsl(var(--primary)/0.7)] md:grid-cols-2">
        <div className="relative order-1 overflow-hidden md:order-2">
          <img
            src={project.image}
            alt={project.title}
            className="h-56 w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] md:h-full"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-card/70 via-transparent to-transparent md:from-card/50" />
        </div>

        <div className="order-2 flex flex-col justify-center gap-4 p-6 sm:p-8 md:order-1">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <StatusBadge status={project.status} />
          </div>
          <h3 className="font-display text-2xl font-semibold sm:text-3xl">{project.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <TechPills items={project.technologies} />
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_hsl(var(--primary)/0.9)]"
            >
              View live
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </Tilt>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const Icon = project.icon;
  return (
    <Tilt intensity={4} className="h-full">
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card surface transition-shadow duration-500 hover:shadow-[0_28px_60px_-38px_hsl(var(--primary)/0.75)]">
        <div className="relative h-44 overflow-hidden sm:h-48">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
          <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-lg bg-card/85 text-primary backdrop-blur">
            <Icon className="h-4 w-4" />
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-semibold leading-tight">{project.title}</h3>
            <StatusBadge status={project.status} />
          </div>
          <p className="clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="mt-auto space-y-4 pt-2">
            <TechPills items={project.technologies} />
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-foreground"
              >
                View live
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Tilt>
  );
};

export const Projects = () => {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(() => {
    if (filter === "Live") return projects.filter((p) => !p.status);
    if (filter === "In progress") return projects.filter((p) => p.status);
    return projects;
  }, [filter]);

  const [featured, ...rest] = visible;

  return (
    <section id="work" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Selected work
            </p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Projects</h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              Client sites and applications, live and in progress.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const count =
                f === "All"
                  ? projects.length
                  : f === "Live"
                    ? projects.filter((p) => !p.status).length
                    : projects.filter((p) => p.status).length;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                    filter === f
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {f}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
          {featured && <FeaturedCard key={featured.title} project={featured} />}
          {rest.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
