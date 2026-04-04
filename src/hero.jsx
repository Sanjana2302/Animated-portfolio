// // import React from "react";
// // import { motion } from "framer-motion";

// // const Hero = () => {
// //   // Animation variants for the "Slide Up" effect
// //   const fadeInUp = {
// //     hidden: { opacity: 0, y: 60 },
// //     visible: {
// //       opacity: 1,
// //       y: 0,
// //       transition: { duration: 0.8, ease: [0.6, 0.01, -0.05, 0.95] },
// //     },
// //   };

// //   const stagger = {
// //     visible: { transition: { staggerChildren: 0.1 } },
// //   };

// //   return (
// //     <section className="relative h-screen w-full bg-[#000000] flex flex-col justify-center px-6 md:px-20 overflow-hidden">
// //       {/* Background Subtle Gradient */}
// //       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#1e1e1e,transparent)] pointer-events-none" />

// //       <motion.div
// //         initial="hidden"
// //         animate="visible"
// //         variants={stagger}
// //         className="relative z-10"
// //       >
// //         {/* Top Professional Label */}
// //         <motion.div
// //           variants={fadeInUp}
// //           className="flex items-center gap-2 mb-6"
// //         >
// //           <span className="h-[1px] w-8 bg-blue-600"></span>
// //           <p className="text-blue-500 font-mono tracking-widest text-sm uppercase">
// //             Java Full Stack Developer
// //           </p>
// //         </motion.div>

// //         {/* Main Name Heading - Folio Style */}
// //         <motion.h1
// //           variants={fadeInUp}
// //           className="text-white text-6xl md:text-[10rem] font-bold leading-[0.85] tracking-tighter uppercase"
// //         >
// //           Sanjana <br /> Pawar
// //         </motion.h1>

// //         {/* Short Bio / Description */}
// //         <motion.div variants={fadeInUp} className="mt-10 max-w-xl">
// //           <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
// //             Results-driven professional at{" "}
// //             <span className="text-white">Sarg Softech</span> with a focus on
// //             building high-performance web applications using React and Spring
// //             Boot. [cite: 6, 9]
// //           </p>
// //         </motion.div>

// //         {/* Call to Action Buttons */}
// //         <motion.div variants={fadeInUp} className="mt-12 flex flex-wrap gap-5">
// //           <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-blue-600 hover:text-white transition-colors duration-300">
// //             View My Projects
// //           </button>
// //           <a
// //             href="https://linkedin.com/in/sanjana-pawar-b48000325"
// //             target="_blank"
// //             className="px-8 py-4 border border-gray-700 text-white font-bold rounded-full hover:border-white transition-colors duration-300"
// //           >
// //             LinkedIn Profile
// //           </a>
// //         </motion.div>
// //       </motion.div>

// //       {/* Floating Decorative Element (Optional 3D feel) */}
// //       <motion.div
// //         animate={{ y: [0, -20, 0] }}
// //         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// //         className="absolute bottom-20 right-20 hidden lg:block"
// //       >
// //         <div className="w-32 h-32 rounded-full border border-blue-500/20 flex items-center justify-center">
// //           <div className="w-16 h-16 rounded-full bg-blue-600/10 blur-xl"></div>
// //         </div>
// //       </motion.div>
// //     </section>
// //   );
// // };
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";

// const Hero = () => {
//   return (
//     <section className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="max-w-4xl text-center"
//       >
//         <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
//           High performing designer. <br />
//           <span className="text-zinc-500">Creative individual.</span>
//         </h1>
//         <p className="text-lg md:text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
//           I turn ideas into realities that people can see, use, and connect
//           with.
//         </p>
//         <div className="flex gap-4 justify-center">
//           <Button
//             variant="outline"
//             className="rounded-full px-8 border-zinc-800 hover:bg-zinc-900"
//           >
//             View Work
//           </Button>
//           <Button className="rounded-full px-8 bg-white text-black hover:bg-zinc-200">
//             Contact Me
//           </Button>
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default Hero;

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getLocalTime = () => {
    return time.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-900" />
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 20, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 30, 0],
            y: [0, -20, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Top Badge */}
          <motion.div variants={itemVariants} className="inline-block">
            <div className="px-6 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 backdrop-blur-sm">
              <p className="text-cyan-300 text-sm font-medium">
                Award Winning Creative Leader
              </p>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-8xl md:text-9xl font-black tracking-tighter">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                NIKOLA
              </span>
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold text-white/80">
              Designer & Founder
            </h2>
            <h3 className="text-2xl md:text-4xl font-bold text-white/60">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                RADESKI
              </span>
            </h3>
          </motion.div>

          {/* Location & Time */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-white/70"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span>Skopje, Macedonia</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex items-center gap-2">
              <span>{getLocalTime()}</span>
              <span>GMT+2</span>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="pt-8">
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-cyan-400/50 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Work Together
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-cyan-400/50" size={32} />
      </motion.div>
    </section>
  );
}
