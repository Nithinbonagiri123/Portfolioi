import { useEffect, useRef, useState } from 'react';

export default function DraggableSticker({
  children,
  initialX,
  initialY,
  color = 'var(--neon-yellow)',
  rotation = 0,
}) {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const [dragging, setDragging] = useState(false);
  const ref = useRef(null);
  const offset = useRef({ x: 0, y: 0 });

  const onPointerDown = (e) => {
    setDragging(true);
    const rect = ref.current.getBoundingClientRect();
    offset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    e.preventDefault();
  };

  useEffect(() => {
    if (!dragging) return;
    const onPointerMove = (e) => {
      setPos({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
    };
    const onPointerUp = () => setDragging(false);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [dragging]);

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      className="interactive absolute select-none brutal px-4 py-2 mono font-bold text-sm"
      style={{
        left: pos.x,
        top: pos.y,
        background: color,
        color: 'var(--ink)',
        transform: `rotate(${rotation}deg)`,
        transition: dragging ? 'none' : 'transform 0.3s ease',
        zIndex: dragging ? 50 : 10,
        touchAction: 'none',
      }}
    >
      {children}
    </div>
  );
}
