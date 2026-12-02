import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BALLOON_COMPLIMENTS,
  BUTTERFLY_MESSAGES,
  STAR_MESSAGES,
} from '../data/birthdayData';
import { audioEngine } from '../utils/audioEngine';
import { launchConfetti, launchFirework } from './EffectsLayer';

/* =========================================================================
   LEVEL 4: BUTTERFLY CHALLENGE
   ========================================================================= */
interface ButterflyItem {
  id: number;
  xPct: number;
  yPct: number;
  tint: string;
}

const BUTTERFLY_TINTS = ['#ff6fae', '#b983ff', '#ffd875', '#7de2ff', '#ff9ec7', '#a7f3d0'];

export function ButterflyLevel({
  score,
  onCatch,
  onNext,
}: {
  score: number;
  onCatch: (newScore: number) => void;
  onNext: () => void;
}) {
  const nextIdRef = useRef(1);
  const [butterflies, setButterflies] = useState<ButterflyItem[]>(() =>
    Array.from({ length: 6 }, (_, idx) => ({
      id: nextIdRef.current++,
      xPct: 10 + Math.random() * 76,
      yPct: 12 + Math.random() * 72,
      tint: BUTTERFLY_TINTS[idx % BUTTERFLY_TINTS.length],
    }))
  );
  const [toast, setToast] = useState('Tap a fluttering butterfly to unlock its secret message! 🦋');

  useEffect(() => {
    const timer = setInterval(() => {
      setButterflies((prev) =>
        prev.map((b) => ({
          ...b,
          xPct: 8 + Math.random() * 80,
          yPct: 10 + Math.random() * 74,
        }))
      );
    }, 1650);
    return () => clearInterval(timer);
  }, []);

  const handleCatch = (id: number, tint: string, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    audioEngine.playSfx('sparkle');
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(18, rect.left + 25, rect.top + 25);

    const msg = BUTTERFLY_MESSAGES[score % BUTTERFLY_MESSAGES.length];
    setToast(msg);

    const updatedScore = Math.min(8, score + 1);
    if (score < 8) {
      onCatch(updatedScore);
      if (updatedScore === 8) {
        audioEngine.playSfx('fanfare');
      }
    }

    setButterflies((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      if (remaining.length < 5) {
        remaining.push({
          id: nextIdRef.current++,
          xPct: 8 + Math.random() * 80,
          yPct: 10 + Math.random() * 74,
          tint,
        });
      }
      return remaining;
    });
  };

  return (
    <section className="level-section" aria-label="Level 4 Butterfly Challenge">
      <div className="glass-card text-center">
        <div className="level-kicker">🦋 Level 4 · Butterfly Challenge</div>
        <h2 className="heading-display">Catch the Wishing Butterflies</h2>
        <p className="subtitle">
          Colorful butterflies are fluttering across the enchanted garden! Catch <strong>8 butterflies</strong> to reveal hidden compliments and wishes for Jojamma.
        </p>

        <div className="status-bar-row">
          <span>
            🦋 Butterflies Caught:{' '}
            <strong className="text-[var(--gold)]">{score} / 8</strong>
          </span>
          <span className="text-sm text-[var(--text-soft)]">✨ Keep tapping the glowing wings!</span>
        </div>

        <div className="arena-box">
          {butterflies.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={(e) => handleCatch(b.id, b.tint, e)}
              aria-label="Catch wishing butterfly"
              className="butterfly-entity"
              style={{
                left: `${b.xPct}%`,
                top: `${b.yPct}%`,
                transition: 'left 1.6s ease-in-out, top 1.6s ease-in-out, transform 0.25s ease',
              }}
            >
              <span
                className="butterfly-wings"
                style={{ filter: `drop-shadow(0 0 10px ${b.tint})` }}
              >
                🦋
              </span>
            </button>
          ))}
        </div>

        <div className="arena-toast" role="status">{toast}</div>

        <button
          type="button"
          className="btn-magic"
          disabled={score < 8}
          onClick={onNext}
        >
          Float to Balloon World 🎈
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   LEVEL 5: BALLOON WORLD
   ========================================================================= */
