import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    const onMove = (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      requestAnimationFrame(() => {
        ring.style.left = e.clientX + 'px';
        ring.style.top = e.clientY + 'px';
      });
    };

    const onOver = (e) => {
      if (e.target.closest('a, button, .interactive')) {
        document.body.classList.add('cursor-hover');
      }
    };
    const onOut = (e) => {
      if (e.target.closest('a, button, .interactive')) {
        document.body.classList.remove('cursor-hover');
      }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}
