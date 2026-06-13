import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";

import emailjs from "@emailjs/browser";

const CONTACT_INFO = [
  { icon: Mail, label: "Email", value: "gunkarjohal.dev@gmail.com" },
  { icon: Phone, label: "Phone", value: "(780) 600-1081" },
  { icon: MapPin, label: "Location", value: "Edmonton, Alberta" },
];

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | loading | sent

async function handleSubmit(e) {
  e.preventDefault();
  setStatus("loading");

  try {
    await emailjs.send(
      "service_gbocmf5",
      "template_nf86ja6",
      {
        name: e.target.name.value,
        email: e.target.email.value,
        message: e.target.message.value,
      },
      "cFpoOUpUNShU_bdkZ"
    );

    setStatus("sent");
    e.target.reset();
  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus("idle");
    alert("Failed to send message. Try again.");
  }
}

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's build something great"
          description="Have a project in mind, or just want to talk about your website? Send a message and I'll get back to you soon."
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-4"
          >
            {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 border border-border flex items-center justify-center">
                  <Icon size={18} className="text-accent-2" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs font-display font-semibold uppercase tracking-wider text-text-muted">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-text mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:border-accent-2/50 outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:border-accent-2/50 outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell me a bit about the service you're looking for..."
                className="w-full rounded-lg border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:border-accent-2/50 outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg font-display text-sm font-semibold px-6 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_4px_rgba(99,102,241,0.35)] disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {status === "idle" && (
                <>
                  Send Message <Send size={16} strokeWidth={2.5} />
                </>
              )}
              {status === "loading" && "Sending..."}
              {status === "sent" && (
                <>
                  Message Sent <Check size={16} strokeWidth={2.5} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
