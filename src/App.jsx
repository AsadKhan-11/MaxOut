import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="relative overflow-x-hidden ">
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
