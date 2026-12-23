import Navbar from "./Navbar";
import Home from "./Home";
import Gallery from "./Gallery";
import Contact from "./Contact";
import Donate from "./Donate";
import About from "./About";

import "./App.css";

import { LanguageProvider } from "./LanguageContext";

function App() {
  return (

    <LanguageProvider>

      <Navbar />

      <Home />
      <About/>
      <Gallery/>
      <Contact/>
      <Donate/>

    </LanguageProvider>

  );
}

export default App;