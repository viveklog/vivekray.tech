import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Code2, ExternalLink, Mail, Network } from "lucide-react";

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
		icon: Network,
		external: true,
	},
	{
		label: "GitHub",
		value: "github.com/viveklog",
		href: "https://github.com/viveklog/",
		icon: Code2,
		external: true,
	},
] as const;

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

function ConnectionGraphic({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
	const nodes = [
		{ x: 42, y: 42, ring: true },
		{ x: 120, y: 22, ring: false },
		{ x: 198, y: 42, ring: true },
		{ x: 214, y: 112, ring: false },
		{ x: 120, y: 158, ring: true },
		{ x: 26, y: 112, ring: false },
	];

	return (
		<motion.div
			aria-hidden="true"
			initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
			whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.6 }}
			transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.08 }}
			className="mb-5 h-32 w-full max-w-[13.5rem] sm:h-36 sm:max-w-[15.5rem] lg:h-40 lg:max-w-[17rem]"
		>
			<svg
				viewBox="0 0 240 180"
				fill="none"
				className="h-full w-full text-border"
			>
				{nodes.map(({ x, y }, index) => (
					<path
						key={`line-${index}`}
						d={`M120 90 L${x} ${y}`}
						stroke={index % 2 === 0 ? "var(--accent)" : "#8b5cf6"}
						strokeWidth="1"
						strokeOpacity={index % 2 === 0 ? "0.42" : "0.28"}
						strokeLinecap="round"
					/>
				))}

				<circle cx="120" cy="90" r="34" fill="var(--accent)" fillOpacity="0.045" stroke="var(--accent)" strokeOpacity="0.16" />
				<circle cx="120" cy="90" r="25" fill="var(--surface)" stroke="var(--accent)" strokeOpacity="0.48" strokeWidth="1.25" />
				<circle cx="120" cy="90" r="11" fill="var(--accent)" fillOpacity="0.10" stroke="var(--accent)" strokeOpacity="0.72" />
				<circle cx="120" cy="90" r="3.5" fill="var(--accent)" fillOpacity="0.9" />

				{nodes.map(({ x, y, ring }, index) => (
					<motion.g
						key={`node-${index}`}
						animate={prefersReducedMotion ? undefined : { opacity: [0.72, 1, 0.72] }}
						transition={{
							duration: prefersReducedMotion ? 0 : 5.2,
							delay: prefersReducedMotion ? 0 : index * 0.42,
							repeat: prefersReducedMotion ? 0 : Infinity,
							ease: "easeInOut",
						}}
					>
						{ring && (
							<circle cx={x} cy={y} r="23" fill="none" stroke="var(--accent)" strokeOpacity="0.18" strokeDasharray="2 5" />
						)}
						<circle cx={x} cy={y} r="13" fill="var(--surface)" stroke={index % 3 === 0 ? "var(--accent)" : "#8b5cf6"} strokeOpacity="0.58" strokeWidth="1.25" />
						<circle cx={x} cy={y} r="4.5" fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeOpacity="0.82" />
						<path
							d={`M${x - 4.5} ${y + 4} C${x - 4.5} ${y - 1} ${x - 2.5} ${y - 4} ${x} ${y - 4} C${x + 2.5} ${y - 4} ${x + 4.5} ${y - 1} ${x + 4.5} ${y + 4} C${x + 2} ${y + 6} ${x - 2} ${y + 6} ${x - 4.5} ${y + 4}Z`}
							fill={index % 3 === 0 ? "var(--accent)" : "#8b5cf6"}
							fillOpacity="0.72"
						/>
					</motion.g>
				))}

				<motion.circle
					r="2"
					fill="var(--accent)"
					animate={
						prefersReducedMotion
							? { cx: 42, cy: 42 }
							: {
									cx: [42, 120, 198, 214, 120, 26, 42],
									cy: [42, 22, 42, 112, 158, 112, 42],
								}
					}
					transition={{
						duration: prefersReducedMotion ? 0 : 8,
						repeat: prefersReducedMotion ? 0 : Infinity,
						ease: "easeInOut",
					}}
					style={{ filter: "drop-shadow(0 0 3px var(--accent))" }}
				/>
			</svg>
		</motion.div>
	);
}

