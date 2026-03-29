'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

function ProjectCard({ project }: { project: any }) {
  return (
    <div className="group h-[480px] w-full perspective-[1000px]">
      <div className="relative h-full w-full transition-transform duration-700 transform-3d group-hover:transform-[rotateY(180deg)] rounded-[32px]">

        {/* FRONT FACE */}
        <div className="absolute inset-0 bg-[#111111] rounded-[32px] p-6 flex flex-col backface-hidden shadow-xl border border-white/5 overflow-hidden">
          {/* Top color line */}
          <div className={`absolute top-0 left-8 right-8 h-1 bg-linear-to-r ${project.topGradient} to-transparent rounded-b-full opacity-70 z-20`} />

          <div className="text-xs font-mono text-text-muted mt-2 tracking-widest">{project.number}</div>

          {/* Project Image Preview */}
          <div className="flex-1 relative mt-3 mb-3 rounded-2xl overflow-hidden border border-white/5 bg-[#0a0a0a] min-h-0">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className={`w-full h-full bg-linear-to-br ${project.placeholderGradient} opacity-20 flex items-center justify-center`}>
                <svg className="w-10 h-10 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-[#111111]/50 to-transparent pointer-events-none" />
          </div>

          {/* Title + Tags */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag: any, tagIdx: number) => (
                <span key={tagIdx} className={`text-xs font-bold px-4 py-1.5 rounded-full border-2 bg-transparent tracking-wide ${tag.className}`}>
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="absolute inset-0 bg-[#161616] rounded-[32px] p-8 flex flex-col items-center justify-center text-center backface-hidden transform-[rotateY(180deg)] border border-white/5 shadow-2xl">
          <div className={`w-12 h-12 rounded-full border ${project.ringBorder} flex items-center justify-center mb-6`}>
            <div className={`w-2 h-2 rounded-full ${project.ringBg}`} />
          </div>
          <p className="text-sm text-text-muted leading-relaxed mb-8 max-w-[90%] font-medium">{project.description}</p>
          <a href="#" className={`inline-flex items-center gap-2 text-md font-bold ${project.demoColor} hover:opacity-80 transition-opacity`}>
            View Demo <span>&rarr;</span>
          </a>
        </div>

      </div>
    </div>
  );
}

export function ProjectsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction === 'left' ? -420 : 420, behavior: 'smooth' });
    }
  };

  const projects = [
    {
      title: 'Potli',
      tags: [
        { name: 'Vercel', className: 'border-yellow-500 text-yellow-500' },
        { name: 'Budgeting', className: 'border-red-500 text-red-500' },
      ],
      number: '01 / 03',
      description: 'Personal finance ecosystem driving budget optimization, analytics, and dynamic forecasting.',
      topGradient: 'from-orange-500',
      ringBorder: 'border-orange-500/50',
      ringBg: 'bg-orange-500',
      demoColor: 'text-orange-500',
      image: '/potli.png',
      placeholderGradient: 'from-orange-500 to-orange-900',
    },
    {
      title: 'Shopsyra',
      tags: [
        { name: 'AI', className: 'border-blue-500 text-blue-500' },
        { name: 'Shopping', className: 'border-green-500 text-green-500' },
      ],
      number: '02 / 03',
      description: 'Intelligent analytics suite for smart commerce, cart optimization, and hyper-personalization.',
      topGradient: 'from-blue-500',
      ringBorder: 'border-blue-500/50',
      ringBg: 'bg-blue-500',
      demoColor: 'text-blue-500',
      image: '/shopsyra.png',
      placeholderGradient: 'from-blue-500 to-blue-900',
    },
    {
      title: 'Sorting Visualizer',
      tags: [
        { name: 'Front-End', className: 'border-orange-500 text-orange-500' },
        { name: 'Algorithms', className: 'border-yellow-500 text-yellow-500' },
      ],
      number: '03 / 03',
      description: 'Real-time algorithm metrics: comparisons, swaps, and execution time.',
      topGradient: 'from-yellow-500',
      ringBorder: 'border-yellow-500/50',
      ringBg: 'bg-yellow-500',
      demoColor: 'text-yellow-500',
      image: '',
      placeholderGradient: 'from-yellow-500 to-yellow-900',
    },
  ];

  return (
    <section id="projects" className="py-16 md:py-24 px-4 md:px-12 max-w-7xl mx-auto flex flex-col items-center border-t border-white/5">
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
      <div className="text-xs text-accent-secondary font-bold tracking-[0.2em] mb-4 uppercase">03 - PROJECTS</div>
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white tracking-wide">
        Featured <span className="text-accent-secondary">Work</span>
      </h2>
      <p className="text-sm text-text-muted mb-12">Hover a card to flip &amp; reveal details</p>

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

        {/* Cards Track — all 3 visible, scrollable for more */}
        <div
          ref={scrollRef}
          className="flex-1 flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-4"
        >
          {projects.map((project, idx) => (
            <div key={idx} className="shrink-0 w-[80vw] sm:w-[55vw] md:flex-1 md:min-w-[240px] snap-center">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="shrink-0 w-9 h-9 md:w-12 md:h-12 bg-[#1a1a1a] border-2 border-white/10 rounded-full flex items-center justify-center text-white shadow-xl hover:bg-orange-500/20 hover:border-orange-500/40 hover:scale-110 transition-all"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

      </div>
    </section>
  );
}
