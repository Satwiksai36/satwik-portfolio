'use client';

import { MotionValue } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface HeroScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export function HeroScrollCanvas({ scrollYProgress, totalFrames, imageFolderPath }: HeroScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `${imageFolderPath}/ezgif-frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }
    
    imagesRef.current = images;
  }, [totalFrames, imageFolderPath]);

  // Handle Resize and High DPI
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.scale(dpr, dpr);
      
      // Render immediately with current frame if loaded
      const progress = scrollYProgress.get();
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(progress * totalFrames))
      );
      renderFrame(frameIndex);
    };

    const renderFrame = (index: number) => {
      if (!imagesRef.current[index]) return;
      
      const img = imagesRef.current[index];
      if (!img.complete || img.naturalWidth === 0) return;

      const parent = canvas.parentElement;
      if (!parent) return;
      
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      
      // Calculate object-fit cover logic
      const imgRatio = img.width / img.height;
      const canvasRatio = width / height;
      
      let renderWidth = width;
      let renderHeight = height;
      let offsetX = 0;
      let offsetY = 0;
      
      if (imgRatio > canvasRatio) {
        // Image is wider than canvas
        renderHeight = height;
        renderWidth = height * imgRatio;
        offsetX = (width - renderWidth) / 2;
      } else {
        // Image is taller than canvas
        renderWidth = width;
        renderHeight = width / imgRatio;
        // Shift background down by anchoring closer to the top of the image (15% instead of 50%)
        offsetY = (height - renderHeight) * 0.15;
      }
      
      // Fill black background first just in case
      ctx.fillStyle = '#0B0F19';
      ctx.fillRect(0, 0, width, height);
      
      // Disable smoothing for sharpest pixel
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      // Draw image with rounded coordinates to prevent sub-pixel anti-aliasing blur
      ctx.drawImage(
        img, 
        Math.round(offsetX), 
        Math.round(offsetY), 
        Math.round(renderWidth), 
        Math.round(renderHeight)
      );
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // Initial setup
    
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [imagesLoaded, totalFrames, scrollYProgress]);

  // Handle Scroll rendering
  useEffect(() => {
    if (!imagesLoaded) return;
    
    let animationFrameId: number;

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(latest * totalFrames))
      );
      
      // Use requestAnimationFrame to optimize rendering and prevent frame dropping
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      
      animationFrameId = requestAnimationFrame(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        const parent = canvas.parentElement;
        if (!parent) return;
        
        const width = parent.clientWidth;
        const height = parent.clientHeight;
        const img = imagesRef.current[frameIndex];
        
        if (!img || !img.complete || img.naturalWidth === 0) return;
        
        const imgRatio = img.width / img.height;
        const canvasRatio = width / height;
        
        let renderWidth = width;
        let renderHeight = height;
        let offsetX = 0;
        let offsetY = 0;
        
        if (imgRatio > canvasRatio) {
          renderHeight = height;
          renderWidth = height * imgRatio;
          offsetX = (width - renderWidth) / 2;
        } else {
          renderWidth = width;
          renderHeight = width / imgRatio;
          // Shift background down by anchoring closer to the top of the image (15% instead of 50%)
          offsetY = (height - renderHeight) * 0.15;
        }
        
        ctx.fillStyle = '#0B0F19';
        ctx.fillRect(0, 0, width, height);
        
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        ctx.drawImage(
          img, 
          Math.round(offsetX), 
          Math.round(offsetY), 
          Math.round(renderWidth), 
          Math.round(renderHeight)
        );
      });
    });

    // Force an initial render inside the change listener subscription phase
    const progress = scrollYProgress.get();
    const mapVal = Math.floor(progress * totalFrames);
    const initialFrame = Math.min(totalFrames - 1, Math.max(0, mapVal));
    if (imagesRef.current[initialFrame]) {
       scrollYProgress.set(progress + 0.000001); // Trigger visual update slightly
       setTimeout(() => scrollYProgress.set(progress), 10);
    }

    return () => {
      unsubscribe();
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [scrollYProgress, totalFrames, imagesLoaded]);

  return (
    <div className="absolute inset-0 w-full h-full bg-primary pointer-events-none">
      {!imagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center text-text-muted z-10 text-sm tracking-widest font-heading font-bold animate-pulse">
          INITIALIZING...
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
        style={{ opacity: imagesLoaded ? 1 : 0, transition: 'opacity 0.5s ease' }}
      />
      {/* Overlay gradient to blend bottom edge or sides if needed, minimal */}
      <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-primary/30 mix-blend-multiply" />
    </div>
  );
}
