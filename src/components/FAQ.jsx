import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from './Reveal';

const ITEMS = [
  {
    q: 'What kind of work are you taking on?',
    a: 'Full-stack web applications on AWS — frontend through to infrastructure. I prefer projects where I own the system end-to-end rather than slotting into one layer of a stack.',
  },
  {
    q: 'Are you available for full-time roles or freelance?',
    a: 'Both. I currently lead the build of an enterprise CRM at Abbey Blue Group in Dublin and run parallel freelance engagements for SMB clients. Open to either a senior full-stack role or focused freelance work.',
  },
  {
    q: 'Do you need visa sponsorship?',
    a: 'No — I have Stamp 1G in Ireland, with no sponsorship required. Based in Dublin, available for hybrid or fully remote roles.',
  },
  {
    q: 'What does end-to-end actually mean for you?',
    a: 'It means I scope the architecture, build the UI, ship the API, write the Terraform, configure the IAM, set up the monitoring, and handle the deploy. Every commit lands somewhere observable.',
  },
  {
    q: 'How do you work with AI / Copilot?',
    a: 'GitHub Copilot is part of my daily workflow, alongside other AI-assisted developer tools. I treat them as a force multiplier on tedious code, not a replacement for design or review. Currently exploring LLM application patterns through personal projects.',
  },
  {
    q: 'How do projects start?',
    a: 'Start with a 30-minute call. We talk through the system you want, the constraints, and the timeline. If it\'s a fit, I send a fixed-scope proposal — usually within 48 hours — and we go from there.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="px-6 sm:px-12 py-24 sm:py-32">
      <div className="mono text-[11px] tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--gold)' }}>
        <span className="opacity-60">006 /</span> Questions
      </div>
      <Reveal>
        <h2 className="display section-title text-6xl sm:text-7xl mb-16 max-w-3xl">
          Things people <span className="italic" style={{ color: 'var(--gold-light)' }}>ask.</span>
        </h2>
      </Reveal>

      <div className="border-t" style={{ borderColor: 'var(--line)' }}>
        {ITEMS.map((it, i) => (
          <FAQItem
            key={i}
            item={it}
            isOpen={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  );
}

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="faq-item">
      <button
        onClick={onToggle}
        className="interactive w-full flex items-center justify-between gap-6 text-left py-7 px-2"
      >
        <span className="serif text-xl sm:text-2xl pr-4" style={{ color: isOpen ? 'var(--gold-light)' : 'var(--cream)' }}>
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
          className="flex-shrink-0 mono text-2xl"
          style={{ color: 'var(--gold)' }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.7, 0, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="pb-8 px-2 mono text-sm leading-[1.8] max-w-3xl" style={{ color: 'var(--silver)' }}>
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
