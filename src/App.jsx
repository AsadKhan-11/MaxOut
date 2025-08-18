import "./App.css";
import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <div className="relative overflow-x-hidden ">
      <Navbar />
      <Hero />
      <About />
      <Pricing />
      <Testimonials />
    </div>
  );
}

export default App;
