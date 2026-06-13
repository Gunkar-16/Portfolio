import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

/**
 * ProjectCard
 * Renders a single project preview. Pass in data from src/data/projects.js
 */
export default function ProjectCard({ project, index }) {
  const { title, description, image, tags, demoUrl, codeUrl } = project;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      className="group rounded-2xl border border-border bg-surface overflow-hidden transition-colors duration-300 hover:border-accent-2/40"
    >
      {/* Preview image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={`Preview of the ${title} project`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-text">{title}</h3>
        <p className="mt-2 text-sm text-text-muted leading-relaxed">{description}</p>

        {/* Technology badges */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-medium text-text-muted font-display"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-4">
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold font-display text-text hover:text-accent-2 transition-colors"
          >
            Live Demo
            <ExternalLink size={14} strokeWidth={2.5} />
          </a>
          {/* <a
            href={codeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold font-display text-text-muted hover:text-text transition-colors"
          >
            <Github size={14} strokeWidth={2.5} />
            Code
          </a> */}
        </div>
      </div>
    </motion.article>
  );
}
