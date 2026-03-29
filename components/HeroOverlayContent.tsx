'use client';

import { motion, MotionValue, useTransform } from 'framer-motion';

interface HeroOverlayContentProps {
  scrollYProgress: MotionValue<number>;
}

export function HeroOverlayContent({ scrollYProgress }: HeroOverlayContentProps) {
  // Phase 1: 0% - 30% (Intro)
  // Fade in at 0%-5%, stay until 20%, fade out by 30%
  const opacityP1 = useTransform(scrollYProgress, [0, 0.05, 0.2, 0.3], [0, 1, 1, 0]);
  const xP1 = useTransform(scrollYProgress, [0, 0.05, 0.2, 0.3], [-100, 0, 0, -100]);

  // Phase 2: 30% - 65% (Identity)
  // Fade in at 30%-40%, stay until 55%, fade out by 65%
  const opacityP2 = useTransform(scrollYProgress, [0.3, 0.4, 0.55, 0.65], [0, 1, 1, 0]);
  const xP2 = useTransform(scrollYProgress, [0.3, 0.4, 0.55, 0.65], [100, 0, 0, 100]);

  // Phase 3: 65% - 100% (Call to Action)
  // Fade in at 65%-75%, stay
  const opacityP3 = useTransform(scrollYProgress, [0.65, 0.8, 1], [0, 1, 1]);
  const xP3 = useTransform(scrollYProgress, [0.65, 0.8], [-100, 0]);

  // Handle pointer events so buttons are only clickable when visible
  // Framer Motion transforms don't support literal 'auto'/'none' values directly this way without complaining in TS sometimes,
  // so we will just use a simple value hook, or use pointer-events-auto globally inside the motion.div wrapper with conditional styling 
  // but opacity handles visibility. Pointer-events are disabled on the parent, so we enable it on internal elements.

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">

      {/* Intro Phase */}
      <motion.div
        className="absolute inset-y-0 left-4 md:left-16 lg:left-32 flex flex-col items-start justify-center max-w-xs sm:max-w-lg md:max-w-2xl pr-4 md:pr-0"
        style={{ opacity: opacityP1, x: xP1 }}
      >
        <h1 className="font-bold text-4xl sm:text-5xl md:text-7xl tracking-tight mb-3 md:mb-4 text-white">
          Hello, I&apos;m<br/>
          <span className="bg-linear-to-r from-accent-primary to-accent-secondary text-transparent bg-clip-text">Satwik Sai</span>
        </h1>
        <p className="text-base md:text-2xl text-text-muted font-medium tracking-wide">
          Software Engineer &amp; Builder
        </p>
      </motion.div>

      {/* Identity Phase */}
      <motion.div
        className="absolute inset-y-0 right-4 md:right-16 lg:right-32 flex flex-col items-end justify-center text-right max-w-xs sm:max-w-md md:max-w-2xl pl-4 md:pl-0"
        style={{ opacity: opacityP2, x: xP2 }}
      >
        <h2 className="font-bold text-2xl sm:text-4xl md:text-6xl max-w-4xl leading-tight mb-4 md:mb-6 text-white">
          I build scalable,
          <br className="hidden md:block" /> <span className="text-accent-secondary">high-performance systems</span>
        </h2>

        <div className="flex items-center justify-end gap-4 text-xs md:text-sm tracking-[0.2em] text-accent-primary font-bold uppercase">
          <span>AI Models</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary" />
          <span>Full Stack</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary" />
          <span>Systems</span>
        </div>
      </motion.div>

      {/* CTA Phase */}
      <motion.div
        className="absolute inset-y-0 left-4 md:left-16 lg:left-32 flex flex-col items-start justify-center max-w-xs sm:max-w-lg md:max-w-2xl"
        style={{ opacity: opacityP3, x: xP3 }}
      >
        <h2 className="font-bold text-3xl sm:text-5xl md:text-7xl mb-6 md:mb-8 text-white">
          Explore My Work
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-accent-primary text-white rounded-full font-bold tracking-wider hover:bg-white hover:text-accent-primary transition-colors duration-300 shadow-[0_0_20px_rgba(255,81,47,0.4)] pointer-events-auto"
        >
          VIEW PROJECTS
        </motion.button>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mt-16 text-text-muted flex flex-row items-center gap-4"
        >
          <svg className="w-6 h-6 text-accent-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <span className="text-xs font-space-mono tracking-widest font-light uppercase">Continue Scrolling</span>
        </motion.div>
      </motion.div>

      {/* Scroll Tracker Navigation */}
      <div className="absolute bottom-8 md:bottom-12 left-0 right-0 w-full flex justify-center items-center gap-6 md:gap-16 z-20 text-[10px] md:text-sm tracking-[0.2em] font-bold uppercase pointer-events-auto">
        <div className="relative cursor-default flex flex-col items-center">
          <span className="text-text-muted">01 ABOUT</span>
          <motion.span style={{ opacity: opacityP1 }} className="absolute inset-s-0 inset-y-0 text-accent-primary whitespace-nowrap">01 ABOUT</motion.span>
          <motion.div style={{ opacity: opacityP1 }} className="absolute -bottom-2 left-0 right-0 h-[2px] bg-accent-primary rounded-full" />
        </div>
        <div className="relative cursor-default flex flex-col items-center">
          <span className="text-text-muted">02 SKILLS</span>
          <motion.span style={{ opacity: opacityP2 }} className="absolute inset-s-0 inset-y-0 text-accent-primary whitespace-nowrap">02 SKILLS</motion.span>
          <motion.div style={{ opacity: opacityP2 }} className="absolute -bottom-2 left-0 right-0 h-[2px] bg-accent-primary rounded-full" />
        </div>
      </div>

    </div>
  );
}
