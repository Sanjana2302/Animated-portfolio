// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";
// // Importing your local image
// import profileImg from "../assets/image.png";

// export default function HeroSection() {
//   const targetRef = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: targetRef,
//     offset: ["start start", "end end"],
//   });

//   const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
//   const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);

//   return (
//     <div ref={targetRef} className="relative h-[200vh] bg-black">
//       {/* Sticky Hero Container */}
//       <div className="sticky top-0 flex items-center justify-center w-full h-screen overflow-hidden">
//         {/* Background Video */}
//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           className="absolute inset-0 z-0 object-cover w-full h-full opacity-50"
//         >
//           <source src="/video/bgvideo.mp4" type="video/mp4" />
//         </video>

//         {/* Main Layout Grid */}
//         <div className="relative z-10 w-full max-w-[1600px] px-10 grid grid-cols-3 items-center">
//           {/* Left Column */}
//           <div className="flex flex-col items-start">
//             <span className="text-zinc-400 uppercase tracking-[0.3em] text-xs mb-4">
//               Award Winning Creative Leader
//             </span>
//             <h1 className="text-[9vw] font-black tracking-tighter text-white leading-none">
//               NIKOLA
//             </h1>
//           </div>

//           {/* Middle Column with your imported Image */}
//           <div className="flex justify-center">
//             <motion.div
//               style={{ scale: imageScale, y: imageY }}
//               className="w-[300px] h-[480px] md:w-[350px] md:h-[550px] rounded-[80px] overflow-hidden shadow-2xl border border-white/10"
//             >
//               <img
//                 src={profileImg}
//                 alt="Profile"
//                 className="object-cover w-full h-full"
//               />
//             </motion.div>
//           </div>

//           {/* Right Column */}
//           <div className="flex flex-col items-end text-right">
//             <span className="text-zinc-400 uppercase tracking-[0.3em] text-xs mb-4">
//               Designer & Founder
//             </span>
//             <h1 className="text-[9vw] font-black tracking-tighter text-white leading-none">
//               RADESKI
//             </h1>
//             <p className="mt-6 text-sm font-medium text-zinc-500">
//               Skopje, Macedonia — 08:34 GMT+2
//             </p>
//           </div>
//         </div>

//         {/* Floating Bottom Navigation */}
//         <div className="absolute z-30 flex items-center gap-10 px-8 py-3 -translate-x-1/2 border rounded-full shadow-2xl bottom-10 left-1/2 bg-white/5 backdrop-blur-xl border-white/10">
//           <button className="text-sm text-white transition-colors hover:text-zinc-400">
//             Home
//           </button>
//           <button className="text-sm text-white transition-colors hover:text-zinc-400">
//             Skills
//           </button>
//           <button className="text-sm text-white transition-colors hover:text-zinc-400">
//             About
//           </button>
//           <button className="text-sm font-bold text-white border-b border-white">
//             Portfolio
//           </button>
//           <button className="text-sm text-white transition-colors hover:text-zinc-400">
//             Reviews
//           </button>
//           <button className="px-6 py-2 ml-4 text-sm font-bold text-white transition-all bg-orange-500 rounded-full hover:bg-orange-600 hover:scale-105">
//             Contact me
//           </button>
//         </div>
//       </div>

//       {/* Space for scrolling */}
//       <div className="h-screen" />
//     </div>
//   );
// }

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profileImg from "../assets/image.png";

export default function HeroSection() {
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);

  return (
    <div ref={targetRef} className="relative h-[200vh] bg-black">
      {/* Sticky Container */}
      <div className="sticky top-0 flex items-center justify-center w-full h-screen px-4 overflow-hidden md:px-10">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 z-0 object-cover w-full h-full opacity-40"
        >
          <source src="/video/bgvideo.mp4" type="video/mp4" />
        </video>

        {/* Responsive Content Wrapper */}
        <div className="relative z-10 w-full max-w-[1400px] flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
          {/* Left Side: NIKOLA */}
          <div className="flex flex-col items-center order-2 md:items-start md:order-1">
            <span className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-[0.4em] mb-2 md:mb-4">
              Award Winning Creative Leader
            </span>
            <h1 className="text-[18vw] md:text-[10vw] font-black tracking-tighter text-white leading-[0.8] m-0">
              NIKOLA
            </h1>
          </div>

          {/* Center Image - Responsive Size */}
          <div className="relative flex justify-center order-1 md:order-2">
            <motion.div
              style={{ scale: imageScale, y: imageY }}
              className="w-[220px] h-[350px] sm:w-[280px] sm:h-[450px] lg:w-[350px] lg:h-[550px] rounded-[50px] sm:rounded-[80px] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5"
            >
              <img
                src={profileImg}
                alt="Profile"
                className="object-cover w-full h-full"
              />
            </motion.div>
          </div>

          {/* Right Side: RADESKI */}
          <div className="flex flex-col items-center order-3 text-center md:items-end md:text-right">
            <span className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-[0.4em] mb-2 md:mb-4">
              Designer & Founder
            </span>
            <h1 className="text-[18vw] md:text-[10vw] font-black tracking-tighter text-white leading-[0.8] m-0">
              RADESKI
            </h1>
            <p className="hidden mt-8 text-xs font-medium tracking-wider md:block text-zinc-500">
              Skopje, Macedonia — 08:34 GMT+2
            </p>
          </div>
        </div>

        {/* Responsive Bottom Navigation */}
        <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-fit bg-white/5 backdrop-blur-2xl border border-white/10 px-4 md:px-8 py-3 rounded-full flex items-center justify-center gap-4 md:gap-10 shadow-2xl z-30">
          <nav className="items-center hidden gap-6 sm:flex md:gap-8">
            <button className="text-white text-[10px] md:text-xs uppercase font-semibold hover:text-zinc-400 transition-colors">
              Home
            </button>
            <button className="text-white text-[10px] md:text-xs uppercase font-semibold hover:text-zinc-400 transition-colors">
              Skills
            </button>
            <button className="text-white text-[10px] md:text-xs uppercase font-semibold border-b border-white pb-1">
              Portfolio
            </button>
            <button className="text-white text-[10px] md:text-xs uppercase font-semibold hover:text-zinc-400 transition-colors">
              Reviews
            </button>
          </nav>
          <button className="bg-orange-500 text-white px-5 md:px-7 py-2 rounded-full text-[10px] md:text-xs uppercase font-bold hover:bg-orange-600 transition-all active:scale-95 shadow-lg shadow-orange-500/20">
            Contact me
          </button>
        </div>
      </div>

      {/* Scroll Trigger Area */}
      <div className="h-screen" />
    </div>
  );
}
