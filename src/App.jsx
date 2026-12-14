import Navbar from "./components/Navbar/Navbar";
import useTheme from "./hooks/useTheme";
import "./components/Hero/Hero.css";
import Footer from "./components/footer/Footer";

import { Outlet, useLocation } from "react-router-dom";
import './styles/Background.css'
import { useEffect } from "react";

// Font - routes - order
// Home => hero - Portfolio - vision - contact Us
//Language
//Navbar
//Modalities
//Platform Advantages

//Contact Us
//Elbadr designs - teachers designs

export default function App() {
  const { toggleTheme } = useTheme();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);
  return (
    <>
      <Navbar onToggleTheme={toggleTheme} />
      <Outlet />
      <Footer />
    </>
  );
}



// <section>
//   <Banner />
// <SectionTitle
//   label={t.sections.valueLabel}
//   title={t.sections.valueTitle}
//   subtitle={t.sections.valueSubtitle}
// />
//   <Timeline />
//   <Banner />
//   <SectionTitle
//     label={t.sections.servicesLabel}
//     title={t.sections.servicesTitle}
//     subtitle={t.sections.servicesSubtitle}
//   />
//   <AboutCards />
//   <Carousel />
//   
//   
//   {/* Our Services */}
// </section>