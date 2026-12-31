import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

interface ExperienceProject {
  name: string;
  period?: string;
  description?: string;
  contribution?: string;
  technologies: readonly string[];
  group?: "SICK" | "Honeywell";
}

interface Employment {
  company: string;
  position: string;
  duration: string;
  location?: string;
  current?: boolean;
  projects?: readonly ExperienceProject[];
  projectNames?: readonly string[];
  description?: string;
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
          "Independently developed a configurable analytics and data visualization plugin for SICK's Dynamic Dashboard, taking the implementation from mockups through product integration. Built interactive ECharts visualizations, configurable chart options, data filtering, rule-based conditions, and chart, table and split views. Implemented a rule builder supporting conditional expressions, JSONPath query generation, aggregation, grouping and sorting.",
        technologies: ["React.js", "TypeScript", "ECharts", "JSONPath"],
        group: "SICK",
      },
      {
        name: "Real-Time Video Streaming Widget",
        period: "May 2026 – Present",
        description:
          "Integrated real-time video streaming and playback capabilities into a React-based application using WebSocket, HLS and WebRTC technologies.",
        technologies: ["React.js", "WebSocket", "HLS", "WebRTC"],
        group: "SICK",
      },
      {
        name: "Media Server Application",
        period: "May 2026 – Present",
        description:
          "Maintained a legacy media server application, resolving frontend bugs and UI issues to support application reliability and usability.",
        technologies: ["React.js", "Frontend Engineering"],
        group: "SICK",
      },
      {
        name: "CPA Dashboard — CPM Report Module",
        period: "August 2025 – May 2026",
        description:
          "Contributed to the modernization of Honeywell's CPA Dashboard from Angular to React. Developed the CPM reporting module, including report interfaces, business logic, API integration and data visualizations, with supporting tests.",
        technologies: ["React.js", "Angular", "TypeScript", "Jest", "React Testing Library"],
        group: "Honeywell",
      },
      {
        name: "Forge Low-Code/No-Code Integration Platform",
        period: "April 2025 – July 2025",
        description:
          "Contributed to the frontend architecture of a low-code/no-code integration platform. Built reusable React components and a workflow editor using React Flow, including custom nodes, drag-and-drop interactions, connections and workflow linking. Integrated APIs and implemented workflow management capabilities, including CRUD operations and filtering. Applied code splitting and lazy loading.",
        technologies: ["React.js", "React Flow", "TypeScript", "REST APIs"],
        group: "Honeywell",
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
          "Built an EV fleet management dashboard from scratch for charging station operations. Developed more than 10 dynamic charts, integrated REST APIs, managed application state using Redux and React Query, and incorporated Google Maps to visualize charging stations and vehicle journeys.",
        technologies: ["React.js", "Redux", "React Query", "REST APIs", "Google Maps"],
      },
    ],
  },
  {
    company: "Mitra Robot India Pvt. Ltd.",
    position: "Frontend Developer – React",
    duration: "June 2021 – March 2023",
    projects: [
      {
        name: "Robot Fleet Management System",
        description:
          "Developed frontend capabilities for a robot fleet management platform supporting remote robot control, health monitoring and navigation. Integrated ROS and APIs for live robot locations, maps and LiDAR data, implemented visualizations using Canvas.js, and improved frontend performance.",
        technologies: ["React.js", "Canvas.js", "ROS", "REST APIs"],
      },
    ],
  },
  {
    company: "Invento Makerspaces Pvt. Ltd.",
    position: "Frontend Developer",
    duration: "March 2018 – May 2021",
    description:
      "Developed configurable user interface panels using HTML, CSS and JavaScript. Redesigned website experiences with a focus on responsive layouts, performance and SEO. Also developed landing pages, animations, forms and Excel-based automation.",
  },
  {
    company: "Bluebotics Automation Pvt. Ltd.",
    position: "Embedded Engineer",
    duration: "August 2015 – February 2018",
    description:
      "Developed frontend interfaces integrated with embedded systems for robotics applications, contributing to user interface development and system integration.",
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

interface ProjectCardProps {
  project: ExperienceProject;
  index: number;
  prefersReducedMotion: boolean;
}

function ProjectCard({ project, index, prefersReducedMotion }: ProjectCardProps) {
  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.38,
        delay: prefersReducedMotion ? 0 : index * 0.035,
      }}
      className="rounded-xl border border-border/90 bg-surface/55 p-5 shadow-[0_16px_40px_-36px_rgba(37,99,235,0.72)] transition-[border-color,box-shadow] duration-200 hover:border-accent/25 hover:shadow-[0_18px_44px_-32px_rgba(37,99,235,0.82)] sm:p-6"
    >
      {project.period ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          {project.period}
        </p>
      ) : null}

      <h4 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
        {project.name}
      </h4>

      {project.description ? (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          {project.description}
        </p>
      ) : null}

      {project.contribution ? (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          {project.contribution}
        </p>
      ) : null}

      <ul
        className="mt-5 flex flex-wrap gap-2"
        aria-label={`${project.name} technologies`}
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
    </motion.article>
  );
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
      className="relative scroll-mt-28 overflow-hidden border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 -z-10 h-56 w-56 bg-[radial-gradient(circle,rgba(96,165,250,0.07)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(96,165,250,0.10)_0%,transparent_68%)]"
      />

      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="lg:col-span-5"
        >
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(96,165,250,0.55)]"
            />
            PROFESSIONAL EXPERIENCE
          </p>
          <h2
            id="experience-heading"
            className="max-w-xl text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground"
          >
            A career shaped by product-focused software engineering.
          </h2>
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            delay: prefersReducedMotion ? 0 : 0.08,
          }}
          className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:col-span-7 lg:pb-1"
        >
          A decade of building software, solving engineering challenges and
          delivering enterprise applications.
        </motion.p>
      </div>

      <div className="relative mt-12 lg:mt-16">
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-[5px] top-10 hidden w-px bg-border lg:block"
        />

        {employmentHistory.map((employment, employerIndex) => (
          <motion.article
            key={employment.company}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.42,
              delay: prefersReducedMotion ? 0 : employerIndex * 0.05,
            }}
            className="relative grid gap-7 border-t border-border py-8 first:border-t-0 first:pt-0 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:py-12"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-12 hidden h-3 w-3 rounded-full border-2 border-accent/60 bg-background lg:block"
            />

            <div className="lg:col-span-4 lg:pl-8">
              <div className="flex items-center gap-3">
                <BriefcaseBusiness
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.75}
                  className="text-accent"
                />
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                    employment.current ? "text-accent" : "text-muted"
                  }`}
                >
                  {employment.current ? "Current" : "Previous"}
                </p>
              </div>

              <h3
                className={`mt-4 font-semibold tracking-tight text-foreground ${
                  employment.current
                    ? "text-2xl sm:text-[1.75rem]"
                    : "text-xl sm:text-2xl"
                }`}
              >
                {employment.company}
              </h3>
              <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
                {employment.position}
              </p>

              {employment.description ? (
                <p className="mt-4 max-w-md text-sm leading-6 text-muted">
                  {employment.description}
                </p>
              ) : null}

              <div className="mt-5 space-y-2 text-sm text-muted">
                <p className="flex items-start gap-2">
                  <CalendarDays
                    aria-hidden="true"
                    size={15}
                    className="mt-0.5 shrink-0"
                  />
                  <span>{employment.duration}</span>
                </p>
                {employment.location ? (
                  <p className="flex items-start gap-2">
                    <MapPin
                      aria-hidden="true"
                      size={15}
                      className="mt-0.5 shrink-0"
                    />
                    <span>{employment.location}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-8">
              {employment.projects ? (
                <div className="space-y-6">
                  {(["SICK", "Honeywell"] as const).map((group) => {
                    const groupedProjects = employment.projects?.filter(
                      (project) => project.group === group,
                    );

                    if (!groupedProjects?.length) {
                      return null;
                    }

                    return (
                      <div key={group}>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                          {group}
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2">
                          {groupedProjects.map((project, projectIndex) => (
                            <ProjectCard
                              key={project.name}
                              project={project}
                              index={projectIndex}
                              prefersReducedMotion={prefersReducedMotion}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}

                  {employment.projects
                    .filter((project) => !project.group)
                    .map((project, projectIndex) => (
                      <ProjectCard
                        key={project.name}
                        project={project}
                        index={projectIndex}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    ))}
                </div>
              ) : null}

              {employment.projectNames?.length ? (
                <ul className="space-y-2 text-sm leading-6 text-muted">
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
