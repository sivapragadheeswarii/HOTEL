import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Menu from "./components/Menu.jsx";
import Specials from "./components/Specials.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Gallery from "./components/Gallery.jsx";
import Reservation from "./components/Reservation.jsx";
import Footer from "./components/Footer.jsx";
import Banner from "./components/Banner.jsx";
import InstaStrip from "./components/InstaStrip.jsx";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-saffron via-chili to-saffron"
    />
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Menu />
        <Marquee />
        <About />
        <Banner />
        <Specials />
        <Testimonials />
        <Gallery />
        <Reservation />
        <InstaStrip />
      </main>
      <Footer />
    </MotionConfig>
  );
}
