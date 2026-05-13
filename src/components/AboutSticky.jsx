import { Reveal, RevealLines } from './Reveal';

export default function AboutSticky() {
  return (
    <section id="about" className="px-6 sm:px-12 py-32 sm:py-48 relative">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5 sticky-col">
          <div className="mono text-[11px] tracking-[0.3em] uppercase mb-8" style={{ color: 'var(--gold)' }}>
            <span className="opacity-60">002 /</span> The approach
          </div>
          <RevealLines
            tag="h2"
            className="display section-title text-6xl sm:text-7xl lg:text-8xl"
            lines={[
              <>UP TO</>,
              <span style={{ color: 'var(--gold-light)' }} className="italic">your</span>,
              <>AMBITIONS.</>,
            ]}
          />
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7 flex flex-col gap-10 mt-12 lg:mt-32">
          <Reveal>
            <p className="serif text-xl sm:text-2xl leading-[1.45]">
              I build the kind of systems most teams hand off at three different boundaries
              — the frontend, the API, and the cloud. I work end-to-end so they don't drift.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mono text-sm leading-[1.7]" style={{ color: 'var(--silver)' }}>
              Three years shipping production code in Dublin, currently leading the build of an enterprise CRM at Abbey Blue Group with 30–40 daily users. In parallel, freelance engagements with 8–9 SMB clients across hybrid cloud security, serverless architectures, and IAM hardening.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mono text-sm leading-[1.7]" style={{ color: 'var(--silver)' }}>
              Currently completing an MSc in Cloud Computing at the National College of Ireland, with daily use of GitHub Copilot and ongoing personal work on LLM application patterns.
            </p>
          </Reveal>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <Stat n="3+" label="years" />
            <Stat n="30–40" label="daily users" />
            <Stat n="8–9" label="SMB clients" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }) {
  return (
    <div className="surface p-5">
      <div className="display text-3xl sm:text-4xl" style={{ color: 'var(--gold-light)' }}>{n}</div>
      <div className="mono text-[10px] tracking-[0.3em] uppercase mt-2 opacity-70">{label}</div>
    </div>
  );
}
