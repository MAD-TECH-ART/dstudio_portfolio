import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motion';

export default function ServiceCard({ service }) {
  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-soft transition duration-500 ease-out hover:border-neon-400/30 hover:bg-slate-900/95 hover:shadow-glow"
    >
      <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-neon-400/10 text-neon-300 transition duration-500 ease-out group-hover:scale-105 group-hover:bg-neon-400/15 group-hover:shadow-glow">
        <span className="text-xl font-bold">{service.icon}</span>
      </div>
      <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">{service.description}</p>
    </motion.article>
  );
}
