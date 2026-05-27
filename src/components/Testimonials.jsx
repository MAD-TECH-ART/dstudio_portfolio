import { motion } from 'framer-motion';
import testimonials from '../data/testimonials';
import { fadeInUp, staggerContainer } from '../animations/motion';
import TestimonialCard from './TestimonialCard';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-300">
              Testimonials
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
              Trusted feedback from clients and collaborators
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
