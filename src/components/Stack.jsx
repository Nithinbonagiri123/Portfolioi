import { Reveal } from './Reveal';

const GROUPS = [
  { kicker: 'Frontend',           items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind'] },
  { kicker: 'Backend & APIs',     items: ['Node.js', 'REST', 'Python', 'PostgreSQL'] },
  { kicker: 'Cloud',              items: ['AWS', 'Terraform', 'Docker', 'Lambda', 'Amplify', 'CloudWatch', 'RDS', 'S3'] },
  { kicker: 'Identity & Tooling', items: ['Microsoft Entra ID', 'SAML 2.0', 'IAM', 'GitHub Copilot', 'Git'] },
];

export default function Stack() {
  return (
    <section id="stack" className="px-6 sm:px-12 py-24 sm:py-32">
      <div className="mono text-[11px] tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--gold)' }}>
        <span className="opacity-60">005 /</span> The toolkit
      </div>
      <Reveal>
        <h2 className="display section-title text-6xl sm:text-7xl mb-16 max-w-4xl">
          The <span className="italic" style={{ color: 'var(--gold-light)' }}>tools</span> behind every deploy.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: 'var(--line)' }}>
        {GROUPS.map((g, i) => (
          <Reveal key={g.kicker} delay={i * 0.05}>
            <div className="p-8 sm:p-10 h-full" style={{ background: 'var(--bg)' }}>
              <div className="mono text-[10px] tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--gold-light)' }}>
                {g.kicker}
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {g.items.map((it) => (
                  <span key={it} className="serif text-2xl sm:text-3xl">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
