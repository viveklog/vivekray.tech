import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

interface ExperienceProject {
  name: string;
  period?: string;
  description: string;
  contribution: string;
  technologies: readonly string[];
}

interface Employment {
  company: string;
  position: string;
  duration: string;
  location?: string;
  current?: boolean;
  projects?: readonly ExperienceProject[];
  projectNames?: readonly string[];
}

const employmentHistory: readonly Employment[] = [
  {
    company: "Programming.com",
    position: "Senior Software Engineer",
    duration: "April 2025 – Present",
    location: "Bengaluru",
    current: true,
    projects: [
      {
        name: "Lens Analytics & Data Visualization Plugin",
        period: "May 2026 – Present",
        description:
          "Lens Analytics and data visualization plugin developed for SICK.",
        contribution:
          "Frontend implementation for analytics views and plugin integration in React and TypeScript.",
        technologies: ["React.js", "TypeScript", "Data Visualization"],
      },
      {
        name: "Real-Time Video Streaming Widget",
        period: "May 2026 – Present",
        description:
          "Real-time video streaming widget developed for SICK.",
        contribution:
          "Frontend implementation for real-time video experiences.",
        technologies: ["React.js", "TypeScript", "Real-Time Systems"],
      },
      {
        name: "Media Server Application",
        period: "May 2026 – Present",
        description:
          "Media server application developed for SICK.",
        contribution:
          "Frontend implementation for the media application experience.",
        technologies: ["React.js", "TypeScript", "Frontend Engineering"],
      },
      {
        name: "CPA Dashboard — CPM Report Module",
        period: "August 2025 – May 2026",
        description:
          "CPA dashboard and CPM report module developed for Honeywell.",
        contribution:
          "Frontend implementation for dashboard views and report interfaces.",
        technologies: ["React.js", "TypeScript", "Data Visualization"],
      },
      {
        name: "Forge Low-Code/No-Code Integration Platform",
        period: "April 2025 – July 2025",
        description:
          "Low-code/no-code integration platform work within the Honeywell Forge ecosystem.",
        contribution:
          "Frontend implementation for integration workflows and platform interfaces.",
        technologies: ["React.js", "TypeScript", "Workflow Integration"],
      },
    ],
  },
  {
    company: "Trify India Pvt. Ltd.",
    position: "Web Developer",
    duration: "April 2023 – May 2024",
    projects: [
      {
        name: "EV Fleet Management System",
        description:
          "A fleet management application for EV charging station operations.",
        contribution:
          "Web application development for the fleet management experience.",
        technologies: ["Frontend Development", "Web Application"],
      },
    ],
  },
  {
    company: "Mitra Robot India Pvt. Ltd.",
    position: "Frontend Developer – React",
    duration: "June 2021 – March 2023",
    projectNames: ["Robot Fleet Management System"],
  },
  {
    company: "Invento Makerspaces Pvt. Ltd.",
    position: "Frontend Developer",
    duration: "March 2018 – May 2021",
  },
  {
    company: "Bluebotics Automation Pvt. Ltd.",
    position: "Embedded Engineer",
    duration: "August 2015 – February 2018",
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

export function Experience() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-28 border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            PROFESSIONAL EXPERIENCE
          </p>
          <h2
            id="experience-heading"
            className="max-w-xl text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-foreground"
          >
            A career shaped by product-focused software engineering.
          </h2>
        </div>

        <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:col-span-7 lg:pt-11">
          A decade of building software, solving engineering challenges and
          delivering enterprise applications.
        </p>
      </div>

      <div className="mt-12 lg:mt-16">
        {employmentHistory.map((employment, index) => (
          <motion.article
            key={employment.company}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.05,
            }}
            className={`grid gap-6 border-t border-border py-8 sm:py-10 lg:grid-cols-12 lg:gap-10 ${
              employment.current ? "lg:py-12" : ""
            }`}
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <BriefcaseBusiness
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.75}
                  className="text-accent"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {employment.current ? "Current" : "Previous"}
                </p>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {employment.company}
              </h3>
              <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
                {employment.position}
              </p>

              <div className="mt-4 space-y-2 text-sm text-muted">
                <p className="flex items-start gap-2">
                  <CalendarDays aria-hidden="true" size={15} className="mt-0.5 shrink-0" />
                  <span>{employment.duration}</span>
                </p>
                {employment.location ? (
                  <p className="flex items-start gap-2">
                    <MapPin aria-hidden="true" size={15} className="mt-0.5 shrink-0" />
                    <span>{employment.location}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-8">
              {employment.projects ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {employment.projects.map((project) => (
                    <details
                      key={project.name}
                      className="group border-t border-border pt-4 [&:not(:last-child)]:sm:pb-2"
                    >
                      <summary className="cursor-pointer list-none pr-6 text-base font-semibold text-foreground marker:hidden">
                        {project.name}
                        {project.period ? (
                          <span className="mt-1 block text-xs font-normal leading-5 text-muted">
                            {project.period}
                          </span>
                        ) : null}
                      </summary>
                      <div className="mt-3 space-y-3 pb-2 text-sm leading-6 text-muted">
                        <p>{project.description}</p>
                        <p>{project.contribution}</p>
                        <ul className="flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                          {project.technologies.map((technology) => (
                            <li
                              key={technology}
                              className="border border-border px-2 py-1 text-xs font-medium text-foreground"
                            >
                              {technology}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  ))}
                </div>
              ) : null}

              {employment.projectNames?.length ? (
                <ul className="mt-5 space-y-2 text-sm leading-6 text-muted lg:mt-0">
                  {employment.projectNames.map((projectName) => (
                    <li key={projectName} className="border-l border-border pl-3">
                      {projectName}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
