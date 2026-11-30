import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useReducedMotion } from 'motion/react';
import { cdn, cdnSrcSet } from '../lib/images';

const HERO_IMG = 'https://res.cloudinary.com/dphzmc5xy/image/upload/v1774719570/IMG_1898_li27no.jpg';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const innerX = useTransform(mouseX, (v) => v * -1.5);
  const innerY = useTransform(mouseY, (v) => v * -1.5);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduceMotion) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth - 0.5) * 20);
    mouseY.set((clientY / innerHeight - 0.5) * 20);
  };

  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  return (
    <section 
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-rock-black"
    >
      {/* Background Breathing Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={reduceMotion ? undefined : { 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_70%)]"
        />
        <div 
          className="absolute inset-0 opacity-20 mix-blend-overlay grayscale"
          style={{ 
            backgroundImage: `url(${cdn(HERO_IMG, 1600)})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} 
        />
      </div>

      {/* Central Irregular Arch */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 80, damping: 25, mass: 1.2 }}
        style={{ 
          x: mouseX, 
          y: mouseY,
        }}
        className="relative z-10 w-[75vw] sm:w-[60vw] h-[60vh] sm:h-[80vh] max-w-4xl flex items-center justify-center group"
      >
        <div className="absolute inset-0 border-[1px] border-champagne-gold/30 rounded-[100%_100%_0_0] rotate-[-5deg] scale-105 transition-transform duration-1000 group-hover:scale-110 pointer-events-none" />
        <div className="absolute inset-0 border-[1px] border-champagne-gold/20 rounded-[80%_120%_0_0] rotate-[3deg] scale-110 transition-transform duration-1000 group-hover:scale-115 pointer-events-none" />
        
        <div className="relative w-full h-full overflow-hidden mask-arch bg-velvet-gray/5 border border-white/10 pointer-events-none">
          {/* Parallax Content Inside Arch */}
          <motion.div 
            style={{ 
              x: innerX, 
              y: innerY,
              scale: 1.2
            }}
            className="absolute inset-0"
          >
            <img 
              src={cdn(HERO_IMG, 1600)}
              srcSet={cdnSrcSet(HERO_IMG, [800, 1600, 2400])}
              sizes="(max-width: 640px) 75vw, 60vw"
              alt="Interior"
              width={1600}
              height={2000}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover opacity-90 transition-all duration-1000 grayscale group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Hero Text */}
      <motion.div 
        style={{ opacity: textOpacity, y: textY }}
        className="absolute z-20 text-center px-4 w-full max-w-full overflow-hidden"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="text-4xl sm:text-6xl md:text-8xl font-serif tracking-[0.2em] sm:tracking-widest text-velvet-gray mb-6 sm:mb-8"
        >
          SHENG DESIGN
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100, damping: 20 }}
          className="text-xs sm:text-sm md:text-base tracking-[0.3em] sm:tracking-[0.5em] text-gold-muted uppercase leading-relaxed"
        >
          為您量身打造<br />讓空間成聖境
        </motion.p>
      </motion.div>

      {/* Footstep Text (Bottom Info) */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-6 md:bottom-12 md:left-12 z-20 text-[9px] md:text-[10px] tracking-[0.2em] text-velvet-gray/40 space-y-1 sm:space-y-2 max-w-[calc(100vw-3rem)]"
      >
        <p>25.0384° N, 121.5324° E</p>
        <p>SHENG DESIGN STUDIO © 2026</p>
        <p className="hidden xs:block">THE GENESIS OF SPACE</p>
      </motion.div>
    </section>
  );
}
