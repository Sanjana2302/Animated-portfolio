import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profileImg from "../assets/image.png";

export default function SmoothPortfolio() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Hero -> Services Transitions
  // Image scales up and shifts left to align with "What I do best?"
  const imageScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.7]);
  const imageX = useTransform(scrollYProgress, [0.3, 0.6], ["0%", "-35%"]);
  const imageY = useTransform(scrollYProgress, [0.3, 0.6], ["0%", "20%"]);

  // Text fades out as we scroll to services
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const servicesOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

  return (
    <div ref={containerRef} className="relative text-white bg-black">
      {/* SECTION 1: STICKY VIEWPORT */}
      <div className="sticky top-0 flex items-center justify-center w-full h-screen overflow-hidden">
        {/* Background Video (stays consistent) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 z-0 object-cover w-full h-full opacity-30"
        >
          <source src="/video/bgvideo.mp4" type="video/mp4" />
        </video>

        {/* 1. HERO TEXT (Fades Out) */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute z-10 flex items-center justify-between w-full px-10 pointer-events-none"
        >
          <h1 className="text-[10vw] font-black tracking-tighter">NIKOLA</h1>
          <h1 className="text-[10vw] font-black tracking-tighter text-right">
            RADESKI
          </h1>
        </motion.div>

        {/* 2. THE MOVING IMAGE (Transitions between sections) */}
        <motion.div
          style={{ scale: imageScale, x: imageX, y: imageY }}
          className="relative z-20 w-[350px] h-[550px] rounded-[80px] overflow-hidden shadow-2xl border border-white/10"
        >
          <img
            src={profileImg}
            alt="Profile"
            className="object-cover w-full h-full"
          />
        </motion.div>

        {/* 3. SERVICES TEXT (Fades In) */}
        <motion.div
          style={{ opacity: servicesOpacity }}
          className="absolute z-10 grid w-full max-w-6xl grid-cols-2 px-10"
        >
          <div className="col-start-2">
            {" "}
            {/* Offset to make room for the shifted image */}
            <span className="text-sm tracking-widest text-orange-500 uppercase">
              / Services
            </span>
            <h2 className="mt-4 text-6xl font-bold leading-tight">
              What I do best?
            </h2>
            <p className="max-w-md mt-6 text-lg text-zinc-400">
              I lead brands, teams, and projects – creating design, web, and
              marketing solutions that make a real impact.
            </p>
            {/* Service List Example */}
            <div className="mt-12 space-y-8">
              <div className="pt-4 border-t border-zinc-800">
                <span className="text-sm text-zinc-500">01.</span>
                <h3 className="text-2xl font-bold">Web Design</h3>
              </div>
              <div className="pt-4 border-t border-zinc-800">
                <span className="text-sm text-zinc-500">02.</span>
                <h3 className="text-2xl font-bold">Product Design</h3>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* HEIGHT SPACER: Determines how long the scroll takes */}
      <div className="h-[300vh]" />
    </div>
  );
}
