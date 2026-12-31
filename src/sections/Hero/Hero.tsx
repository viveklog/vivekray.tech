import { useSyncExternalStore } from "react";
import { motion } from "motion/react";

const engineeringFocus = [
	{ number: "01", title: "Product Engineering" },
	{ number: "02", title: "Data-driven Applications" },
	{ number: "03", title: "Workflow Automation" },
	{ number: "04", title: "Real-time Systems" },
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

export function Hero() {
	const prefersReducedMotion = useSyncExternalStore(
		subscribeToReducedMotion,
		getReducedMotionSnapshot,
		getServerReducedMotionSnapshot,
	);

	const reveal = prefersReducedMotion ? false : { opacity: 0, y: 10 };
	const visible = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

	return (
		<section
			id="home"
			aria-labelledby="hero-heading"
			className="relative isolate scroll-mt-28 overflow-hidden border-b border-border pb-14 pt-4 sm:pb-16 sm:pt-6 lg:pb-20 lg:pt-10"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute right-8 top-16 -z-10 h-56 w-56 bg-[radial-gradient(circle,rgba(96,165,250,0.12)_0%,rgba(96,165,250,0.04)_35%,transparent_68%)] blur-xl dark:bg-[radial-gradient(circle,rgba(96,165,250,0.16)_0%,rgba(96,165,250,0.05)_38%,transparent_68%)] sm:right-16 sm:h-64 sm:w-64 lg:right-[18%] lg:h-72 lg:w-72"
			/>

			<div className="mx-auto grid w-full max-w-6xl gap-10 md:gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-12">
				<motion.div
					initial={reveal}
					animate={visible}
					transition={{
						duration: prefersReducedMotion ? 0 : 0.5,
						ease: [0.22, 1, 0.36, 1],
					}}
					className="lg:col-span-7"
				>
					<motion.p
						initial={reveal}
						animate={visible}
						transition={{
							duration: prefersReducedMotion ? 0 : 0.4,
							delay: prefersReducedMotion ? 0 : 0.05,
						}}
						className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted sm:mb-6"
					>
						<span
							aria-hidden="true"
							className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(96,165,250,0.65)]"
						/>
						HELLO, I'M VIVEK KUMAR
					</motion.p>

					<motion.h1
						id="hero-heading"
						initial={reveal}
						animate={visible}
						transition={{
							duration: prefersReducedMotion ? 0 : 0.5,
							delay: prefersReducedMotion ? 0 : 0.1,
						}}
						className="max-w-[44rem] text-[clamp(2.75rem,5.25vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
					>
						<span className="block">Senior Software Engineer</span>
						<span className="mt-3 block max-w-[40rem] text-[clamp(1.35rem,2.15vw,2rem)] font-medium leading-[1.25] tracking-[-0.025em] text-foreground/75">
							building modern software and AI-powered products.
						</span>
					</motion.h1>

					<motion.p
						initial={reveal}
						animate={visible}
						transition={{
							duration: prefersReducedMotion ? 0 : 0.42,
							delay: prefersReducedMotion ? 0 : 0.18,
						}}
						className="mt-6 max-w-[38rem] text-lg font-medium leading-[1.5] text-foreground sm:text-xl lg:mt-7"
					>
						Engineering software that solves real-world problems.
					</motion.p>

					<motion.p
						initial={reveal}
						animate={visible}
						transition={{
							duration: prefersReducedMotion ? 0 : 0.42,
							delay: prefersReducedMotion ? 0 : 0.23,
						}}
						className="mt-4 max-w-[39rem] text-base leading-7 text-muted sm:text-[17px]"
					>
						10+ years of software engineering experience, with 7+ years in
						frontend development and 5+ years specializing in React.js. Focused
						on enterprise applications, modern web technologies and AI-powered
						product engineering.
					</motion.p>

					<motion.ul
						aria-label="Core technologies"
						initial={reveal}
						animate={visible}
						transition={{
							duration: prefersReducedMotion ? 0 : 0.42,
							delay: prefersReducedMotion ? 0 : 0.28,
						}}
						className="mt-5 flex flex-wrap gap-2"
					>
						{["React.js", "TypeScript", "Python", "FastAPI", "LLM Integration"].map(
							(technology) => (
								<li
									key={technology}
									className="rounded-full border border-border/80 bg-surface/70 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.11em] text-muted"
								>
									{technology}
								</li>
							),
						)}
					</motion.ul>

					<motion.div
						initial={reveal}
						animate={visible}
						transition={{
							duration: prefersReducedMotion ? 0 : 0.42,
							delay: prefersReducedMotion ? 0 : 0.32,
						}}
						className="mt-7 flex flex-col gap-3 sm:flex-row"
					>
						<a
							href="#projects"
							className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-14px_var(--accent)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_22px_-12px_var(--accent)] active:translate-y-0"
						>
							View Projects
						</a>
						<a
							href="#contact"
							className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-surface/80 px-6 py-3 text-sm font-semibold text-foreground transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-surface active:translate-y-0"
						>
							Contact Me
						</a>
					</motion.div>
				</motion.div>

				<motion.aside
					aria-labelledby="engineering-focus-heading"
					initial={reveal}
					animate={visible}
					transition={{
						duration: prefersReducedMotion ? 0 : 0.5,
						delay: prefersReducedMotion ? 0 : 0.22,
					}}
					className="lg:col-span-5 lg:justify-self-end"
				>
					<div className="w-full max-w-md rounded-xl border border-border/90 bg-surface/55 p-5 shadow-[0_16px_40px_-32px_rgba(37,99,235,0.75)] sm:p-6 lg:w-[21rem] lg:border-accent/15">
						<h2
							id="engineering-focus-heading"
							className="text-xs font-semibold uppercase tracking-[0.22em] text-muted"
						>
							Engineering Focus
						</h2>

						<ol className="mt-3">
							{engineeringFocus.map((item) => (
								<li
									key={item.number}
									className="grid grid-cols-[2.25rem_1fr] items-center gap-3 border-t border-border/80 py-3.5 first:border-t-0 first:pt-1"
								>
									<span className="text-xs font-semibold tabular-nums text-accent">
										{item.number}
									</span>
									<h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
										{item.title}
									</h3>
								</li>
							))}
						</ol>
					</div>
				</motion.aside>
			</div>
		</section>
	);
}
