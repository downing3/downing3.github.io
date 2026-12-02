import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Photography from "./components/Photography";
import Dibs from "./components/Dibs";
import DibsTwo from "./components/DibsTwo";
import Mbta from "./components/Mbta";
import ProcureToPay from "./components/ProcureToPay";
import Scout from "./components/Scout";


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route exact path="/" element={<Hero />} />
        <Route exact path="/about" element={<AboutMe />} />
        <Route exact path="/projects" element={<Projects />} />
        <Route exact path="/contact" element={<Contact />} />
        <Route exact path="/photography" element={<Photography />} />
        <Route exact path="/dibs" element={<Dibs />} />
        <Route exact path="/dibstwo" element={<DibsTwo />} />
        <Route exact path="/mbta" element={<Mbta />} />
        <Route exact path="/procuretopay" element={<ProcureToPay />} />
        <Route exact path="/scout" element={<Scout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
