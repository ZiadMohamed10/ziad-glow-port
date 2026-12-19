import { Github, MessageCircle, Facebook, ArrowUp } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/ZiadMohamed10", label: "GitHub" },
  { icon: MessageCircle, href: "https://wa.me/201018349359", label: "WhatsApp" },
  { icon: Facebook, href: "https://www.facebook.com/ziad.mohamed.558717", label: "Facebook" },
];

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
                ZM
              </span>
              <div>
                <p className="font-display text-sm font-semibold">Ziad Mohamed</p>
                <p className="text-xs text-muted-foreground">Front-end Developer</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Building interfaces that ship. Available for freelance work, remote
              or in Egypt.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() =>
                  document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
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

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} Ziad Mohamed. Built with React &amp; Tailwind CSS.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
