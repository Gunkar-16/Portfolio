import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const TECHNOLOGIES = ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Git"];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <SectionHeading
          eyebrow="About Me"
          title="Building reliable websites for real businesses"
          description="I am a web developer focused on building modern websites for local businesses. My goal is to create fast, responsive, and professional websites that help businesses establish a strong online presence."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-2xl border border-border bg-surface p-8"
        >
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-extrabold text-gradient">3+</span>
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-text-muted">
              Years of Experience
            </span>
          </div>

          <p className="mt-4 text-sm text-text-muted leading-relaxed">
            Working with small and local businesses to design websites that
            look great, load fast, and help bring in new customers.
          </p>

          <div className="mt-8">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-text-muted mb-4">
              Technologies I Use
            </h3>
            <ul className="flex flex-wrap gap-2">
              {TECHNOLOGIES.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-bg/60 px-4 py-1.5 text-sm font-medium text-text font-display"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
