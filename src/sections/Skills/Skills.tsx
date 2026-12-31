import { useSyncExternalStore, type ComponentType } from "react";
import { motion } from "motion/react";
import {
  BrainCircuit,
  Code2,
  Database,
  PanelsTopLeft,
  Server,
  Wrench,
  type LucideProps,
} from "lucide-react";

interface SkillCategory {
  title: string;
  skills: readonly string[];
  icon: ComponentType<LucideProps>;
}

const skillCategories: readonly SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript (ES6+)", "TypeScript"],
    icon: Code2,
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
    icon: PanelsTopLeft,
  },
  {
    title: "React Ecosystem",
    skills: [
      "React Hooks",
      "Redux",
      "Context API",
      "React Query",
      "React Router",
      "React Flow",
    ],
    icon: PanelsTopLeft,
  },
  {
    title: "Backend & API Development",
    skills: ["Python", "FastAPI", "Node.js", "REST APIs", "Axios"],
    icon: Server,
  },
  {
    title: "Databases",
    skills: ["MongoDB"],
    icon: Database,
  },
  {
    title: "Data Visualization",
    skills: ["ECharts", "Chart.js", "Canvas.js", "JSONPath"],
    icon: Code2,
  },
  {
    title: "AI & LLM Integration",
    skills: ["Mistral AI", "LLM Integration", "Prompt Engineering", "GetStream.io"],
    icon: BrainCircuit,
  },
  {
    title: "Real-Time Communication",
    skills: ["WebSocket", "Socket.io", "HLS", "WebRTC"],
    icon: Server,
  },
  {
    title: "Development Tools, Testing & AI Assistance",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Jest",
      "React Testing Library",
      "Figma",
      "ChatGPT",
      "Claude",
      "GitHub Copilot",
      "Cursor",
    ],
    icon: Wrench,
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

export function Skills() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-28 overflow-hidden border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 -z-10 h-56 w-56 bg-[radial-gradient(circle,rgba(96,165,250,0.07)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(96,165,250,0.10)_0%,transparent_68%)]"
      />

      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted sm:mb-6">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(96,165,250,0.55)]"
            />
            TECHNICAL EXPERTISE
          </p>
          <h2 id="skills-heading" className="sr-only">
            Technical Expertise
          </h2>
        </div>

        <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:col-span-7">
          Technologies, frameworks and engineering practices used to design and build software products.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.article
              key={category.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.38,
                delay: prefersReducedMotion ? 0 : index * 0.035,
              }}
              className="group flex min-h-56 flex-col rounded-xl border border-border/90 bg-surface/55 p-5 shadow-[0_16px_40px_-38px_rgba(37,99,235,0.72)] transition-[border-color,box-shadow] duration-200 hover:border-accent/25 hover:shadow-[0_20px_44px_-34px_rgba(37,99,235,0.82)] sm:p-6"
            >
              <div className="flex items-center gap-3 border-b border-border/80 pb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/15 bg-accent/5 text-accent">
                  <Icon
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.75}
                    className="shrink-0"
                  />
                </span>
                <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                  {category.title}
                </h3>
              </div>

              <ul
                className="mt-5 flex flex-wrap content-start gap-2"
                aria-label={category.title}
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border/80 bg-background/50 px-2.5 py-1.5 text-xs font-medium leading-4 text-muted transition-[border-color,color,background-color] duration-200 group-hover:border-accent/15 group-hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
