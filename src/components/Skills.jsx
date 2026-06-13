import { motion } from "framer-motion";
import {
  Atom,
  FileCode2,
  FileType2,
  Paintbrush,
  Layers,
  Smartphone,
  Github,
  PenTool,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const SKILLS = [
  { icon: Atom, label: "React" },
  { icon: FileCode2, label: "JavaScript" },
  { icon: FileType2, label: "HTML5" },
  { icon: Paintbrush, label: "CSS3" },
  { icon: Layers, label: "Tailwind CSS" },
  { icon: Smartphone, label: "Responsive Design" },
  { icon: Github, label: "GitHub" },
  { icon: PenTool, label: "UI/UX Design" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-surface/30 border-y border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Tools &amp; Technologies"
          align="center"
          description="A focused toolkit for building modern, performant websites."
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-5">
          {SKILLS.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: (i % 4) * 0.06 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-6 text-center transition-all duration-300 hover:border-accent-2/40 hover:-translate-y-1"
            >
              <Icon size={26} className="text-accent-2" strokeWidth={1.75} />
              <span className="font-display text-sm font-semibold text-text">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
