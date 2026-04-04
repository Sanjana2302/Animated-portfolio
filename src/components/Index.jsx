// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Button } from "@/components/ui/button"; // shadcn/ui button

// const heroPhrases = ["नमस्कार,", "नमस्ते,", "Hello,"];

// const Index = () => {
//   const [index, setIndex] = useState(0);

//   // 1. Language Switching Logic
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex((prevIndex) => (prevIndex + 1) % heroPhrases.length);
//     }, 2500); // Changes every 2.5 seconds
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="relative min-h-screen w-full bg-[#000000] text-white overflow-hidden font-sans">
//       {/* 2. Moving Polygon Background Shape */}
//       <motion.div
//         className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.2]"
//         animate={{
//           // Floating up/down and subtle rotation
//           y: [-30, 30, -30],
//           rotate: [0, 5, 0],
//         }}
//         transition={{
//           duration: 10, // Slow, relaxed motion
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       >
//         {/* A simple blurred polygon matching the SS */}
//         <div
//           className="w-[800px] h-[800px] bg-zinc-900 rounded-[40%] blur-[120px]"
//           style={{
//             clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
//           }}
//         />
//       </motion.div>

//       {/* 3. Noise Overlay Texture (Optional but adds premium look) */}
//       <div className="absolute inset-0 z-1 pointer-events-none opacity-[0.03] bg-[url('/noise.svg')]" />

//       {/* Hero Content (Foreground) */}
//       <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
//         <div className="max-w-5xl">
//           {/* Animated Multilingual Hello */}
//           <div className="overflow-hidden h-[1.2em] mb-4">
//             <AnimatePresence mode="wait">
//               <motion.h1
//                 key={index}
//                 // Text Slides up from invisible
//                 initial={{ y: 80, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 exit={{ y: -80, opacity: 0 }}
//                 transition={{ type: "spring", damping: 15, stiffness: 100 }}
//                 className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight"
//               >
//                 {heroPhrases[index]}
//               </motion.h1>
//             </AnimatePresence>
//           </div>

//           {/* Subheading */}
//           <motion.h2
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5, duration: 1 }}
//             className="text-6xl md:text-8xl font-bold tracking-tighter text-zinc-500 leading-tight mb-8"
//           >
//             Creative <br /> individual.
//           </motion.h2>

//           {/* Body Text and CTA */}
//           <motion.p
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8 }}
//             className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12"
//           >
//             I turn ideas into realities that people can see, use, and connect
//             with.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1 }}
//             className="flex flex-col sm:flex-row gap-4 justify-center"
//           >
//             <Button
//               variant="outline"
//               className="rounded-full px-10 py-6 border-zinc-800 text-base hover:bg-zinc-900"
//             >
//               Explore Work
//             </Button>
//             <Button className="rounded-full px-10 py-6 bg-white text-black text-base hover:bg-zinc-200">
//               Get In Touch
//             </Button>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Index;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const languages = [
  { greeting: 'Hello', language: 'English' },
  { greeting: 'Привет', language: 'Russian' },
  { greeting: 'Hola', language: 'Spanish' },
  { greeting: 'Bonjour', language: 'French' },
  { greeting: 'Hallo', language: 'German' },
  { greeting: '你好', language: 'Chinese' },
  { greeting: 'مرحبا', language: 'Arabic' },
  { greeting: 'こんにちは', language: 'Japanese' },
];

export default function LanguageGreeting({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev === languages.length - 1) {
          setTimeout(() => onComplete(), 500);
          return prev;
        }
        return prev + 1;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-black flex items-center justify-center z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.5, rotateZ: -10 }}
          animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
          exit={{ opacity: 0, scale: 0.5, rotateZ: 10 }}
          transition={{ duration: 0.4 }}
          className="mb-4"
        >
          <h1 className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            {languages[currentIndex].greeting}
          </h1>
          <p className="text-xl text-gray-400 mt-4">{languages[currentIndex].language}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

