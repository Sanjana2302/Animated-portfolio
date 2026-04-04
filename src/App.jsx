import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LanguageGreeting from "./components/Index";
import Hero from "./components/Hero";

function App() {
  const [showHero, setShowHero] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!showHero ? (
        <LanguageGreeting key="intro" onComplete={() => setShowHero(true)} />
      ) : (
        <Hero key="hero" />
      )}
    </AnimatePresence>
  );
}

export default App;
