import { useEffect, useRef } from 'react';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
  life: number;
  decay: number;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  life: number;
  decay: number;
}

interface AmbientMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
}

const FX_COLORS = ['#ff6fae', '#ffd875', '#b983ff', '#7de2ff', '#ff9ec7', '#ffffff'];

const confettiPool: ConfettiPiece[] = [];
const fireworkPool: FireworkSpark[] = [];

export function launchConfetti(count = 70, originX?: number, originY?: number) {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const h = typeof window !== 'undefined' ? window.innerHeight : 768;
  const ox = originX ?? w / 2;
  const oy = originY ?? h * 0.35;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 7 + 2.5;
    confettiPool.push({
      x: ox + (Math.random() - 0.5) * 120,
      y: oy + (Math.random() - 0.5) * 60,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.5,
      size: Math.random() * 7 + 4,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
      life: 1,
      decay: Math.random() * 0.008 + 0.006,
    });
  }
}

export function launchFirework(x?: number, y?: number) {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const h = typeof window !== 'undefined' ? window.innerHeight : 768;
  const fx = x ?? Math.random() * w * 0.7 + w * 0.15;
  const fy = y ?? Math.random() * h * 0.42 + h * 0.1;
  const hueColor = FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)];
  const count = 46;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
    const speed = Math.random() * 5.5 + 1.8;
    fireworkPool.push({
      x: fx,
      y: fy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: Math.random() * 2.6 + 1.4,
      color: Math.random() > 0.35 ? hueColor : '#ffffff',
      life: 1,
      decay: Math.random() * 0.015 + 0.012,
    });
  }
}

export function EffectsLayer({ intenseDecor }: { intenseDecor: boolean }) {
  const ambientRef = useRef<HTMLCanvasElement | null>(null);
  const fxRef = useRef<HTMLCanvasElement | null>(null);
  const decorLayerRef = useRef<HTMLDivElement | null>(null);
  const intenseRef = useRef(intenseDecor);

  useEffect(() => {
    intenseRef.current = intenseDecor;
  }, [intenseDecor]);

  useEffect(() => {
    const ambientCanvas = ambientRef.current;
    const fxCanvas = fxRef.current;
    if (!ambientCanvas || !fxCanvas) return;

    const aCtx = ambientCanvas.getContext('2d');
    const fCtx = fxCanvas.getContext('2d');
    if (!aCtx || !fCtx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;

    const resize = () => {
      W = ambientCanvas.width = fxCanvas.width = window.innerWidth;
      H = ambientCanvas.height = fxCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const motes: AmbientMote[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.32 + 0.08),
      alpha: Math.random() * 0.65 + 0.25,
      color: ['#ffd875', '#ffb3d9', '#d8b4fe', '#ffffff'][Math.floor(Math.random() * 4)],
    }));

    let rafId = 0;
    const render = () => {
      aCtx.clearRect(0, 0, W, H);
      for (const p of motes) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = H + 10;
          p.x = Math.random() * W;
        }
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        aCtx.globalAlpha = p.alpha;
        aCtx.fillStyle = p.color;
        aCtx.beginPath();
        aCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        aCtx.fill();
      }
      aCtx.globalAlpha = 1;

      fCtx.clearRect(0, 0, W, H);

      for (let i = confettiPool.length - 1; i >= 0; i--) {
        const c = confettiPool[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.16;
        c.vx *= 0.99;
        c.rot += c.vRot;
        c.life -= c.decay;
        if (c.life <= 0 || c.y > H + 30) {
          confettiPool.splice(i, 1);
          continue;
        }
        fCtx.save();
        fCtx.globalAlpha = Math.max(0, c.life);
        fCtx.translate(c.x, c.y);
        fCtx.rotate((c.rot * Math.PI) / 180);
        fCtx.fillStyle = c.color;
        fCtx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.55);
        fCtx.restore();
      }

      for (let i = fireworkPool.length - 1; i >= 0; i--) {
        const f = fireworkPool[i];
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.06;
        f.vx *= 0.97;
        f.life -= f.decay;
        if (f.life <= 0) {
          fireworkPool.splice(i, 1);
          continue;
        }
        fCtx.globalAlpha = Math.max(0, f.life);
        fCtx.fillStyle = f.color;
        fCtx.beginPath();
        fCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        fCtx.fill();
      }
      fCtx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    // Floating background emojis
    const spawnBgDecoration = () => {
      const layer = decorLayerRef.current;
      if (!layer) return;
      const icons = ['🎈', '🦋', '💖', '✨', '⭐', '🌸'];
      const el = document.createElement('span');
      el.className = 'bg-floater';
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      el.style.left = `${Math.random() * 96}%`;
      el.style.fontSize = `${(Math.random() * 1.1 + 1.0).toFixed(2)}rem`;
      const dur = intenseRef.current ? Math.random() * 5 + 6 : Math.random() * 8 + 10;
      el.style.animationDuration = `${dur}s`;
      el.style.setProperty('--drift', `${(Math.random() - 0.5) * 90}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 45}deg`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), dur * 1000);
    };

    const initialTimeouts: ReturnType<typeof setTimeout>[] = [];
    for (let i = 0; i < 10; i++) {
      initialTimeouts.push(setTimeout(spawnBgDecoration, i * 350));
    }
    const decorInterval = setInterval(spawnBgDecoration, 1400);

    // Global click sparkle
    const handlePointerDown = (e: PointerEvent) => {
      const sp = document.createElement('span');
      sp.className = 'click-sparkle';
      sp.textContent = ['✨', '💖', '🌸', '⭐'][Math.floor(Math.random() * 4)];
      sp.style.left = `${e.clientX}px`;
      sp.style.top = `${e.clientY}px`;
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 750);
    };
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      initialTimeouts.forEach(clearTimeout);
      clearInterval(decorInterval);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <>
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-blob b1" />
        <div className="aurora-blob b2" />
        <div className="aurora-blob b3" />
      </div>
      <canvas
        ref={ambientRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
      />
      <div
        ref={decorLayerRef}
        aria-hidden="true"
        className="fixed inset-0 z-[2] pointer-events-none overflow-hidden"
      />
      <canvas
        ref={fxRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-[45]"
      />
    </>
  );
}
