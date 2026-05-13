import { Reveal } from './Reveal';

const PROJECTS = [
  {
    period: '2026 — PRESENT',
    title: 'Abbey Blue CRM',
    role: 'Lead Full Stack Engineer',
    desc: 'Enterprise CRM SaaS replacing a fragmented multi-tool workflow with a single source of truth. Owns the full lifecycle: architecture, frontend, REST API, AWS deployment, identity, monitoring, and Stripe integration.',
    stats: [
      { n: '30–40', label: 'daily users' },
      { n: '100%',  label: 'end-to-end owned' },
    ],
    tags: ['Next.js', 'TypeScript', 'Node.js', 'AWS Amplify', 'RDS', 'Terraform', 'Docker', 'Microsoft Entra ID', 'Stripe'],
  },
  {
    period: 'FREELANCE · 2024',
    title: 'Hybrid Cloud Security Framework',
    role: 'Freelance Cloud Engineer',
    desc: 'A reproducible zero-trust framework connecting on-prem workloads to AWS for SMB clients. Identity federation, network segmentation, and policy-as-code — built once, deployed across multiple client environments.',
    stats: [
      { n: 'ZERO TRUST', label: 'architecture' },
      { n: 'MULTI', label: 'client deploys' },
    ],
    tags: ['AWS IAM', 'SAML 2.0', 'Lambda', 'API Gateway', 'Terraform', 'Serverless'],
  },
  {
    period: 'FREELANCE · 2023 — PRESENT',
    title: 'SMB Cloud Engagements',
    role: 'Freelance Full Stack',
    desc: 'End-to-end AWS engagements for 8–9 SMB clients across logistics, retail, and digital services. Architecture through to ongoing optimisation — including legacy migrations, CI/CD pipelines, and IAM hardening.',
    stats: [
      { n: '8–9',   label: 'clients' },
      { n: '3', label: 'verticals' },
    ],
    tags: ['AWS', 'Node.js', 'Python', 'Elastic Beanstalk', 'CI/CD', 'Docker'],
  },
];

export default function Work() {
  return (
    <section id="work" className="px-6 sm:px-12 py-24 sm:py-32 relative">
      <div className="grid grid-cols-12 gap-6">
        {/* Left: scrolling project cards */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <ProjectCard project={p} index={i + 1} />
            </Reveal>
          ))}
        </div>

        {/* Right: sticky heading */}
        <aside className="col-span-12 lg:col-span-4 lg:col-start-9 sticky-col order-first lg:order-last mb-12 lg:mb-0">
          <div className="mono text-[11px] tracking-[0.3em] uppercase mb-8" style={{ color: 'var(--gold)' }}>
            <span className="opacity-60">003 /</span> Selected work
          </div>
          <h2 className="display section-title text-5xl sm:text-6xl mb-8">
            YOUR DIGITAL
            <br/>
            <span className="italic" style={{ color: 'var(--gold-light)' }}>presence,</span>
            <br/>
            AT ALTITUDE.
          </h2>
          <p className="mono text-sm leading-[1.7] opacity-75 mb-8">
            For the last 3 years, I've raised the bar for the apps I ship — strong architecture, fast iteration, and immersive interfaces. Each project: an AWS deploy, performance and observability baked in, and an interface designed to elevate brand and product.
          </p>
          <a href="#contact" className="btn btn-primary">Start a project →</a>
        </aside>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className="surface-strong overflow-hidden group">
      {/* Atmospheric thumbnail band */}
      <div className="proj-thumb h-44 sm:h-56 relative">
        <div className="absolute inset-0 flex items-end px-6 pb-6">
          <div className="display text-7xl sm:text-8xl opacity-25" style={{ color: 'var(--gold)' }}>
            0{index}
          </div>
        </div>
        <div className="absolute top-4 left-6 mono text-[10px] tracking-[0.3em] uppercase" style={{ color: 'var(--gold-light)' }}>
          {project.period}
        </div>
        <div className="absolute top-4 right-6 mono text-[10px] tracking-[0.3em] uppercase opacity-60">
          {project.role}
        </div>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8">
        <h3 className="display text-3xl sm:text-4xl mb-4 transition-colors" style={{ color: 'var(--cream)' }}>
          {project.title}
        </h3>
        <p className="mono text-sm leading-[1.7] mb-6" style={{ color: 'var(--silver)' }}>
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((t) => (
            <span
              key={t}
              className="mono text-[10px] tracking-widest uppercase px-3 py-1 border"
              style={{ borderColor: 'var(--line-strong)', color: 'var(--cream)' }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 pt-6 border-t" style={{ borderColor: 'var(--line)' }}>
          {project.stats.map((s) => (
            <div key={s.label}>
              <div className="display text-2xl sm:text-3xl" style={{ color: 'var(--gold-light)' }}>{s.n}</div>
              <div className="mono text-[10px] tracking-[0.3em] uppercase mt-1 opacity-70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
