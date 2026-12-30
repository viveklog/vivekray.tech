import { Mail, ExternalLink } from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "contactvivekray@gmail.com",
    href: "mailto:contactvivekray@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/vkray",
    href: "https://www.linkedin.com/in/vkray/",
    icon: ExternalLink,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/viveklog",
    href: "https://github.com/viveklog/",
    icon: ExternalLink,
    external: true,
  },
] as const;

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-28 py-16 sm:py-20 lg:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            CONTACT
          </p>
          <h2
            id="contact-heading"
            className="max-w-xl text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-foreground"
          >
            Let's build something meaningful.
          </h2>
        </div>

        <div className="lg:col-span-7 lg:pt-11">
          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            I'm always interested in connecting with people, discussing
            engineering opportunities, and exploring ideas around software
            development and AI-powered products. Feel free to reach out.
          </p>

          <ul className="mt-8 border-t border-border">
            {contactLinks.map((link) => {
              const Icon = link.icon;

              return (
                <li key={link.label} className="border-b border-border">
                  <a
                    href={link.href}
                    aria-label={
                      link.external
                        ? `Visit Vivek Kumar on ${link.label} (opens in a new tab)`
                        : `Email Vivek Kumar at ${link.value}`
                    }
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="group grid min-h-16 grid-cols-[1.75rem_7rem_1fr] items-center gap-3 py-4 text-sm sm:grid-cols-[1.75rem_8rem_1fr] sm:text-base"
                  >
                    <Icon
                      aria-hidden="true"
                      size={18}
                      strokeWidth={1.75}
                      className="text-accent"
                    />
                    <span className="font-semibold text-foreground">
                      {link.label}
                    </span>
                    <span className="break-all text-right text-muted transition-colors group-hover:text-accent sm:text-left">
                      {link.value}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
