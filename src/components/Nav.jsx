export default function Nav() {
  return (
    <nav className="flex items-center justify-between px-4 sm:px-12 py-6 gap-3">
      <a href="#" className="display text-xl sm:text-2xl" style={{ color: 'var(--paper)' }}>
        NITHIN<span style={{ color: 'var(--neon-pink)' }}>.</span>
      </a>
      <div className="flex items-center gap-4 sm:gap-6 mono text-sm font-bold">
        <a href="#work" className="hidden sm:inline hover:text-yellow-300 transition">WORK</a>
        <a href="#stack" className="hidden sm:inline hover:text-yellow-300 transition">STACK</a>
        <a href="#about" className="hidden sm:inline hover:text-yellow-300 transition">ABOUT</a>
        <a
          href="#contact"
          className="brutal-light px-3 sm:px-4 py-2 mono font-bold text-xs sm:text-sm whitespace-nowrap"
          style={{ background: 'var(--neon-pink)', color: 'var(--paper)' }}
        >
          CONTACT →
        </a>
      </div>
    </nav>
  );
}
