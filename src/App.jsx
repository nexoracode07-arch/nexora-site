import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Projects from "./components/sections/Projects";
import Process from "./components/sections/Process";
import Marquee from "./components/sections/Marquee";
import CallToAction from "./components/sections/CallToAction";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <Marquee />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
