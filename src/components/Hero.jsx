import { motion } from 'framer-motion';
import { staggerContainerSlow, slideInRight } from '../animations/motion';

const cinematicEase = [0.22, 1, 0.36, 1];
const imageFloatEase = [0.45, 0, 0.2, 1];

const heroTextGroup = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.18
    }
  }
};

const headlineReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.82, ease: cinematicEase }
  }
};

const delayedReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: cinematicEase, delay: 0.16 }
  }
};

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-0">
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute top-20 left-12 h-56 w-56 rounded-full border border-neon-400/15 bg-neon-400/5"
          animate={{ y: [0, -14, 0], x: [0, 8, 0], scale: [1, 1.03, 1] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-12 h-56 w-56 rounded-full border border-accent/15 bg-accent/5"
          animate={{ y: [0, 16, 0], x: [0, -10, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity, delay: 0.8 }}
        />
        <motion.div
          className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full border border-neon-400/10 bg-neon-400/[0.03]"
          animate={{ opacity: [0.45, 0.75, 0.45], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
        />
      </motion.div>

      <div className="mx-auto max-w-7xl px-6 sm:px-12 w-full">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {/* Left content */}
          <motion.div variants={heroTextGroup} className="space-y-8">
            <motion.div variants={heroTextGroup} className="space-y-4">
              <motion.span
                variants={headlineReveal}
                className="inline-flex items-center gap-2 rounded-full bg-neon-400/10 px-4 py-2 text-sm font-semibold text-neon-300 border border-neon-400/20"
              >
                <span className="h-2 w-2 rounded-full bg-neon-400 animate-pulse" />
                Frontend Developer & UI Specialist
              </motion.span>
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]"
                variants={heroTextGroup}
              >
                <motion.span variants={headlineReveal} className="inline-block">
                  Build&nbsp;
                </motion.span>
                <motion.span variants={headlineReveal} className="inline-block px-1 bg-gradient-to-r from-neon-300 via-neon-400 to-neon-300 bg-clip-text text-transparent tracking-normal [font-kerning:normal] [text-rendering:geometricPrecision]">
                  Digital
                </motion.span>
                <motion.span variants={headlineReveal} className="inline-block">
                  &nbsp;Experiences
                </motion.span>
              </motion.h1>
            </motion.div>

            <motion.p variants={delayedReveal} className="text-lg sm:text-xl text-slate-300 leading-8 max-w-2xl">
              I craft responsive, high-performance web interfaces with modern design principles, smooth animations, and accessible architecture. Specializing in React, Next.js, and premium frontend development.
            </motion.p>

            <motion.div variants={delayedReveal} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-neon-400 px-8 py-4 text-base font-semibold text-black smooth-transition hover:-translate-y-0.5 hover:bg-neon-300 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-neon-400/50 focus:ring-offset-2 focus:ring-offset-primary"
                whileHover={{ scale: 1.045, boxShadow: '0 0 42px rgba(8, 247, 167, 0.36)' }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.35, ease: cinematicEase }}
              >
                View Projects
                <motion.svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </motion.a>
              <motion.a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-neon-400/30 bg-neon-400/5 px-8 py-4 text-base font-semibold text-white smooth-transition hover:-translate-y-0.5 hover:border-neon-300 hover:bg-neon-300/10 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-neon-400/50 focus:ring-offset-2 focus:ring-offset-primary"
                whileHover={{ scale: 1.035, boxShadow: '0 0 34px rgba(8, 247, 167, 0.24)' }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.35, ease: cinematicEase }}
              >
                Let's Connect
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right visual */}
          <motion.div 
            variants={slideInRight}
            className="relative lg:-mr-6 xl:-mr-10"
          >
            <motion.div
              className="absolute -inset-5 rounded-[2.5rem] border border-neon-400/15 bg-neon-400/[0.04]"
              animate={{
                opacity: [0.34, 0.62, 0.42, 0.34],
                scale: [0.99, 1.015, 1.005, 0.99],
                x: [0, 4, -3, 0],
                y: [0, -4, 4, 0]
              }}
              transition={{ duration: 9.5, ease: imageFloatEase, repeat: Infinity }}
            />
            <motion.div
              className="absolute -right-4 top-8 h-32 w-32 rounded-full border border-accent/15 bg-accent/[0.04]"
              animate={{ opacity: [0.28, 0.5, 0.28], x: [0, -6, 0], y: [0, 8, 0] }}
              transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity, delay: 0.5 }}
            />
            <motion.div
              className="group relative overflow-hidden rounded-[2rem] border border-neon-400/20 bg-white/[0.03] p-1.5 shadow-glow sm:p-2"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1, ease: cinematicEase, delay: 0.35 }}
              whileHover={{
                scale: 1.014,
                y: -4,
                borderColor: 'rgba(8, 247, 167, 0.34)',
                boxShadow: '0 0 52px rgba(8, 247, 167, 0.22), 0 26px 80px rgba(2, 6, 23, 0.56)'
              }}
            >
              <motion.div
                className="pointer-events-none absolute inset-0 bg-neon-400/[0.025]"
                animate={{ opacity: [0.16, 0.28, 0.2, 0.16] }}
                transition={{ duration: 7.5, ease: 'easeInOut', repeat: Infinity }}
              />
              <motion.div
                animate={{
                  y: [0, -8, -3, 0],
                  scale: [1, 1.004, 1.002, 1]
                }}
                transition={{ duration: 8.5, ease: imageFloatEase, repeat: Infinity }}
                className="relative z-10 overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70"
              >
                <motion.img
                  src="/images/ME.png"
                  alt="Premium developer workspace"
                  className="w-full max-w-none object-cover lg:w-[108%] lg:-translate-x-[3%] xl:w-[112%] xl:-translate-x-[5%]"
                  whileHover={{ scale: 1.018 }}
                  transition={{ duration: 0.75, ease: cinematicEase }}
                />
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-white/[0.025]"
                  initial={{ x: '-120%', opacity: 0 }}
                  whileHover={{ x: '120%', opacity: [0, 0.08, 0] }}
                  transition={{ duration: 1.4, ease: cinematicEase }}
                />
              </motion.div>
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-neon-400/16"
                animate={{ opacity: [0.42, 0.68, 0.5, 0.42] }}
                transition={{ duration: 6.5, ease: 'easeInOut', repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
        >
          <p className="text-xs text-slate-400 uppercase tracking-widest">Scroll to explore</p>
          <svg className="w-6 h-6 text-neon-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
