import {
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import {
	BrainCircuit,
	Cloud,
	Database,
	Monitor,
	Server,
	Sparkles,
	ShieldCheck,
	type LucideIcon,
} from "lucide-react";
import {
	animate,
	motion,
	useMotionValue,
	useTransform,
	type MotionValue,
} from "motion/react";

interface EcosystemNodeConfig {
	icon: LucideIcon;
	label: string;
	position: string;
}

const ecosystemNodes: EcosystemNodeConfig[] = [
	{
		icon: Monitor,
		label: "Frontend / UX",
		position: "left-1/2 top-[16%] -translate-x-1/2 -translate-y-1/2 sm:top-[15%] lg:top-[12%]",
	},
	{
		icon: BrainCircuit,
		label: "AI / LLM",
		position: "left-[79.4%] top-[33%] -translate-x-1/2 -translate-y-1/2 sm:left-[80.3%] sm:top-[32.5%] lg:left-[82.9%] lg:top-[32.8%]",
	},
	{
		icon: Server,
		label: "Backend / API",
		position: "left-[79.4%] top-[67%] -translate-x-1/2 -translate-y-1/2 sm:left-[80.3%] sm:top-[67.5%] lg:left-[82.9%] lg:top-[67.2%]",
	},
	{
		icon: Database,
		label: "Data / Database",
		position: "left-1/2 top-[84%] -translate-x-1/2 -translate-y-1/2 sm:top-[85%] lg:top-[88%]",
	},
	{
		icon: Cloud,
		label: "Cloud / Deployment",
		position: "left-[20.6%] top-[67%] -translate-x-1/2 -translate-y-1/2 sm:left-[19.7%] sm:top-[67.5%] lg:left-[17.1%] lg:top-[67.2%]",
	},
	{
		icon: ShieldCheck,
		label: "Testing / Monitoring",
		position: "left-[20.6%] top-[33%] -translate-x-1/2 -translate-y-1/2 sm:left-[19.7%] sm:top-[32.5%] lg:left-[17.1%] lg:top-[32.8%]",
	},
];

interface SvgPoint {
	x: number;
	y: number;
}

interface EcosystemConnector {
	from: SvgPoint;
	to: SvgPoint;
}

interface EcosystemNodeProps {
	node: EcosystemNodeConfig;
	orbitRotation: MotionValue<number>;
}

function EcosystemNode({ node, orbitRotation }: EcosystemNodeProps) {
	const Icon = node.icon;
	const counterRotation = useTransform(orbitRotation, (rotation) => -rotation);

	return (
		<div
			className={`absolute z-10 w-[25%] min-w-[4rem] sm:w-[30%] sm:min-w-[5.75rem] lg:w-[25%] ${node.position}`}
		>
			<motion.div
				style={{ rotate: counterRotation }}
			>
				<div
					data-ecosystem-card
					className="flex min-h-[3.75rem] w-full flex-col items-center justify-center gap-1 rounded-xl border border-border/90 bg-surface/90 px-1 py-1 text-center shadow-[0_12px_30px_-24px_var(--accent)] backdrop-blur-sm sm:min-h-[4.5rem] sm:flex-row sm:justify-start sm:gap-2 sm:px-2.5 sm:text-left lg:flex-col lg:justify-center lg:gap-1 lg:px-2 lg:text-center"
				>
					<span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent sm:h-7 sm:w-7 lg:h-8 lg:w-8">
						<Icon className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem] lg:h-[1.125rem] lg:w-[1.125rem]" strokeWidth={1.8} />
					</span>
					<span className="min-w-0 max-w-full whitespace-normal break-normal text-[0.45rem] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-foreground sm:text-[0.59rem] lg:text-[0.62rem]">
						{node.label}
					</span>
				</div>
			</motion.div>
		</div>
	);
}

interface EcosystemConnectorDotProps {
	connector: EcosystemConnector;
	progress: MotionValue<number>;
}

const DOT_RADIUS = 2.25;
const DOT_PROGRESS_START = 0.12;
const DOT_PROGRESS_END = 0.88;

