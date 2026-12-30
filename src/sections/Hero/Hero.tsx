const engineeringFocus = [
  { number: "01", title: "Product Engineering" },
  { number: "02", title: "Data-driven Applications" },
  { number: "03", title: "Workflow Automation" },
  { number: "04", title: "Real-time Systems" },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-28 border-b border-border pb-12 sm:pb-16 lg:min-h-[calc(100svh-9rem)] lg:pb-20"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10 xl:gap-16">
        <div className="lg:col-span-8">
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            HELLO, I'M VIVEK KUMAR
          </p>

          <h1
            id="hero-heading"
            className="max-w-5xl text-[clamp(3.25rem,7.5vw,7rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-foreground"
          >
            <span className="block">Senior Software Engineer</span>
            <span className="block">
              building modern software and AI-powered products.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-xl font-medium leading-relaxed text-foreground sm:text-2xl lg:text-[1.75rem]">
            Engineering software that solves real-world problems.
          </p>

          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            10+ years of software engineering experience, with 7+ years in
            frontend development and 5+ years specializing in React.js. Focused
            on enterprise applications, modern web technologies and AI-powered
            product engineering.
          </p>

          <ul
            aria-label="Core technologies"
            className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted"
          >
            {["React.js", "TypeScript", "Python", "FastAPI", "LLM Integration"].map(
              (technology) => (
                <li
                  key={technology}
                  className="border-r border-border pr-3 last:border-r-0 last:pr-0"
                >
                  {technology}
                </li>
              )
            )}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Contact Me
            </a>
          </div>
        </div>

        <aside
          aria-labelledby="engineering-focus-heading"
          className="border-t border-border pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pb-1 lg:pl-8 lg:pt-0 xl:pl-10"
        >
          <h2
            id="engineering-focus-heading"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-muted"
          >
            Engineering Focus
          </h2>

          <ol className="mt-5">
            {engineeringFocus.map((item) => (
              <li
                key={item.number}
                className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-border py-4 first:border-t-0 first:pt-0 sm:py-5"
              >
                <span className="pt-0.5 text-xs font-semibold tabular-nums text-accent">
                  {item.number}
                </span>
                <h3 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
                  {item.title}
                </h3>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