const BALLOON_STYLES = [
  'radial-gradient(circle at 30% 30%, #ffadd6, #ff4d94)',
  'radial-gradient(circle at 30% 30%, #e0c3ff, #9b5de5)',
  'radial-gradient(circle at 30% 30%, #fff0a8, #f59e0b)',
  'radial-gradient(circle at 30% 30%, #a5f3fc, #06b6d4)',
  'radial-gradient(circle at 30% 30%, #fbcfe8, #ec4899)',
  'radial-gradient(circle at 30% 30%, #bbf7d0, #10b981)',
];

interface BalloonItem {
  id: number;
  leftPct: number;
  yPx: number;
  speed: number;
  swayOffset: number;
  bg: string;
  emoji: string;
}

export function BalloonLevel({
  score,
  onPop,
  onNext,
}: {
  score: number;
  onPop: (newScore: number) => void;
  onNext: () => void;
}) {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(1);
  const [toast, setToast] = useState('Pop any colorful balloon to reveal your compliment! 🌸');

  const createBalloon = useCallback((randomY: boolean): BalloonItem => {
    const arenaH = arenaRef.current?.clientHeight || 360;
    return {
      id: nextIdRef.current++,
      leftPct: 6 + Math.random() * 82,
      yPx: randomY ? Math.random() * (arenaH - 110) + 24 : arenaH + 20,
      speed: Math.random() * 1.15 + 0.75,
      swayOffset: Math.random() * Math.PI * 2,
      bg: BALLOON_STYLES[Math.floor(Math.random() * BALLOON_STYLES.length)],
      emoji: ['✨', '🌸', '💖', '⭐', '🎀'][Math.floor(Math.random() * 5)],
    };
  }, []);

  const [balloons, setBalloons] = useState<BalloonItem[]>(() =>
    Array.from({ length: 8 }, () => ({
      id: nextIdRef.current++,
      leftPct: 6 + Math.random() * 82,
      yPx: Math.random() * 240 + 24,
      speed: Math.random() * 1.15 + 0.75,
      swayOffset: Math.random() * Math.PI * 2,
      bg: BALLOON_STYLES[Math.floor(Math.random() * BALLOON_STYLES.length)],
      emoji: ['✨', '🌸', '💖', '⭐', '🎀'][Math.floor(Math.random() * 5)],
    }))
  );

  useEffect(() => {
    let rafId = 0;
    const step = () => {
      setBalloons((prev) =>
        prev
          .map((bl) => ({ ...bl, yPx: bl.yPx - bl.speed }))
          .filter((bl) => bl.yPx > -110)
      );
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    const spawner = setInterval(() => {
      setBalloons((prev) => (prev.length < 11 ? [...prev, createBalloon(false)] : prev));
    }, 950);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(spawner);
    };
  }, [createBalloon]);

  const handlePop = (id: number, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    audioEngine.playSfx('pop');
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(22, rect.left + 30, rect.top + 30);

    setBalloons((prev) => prev.filter((bl) => bl.id !== id));
    const comp = BALLOON_COMPLIMENTS[Math.floor(Math.random() * BALLOON_COMPLIMENTS.length)];
    setToast(`🎈 ${comp}`);

    const nextScore = score + 1;
    onPop(nextScore);
    if (nextScore === 10) {
      audioEngine.playSfx('fanfare');
    }
  };

  const spawnExtra = () => {
    audioEngine.playSfx('chime');
    setBalloons((prev) => [
      ...prev,
      ...Array.from({ length: 6 }, () => createBalloon(false)),
    ]);
  };

  return (
    <section className="level-section" aria-label="Level 5 Balloon World">
      <div className="glass-card text-center">
        <div className="level-kicker">🎈 Level 5 · Balloon World</div>
        <h2 className="heading-display">Pop Balloons of Positivity</h2>
        <p className="subtitle">
          Click the floating balloons to pop them in sparkles and uncover uplifting affirmations! Pop at least <strong>10 balloons</strong> to soar into the night sky.
        </p>

        <div className="status-bar-row">
          <span>
            🎈 Balloons Popped:{' '}
            <strong className="text-[var(--gold)]">
              {Math.min(score, 10)} / 10
              {score > 10 ? ` (+${score - 10} bonus!)` : ''}
            </strong>
          </span>
          <button type="button" className="btn-secondary" onClick={spawnExtra}>
            Release Extra Balloons 🎈
          </button>
        </div>

        <div className="arena-box" ref={arenaRef}>
          {balloons.map((bl) => {
            const sway = Math.sin(bl.yPx * 0.03 + bl.swayOffset) * 14;
            return (
              <button
                key={bl.id}
                type="button"
                onClick={(e) => handlePop(bl.id, e)}
                aria-label="Pop uplifting balloon"
                className="balloon-entity"
                style={{
                  background: bl.bg,
                  left: `${bl.leftPct}%`,
                  top: `${bl.yPx}px`,
                  transform: `translateX(${sway}px)`,
                }}
              >
                {bl.emoji}
              </button>
            );
          })}
        </div>

        <div className="arena-toast" role="status">{toast}</div>

        <button
          type="button"
          className="btn-magic"
          disabled={score < 10}
          onClick={onNext}
        >
          Journey to the Starry Sky ⭐
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   LEVEL 6: STAR COLLECTION
   ========================================================================= */
const STAR_POSITIONS = [
  { x: 14, y: 24 },
  { x: 38, y: 62 },
  { x: 52, y: 18 },
  { x: 74, y: 56 },
  { x: 85, y: 26 },
];

export function StarLevel({
  collectedIndices,
  onCollect,
  onEgg,
  onNext,
}: {
  collectedIndices: number[];
  onCollect: (idx: number) => void;
  onEgg: (x?: number, y?: number) => void;
  onNext: () => void;
}) {
  const twinkles = useMemo(
    () =>
      Array.from({ length: 45 }, (_, i) => ({
        id: i,
        left: `${(i * 23 + 7) % 97}%`,
        top: `${(i * 37 + 11) % 93}%`,
        delay: `${(i % 7) * 0.35}s`,
      })),
    []
  );

  const handleStarClick = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (collectedIndices.includes(idx)) return;
    audioEngine.playSfx('sparkle');
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(26, rect.left + 25, rect.top + 25);
    onCollect(idx);
    if (collectedIndices.length + 1 === 5) {
      audioEngine.playSfx('fanfare');
      launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.28);
    }
  };

  return (
    <section className="level-section" aria-label="Level 6 Star Collection">
      <div className="glass-card text-center">
        <div className="level-kicker">⭐ Level 6 · Star Collection</div>
        <h2 className="heading-display">Gather the 5 Wishing Stars</h2>
        <p className="subtitle">
          Under Jojamma’s 18th birthday night sky, 5 radiant stars are twinkling just for you. Collect all 5 stars to unlock your surprise messages!
        </p>

        <div className="status-bar-row">
          <span>
            ⭐ Stars Collected:{' '}
            <strong className="text-[var(--gold)]">{collectedIndices.length} / 5</strong>
          </span>
          <button
            type="button"
            className="easter-egg-btn"
            onClick={(e) => onEgg(e.clientX, e.clientY)}
            title="Secret shooting star"
            aria-label="Secret shooting star"
          >
            🌠
          </button>
        </div>

        <div className="arena-box night-sky">
          {twinkles.map((t) => (
            <div
              key={t.id}
              className="sky-twinkle"
              style={{ left: t.left, top: t.top, animationDelay: t.delay }}
            />
          ))}

          {STAR_POSITIONS.map((pos, idx) => {
            const isCollected = collectedIndices.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                className={`collect-star ${isCollected ? 'collected' : ''}`}
                style={{
                  left: `calc(${pos.x}% - 28px)`,
                  top: `calc(${pos.y}% - 28px)`,
                  animationDelay: `${idx * 0.28}s`,
                }}
                onClick={(e) => handleStarClick(idx, e)}
                aria-label={`Collect wishing star ${idx + 1}`}
              >
                ⭐
              </button>
            );
          })}
        </div>

        {collectedIndices.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-5 text-left">
            {collectedIndices.map((_, msgIdx) => (
              <div
                key={msgIdx}
                className="p-3 rounded-2xl bg-[#ffd875]/15 border border-[#ffd875]/35 text-sm text-[var(--champagne)]"
              >
                {STAR_MESSAGES[msgIdx]}
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          className="btn-magic"
          disabled={collectedIndices.length < 5}
          onClick={onNext}
        >
          Unlock the Treasure Chest 💎
        </button>
      </div>
    </section>
  );
}
