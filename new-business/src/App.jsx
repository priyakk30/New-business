import "./App.css";
import Header from "./components/Header";
import Home from "./components/Home";
import ImageSlider from "./components/Imageslider";
import About from "./components/About";
import Services from "./components/Services";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-dark tex-light">
      <Header />
      <Home />
      <ImageSlider />
      <About />
      <Services />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}
export default App;