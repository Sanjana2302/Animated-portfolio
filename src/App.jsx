import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import LanguageGreeting from "./components/Index";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import profileImg from "./assets/image.png";

function MainLayout() {
  const { scrollYProgress } = useScroll();

  // Image slides diagonally to right side — limited to 25vh down
  const x = useTransform(scrollYProgress, [0, 0.5], ["0vw", "28vw"]);
  const y = useTransform(scrollYProgress, [0, 0.5], ["0vh", "25vh"]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.4], ["50%", "24px"]);

  return (
    <div>
      <Hero />
      <Skills />

      {/* Single floating image that travels across both sections */}
      <motion.img
        src={profileImg}
        alt="Profile"
        style={{ x, y, borderRadius }}
        className="fixed z-50 object-cover w-40 h-40 -translate-x-1/2 -translate-y-1/2 border-4 shadow-2xl pointer-events-none top-1/2 left-1/2 md:w-56 md:h-56 border-zinc-700"
      />
    </div>
  );
}

function App() {
  const [showMain, setShowMain] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!showMain ? (
        <LanguageGreeting key="intro" onComplete={() => setShowMain(true)} />
      ) : (
        <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <MainLayout />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
