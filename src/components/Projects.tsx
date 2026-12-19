import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Building2,
  Scale,
  Dumbbell,
  Stethoscope,
  SprayCan,
  Hotel,
} from "lucide-react";
import rightsImage from "@/assets/Rights.png";
import elshibliImage from "@/assets/Elshibli.png";
import dentalImage from "@/assets/dental-project.jpg";
import hermedImage from "@/assets/Hermed.png";
import vyronImage from "@/assets/Vyron.png";
import elixirImage from "@/assets/Elixir.png";
import hotelbookingImage from "@/assets/Hotelbooking.png";
import elazzounyclinicImage from "@/assets/elazzounyclinic.png";

const projects = [
  {
    title: "Rights group",
    description:
      "A professional full-stack law firm platform with responsive UI, structured service pages, and secure client inquiry management.",
    icon: Scale,
    technologies: [
      "React",
      "Tailwind CSS",
      "TypeScript",
      ".NET",
      "C#",
      "SQL Server",
    ],
    image: rightsImage,
    liveUrl: "https://www.rightsgrp.com",
  },

  {
    title: "Vyron",
    description:
      "Developed a responsive e-commerce website for Vyron, a fashion brand specializing in compression wear and sweatpants. The website features a clean design, smooth user experience, and allows users to easily browse and explore products across all devices.",
    icon: Dumbbell,
    technologies: ["React", "Tailwind CSS", "TypeScript"],
    image: vyronImage,
    liveUrl: "https://vyron-rho.vercel.app/",
  },
  {
    title: "Elixir",
    description:
      "A modern frontend perfume brand website featuring a clean and elegant UI, responsive design, and a smooth user experience for showcasing luxury fragrance products.",
    icon: SprayCan,
    technologies: ["React", "Tailwind CSS", "TypeScript"],
    image: elixirImage,
    liveUrl: "https://elixir.website",
  },
  {
    title: "El-Azzouny Clinic Records",
    description:
      "A patient records system for a neurology and physiotherapy clinic in Egypt. The reception desk and the doctor work from the same data, one on a PC and one from his phone, with nothing to install. The interface is Arabic and right to left, and the whole system runs on a single Cloudflare Worker with a serverless SQL database.",
    icon: Stethoscope,
    status: "Demo",
    technologies: [
      "Cloudflare Workers",
      "D1(SQLite)",
      "Rt",
      "Vanilla javaScript",
      "HTML/CSS",
      "wrangler",
      "session auth",
      "Cron jobs",
    ],
    image: elazzounyclinicImage,
    liveUrl: "https://elazzouny-clinic.ziadhamed635.workers.dev/",
  },
  {
    title: "Hotel Booking",
    description:
      "A modern hotel booking platform that allows users to explore available rooms, view detailed information, and make reservations through a smooth and responsive user experience.",
    icon: Hotel,
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    image: hotelbookingImage,
    liveUrl: "https://hotel-booking-bice-seven.vercel.app/",
  },
  {
    title: "Hermed Delivering Dental Excellence",
    description:
      "Premium dental instruments, equipment, and supplies for professionals who demand the best",
    icon: Stethoscope,
    status: "In Progress",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: hermedImage,
  },
  {
    title: "El Shibili Construction & Development Portal",
    description:
      "Developing a comprehensive web portal for El Shibili, a construction and development company, showcasing their services and projects.",
    icon: Building2,
    status: "In Progress",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: elshibliImage,
  },

  {
    title: "Premium Dental Supplies",
    description:
      "Creating an e-commerce platform for premium dental equipment and supplies, featuring product catalogs, ordering system, and customer portal.",
    icon: Stethoscope,
    status: "In Progress",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: dentalImage,
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={
        isInView
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
      }
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="h-full"
    >
      <Card className="group h-full flex flex-col hover:scale-[1.02] sm:hover:scale-105 transition-all duration-500 border-2 hover:border-primary relative overflow-hidden">
        {/* Hover glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ boxShadow: "var(--shadow-glow)" }}
        />

        {/* Project Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-fill transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>

        {/* Card Header */}
        <CardHeader className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
              <Icon className="w-8 h-8 text-primary" />
            </div>
            {project.status && (
              <Badge
                variant="secondary"
                className="bg-primary/20 text-primary border-primary/30 animate-glow-pulse"
              >
                {project.status}
              </Badge>
            )}
          </div>
          <CardTitle className="text-2xl">{project.title}</CardTitle>
          <CardDescription className="text-base mt-2">
            {project.description}
          </CardDescription>
        </CardHeader>

        {/* Card Content */}
        <CardContent className="flex flex-col gap-4 relative z-10">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="group-hover:border-primary transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </div>

          {/* View Live Button */}
          {project.liveUrl && (
            <a
              href={
                project.liveUrl.startsWith("http")
                  ? project.liveUrl
                  : `https://${project.liveUrl}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="self-start mt-2 px-5 py-2 rounded-lg bg-primary/70 text-white font-semibold hover:bg-primary/90 hover:scale-105 transition-all duration-300 relative z-10"
            >
              View Live
            </a>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg px-2">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
