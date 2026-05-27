import { motion } from 'framer-motion';

const emailAddress = 'mailto.devs.web@gmail.com';
const emailSubject = encodeURIComponent('Hello from your portfolio website');
const emailBody = encodeURIComponent(
  "Hi,\n\nI'd like to discuss a project or opportunity with you. Please let me know the best way to connect.\n\nThank you,\n"
);
const socialLinks = [
  {
    href: `mailto:${emailAddress}?subject=${emailSubject}&body=${emailBody}`,
    label: 'Email',
    external: false
  },
  { href: 'https://x.com/jaysax863184?s=11', label: 'X', external: true },
  { href: 'https://wa.me/2349038102829', label: 'WhatsApp', external: true }
];

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {socialLinks.map((social) => (
        <motion.a
          key={social.label}
          href={social.href}
          target={social.external ? '_blank' : undefined}
          rel={social.external ? 'noreferrer' : undefined}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition duration-500 ease-out hover:-translate-y-0.5 hover:border-neon-300/40 hover:bg-white/10 hover:text-white hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-neon-400/50 focus:ring-offset-2 focus:ring-offset-primary"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {social.label}
        </motion.a>
      ))}
    </div>
  );
}
