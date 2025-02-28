import Navbar from "./Navbar/navbar";
import Home from "./Home/home";
import About from "./About/about";
import Service from "./Service/service";
import Work from "./Work/work";

export default function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Service />
      <Work />
    </div>
  );
}
