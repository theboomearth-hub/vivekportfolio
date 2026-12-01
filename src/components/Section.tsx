"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** The page's opening section: the page wrapper (.page-top) already spaces it from the top bar. */
  first?: boolean;
}

export function Section({ children, className = "", id, first = false }: SectionProps) {
  return (
    <motion.section
      id={id}
      // Movement only: content must read in print and full-page captures before it scrolls into view.
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`${first ? "pb-20 md:pb-24" : "py-20 md:py-24"} ${className}`}
    >
      {/* The site's one content edge, shared with the top bar, footer and case-study sections. */}
      <div className="container-premium">{children}</div>
    </motion.section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Use "h1" when this header is the page title (every page needs exactly one h1). */
  as?: "h1" | "h2";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const titleWords = title.split(" ");

  return (
    <div ref={ref} className="mb-12 md:mb-16 lg:mb-20">
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-accent font-mono text-xs mb-4 uppercase tracking-[0.06em]"
        >
          {eyebrow}
        </motion.p>
      )}
      <Heading
        aria-label={title}
      >
        {titleWords.map((word, i) => (
          <span
            key={`${word}-${i}`}
            aria-hidden="true"
            className="inline-block overflow-hidden mr-[0.3em] last:mr-0"
          >
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={isInView ? { y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.06,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Heading>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 + titleWords.length * 0.06 }}
          className="mt-6 text-muted text-lg max-w-2xl leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
