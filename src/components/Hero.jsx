import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import Button from "./Button";

const CODE_LINES = [
  { indent: 0, content: '<span class="text-accent-2">function</span> <span class="text-text">LocalBusiness</span>() {' },
  { indent: 1, content: '<span class="text-text-muted">// fast, modern, built to convert</span>' },
  { indent: 1, content: '<span class="text-accent-2">return</span> {' },
  { indent: 2, content: 'speed: <span class="text-amber-300">"100/100"</span>,' },
  { indent: 2, content: 'design: <span class="text-amber-300">"premium"</span>,' },
  { indent: 2, content: 'leads: <span class="text-amber-300">"growing"</span>,' },
  { indent: 1, content: '};' },
  { indent: 0, content: '}' },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-48 lg:pb-36 overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_40%,transparent_100%)]" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-text-muted font-display mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-2 animate-pulse" />
            Available for new projects
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tight text-text">
            Modern Websites for{" "}
            <span className="text-gradient">Local Businesses</span>
          </h1>

          <p className="mt-6 text-lg text-text-muted leading-relaxed max-w-lg">
            I design and develop fast, modern websites that help businesses
            build credibility and attract more customers.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects" variant="primary" icon={ArrowRight}>
              Take a look at my work
            </Button>
            <Button href="#contact" variant="secondary" icon={Mail}>
              Contact Me
            </Button>
          </div>
        </motion.div>

        {/* Signature element: animated code window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-2xl border border-border bg-surface shadow-2xl shadow-black/40 overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-hover/60">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <span className="w-3 h-3 rounded-full bg-green-400/70" />
              <span className="ml-3 text-xs font-mono text-text-muted">site.jsx</span>
            </div>

            {/* Code */}
            <div className="p-6 font-mono text-sm leading-relaxed">
              {CODE_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  style={{ paddingLeft: `${line.indent * 1.25}rem` }}
                  className="text-text-muted whitespace-pre"
                  dangerouslySetInnerHTML={{ __html: line.content }}
                />
              ))}
            </div>
          </div>

          {/* Floating stat card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-xl shadow-black/30"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center font-display font-bold text-bg text-sm">
              A+
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-text">Lighthouse Score</p>
              <p className="text-xs text-text-muted">Optimized for speed &amp; SEO</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
