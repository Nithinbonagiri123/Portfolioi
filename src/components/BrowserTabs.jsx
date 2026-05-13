const TABS = [
  { label: 'index.tsx',   href: '#',        active: true },
  { label: 'work.md',     href: '#work' },
  { label: 'stack.json',  href: '#stack' },
  { label: 'about.mdx',   href: '#about' },
  { label: 'process.md',  href: '#process' },
  { label: 'faq.yaml',    href: '#faq' },
  { label: 'contact.tsx', href: '#contact' },
];

export default function BrowserTabs() {
  return (
    <div className="tab-row overflow-x-auto">
      {TABS.map((t) => (
        <a key={t.label} href={t.href} className={`tab-pill interactive ${t.active ? 'active' : ''}`}>
          <span className="dot" style={{ opacity: t.active ? 1 : 0.4 }} />
          {t.label}
        </a>
      ))}
      <div className="ml-auto mono text-[10px] tracking-widest pb-2 pr-2 hidden md:block" style={{ color: 'var(--silver)' }}>
        IE / DUBLIN · 53.34°N
      </div>
    </div>
  );
}
