import { motion } from "framer-motion";

/**
 * SectionHeading
 * Consistent eyebrow + title + description pattern used by every section.
 */
export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`max-w-2xl ${alignment} mb-12 md:mb-16`}
    >
      {eyebrow && (
        <span className="block font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent-2 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
