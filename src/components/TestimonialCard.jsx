import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motion';

export default function TestimonialCard({ testimonial }) {
  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-soft transition duration-500 ease-out hover:border-neon-400/30 hover:bg-slate-900/95 hover:shadow-glow"
    >
      <div className="flex items-center gap-4">
        <img src={testimonial.avatar} alt={testimonial.name} className="h-14 w-14 rounded-3xl border border-white/10 object-cover" />
        <div>
          <p className="text-base font-semibold text-white">{testimonial.name}</p>
          <p className="text-sm text-slate-400">{testimonial.role}</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-8 text-slate-300">“{testimonial.quote}”</p>
    </motion.article>
  );
}
