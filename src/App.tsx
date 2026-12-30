import { MainLayout } from "./components/layout/MainLayout";
import { About } from "./sections/About/About";
import { Hero } from "./sections/Hero/Hero";

const sections = [
	{ id: "skills", title: "Skills" },
	{ id: "experience", title: "Experience" },
	{ id: "projects", title: "Projects" },
	{ id: "contact", title: "Contact" },
];

function App() {
	return (
		<MainLayout>
			<Hero />
			<About />

			<div className="space-y-6 pt-12 sm:pt-16">
				{sections.map((section) => (
					<section
						key={section.id}
						id={section.id}
						aria-labelledby={`${section.id}-heading`}
						className="scroll-mt-28 rounded-xl border border-border bg-surface p-6 sm:p-8"
					>
						<h2
							id={`${section.id}-heading`}
							className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
						>
							{section.title}
						</h2>
						<p className="mt-3 text-base leading-7 text-muted">
							{section.title} content will be added here.
						</p>
					</section>
				))}
			</div>
		</MainLayout>
	);
}

export default App;
