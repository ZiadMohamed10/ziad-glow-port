import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Github, MessageCircle, Facebook } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const details = [
  { icon: Mail, label: "ziadhamed635@gmail.com", href: "mailto:ziadhamed635@gmail.com" },
  { icon: Phone, label: "+20 101 834 9359", href: "tel:+201018349359" },
  { icon: MapPin, label: "New Damietta, Egypt", href: "https://maps.google.com/?q=New+Damietta,Egypt" },
];

const socials = [
  { icon: Github, href: "https://github.com/ZiadMohamed10", label: "GitHub" },
  { icon: MessageCircle, href: "https://wa.me/201018349359", label: "WhatsApp" },
  { icon: Facebook, href: "https://www.facebook.com/ziad.mohamed.558717", label: "Facebook" },
];

// EmailJS
const EMAILJS_SERVICE_ID = "service_portfolio";
const EMAILJS_TEMPLATE_ID = "template_contact";
const EMAILJS_PUBLIC_KEY = "ubNcbbdDZGy71ThSq";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-4 focus:ring-primary/10";

export const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "ziadhamed635@gmail.com",
        },
        EMAILJS_PUBLIC_KEY,
      );

      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      toast({
        title: "Couldn't send",
        description: "Something went wrong. Try again, or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 surface sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.45), transparent 70%)" }}
          />

          <div className="relative grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Contact
                </p>
                <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
                  Got something to build?
                </h2>
                <p className="mt-4 max-w-sm text-muted-foreground">
                  Tell me what you need and roughly when. I&apos;ll come back with a
                  plan, a price and a timeline, not a sales pitch.
                </p>
              </motion.div>

              <div className="mt-8 space-y-2.5">
                {details.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-all duration-300 hover:border-border hover:bg-secondary/50"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm">{label}</span>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-3">
              <input
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className={fieldClass}
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className={fieldClass}
              />
              <textarea
                name="message"
                placeholder="What do you need built?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={6}
                className={`${fieldClass} resize-none`}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_hsl(var(--primary)/0.95)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send message"}
                {!isSubmitting && (
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
