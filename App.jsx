import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Identity from "./components/Identity";
import Services from "./components/Services";
import Process from "./components/Process";
import Solutions from "./components/Solutions";
import Contact from "./components/Contact";
import Location from "./components/Location";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Identity />
        <Services />
        <Process />
        <Solutions />
        <Contact />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;