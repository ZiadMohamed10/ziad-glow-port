import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { TiltCard } from "@/components/Tilt";

const plans = [
  {
    title: "Landing Page",
    price: "$170",
    was: "$200",
    blurb: "One page that makes the offer obvious.",
    features: [
      "Modern responsive design",
      "Single page website",
      "Fast loading performance",
      "Contact form integration",
      "SEO-friendly structure",
      "Deployment included",
    ],
    popular: false,
  },
  {
    title: "Business Website",
    price: "$300",
    blurb: "The full site: pages, structure, and a reason to stay.",
    features: [
      "Multi-page website",
      "Responsive design",
      "Modern UI/UX",
      "Contact forms",
      "SEO optimisation",
      "Smooth animations",
      "Deployment included",
    ],
    popular: true,
  },
  {
    title: "Web Application",
    price: "$500",
    blurb: "When the site has to store, sort and protect data.",
    features: [
      "Authentication system",
      "Admin dashboard",
      "Database integration",
      "CRUD operations",
      "User management",
      "API integration",
      "Deployment included",
    ],
    popular: false,
  },
];

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export const Pricing = () => {
  return (
    <section id="pricing" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Working together
          </p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Pricing</h2>
          <p className="mt-3 text-muted-foreground">
            Straight starting points. The final number depends on what the project
            actually needs, and I&apos;ll say so before we start.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3 sm:gap-6">
          {plans.map((plan, index) => (
            <TiltCard key={plan.title} delay={index * 0.08} intensity={4}>
            <div
              className={`relative flex h-full flex-col rounded-3xl border p-7 transition-colors duration-500 ${
                plan.popular
                  ? "border-primary/60 bg-card shadow-[0_30px_70px_-45px_hsl(var(--primary)/0.9)]"
                  : "border-border bg-card/60 hover:border-primary/40"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
                  <Sparkles className="h-3 w-3" />
                  Most picked
                </span>
              )}

              <h3 className="font-display text-xl font-semibold">{plan.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>

              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-4xl font-bold">{plan.price}</span>
                {plan.was && (
                  <span className="pb-1 text-sm text-muted-foreground line-through">{plan.was}</span>
                )}
                <span className="pb-1.5 text-xs text-muted-foreground">starting</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollTo("contact")}
                className={`mt-7 w-full rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:shadow-[0_16px_34px_-16px_hsl(var(--primary)/0.95)]"
                    : "border border-border bg-transparent hover:border-primary/60"
                }`}
              >
                Start a project
              </button>
            </div>
            </TiltCard>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Hosting and domain are billed separately at cost. Every plan includes the
          handover: the repo, the deploy and a walkthrough.
        </p>
      </div>
    </section>
  );
};
