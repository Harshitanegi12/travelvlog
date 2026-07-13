import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Destination from "./components/Destination";
import Blog from "./components/Blog";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Destination />
      <Blog />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}

export default App;