import { motion } from 'framer-motion';

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-xl font-semibold smooth-transition focus:outline-none focus:ring-2 focus:ring-neon-400/50 focus:ring-offset-2 focus:ring-offset-primary';

  const variants = {
    primary: 'bg-neon-400 text-black hover:-translate-y-0.5 hover:bg-neon-300 hover:shadow-glow active:scale-95',
    secondary: 'border border-neon-400/30 bg-neon-400/5 text-white hover:-translate-y-0.5 hover:border-neon-300 hover:bg-neon-300/10 hover:shadow-glow',
    ghost: 'text-white hover:text-neon-300 hover:bg-white/5'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const buttonClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={buttonClass}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={buttonClass}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
