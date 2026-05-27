import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motion';

export default function ProjectCard({ project }) {
  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-soft transition duration-500 ease-out hover:border-neon-400/30 hover:bg-slate-900/95 hover:shadow-glow"
    >
      <div className="relative overflow-hidden bg-slate-950 p-6">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="h-56 w-full rounded-[1.75rem] object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/95 to-transparent" />
      </div>
      <div className="space-y-4 p-6">
        <span className="inline-flex rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-neon-300">
          {project.category}
        </span>
        <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
        <p className="text-sm leading-7 text-slate-300">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              {tag}
            </span>
          ))}
        </div>
        {project.comingSoon ? (
          <div className="space-y-3">
            <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
              Coming Soon
            </span>
            <p className="text-sm font-medium text-slate-200">{project.statusText}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neon-300/20 bg-neon-400/10 px-4 py-3 text-sm font-semibold text-neon-300 transition duration-300 hover:-translate-y-0.5 hover:bg-neon-400/15 hover:text-white"
            >
              View Live Project ↗
            </a>
            <p className="text-xs text-slate-500">{project.ctaNote}</p>
          </div>
        )}
      </div>
    </motion.article>
  );
}
