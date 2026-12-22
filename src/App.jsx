import { Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileCta from "./components/MobileCta";
import Seo from "./components/Seo";
import ScrollManager from "./components/ScrollManager";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Exercises from "./pages/Exercises";
import Pricing from "./pages/Pricing";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import ExerciseCategory from "./pages/ExerciseCategory";
import NotFound from "./pages/NotFound";
import { useReveal } from "./hooks/useReveal";
import { useLocation } from "react-router-dom";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Exercises />
      <Pricing />
      <Faq />
      <Contact />
    </>
  );
}

function Layout() {
  const { pathname } = useLocation();
  useReveal([pathname]);

  return (
    <>
      <Seo />
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Routes>
          <Route index element={<Home />} />
          <Route path="exercises/:category" element={<ExerciseCategory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Layout />
    </LanguageProvider>
  );
}