function EcosystemConnectorDot({ connector, progress }: EcosystemConnectorDotProps) {
	const dotProgress = useTransform(
		progress,
		(value) => DOT_PROGRESS_START + (DOT_PROGRESS_END - DOT_PROGRESS_START) * value,
	);
	const cx = useTransform(
		dotProgress,
		(value) => connector.from.x + (connector.to.x - connector.from.x) * value,
	);
	const cy = useTransform(
		dotProgress,
		(value) => connector.from.y + (connector.to.y - connector.from.y) * value,
	);
	const glowRadius = useTransform(dotProgress, (value) => {
		const midpointPulse = 1 - Math.abs(value - 0.5) * 2;
		return DOT_RADIUS + midpointPulse * 0.75;
	});
	const glowOpacity = useTransform(dotProgress, (value) => {
		const midpointPulse = 1 - Math.abs(value - 0.5) * 2;
		return 0.68 + midpointPulse * 0.32;
	});

	return (
		<motion.circle
			cx={cx}
			cy={cy}
			r={glowRadius}
			fill="var(--accent)"
			stroke="var(--surface)"
			strokeWidth="1.25"
			style={{
				opacity: glowOpacity,
				filter: "drop-shadow(0 0 3.5px var(--accent))",
			}}
		/>
	);
}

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
	const orbitRotation = useMotionValue(0);
	const orbitRef = useRef<HTMLDivElement>(null);
	const svgRef = useRef<SVGSVGElement>(null);
	const centerCircleRef = useRef<HTMLDivElement>(null);
	const [ecosystemConnectors, setEcosystemConnectors] = useState<EcosystemConnector[]>([]);
	const connectorProgress = useTransform(orbitRotation, (rotation) =>
		prefersReducedMotion
			? 0.5
			: 0.5 + 0.5 * Math.cos((rotation * Math.PI) / 180),
	);

	useLayoutEffect(() => {
		const orbit = orbitRef.current;
		const svg = svgRef.current;
		const centerCircle = centerCircleRef.current;
		if (!orbit || !svg || !centerCircle) return;

		const updateConnectorGeometry = () => {
			const viewBox = svg.viewBox.baseVal;
			const layoutWidth = orbit.clientWidth;
			if (!layoutWidth || !viewBox.width) return;

			const scale = viewBox.width / layoutWidth;
			const centerRect = centerCircle.getBoundingClientRect();
			const circleCenterX = centerRect.left + centerRect.width / 2;
			const circleCenterY = centerRect.top + centerRect.height / 2;
			const centerX = viewBox.x + viewBox.width / 2;
			const centerY = viewBox.y + viewBox.height / 2;
			const circleRadius = (centerCircle.offsetWidth / 2) * scale;
			const radians = (orbitRotation.get() * Math.PI) / 180;
			const cosine = Math.cos(radians);
			const sine = Math.sin(radians);
			const cards = orbit.querySelectorAll<HTMLElement>("[data-ecosystem-card]");

			setEcosystemConnectors(
				Array.from(cards, (card) => {
					const rect = card.getBoundingClientRect();
					const screenDx = rect.left + rect.width / 2 - circleCenterX;
					const screenDy = rect.top + rect.height / 2 - circleCenterY;

					const localDx = screenDx * cosine + screenDy * sine;
					const localDy = -screenDx * sine + screenDy * cosine;
					const cardCenter = {
						x: centerX + localDx * scale,
						y: centerY + localDy * scale,
					};

					const outwardDx = cardCenter.x - centerX;
					const outwardDy = cardCenter.y - centerY;
					const cardDistance = Math.hypot(outwardDx, outwardDy);
					if (!cardDistance) {
						return {
							from: { x: centerX, y: centerY },
							to: { x: centerX, y: centerY },
						};
					}

					const unitOutX = outwardDx / cardDistance;
					const unitOutY = outwardDy / cardDistance;
					const halfWidth = (rect.width * scale) / 2;
					const halfHeight = (rect.height * scale) / 2;
					const cardEdgeDistance = Math.min(
						halfWidth / Math.abs(unitOutX),
						halfHeight / Math.abs(unitOutY),
					);
					const cardEdge = {
						x: cardCenter.x - unitOutX * cardEdgeDistance,
						y: cardCenter.y - unitOutY * cardEdgeDistance,
					};
					const circleEdge = {
						x: centerX + unitOutX * circleRadius,
						y: centerY + unitOutY * circleRadius,
					};

					return {
						from: cardEdge,
						to: circleEdge,
					};
				}),
			);
		};

		updateConnectorGeometry();
		const unsubscribeOrbit = orbitRotation.on("change", updateConnectorGeometry);
		const resizeObserver = new ResizeObserver(updateConnectorGeometry);
		resizeObserver.observe(orbit);
		resizeObserver.observe(centerCircle);
		orbit.querySelectorAll<HTMLElement>("[data-ecosystem-card]").forEach((card) =>
			resizeObserver.observe(card),
		);
		window.addEventListener("resize", updateConnectorGeometry);

		return () => {
			unsubscribeOrbit();
			resizeObserver.disconnect();
			window.removeEventListener("resize", updateConnectorGeometry);
		};
	}, [orbitRotation]);

	useEffect(() => {
		if (prefersReducedMotion) {
			orbitRotation.set(0);
			return;
		}

		const orbitAnimation = animate(orbitRotation, 360, {
			duration: 42,
			repeat: Infinity,
			ease: "linear",
		});

		return () => orbitAnimation.stop();
	}, [orbitRotation, prefersReducedMotion]);

	const reveal = prefersReducedMotion ? false : { opacity: 0, y: 10 };
	const visible = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

	return (
		<section
			id="home"
			aria-labelledby="hero-heading"
			className="relative isolate scroll-mt-28 overflow-hidden border-b border-border pb-14 pt-4 sm:pb-16 sm:pt-6 lg:pb-20 lg:pt-10"
		>
			<motion.div
				aria-hidden="true"
				animate={{
					opacity: prefersReducedMotion ? 1 : [0.72, 1, 0.72],
				}}
				transition={{
					duration: prefersReducedMotion ? 0 : 22,
					repeat: prefersReducedMotion ? 0 : Infinity,
					ease: "easeInOut",
				}}
				className="pointer-events-none absolute left-1/2 top-[72%] -z-10 aspect-square w-[min(120vw,34rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08)_0%,rgba(139,92,246,0.025)_38%,transparent_72%)] lg:left-[76%] lg:top-1/2 dark:bg-[radial-gradient(ellipse_at_center,rgba(96,165,250,0.17)_0%,rgba(139,92,246,0.07)_38%,transparent_72%)]"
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
					aria-hidden="true"
					initial={reveal}
					animate={visible}
					transition={{
						duration: prefersReducedMotion ? 0 : 0.5,
						delay: prefersReducedMotion ? 0 : 0.22,
					}}
					className="flex w-full flex-col items-center lg:col-span-5"
				>
					<div
						className="relative aspect-square w-full max-w-[22rem] sm:max-w-[30rem] lg:max-w-[34rem] xl:max-w-[36rem]"
					>
						<motion.div
							ref={orbitRef}
							className="absolute inset-3"
							style={{ rotate: orbitRotation }}
						>
							<svg
								ref={svgRef}
								viewBox="0 0 400 400"
								fill="none"
								className="absolute inset-0 h-full w-full text-border"
							>
								<circle
									cx="200"
									cy="200"
									r="145"
									stroke="currentColor"
									strokeOpacity="0.28"
									strokeWidth="1"
									strokeDasharray="2 9"
								/>
								{ecosystemConnectors.map((connector, index) => (
									<path
										key={`connector-${index}`}
										d={`M${connector.from.x} ${connector.from.y} L${connector.to.x} ${connector.to.y}`}
										stroke="var(--accent)"
										strokeOpacity="0.42"
										strokeWidth="1.5"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								))}
								{ecosystemConnectors.map((connector, index) => (
									<EcosystemConnectorDot
										key={`connector-dot-${index}`}
										connector={connector}
										progress={connectorProgress}
									/>
								))}
							</svg>

							{ecosystemNodes.map((node) => (
								<EcosystemNode
									key={node.label}
									node={node}
									orbitRotation={orbitRotation}
								/>
							))}
						</motion.div>

						<motion.div
							ref={centerCircleRef}
							className="absolute left-1/2 top-1/2 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full sm:h-32 sm:w-32 lg:h-36 lg:w-36"
							animate={{
								scale: prefersReducedMotion ? 1 : [1, 1.035, 1],
							}}
							transition={{
								duration: prefersReducedMotion ? 0 : 5.2,
								repeat: prefersReducedMotion ? 0 : Infinity,
								ease: "easeInOut",
							}}
						>
							<motion.span
								className="absolute inset-0 rounded-full bg-accent/10 blur-xl"
								animate={{
									opacity: prefersReducedMotion ? 0.35 : [0.35, 0.65, 0.35],
								}}
								transition={{
									duration: prefersReducedMotion ? 0 : 5.2,
									repeat: prefersReducedMotion ? 0 : Infinity,
									ease: "easeInOut",
								}}
							/>
							<div className="absolute inset-1 rounded-full border border-accent/20 bg-gradient-to-br from-surface via-violet-500/5 to-accent/10 shadow-[0_12px_38px_-24px_var(--accent)]" />
							<div className="absolute inset-3 rounded-full border border-violet-500/20" />
							<div className="relative flex flex-col items-center gap-1 text-center">
								<Sparkles className="h-8 w-8 text-accent sm:h-6 sm:w-6 lg:h-7 lg:w-7" strokeWidth={1.7} />
								<span className="text-[0.38rem] font-bold uppercase leading-[1.05] tracking-[0.05em] text-foreground sm:text-[0.6rem] sm:leading-tight sm:tracking-[0.14em] lg:text-[0.65rem]">
									Intelligent
									<br />
									Product
								</span>
							</div>
						</motion.div>
					</div>
				</motion.aside>
			</div>
		</section>
	);
}
