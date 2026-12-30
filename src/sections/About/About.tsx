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

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-28 border-b border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            ABOUT ME
          </p>

          <h2
            id="about-heading"
            className="max-w-xl text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-foreground"
          >
            Engineering products, solving problems, and bringing ideas to life.
          </h2>
        </div>

        <div className="max-w-2xl space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:col-span-7 lg:pt-11">
          <p>
            I am a Senior Software Engineer with 10+ years of experience building
            web applications and enterprise software. My core expertise is
            frontend engineering, with 7+ years of frontend development
            experience and 5+ years specializing in React.js.
          </p>
          <p>
            I have developed enterprise applications using React, JavaScript and
            TypeScript, translating business requirements and design concepts
            into maintainable software.
          </p>
          <p>
            My experience includes data visualization, workflow automation,
            real-time communication, API integrations and application
            modernization across enterprise products.
          </p>
          <p>
            I am expanding my engineering focus toward AI-powered products,
            using Python, FastAPI and LLM integrations in practical applications.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-8 border-t border-border pt-7 sm:mt-16 sm:pt-8 sm:grid-cols-2 lg:ml-[41.6667%]">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Education
          </h3>
          <div className="mt-5 space-y-1 text-sm font-medium text-foreground sm:text-base">
            <p>{education.degree}</p>
            <p className="text-muted">{education.institution}</p>
            <p className="text-muted">{education.university}</p>
            <p className="text-muted">{education.duration}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Certifications
          </h3>
          <ul className="mt-5 space-y-2 text-sm font-medium text-foreground sm:text-base">
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
