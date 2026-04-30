const Group = ({ title, color, items }) => (
  <div className="brutal-light p-6" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
    <div className="mono text-xs font-bold mb-3" style={{ color }}>{title}</div>
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="mono text-sm font-bold px-3 py-1 border-2"
          style={{ borderColor: 'var(--ink)' }}
        >
          {t}
        </span>
      ))}
    </div>
  </div>
);

export default function Stack() {
  return (
    <section id="stack" className="px-4 sm:px-12 py-16 sm:py-24">
      <div className="mono text-sm mb-4" style={{ color: 'var(--neon-yellow)' }}>
        [ 03 / STACK ]
      </div>
      <h2 className="display section-title text-5xl sm:text-7xl mb-12">
        THE <span style={{ color: 'var(--neon-orange)' }}>TOOLS</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Group
          title="FRONTEND"
          color="var(--neon-purple)"
          items={['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind']}
        />
        <Group
          title="BACKEND & APIs"
          color="var(--neon-pink)"
          items={['Node.js', 'REST', 'Python', 'PostgreSQL']}
        />
        <Group
          title="CLOUD"
          color="var(--neon-orange)"
          items={['AWS', 'Terraform', 'Docker', 'Lambda', 'Amplify', 'CloudWatch', 'RDS', 'S3']}
        />
        <Group
          title="IDENTITY & TOOLING"
          color="var(--neon-teal)"
          items={['Microsoft Entra ID', 'SAML 2.0', 'IAM', 'GitHub Copilot', 'Git']}
        />
      </div>
    </section>
  );
}
