import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { fadeInUp, staggerContainer } from '../animations/motion';

const stats = [
  { label: 'Projects Completed', value: 4, suffix: '+' },
  { label: 'Technologies Used', value: 8, suffix: '+' },
  { label: 'Responsive Designs', value: 48, suffix: '+' },
  { label: 'Client Satisfaction', value: 100, suffix: '%' }
];

function AnimatedCounter({ target, duration = 2.5 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    const increment = end / (duration * 60);

    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [target, duration]);

  return <span>{count}</span>;
}

export default function Stats() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-400 rounded-full mix-blend-multiply filter blur-3xl opacity-[0.05]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center backdrop-blur-xl smooth-transition hover:border-neon-400/30 hover:bg-white/5 hover:shadow-glow sm:p-8"
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-neon-300 to-neon-400 bg-clip-text text-transparent">
                <AnimatedCounter target={stat.value} />{stat.suffix}
              </div>
              <p className="mt-3 text-sm sm:text-base text-slate-300 group-hover:text-slate-200 smooth-transition">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
