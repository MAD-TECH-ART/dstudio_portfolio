import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motion';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-primary/50 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 sm:px-12 py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-between gap-8 sm:flex-row sm:gap-4"
        >
          {/* Left side */}
          <div className="flex flex-col items-center sm:items-start gap-2">
            <a href="#hero" className="text-lg font-bold">
              <span className="bg-gradient-to-r from-white to-neon-300 bg-clip-text text-transparent">
                DSTUDIO
              </span>
            </a>
            <p className="text-xs text-slate-400">Crafting digital experiences</p>
          </div>

          {/* Social links */}
          <div className="flex justify-center">
            <SocialLinks />
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-400 text-center sm:text-right">
            © {new Date().getFullYear()} All rights reserved. Built with React, Next.js & Tailwind.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
