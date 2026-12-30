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

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-28 border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            SELECTED PROJECTS
          </p>
          <h2
            id="projects-heading"
            className="max-w-xl text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-foreground"
          >
            Independent engineering projects.
          </h2>
        </div>

        <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:col-span-7 lg:pt-11">
          A collection of applications and engineering solutions developed to
          explore modern software architecture, integrations and AI-powered
          experiences.
        </p>
      </div>

      <div className="mt-12 lg:mt-16">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.05,
            }}
            className="grid gap-8 border-t border-border py-8 sm:py-10 lg:grid-cols-12 lg:gap-10"
          >
            <div
              aria-hidden="true"
              className="flex min-h-52 items-center justify-center border border-border bg-surface lg:col-span-5 lg:min-h-80"
            >
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                  AI / Chat
                </p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  AI-Coach
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {project.category}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                {project.description}
              </p>

              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  My Contributions
                </h4>
                <ul className="mt-4 space-y-3">
                  {project.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="border-l border-border pl-4 text-sm leading-6 text-muted sm:text-base"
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
                    className="border border-border px-3 py-1.5 text-xs font-medium text-foreground"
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
                    rel="noreferrer"
                    aria-label="Open the AI-Coach-Chat live demo in a new tab"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    Live Demo
                    <ExternalLink aria-hidden="true" size={16} />
                  </a>
                ) : null}
                {project.sourceUrl ? (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View the AI-Coach-Chat source code on GitHub in a new tab"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    Source Code
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        ))}

        <div className="border-t border-border py-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            More projects coming soon
          </p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
            I'm working on additional engineering projects. New project details
            will be added here.
          </p>
        </div>
      </div>
    </section>
  );
}
