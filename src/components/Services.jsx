import { motion } from "framer-motion";
import {
  Store,
  LayoutTemplate,
  UserSquare2,
  RefreshCw,
  Smartphone,
  Wrench,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const SERVICES = [
  {
    icon: Store,
    title: "Business Websites",
    description:
      "Clean, professional websites that give your business credibility and make it easy for customers to find what they need.",
  },
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    description:
      "Focused, high-converting pages built to promote a single offer, service, or campaign.",
  },
  {
    icon: UserSquare2,
    title: "Portfolio Websites",
    description:
      "Showcase your work, projects, or services with a polished portfolio that reflects your brand.",
  },
  {
    icon: RefreshCw,
    title: "Website Redesigns",
    description:
      "Modernize an outdated site with a fresh design, faster performance, and improved usability.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Every site is built to look and work great on mobile, tablet, and desktop from day one.",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Ongoing updates, fixes, and improvements to keep your site running smoothly and securely.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-surface/30 border-y border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I Can Build"
          description="From a single landing page to a full business website — here's how I can help."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: "easeOut", delay: (i % 3) * 0.08 }}
              className="rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent-2/40 hover:-translate-y-1"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 border border-border flex items-center justify-center mb-4">
                <Icon size={20} className="text-accent-2" strokeWidth={2} />
              </div>
              <h3 className="font-display text-lg font-semibold text-text">{title}</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
