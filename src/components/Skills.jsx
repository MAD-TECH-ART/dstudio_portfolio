import { motion } from 'framer-motion';
import skills from '../data/skills';
import { fadeInUp, staggerContainer } from '../animations/motion';

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-300">
              Technical Stack
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
              Modern tech expertise for high-quality frontend solutions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <motion.div
                key={skill.id}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl smooth-transition hover:border-neon-400/30 hover:bg-white/5 hover:shadow-glow"
              >
                {skill.icon && skill.icon !== '#' && (
                  <img src={skill.icon} alt={skill.name} className="mb-4 h-12 w-12 transition duration-500 ease-out group-hover:scale-110" />
                )}
                <h3 className="text-lg font-semibold text-white group-hover:text-neon-300 smooth-transition">
                  {skill.name}
                </h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-neon-300">
                  {skill.level}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400 group-hover:text-slate-300 smooth-transition">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
