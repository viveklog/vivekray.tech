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
      className="scroll-mt-28 border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            TECHNICAL EXPERTISE
          </p>
          <h2
            id="skills-heading"
            className="max-w-xl text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-foreground"
          >
            Tools and technologies for building complete products.
          </h2>
        </div>

        <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:col-span-7 lg:pt-11">
          Technologies, frameworks and engineering practices used to design and build software products.
        </p>
      </div>

      <div className="mt-12 grid border-t border-border sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.article
              key={category.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                delay: prefersReducedMotion ? 0 : index * 0.04,
              }}
              className={`border-b border-border px-0 py-7 sm:px-6 lg:px-8 ${
                index % 2 === 1 ? "sm:border-l" : ""
              } ${index % 3 !== 0 ? "lg:border-l" : ""}`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.75}
                  className="shrink-0 text-accent"
                />
                <h3 className="text-sm font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-5 space-y-2.5" aria-label={category.title}>
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm leading-6 text-muted sm:text-base"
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
