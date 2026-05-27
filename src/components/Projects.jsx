import { motion } from 'framer-motion';
import projects from '../data/projects';
import { fadeInUp, staggerContainer } from '../animations/motion';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-300">
              Featured Work
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
              Modern projects built for impact and excellence
            </h2>
            <p className="mt-5 text-lg text-slate-300 max-w-2xl">
              A selection of recent work showcasing responsive design, interactive interfaces, and premium frontend development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
