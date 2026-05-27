import { motion } from 'framer-motion';
import services from '../data/services';
import { fadeInUp, staggerContainer } from '../animations/motion';
import ServiceCard from './ServiceCard';

export default function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-300">
              Services
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
              Professional frontend solutions for modern brands
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
