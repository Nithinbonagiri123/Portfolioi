import { useEffect, useRef } from 'react';

export default function MeshBackground() {
  const meshRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (scrolled / max) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = pct + '%';
      if (meshRef.current) {
        meshRef.current.style.transform = `translateY(${scrolled * 0.3}px) rotate(${scrolled * 0.02}deg)`;
        meshRef.current.style.filter = `blur(60px) saturate(1.4) hue-rotate(${scrolled * 0.15}deg)`;
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div ref={meshRef} className="mesh-bg" />
      <div className="grid-overlay" />
      <div className="scanlines" />
      <div ref={progressRef} className="scroll-progress" style={{ width: '0%' }} />
    </>
  );
}
