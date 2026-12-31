import { useEffect, useState, useSyncExternalStore, type ComponentType } from "react";
import { motion } from "motion/react";
import {
	BriefcaseBusiness,
	FolderKanban,
	Mail,
	Moon,
	PanelsTopLeft,
	Sun,
	UserRound,
	type LucideProps,
} from "lucide-react";
import { useThemeContext } from "../../context/ThemeContext";

interface NavigationItem {
	label: string;
	mobileLabel: string;
	href: string;
	icon: ComponentType<LucideProps>;
}

const navigationItems: readonly NavigationItem[] = [
	{ label: "About", mobileLabel: "About", href: "#about", icon: UserRound },
	{ label: "Skills", mobileLabel: "Expertise", href: "#skills", icon: PanelsTopLeft },
	{ label: "Experience", mobileLabel: "Experience", href: "#experience", icon: BriefcaseBusiness },
	{ label: "Projects", mobileLabel: "Projects", href: "#projects", icon: FolderKanban },
	{ label: "Contact", mobileLabel: "Contact", href: "#contact", icon: Mail },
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

export function Header() {
	const [activeSection, setActiveSection] = useState("home");
	const { resolvedTheme, setPreference } = useThemeContext();
	const prefersReducedMotion = useSyncExternalStore(
		subscribeToReducedMotion,
		getReducedMotionSnapshot,
		getServerReducedMotionSnapshot,
	);
	const nextTheme = resolvedTheme === "light" ? "dark" : "light";
	const ThemeIcon = resolvedTheme === "light" ? Moon : Sun;
	const themeActionLabel = `Switch to ${nextTheme} mode`;

	useEffect(() => {
		const sectionIds = [
			"home",
			...navigationItems.map((item) => item.href.slice(1)),
		];

		const sections = sectionIds
			.map((sectionId) => document.getElementById(sectionId))
			.filter((section): section is HTMLElement => section !== null);

		if (sections.length === 0) {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const visibleEntries = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);

				if (visibleEntries[0]) {
					setActiveSection(visibleEntries[0].target.id);
				}
			},
			{
				rootMargin: "-20% 0px -65% 0px",
				threshold: [0.05, 0.25, 0.5],
			},
		);

		sections.forEach((section) => observer.observe(section));

		return () => observer.disconnect();
	}, []);

	return (
		<>
			<header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
				<div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
					<a
						href="#home"
						className="group inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-foreground transition-colors"
						aria-label="Vivek Kumar - go to home section"
					>
						<span
							aria-hidden="true"
							className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)] transition-transform duration-200 group-hover:scale-110"
						/>
						Vivek Kumar
					</a>

					<nav aria-label="Primary navigation" className="hidden sm:block">
						<ul className="flex items-center gap-1.5">
							{navigationItems.map((item) => {
								const isActive = activeSection === item.href.slice(1);

								return (
									<li key={item.href} className="shrink-0">
										<a
											href={item.href}
											aria-current={isActive ? "location" : undefined}
											className={`relative flex min-h-0 items-center rounded-md px-3.5 py-2 text-[13px] font-medium transition-[color,background-color] duration-200 ${
												isActive
													? "bg-surface-muted text-foreground"
													: "text-muted hover:bg-surface-muted/70 hover:text-foreground"
											}`}
										>
											{item.label}
										</a>
									</li>
								);
							})}
						</ul>
					</nav>

					<button
						type="button"
						onClick={() => setPreference(nextTheme)}
						className="flex h-11 w-11 items-center justify-center rounded-full border border-transparent p-2 text-foreground transition-[background-color,border-color,color] duration-200 hover:border-border hover:bg-surface-muted/70"
						aria-label={themeActionLabel}
						title={themeActionLabel}
					>
						<motion.div
							key={resolvedTheme}
							initial={prefersReducedMotion ? false : { opacity: 0, rotate: -18, scale: 0.8 }}
							animate={{ opacity: 1, rotate: 0, scale: 1 }}
							transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
						>
							<ThemeIcon className="h-4 w-4" aria-hidden="true" />
						</motion.div>
					</button>
				</div>
			</header>

			<nav
				aria-label="Mobile primary navigation"
				className="fixed inset-x-0 bottom-0 z-[60] border-t border-border/80 bg-background/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1 backdrop-blur-xl sm:hidden"
			>
				<ul className="grid w-full grid-cols-5 items-center gap-0.5">
					{navigationItems.map((item) => {
						const isActive = activeSection === item.href.slice(1);
						const Icon = item.icon;

						return (
							<li key={item.href} className="min-w-0">
								<a
									href={item.href}
									aria-label={item.label}
									aria-current={isActive ? "location" : undefined}
									className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-md px-0.5 py-1.5 text-center transition-[color,background-color] duration-200 ${
										isActive
											? "bg-surface-muted text-accent"
											: "text-muted hover:bg-surface-muted/70 hover:text-foreground"
									}`}
								>
									<Icon size={16} strokeWidth={1.75} aria-hidden="true" />
									<span className="block max-w-full whitespace-nowrap text-[10px] font-medium leading-none">
										{item.mobileLabel}
									</span>
								</a>
							</li>
						);
					})}
				</ul>
			</nav>
		</>
	);
}
