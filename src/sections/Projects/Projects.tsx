import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

interface IndependentProject {
  title: string;
  category: string;
  description: string;
  contributions: readonly string[];
  technologies: readonly string[];
  liveUrl?: string;
  sourceUrl?: string;
}

const projects: readonly IndependentProject[] = [
  {
    title: "AI-Coach-Chat",
    category: "Independent Project",
    description:
      "An AI-powered conversational learning application that helps users explore topics and learn through interactive chat experiences.",
    contributions: [
      "Developed the React frontend, including user authentication, account management and interactive chat interfaces.",
      "Built backend services using Python and FastAPI.",
      "Integrated Mistral AI for AI-powered conversational responses.",
      "Integrated GetStream.io for real-time chat and channel management.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Python",
      "FastAPI",
      "Mistral AI",
      "GetStream.io",
    ],
    liveUrl: "https://ai-coach-chat.pages.dev/",
    sourceUrl: "https://github.com/viveklog/ai-coach-chat",
  },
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

export function Projects() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const reveal = prefersReducedMotion ? false : { opacity: 0, y: 12 };
  const visible = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-28 overflow-hidden border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 -z-10 h-56 w-56 bg-[radial-gradient(circle,rgba(96,165,250,0.07)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(96,165,250,0.10)_0%,transparent_68%)]"
      />

      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <motion.div
          initial={reveal}
          whileInView={visible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="lg:col-span-5"
        >
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(96,165,250,0.55)]"
            />
            SELECTED PROJECTS
          </p>
          <h2
            id="projects-heading"
            className="max-w-xl text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground"
          >
            Independent engineering projects.
          </h2>
        </motion.div>

        <motion.p
          initial={reveal}
          whileInView={visible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            delay: prefersReducedMotion ? 0 : 0.08,
          }}
          className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:col-span-7"
        >
          An independent project demonstrating full-stack development,
          real-time communication and AI-powered product integration.
        </motion.p>
      </div>

      <div className="mt-12 lg:mt-16">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : index * 0.05,
            }}
            className="grid overflow-hidden rounded-xl border border-border/90 bg-surface/55 shadow-[0_20px_50px_-38px_rgba(37,99,235,0.72)] transition-[border-color,box-shadow] duration-200 hover:border-accent/25 hover:shadow-[0_24px_54px_-34px_rgba(37,99,235,0.82)] lg:grid-cols-12"
          >
            <div
              aria-hidden="true"
              className="relative flex min-h-56 items-center justify-center border-b border-border/80 bg-background/35 px-6 lg:col-span-5 lg:min-h-[32rem] lg:border-b-0 lg:border-r"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.09)_0%,transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.12)_0%,transparent_58%)]"
              />
              <div className="relative text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                  AI / Chat
                </p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
                  AI-Coach
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7 lg:col-span-7 lg:p-8 xl:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {project.category}
              </p>
              <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                {project.description}
              </p>

              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  My Contributions
                </h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="border-l border-accent/30 pl-4 text-sm leading-6 text-muted"
                    >
                      {contribution}
                    </li>
                  ))}
                </ul>
              </div>

              <ul
                aria-label={`${project.title} technology stack`}
                className="mt-7 flex flex-wrap gap-2"
              >
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-border/80 bg-background/50 px-2.5 py-1.5 text-xs font-medium text-muted"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open the AI-Coach-Chat live demo in a new tab"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-14px_var(--accent)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_22px_-12px_var(--accent)] active:translate-y-0"
                  >
                    Live Demo
                    <ExternalLink aria-hidden="true" size={16} />
                  </a>
                ) : null}
                {project.sourceUrl ? (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View the AI-Coach-Chat source code on GitHub in a new tab"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-surface/80 px-5 py-3 text-sm font-semibold text-foreground transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-surface active:translate-y-0"
                  >
                    Source Code
                    <ExternalLink aria-hidden="true" size={16} />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        ))}

        <motion.div
          initial={reveal}
          whileInView={visible}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.08 }}
          className="mt-6 border-t border-border pt-6 sm:mt-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            More projects coming soon
          </p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            I'm working on additional engineering projects. New project details
            will be added here.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
