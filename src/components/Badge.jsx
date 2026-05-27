export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-neon-400/10 text-neon-300 border border-neon-400/20',
    muted: 'bg-white/5 text-slate-300 border border-white/10',
    accent: 'bg-accent/10 text-blue-300 border border-accent/20'
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
