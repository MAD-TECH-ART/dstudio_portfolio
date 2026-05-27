import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motion';

export default function SectionHeading({ tag, title, description }) {
  return (
    <motion.div variants={fadeInUp} className="mb-12 max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-300">
        {tag}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
        {description}
      </p>
    </motion.div>
  );
}
