export default function About() {
  return (
    <section id="about" className="px-4 sm:px-12 py-16 sm:py-24">
      <div className="mono text-sm mb-4" style={{ color: 'var(--neon-purple)' }}>
        [ 04 / ABOUT ]
      </div>
      <h2 className="display section-title text-5xl sm:text-7xl mb-12">
        THE <span style={{ color: 'var(--neon-pink)' }}>HUMAN</span>
      </h2>

      <div className="brutal-light p-8 sm:p-12 max-w-3xl" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
        <p className="text-lg sm:text-xl leading-relaxed mb-6">
          I'm a full stack engineer based in Dublin with three years of experience designing and shipping production web applications on AWS. My day-to-day sits between application code and the infrastructure it runs on — I've built the muscle for owning systems end-to-end rather than handing them off at the deployment line.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          Currently leading the build of an enterprise CRM at <strong>Abbey Blue Group</strong>, with parallel freelance work for 8–9 SMB clients across hybrid cloud security, serverless architectures, and IAM hardening.
        </p>
        <p className="text-lg leading-relaxed">
          I use <strong>GitHub Copilot</strong> daily and AI-assisted developer tools across my workflow, and I'm currently deepening my work in LLM application patterns through personal projects. Completing an MSc in Cloud Computing at the <strong>National College of Ireland</strong> in 2026.
        </p>
      </div>
    </section>
  );
}
