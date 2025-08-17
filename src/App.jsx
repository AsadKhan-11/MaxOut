import "./App.css";
import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";

function App() {
  return (
    <div className="relative overflow-x-hidden ">
      <Navbar />
      <Hero />
      <About />
      <Pricing />
    </div>
  );
}

export default App;
