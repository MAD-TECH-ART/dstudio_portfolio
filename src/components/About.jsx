import { motion } from 'framer-motion';
import { fadeInUp, slideInLeft } from '../animations/motion';

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <motion.div
        className="mx-auto max-w-7xl px-6 sm:px-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div variants={slideInLeft} className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-300">
                About me
              </p>
              <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-white">
                Passionate about building exceptional web experiences
              </h2>
            </div>
            <p className="text-base leading-8 text-slate-300">
              I'm a frontend developer specializing in creating responsive, accessible, and visually stunning web interfaces. With expertise in modern JavaScript frameworks and design systems, I transform ideas into polished digital products.
            </p>
            <p className="text-base leading-8 text-slate-300">
              My approach combines technical excellence with creative problem-solving, ensuring every project is both beautiful and performant. I'm committed to writing clean code, optimizing user experiences, and staying current with frontend innovation.
            </p>
            <div className="pt-4 flex items-center gap-3">
              <div className="flex -space-x-2">
                <img src="/images/testimonial-1.svg" alt="" className="w-12 h-12 rounded-full border-2 border-primary" />
                <img src="/images/testimonial-2.svg" alt="" className="w-12 h-12 rounded-full border-2 border-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Trusted by developers</p>
                <p className="text-xs text-slate-400">Join satisfied clients globally</p>
              </div>
            </div>
          </motion.div>

          {/* Right visual - Developer Workspace */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 28 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-4 lg:mt-0"
          >
            <motion.div
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-2 shadow-glow backdrop-blur-xl"
              whileHover={{ 
                y: -6,
                boxShadow: '0 0 72px rgba(8, 247, 167, 0.30), 0 24px 80px rgba(2, 6, 23, 0.52)',
                borderColor: 'rgba(8, 247, 167, 0.36)',
                transition: { duration: 0.45, ease: 'easeOut' }
              }}
            >
              {/* Animated glow background */}
              <motion.div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-neon-400/20 via-transparent to-accent/10 opacity-70 smooth-transition group-hover:opacity-100"
              />

              <div className="pointer-events-none absolute -left-24 top-10 h-52 w-52 rounded-full bg-neon-400/20 blur-3xl smooth-transition group-hover:bg-neon-400/30" />
              <div className="pointer-events-none absolute -bottom-28 right-0 h-64 w-64 rounded-full bg-accent/20 blur-3xl smooth-transition group-hover:bg-accent/30" />

              {/* Image container */}
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                <motion.div
                  className="relative z-10 aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] xl:aspect-[16/11] overflow-hidden"
                  whileHover={{ scale: 1.035 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src="/images/picture.png"
                    alt="Premium developer workspace with dual monitors and neon aesthetic"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/45 via-transparent to-neon-400/10" />
                </motion.div>

                {/* Gradient overlay on hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neon-400/20 via-transparent to-white/5 opacity-0 smooth-transition group-hover:opacity-100" />
              </div>

              {/* Corner accent glow on hover */}
              <motion.div
                className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-neon-400 opacity-0 mix-blend-multiply blur-3xl smooth-transition group-hover:opacity-20"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
