export default function Marquee({ text, background, color, borderColor, borderTop }) {
  return (
    <div
      className={`marquee py-3 mono font-bold text-sm ${borderTop ? 'border-t-2' : 'border-b-2'}`}
      style={{ background, color, borderColor }}
    >
      <div className="marquee-track">{text}&nbsp;</div>
    </div>
  );
}
