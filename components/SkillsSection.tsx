'use client';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import fullStackImg from '../Assets-port/full-stack-web-development.jpg';
import aiImg from '../Assets-port/ai - Copy.jpg';
import cloudImg from '../Assets-port/download.png';
import scriptImg from '../Assets-port/Script.jpg';

export function SkillsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction === 'left' ? -280 : 280, behavior: 'smooth' });
    }
  };

  const cards = [
    { img: fullStackImg.src, alt: 'Full Stack', title: 'Full Stack', desc: 'Frontend, backend & scalable web applications.', border: 'border-orange-500/20', gradient: 'from-orange-400 to-orange-600' },
    { img: aiImg.src, alt: 'AI / ML', title: 'AI / ML', desc: 'Intelligent systems, models & data-driven solutions.', border: 'border-blue-500/20', gradient: 'from-blue-400 to-blue-600' },
    { img: cloudImg.src, alt: 'Cloud', title: 'Cloud', desc: 'Deployment, infrastructure & scalable microservices.', border: 'border-yellow-500/20', gradient: 'from-yellow-400 to-yellow-600' },
    { img: scriptImg.src, alt: 'Scripting', title: 'Scripting', desc: 'Automation routines, tool-chains & rapid analysis.', border: 'border-green-500/20', gradient: 'from-green-400 to-green-600' },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 px-4 md:px-12 max-w-7xl mx-auto flex flex-col items-center border-t border-white/5">
      {/* Animated Diamond Dots */}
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
      <div className="text-xs text-accent-secondary font-bold tracking-[0.2em] mb-4 uppercase">02 - SKILLS</div>
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white tracking-wide">
        My <span className="text-accent-secondary">Tech Stack</span>
      </h2>

      {/* Arrow + Cards Row */}
      <div className="w-full flex items-center gap-2 md:gap-4">

        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="shrink-0 w-9 h-9 md:w-12 md:h-12 bg-[#1a1a1a] border-2 border-white/10 rounded-full flex items-center justify-center text-white shadow-xl hover:bg-orange-500/20 hover:border-orange-500/40 hover:scale-110 transition-all"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Scrollable Cards — fills remaining space, all 4 visible */}
        <div
          ref={scrollRef}
          className="flex-1 flex overflow-x-auto snap-x snap-mandatory gap-3 md:gap-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((card, i) => (
            <div
              key={i}
              className="shrink-0 w-[70vw] sm:w-[45vw] md:flex-1 md:min-w-[180px] snap-center bg-[#0c0c0c] border border-white/5 rounded-3xl p-5 md:p-6 flex flex-col items-center text-center relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 pb-8"
            >
              <div className={`w-20 h-20 mb-5 rounded-2xl overflow-hidden border ${card.border} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500`}>
                <img src={card.img} alt={card.alt} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <p className="text-xs text-text-muted leading-relaxed">{card.desc}</p>
              <div className={`absolute bottom-0 left-6 right-6 h-1 bg-linear-to-r ${card.gradient} rounded-t-full`} />
            </div>
          ))}
        </div>

        {/* Right Arrow — sits inline to the right of cards */}
        <button
          onClick={() => scroll('right')}
          className="shrink-0 w-12 h-12 bg-[#1a1a1a] border-2 border-white/10 rounded-full flex items-center justify-center text-white shadow-xl hover:bg-orange-500/20 hover:border-orange-500/40 hover:scale-110 transition-all"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

      </div>
    </section>
  );
}
