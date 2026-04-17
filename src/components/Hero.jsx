import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative h-screen w-full bg-black text-white overflow-hidden">

      {/* Background Video */}
      <video autoPlay muted loop playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover opacity-30"
      >
        <source src="/video/bgvideo.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-[1] bg-black/60" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

        {/* spacer so text sits below where floating image will be */}
        <div className="w-40 h-40 md:w-56 md:h-56 mb-8" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xs uppercase tracking-[0.4em] text-zinc-500 mb-3"
        >
          Full Stack Developer & Designer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-tight mb-4"
        >
          Creative <span className="text-zinc-500">Individual.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-sm md:text-base text-zinc-400 max-w-lg mb-10"
        >
          I turn ideas into realities that people can see, use, and connect with.
        </motion.p>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-xs text-zinc-600 uppercase tracking-widest"
        >
          ↓ Scroll
        </motion.div>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-5 md:gap-8 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
        {["Home", "Skills", "Portfolio", "Reviews"].map((item) => (
          <button key={item} className="text-white text-xs uppercase font-semibold hover:text-zinc-400 transition-colors">
            {item}
          </button>
        ))}
        <button className="bg-orange-500 text-white px-5 py-2 rounded-full text-xs uppercase font-bold hover:bg-orange-600 transition-all">
          Contact me
        </button>
      </div>
    </div>
  );
}
