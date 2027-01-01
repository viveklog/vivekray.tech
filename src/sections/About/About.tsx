import { useSyncExternalStore } from "react";
import { motion } from "motion/react";

const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "D.S. College, Katihar, Bihar",
  university: "Bhupendra Narayan Mandal University (BNMU)",
  duration: "2012 – 2015",
};

const certifications = [
  "Claude 101 — Anthropic",
  "Claude Code 101 — Anthropic",
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getServerReducedMotionSnapshot() {
  return true;
}

export function About() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const reveal = prefersReducedMotion ? false : { opacity: 0, y: 12 };
  const visible = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-28 overflow-hidden border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-16 -z-10 h-48 w-48 bg-[radial-gradient(circle,rgba(96,165,250,0.07)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(96,165,250,0.10)_0%,transparent_68%)]"
      />

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-8">
          <motion.div
            initial={reveal}
            whileInView={visible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          >
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(96,165,250,0.55)]"
              />
              ABOUT ME
            </p>

            <h2
              id="about-heading"
              className="max-w-xl text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground"
            >
              Engineering products, solving problems, and bringing ideas to life.
            </h2>
          </motion.div>

          <motion.div
            initial={reveal}
            whileInView={visible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.08,
            }}
            className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8"
          >
            <p>
              I build enterprise web applications that turn complex operational
              requirements into usable, maintainable products. My work spans
              analytics and data visualization, workflow automation, real-time
              communication, API integration, and modernization of established
              applications.
            </p>
            <p>
              Frontend engineering is my strongest foundation. Alongside React,
              JavaScript and TypeScript, I work with Python, FastAPI and LLM
              integrations as I build toward full-stack and AI-powered product
              engineering.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-4 lg:col-span-4 lg:gap-5">
          <motion.article
            initial={reveal}
            whileInView={visible}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.12 }}
            className="rounded-xl border border-border/90 bg-surface/55 p-5 shadow-[0_16px_40px_-34px_rgba(37,99,235,0.75)] transition-[border-color,box-shadow] duration-200 hover:border-accent/25 hover:shadow-[0_18px_44px_-32px_rgba(37,99,235,0.82)] sm:p-6"
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Education
            </h3>
            <div className="mt-4 space-y-1.5 text-sm sm:text-base">
              <p className="font-semibold text-foreground">{education.degree}</p>
              <p className="leading-6 text-muted">{education.institution}</p>
              <p className="leading-6 text-muted">{education.university}</p>
              <p className="pt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {education.duration}
              </p>
            </div>
          </motion.article>

          <motion.article
            initial={reveal}
            whileInView={visible}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.16 }}
            className="rounded-xl border border-border/90 bg-surface/55 p-5 shadow-[0_16px_40px_-34px_rgba(37,99,235,0.75)] transition-[border-color,box-shadow] duration-200 hover:border-accent/25 hover:shadow-[0_18px_44px_-32px_rgba(37,99,235,0.82)] sm:p-6"
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Certifications
            </h3>
            <ul className="mt-4 space-y-3">
              {certifications.map((certification) => (
                <li
                  key={certification}
                  className="border-l border-accent/40 pl-3 text-sm font-medium leading-6 text-foreground sm:text-base"
                >
                  {certification}
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
