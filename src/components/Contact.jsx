const Card = ({ href, label, value, bg, color, target }) => (
  <a
    href={href}
    target={target}
    rel={target === '_blank' ? 'noopener noreferrer' : undefined}
    className="interactive brutal-light p-6 block"
    style={{ background: bg, color }}
  >
    <div className="mono text-xs mb-2 opacity-80">{label}</div>
    <div className="display text-lg break-all">{value}</div>
  </a>
);

export default function Contact() {
  return (
    <section id="contact" className="px-4 sm:px-12 py-16 sm:py-24">
      <div className="mono text-sm mb-4" style={{ color: 'var(--neon-orange)' }}>
        [ 05 / CONTACT ]
      </div>
      <h2 className="display section-title text-5xl sm:text-7xl md:text-8xl mb-12 leading-none">
        LET'S<br />
        <span
          style={{
            background: 'linear-gradient(90deg, var(--neon-teal), var(--neon-purple), var(--neon-pink))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          BUILD.
        </span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
        <Card
          href="mailto:bonagirinithin2002@gmail.com"
          label="EMAIL"
          value="bonagirinithin2002@gmail.com"
          bg="var(--neon-pink)"
          color="var(--paper)"
        />
        <Card
          href="tel:+353870025959"
          label="PHONE"
          value="+353 87 002 5959"
          bg="var(--neon-teal)"
          color="var(--ink)"
        />
        <Card
          href="https://www.linkedin.com/in/nithinbonagiri"
          target="_blank"
          label="LINKEDIN"
          value="/in/nithinbonagiri"
          bg="var(--neon-yellow)"
          color="var(--ink)"
        />
        <Card
          href="https://github.com/Nithinbonagiri123"
          target="_blank"
          label="GITHUB"
          value="@Nithinbonagiri123"
          bg="var(--neon-purple)"
          color="var(--paper)"
        />
      </div>
    </section>
  );
}
