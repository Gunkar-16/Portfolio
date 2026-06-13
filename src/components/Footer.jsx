import { Github, Linkedin, Twitter, ArrowUp } from "lucide-react";

const SOCIAL_LINKS = [
  { icon: Github, label: "GitHub", href: "https://github.com/Gunkar-16" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-text">
            Gunkar<span className="text-gradient">.dev</span>
          </p>
          <p className="text-sm text-text-muted mt-1">
            &copy; {year} Gunkar Johal. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-border text-text-muted hover:text-text hover:border-accent-2/40 transition-colors duration-200"
            >
              <Icon size={17} strokeWidth={2} />
            </a>
          ))}

          <a
            href="#top"
            aria-label="Back to top"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-border text-text-muted hover:text-text hover:border-accent-2/40 transition-colors duration-200"
          >
            <ArrowUp size={17} strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