export function Contact() {
	const prefersReducedMotion = useSyncExternalStore(
		subscribeToReducedMotion,
		getReducedMotionSnapshot,
		getServerReducedMotionSnapshot,
	);

	const reveal = prefersReducedMotion ? false : { opacity: 0, y: 12 };
	const visible = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

	return (
		<>
			<section
				id="contact"
				aria-labelledby="contact-heading"
				className="relative scroll-mt-28 overflow-hidden py-16 sm:py-20 lg:py-24"
			>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-56 w-56 bg-[radial-gradient(circle,rgba(96,165,250,0.07)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(96,165,250,0.10)_0%,transparent_68%)]"
				/>

				<div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-16">
					<motion.div
						initial={reveal}
						whileInView={visible}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
						className="lg:col-span-5"
					>
						<p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted sm:mb-5">
							<span
								aria-hidden="true"
								className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(96,165,250,0.55)]"
							/>
							CONTACT
						</p>

						<ConnectionGraphic prefersReducedMotion={prefersReducedMotion} />

						<h2
							id="contact-heading"
							className="max-w-xl text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground"
						>
							Let's build something meaningful.
						</h2>
					</motion.div>

					<motion.div
						initial={reveal}
						whileInView={visible}
						viewport={{ once: true, amount: 0.25 }}
						transition={{
							duration: prefersReducedMotion ? 0 : 0.45,
							delay: prefersReducedMotion ? 0 : 0.08,
						}}
						className="lg:col-span-7 lg:pt-2"
					>
						<p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
							I'm always interested in connecting with people, discussing
							engineering opportunities, and exploring ideas around software
							development and AI-powered products. Feel free to reach out.
						</p>

						<ul className="mt-8 grid gap-3 sm:mt-10">
							{contactLinks.map((link, index) => {
								const Icon = link.icon;

								return (
									<motion.li
										key={link.label}
										initial={reveal}
										whileInView={visible}
										whileHover={prefersReducedMotion ? undefined : { y: -3 }}
										viewport={{ once: true, amount: 0.2 }}
										transition={{
											duration: prefersReducedMotion ? 0 : 0.38,
											delay: prefersReducedMotion ? 0 : 0.12 + index * 0.04,
										}}
									>
										<a
											href={link.href}
											aria-label={
												link.external
													? `Visit Vivek Kumar on ${link.label} (opens in a new tab)`
													: `Email Vivek Kumar at ${link.value}`
											}
											target={link.external ? "_blank" : undefined}
											rel={link.external ? "noopener noreferrer" : undefined}
											className="group grid min-h-20 grid-cols-[2.75rem_1fr_auto] items-center gap-3 rounded-xl border border-border/90 bg-surface/55 px-4 py-4 shadow-[0_16px_40px_-38px_rgba(37,99,235,0.72)] transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/25 hover:bg-surface/75 hover:shadow-[0_18px_44px_-34px_rgba(37,99,235,0.82)] sm:px-5"
										>
											<span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/15 bg-accent/5 text-accent">
												<Icon
													aria-hidden="true"
													size={18}
													strokeWidth={1.75}
												/>
											</span>

											<span>
												<span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
													{link.label}
												</span>
												<span className="mt-1 block break-all text-sm font-medium text-foreground sm:text-base">
													{link.value}
												</span>
											</span>

											{link.external ? (
												<ExternalLink
													aria-hidden="true"
													size={16}
													className="text-muted transition-colors group-hover:text-accent"
												/>
											) : (
												<span
													aria-hidden="true"
													className="h-1.5 w-1.5 rounded-full bg-accent/70"
												/>
											)}
										</a>
									</motion.li>
								);
							})}
						</ul>
					</motion.div>
				</div>
			</section>

			<footer className="border-t border-border/80 py-6 sm:py-7">
				<div className="flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
					<p className="font-medium text-foreground">Vivek Kumar</p>
					<p>© 2026 Vivek Kumar. All rights reserved.</p>
				</div>
			</footer>
		</>
	);
}
