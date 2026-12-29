const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <a
          href="#home"
          className="text-lg font-semibold tracking-tight text-foreground"
          aria-label="Vivek Kumar - go to home section"
        >
          Vivek Kumar
        </a>

        <nav aria-label="Primary navigation" className="w-full sm:w-auto">
          <ul className="flex items-center gap-1 overflow-x-auto pb-1 sm:justify-end sm:gap-2 sm:pb-0">
            {navigationItems.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
