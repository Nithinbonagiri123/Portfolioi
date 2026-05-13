export default function Marquee({ items, divider = '◆', tone = 'gold' }) {
  const colors = {
    gold:   { color: 'var(--gold-light)',  border: 'var(--line)' },
    cream:  { color: 'var(--cream)',       border: 'var(--line)' },
    sand:   { color: 'var(--ink)',         border: 'rgba(10,14,24,0.18)' },
  };
  const c = colors[tone];

  const content = items.map((it, i) => (
    <span key={i} className="inline-flex items-center gap-6 px-6">
      <span>{it}</span>
      <span style={{ opacity: 0.5 }}>{divider}</span>
    </span>
  ));

  return (
    <div
      className="marquee py-4 mono text-xs tracking-[0.3em] uppercase border-y"
      style={{ color: c.color, borderColor: c.border }}
    >
      <div className="marquee-track">
        {content}
        {content}
      </div>
    </div>
  );
}
