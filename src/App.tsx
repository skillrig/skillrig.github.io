import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WhyDifferent } from "./components/WhyDifferent";
import { HowItShips } from "./components/HowItShips";
import { Workflow } from "./components/Workflow";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <WhyDifferent />
        <HowItShips />
        <Workflow />
      </main>
      <Footer />
    </>
  );
}

export default App;
