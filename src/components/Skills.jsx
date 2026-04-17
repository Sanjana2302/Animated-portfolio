import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const skills = [
  {
    title: "Web Development",
    desc: "Modern, fast & responsive web apps built with React & Node.js.",
    icon: "🌐",
  },
  {
    title: "ERP Solutions",
    desc: "End-to-end enterprise resource planning systems tailored to your business.",
    icon: "🏢",
  },
  {
    title: "UI / UX Design",
    desc: "Clean, intuitive interfaces that users love to interact with.",
    icon: "🎨",
  },
  {
    title: "Mobile Apps",
    desc: "Cross-platform mobile experiences for iOS and Android.",
    icon: "📱",
  },
];

export default function Skills() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className="relative bg-black"
      style={{ height: `${skills.length * 100 + 100}vh` }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0 bg-black" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-br from-zinc-900/40 to-black" />

        {/* Section Label */}
        <div className="absolute z-20 text-center -translate-x-1/2 top-12 left-1/2">
          <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
            What I Do
          </p>
          <h2 className="mt-1 text-2xl font-black text-white md:text-3xl">
            Skills & Services
          </h2>
        </div>

        {/* Left Side — Skill Cards one by one, stacked */}
        <div className="absolute inset-0 z-20 flex items-center px-8 md:px-20">
          <div className="relative w-full md:w-1/2" style={{ height: "200px" }}>
            {skills.map((skill, i) => (
              <SkillCard
                key={skill.title}
                skill={skill}
                scrollYProgress={scrollYProgress}
                index={i}
                total={skills.length}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillCard({ skill, scrollYProgress, index, total }) {
  const step = 0.8 / total;
  const start = 0.05 + index * step;
  const peak = Math.min(start + step * 0.3, 0.95);
  const end = Math.min(peak + step * 0.4, 0.97);
  const fadeOut = Math.min(end + step * 0.2, 1);

  const opacity = useTransform(
    scrollYProgress,
    [start, peak, end, fadeOut],
    [0, 1, 1, 0],
  );
  const y = useTransform(scrollYProgress, [start, peak], [50, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 max-w-md p-6 border rounded-2xl bg-white/5 border-white/10 backdrop-blur-md"
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{skill.icon}</span>
        <h3 className="text-xl font-bold text-white md:text-2xl">
          {skill.title}
        </h3>
      </div>
      <p className="text-sm leading-relaxed text-zinc-400">{skill.desc}</p>
    </motion.div>
  );
}
