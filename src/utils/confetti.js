export function fireConfetti(originX, originY) {
  const colors = ['#b537f2', '#00f0ff', '#ff5e00', '#ff2bd6', '#fff700'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = originX + 'px';
    piece.style.top = originY + 'px';
    piece.style.background = colors[i % colors.length];
    piece.style.borderRadius = i % 3 === 0 ? '50%' : '0';
    document.body.appendChild(piece);

    const angle = Math.random() * Math.PI * 2;
    const velocity = 200 + Math.random() * 300;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 200;
    const rot = Math.random() * 720 - 360;

    piece.animate(
      [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${vx}px, ${vy + 600}px) rotate(${rot}deg)`, opacity: 0 },
      ],
      {
        duration: 1400 + Math.random() * 600,
        easing: 'cubic-bezier(.2,.7,.4,1)',
      }
    ).onfinish = () => piece.remove();
  }
}
