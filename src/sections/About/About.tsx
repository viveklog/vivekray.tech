const engineeringInterests = [
  "Product Engineering",
  "Full Stack Development",
  "Backend Systems",
  "AI-powered Applications",
  "System Design",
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
            I'm a Senior Software Engineer with 7+ years of experience building
            web applications and enterprise software. My work involves
            translating complex requirements into practical solutions,
            developing scalable application architectures, and creating intuitive
            experiences that solve real business problems.
          </p>
          <p>
            I've worked across analytics platforms, workflow automation,
            real-time systems, and data-driven applications, taking ownership of
            features from understanding requirements through implementation and
            delivery.
          </p>
          <p>
            Beyond frontend engineering, I'm actively building end-to-end
            applications involving backend services, Python, and AI integration.
            I enjoy exploring how modern AI capabilities can be combined with
            software engineering to create useful, intelligent products.
          </p>
          <p className="font-medium text-foreground">
            My focus is on building software that is reliable, maintainable, and
            genuinely valuable to its users.
          </p>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-7 sm:mt-16 sm:pt-8 lg:ml-[41.6667%]">
        <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
          Engineering Interests
        </h3>
        <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {engineeringInterests.map((interest, index) => (
            <li
              key={interest}
              className="flex items-start gap-3 border-b border-border pb-4 text-sm font-medium text-foreground sm:text-base"
            >
              <span className="pt-0.5 text-xs font-semibold tabular-nums text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{interest}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
