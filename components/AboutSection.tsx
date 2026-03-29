import { motion } from 'framer-motion';
import profileImg from '../Assets-port/unnamed.jpg';
export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center">
      <div className="flex gap-2 justify-center mb-6">
        {['bg-orange-500', 'bg-blue-500', 'bg-yellow-500', 'bg-green-500', 'bg-red-500'].map((color, i) => (
          <motion.div 
            key={i} 
            className={`w-2.5 h-2.5 rounded-sm transform rotate-45 ${color}`}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white tracking-wide">
        The <span className="text-accent-primary">Engineer</span> Behind The Code
      </h2>

      <div className="flex flex-col md:flex-row gap-16 w-full items-center">
        <div className="flex-1 space-y-6 text-text-muted text-base md:text-lg leading-relaxed max-w-2xl">
          <p>
            Just like a complex system, building scalable software requires elegant solutions — you just need the right architecture. I&apos;m a passionate engineer who turns intricate challenges into clean, highly-performant code.
          </p>
          <p>
            With expertise in full-stack web development, intelligent models, and robust cloud infrastructure, I bring ideas to life across the entire tech stack. Each project is a new puzzle, and I approach every one with curiosity and algorithmic precision.
          </p>
          <p className="italic text-accent-secondary font-medium tracking-wide mt-8 border-l-4 border-accent-secondary pl-4">
            "Any sufficiently complex algorithmic problem, broken down step by step, becomes beautifully simple."
          </p>
        </div>

        <div className="flex-1 flex flex-col items-center gap-8">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full relative p-1 bg-linear-to-br from-accent-primary to-accent-secondary shadow-[0_0_30px_rgba(255,81,47,0.3)]">
            <div className="w-full h-full bg-[#0a0a0a] rounded-full flex flex-col items-center justify-center border-4 border-[#0a0a0a] overflow-hidden relative">
              <img src={profileImg.src} alt="Engineer Behind Code" className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
            <div className="bg-[#111] border border-white/5 p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-accent-secondary flex justify-center items-center">10<span className="text-sm ml-1">+</span></div>
              <div className="text-[10px] text-text-muted font-bold tracking-widest uppercase mt-1">Core Techs</div>
            </div>
            <div className="bg-[#111] border border-white/5 p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-accent-secondary flex justify-center items-center">15<span className="text-sm ml-1">+</span></div>
              <div className="text-[10px] text-text-muted font-bold tracking-widest uppercase mt-1">Projects</div>
            </div>
            <div className="bg-[#111] border border-white/5 p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-accent-primary flex justify-center items-center">3<span className="text-sm ml-1">+</span></div>
              <div className="text-[10px] text-text-muted font-bold tracking-widest uppercase mt-1">Years Exp.</div>
            </div>
            <div className="bg-[#111] border border-white/5 p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-accent-primary flex justify-center items-center">100<span className="text-sm ml-1">+</span></div>
              <div className="text-[10px] text-text-muted font-bold tracking-widest uppercase mt-1">Commits</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
