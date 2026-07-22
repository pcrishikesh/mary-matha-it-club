import "bootstrap/dist/css/bootstrap.min.css";

import Header from "./components/header";
import HeroSection from "./components/main";
import Activities from "./components/activities";
import Contributions from "./components/contribu";
import WelcomeModal from "./components/welcomepop";
import NewsletterSection from "./components/Newsletter";
import Footer from "./components/footer";


import AOS from "aos";
import "aos/dist/aos.css";

import { useEffect } from "react";
function App() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <WelcomeModal/>
      <Header />
      <HeroSection />
      <Activities />
      <Contributions />
      <NewsletterSection/>
      <Footer/>
    </>
  );
}

export default App;
