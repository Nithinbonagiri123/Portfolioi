import TiltCard from './TiltCard';

const Tag = ({ children, bg, color, shadow }) => (
  <span
    className="brutal mono text-xs font-bold px-3 py-1"
    style={{ background: bg, color, boxShadow: `3px 3px 0 ${shadow}` }}
  >
    {children}
  </span>
);

export default function Work() {
  return (
    <section id="work" className="px-4 sm:px-12 py-16 sm:py-24">
      <div className="mono text-sm mb-4" style={{ color: 'var(--neon-pink)' }}>
        [ 02 / WORK ]
      </div>
      <h2 className="display section-title text-5xl sm:text-7xl mb-12">
        SELECTED <span style={{ color: 'var(--neon-teal)' }}>WORK</span>
      </h2>

      {/* Project 1 — Abbey Blue */}
      <TiltCard className="brutal-light mb-8 overflow-hidden" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          <div className="p-8 lg:col-span-2 border-b-4 lg:border-b-0 lg:border-r-4" style={{ borderColor: 'var(--ink)' }}>
            <div className="mono text-xs mb-2 font-bold" style={{ opacity: 0.6 }}>2026 — PRESENT</div>
            <h3 className="display project-title text-4xl sm:text-5xl mb-4 glitch">ABBEY BLUE CRM</h3>
            <p className="mono text-sm leading-relaxed mb-6">
              An enterprise CRM SaaS replacing a fragmented multi-tool workflow with a single source of truth. Owns the full lifecycle: architecture, frontend, REST API, AWS deployment, identity, monitoring, and Stripe integration.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Next.js', 'TypeScript', 'Node.js', 'AWS Amplify', 'RDS', 'Terraform', 'Docker', 'Microsoft Entra ID', 'Stripe'].map((t) => (
                <Tag key={t} bg="var(--neon-yellow)" color="var(--ink)" shadow="var(--ink)">{t}</Tag>
              ))}
            </div>
          </div>
          <div className="p-8 flex flex-col justify-between" style={{ background: 'var(--neon-purple)', color: 'var(--paper)' }}>
            <div>
              <div className="display text-6xl leading-none mb-1">30–40</div>
              <div className="mono text-xs font-bold mb-6">ACTIVE USERS</div>
              <div className="display text-4xl leading-none mb-1">100%</div>
              <div className="mono text-xs font-bold">END-TO-END OWNED</div>
            </div>
            <div className="mono text-xs mt-6 opacity-80">ROLE / Lead Full Stack Engineer</div>
          </div>
        </div>
      </TiltCard>

      {/* Project 2 — Hybrid Cloud Security */}
      <TiltCard className="brutal-light mb-8 overflow-hidden" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          <div
            className="p-8 flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4"
            style={{ background: 'var(--neon-teal)', color: 'var(--ink)', borderColor: 'var(--paper)' }}
          >
            <div>
              <div className="display text-6xl leading-none mb-1">ZERO</div>
              <div className="display text-6xl leading-none mb-1">TRUST</div>
              <div className="mono text-xs font-bold mt-3">ARCHITECTURE</div>
            </div>
            <div className="mono text-xs mt-6">ROLE / Freelance Cloud Engineer</div>
          </div>
          <div className="p-8 lg:col-span-2">
            <div className="mono text-xs mb-2 font-bold" style={{ color: 'var(--neon-yellow)' }}>FREELANCE · 2024</div>
            <h3 className="display project-title text-4xl sm:text-5xl mb-4 glitch">HYBRID CLOUD SECURITY FRAMEWORK</h3>
            <p className="mono text-sm leading-relaxed mb-6" style={{ opacity: 0.9 }}>
              A reproducible zero-trust framework connecting on-prem workloads to AWS for SMB clients. Identity federation, network segmentation, and policy-as-code — built once, deployed across multiple client environments.
            </p>
            <div className="flex flex-wrap gap-2">
              {['AWS IAM', 'SAML 2.0', 'Lambda', 'API Gateway', 'Terraform', 'Serverless'].map((t) => (
                <Tag key={t} bg="var(--neon-pink)" color="var(--paper)" shadow="var(--paper)">{t}</Tag>
              ))}
            </div>
          </div>
        </div>
      </TiltCard>

      {/* Project 3 — SMB engagements */}
      <TiltCard className="brutal-light overflow-hidden" style={{ background: 'var(--neon-orange)', color: 'var(--ink)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          <div className="p-8 lg:col-span-2 border-b-4 lg:border-b-0 lg:border-r-4" style={{ borderColor: 'var(--ink)' }}>
            <div className="mono text-xs mb-2 font-bold" style={{ opacity: 0.7 }}>FREELANCE · 2023 — PRESENT</div>
            <h3 className="display project-title text-4xl sm:text-5xl mb-4 glitch">SMB CLOUD ENGAGEMENTS</h3>
            <p className="mono text-sm leading-relaxed mb-6">
              End-to-end AWS engagements for 8–9 SMB clients across logistics, retail, and digital services. Architecture through to ongoing optimisation — including legacy migrations, CI/CD pipelines, and IAM hardening.
            </p>
            <div className="flex flex-wrap gap-2">
              {['AWS', 'Node.js', 'Python', 'Elastic Beanstalk', 'CI/CD', 'Docker'].map((t) => (
                <Tag key={t} bg="var(--ink)" color="var(--paper)" shadow="var(--ink)">{t}</Tag>
              ))}
            </div>
          </div>
          <div className="p-8" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
            <div className="display text-6xl leading-none mb-1">8–9</div>
            <div className="mono text-xs font-bold mb-6">CLIENTS DELIVERED</div>
            <div className="display text-3xl leading-tight">LOGISTICS / RETAIL / DIGITAL</div>
          </div>
        </div>
      </TiltCard>
    </section>
  );
}
