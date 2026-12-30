import { MainLayout } from "./components/layout/MainLayout";
import { About } from "./sections/About/About";
import { Contact } from "./sections/Contact/Contact";
import { Experience } from "./sections/Experience/Experience";
import { Hero } from "./sections/Hero/Hero";
import { Projects } from "./sections/Projects/Projects";
import { Skills } from "./sections/Skills/Skills";

function App() {
	return (
		<MainLayout>
			<Hero />
			<About />
			<Skills />
			<Experience />
			<Projects />
			<Contact />
		</MainLayout>
	);
}

export default App;
