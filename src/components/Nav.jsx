export default function Nav() {
  return (
    <nav className="flex items-center justify-between px-6 sm:px-12 py-8">
      <a href="#" className="flex items-center gap-3 group">
        <span className="serif text-2xl font-bold tracking-tight">
          Bonagiri<span style={{ color: 'var(--gold)' }}>.</span>
        </span>
        <span className="mono text-[10px] tracking-widest opacity-60 hidden sm:inline">/N · IE</span>
      </a>
      <div className="flex items-center gap-4 sm:gap-8 mono text-xs tracking-widest uppercase">
        <a href="#work"    className="hidden sm:inline link-anim opacity-80 hover:opacity-100 transition">Work</a>
        <a href="#process" className="hidden sm:inline link-anim opacity-80 hover:opacity-100 transition">Process</a>
        <a href="#stack"   className="hidden md:inline link-anim opacity-80 hover:opacity-100 transition">Stack</a>
        <a href="#about"   className="hidden md:inline link-anim opacity-80 hover:opacity-100 transition">About</a>
        <a href="#contact" className="btn btn-primary text-[11px]">
          Start a project →
        </a>
      </div>
    </nav>
  );
}
