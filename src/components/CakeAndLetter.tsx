import { useEffect, useState } from 'react';
import { SECRET_LETTER_TEXT } from '../data/birthdayData';
import { audioEngine } from '../utils/audioEngine';
import { launchConfetti, launchFirework } from './EffectsLayer';

/* =========================================================================
   LEVEL 8: BIRTHDAY CAKE (18 INTERACTIVE CANDLES)
   ========================================================================= */
export function CakeLevel({
  litCandles,
  onToggleCandle,
  onLightAll,
  onNext,
}: {
  litCandles: boolean[];
  onToggleCandle: (index: number) => void;
  onLightAll: () => void;
  onNext: () => void;
}) {
  const litCount = litCandles.filter(Boolean).length;
  const allLit = litCount === 18;

  const handleCandleClick = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (litCandles[idx]) return;
    audioEngine.playSfx('candle');
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(14, rect.left + 7, rect.top);
    onToggleCandle(idx);

    if (litCount + 1 === 18) {
      audioEngine.playSfx('fanfare');
      launchConfetti(80, window.innerWidth / 2, window.innerHeight * 0.32);
      launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.22);
      launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.16);
      launchFirework(window.innerWidth * 0.75, window.innerHeight * 0.22);
    }
  };

  const handleHelperLightAll = () => {
    if (allLit) return;
    audioEngine.playSfx('fanfare');
    launchConfetti(85, window.innerWidth / 2, window.innerHeight * 0.35);
    launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.22);
    launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.16);
    launchFirework(window.innerWidth * 0.75, window.innerHeight * 0.22);
    onLightAll();
  };

  return (
    <section className="level-section" aria-label="Level 8 Birthday Cake">
      <div className="glass-card text-center">
        <div className="level-kicker">🎂 Level 8 · Birthday Cake</div>
        <h2 className="heading-display">Light All 18 Candles &amp; Make a Wish</h2>
        <p className="subtitle">
          Tap each candle on Jojamma’s 18th birthday cake to light it up! Once all 18 flames glow brightly, the celebration sky will burst into fireworks!
        </p>

        <div className="status-bar-row">
          <span>
            🕯️ Candles Lit:{' '}
            <strong className="text-[var(--gold)]">{litCount} / 18</strong>
          </span>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleHelperLightAll}
            disabled={allLit}
          >
            Sparkle Light Helper ✨
          </button>
        </div>

        <div className="flex flex-col items-center my-5">
          <div className="cake-wrapper">
            <div className="candles-row">
              {litCandles.map((isLit, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`candle ${isLit ? 'lit' : ''}`}
                  onClick={(e) => handleCandleClick(idx, e)}
                  aria-label={`Light candle ${idx + 1}${isLit ? ' (lit)' : ''}`}
                >
                  <div className="wick" />
                  <div className="flame" />
                </button>
              ))}
            </div>

            <div className="cake-tier tier-top">
              <div className="icing-drip" />
              <span className="relative z-10">JOJAMMA · 18</span>
            </div>
            <div className="cake-tier tier-mid">
              <div className="icing-drip" />
            </div>
            <div className="cake-tier tier-base">
              <div className="icing-drip" />
            </div>
            <div className="cake-plate" />
          </div>
        </div>

        <div className="arena-toast" role="status">
          {allLit
            ? '🎉 All 18 candles are glowing! Close your eyes, make a magical wish, Jojamma! 🎂✨'
            : `Tap the candles above to light them one by one! (${18 - litCount} left) 🕯️✨`}
        </div>

        <button
          type="button"
          className="btn-magic"
          disabled={!allLit}
          onClick={onNext}
        >
          Open Your Secret Letter 💌
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   LEVEL 9: SECRET LETTER
   ========================================================================= */
export function SecretLetterLevel({
  opened,
  finishedTyping,
  onOpenEnvelope,
  onFinishTyping,
  onNext,
}: {
  opened: boolean;
  finishedTyping: boolean;
  onOpenEnvelope: () => void;
  onFinishTyping: () => void;
  onNext: () => void;
}) {
  const [typedLen, setTypedLen] = useState(() =>
    finishedTyping ? SECRET_LETTER_TEXT.length : 0
  );

  useEffect(() => {
    if (!opened || finishedTyping) return;
    const interval = setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= SECRET_LETTER_TEXT.length) {
          clearInterval(interval);
          onFinishTyping();
          return prev;
        }
        return prev + 2;
      });
    }, 24);
    return () => clearInterval(interval);
  }, [opened, finishedTyping, onFinishTyping]);

  useEffect(() => {
    if (finishedTyping) {
      setTypedLen(SECRET_LETTER_TEXT.length);
    }
  }, [finishedTyping]);

  const handleOpen = () => {
    if (opened) return;
    audioEngine.playSfx('door');
    launchConfetti(45, window.innerWidth / 2, window.innerHeight * 0.42);
    onOpenEnvelope();
  };

  const handleInstant = () => {
    setTypedLen(SECRET_LETTER_TEXT.length);
    onFinishTyping();
    audioEngine.playSfx('sparkle');
  };

  return (
    <section className="level-section" aria-label="Level 9 Secret Letter">
      <div className="glass-card text-center">
        <div className="level-kicker">💌 Level 9 · Secret Letter</div>
        <h2 className="heading-display">A Heartfelt Note for Jojamma</h2>
        <p className="subtitle">
          Break the wax seal on this enchanted envelope to read a special 18th birthday letter written for you by Jaswanth.
        </p>

        <div className="flex flex-col items-center my-4">
          <button
            type="button"
            className={`envelope-card ${opened ? 'opened' : ''}`}
            onClick={handleOpen}
            aria-label="Open secret birthday letter"
          >
            <div className="envelope-flap" />
            <div className="wax-seal">J</div>
            <div className="envelope-label">For Jojamma, Turning 18 ✨</div>
          </button>

          {opened && (
            <div className="letter-paper">
              <div className="letter-header">Dearest Jojamma,</div>
              <div className="letter-body">
                {SECRET_LETTER_TEXT.slice(0, typedLen)}
                {!finishedTyping && <span className="cursor-blink" />}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-center gap-3 flex-wrap">
          {opened && !finishedTyping && (
            <button
              type="button"
              className="btn-secondary"
              onClick={handleInstant}
            >
              Show Full Letter Instantly ✨
            </button>
          )}
          <button
            type="button"
            className="btn-magic"
            disabled={!finishedTyping}
            onClick={onNext}
          >
            Launch Grand Final Celebration 🎉
          </button>
        </div>
      </div>
    </section>
  );
}
