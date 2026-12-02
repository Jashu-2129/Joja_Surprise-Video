import { useCallback, useEffect, useRef, useState } from 'react';
import { CakeLevel, SecretLetterLevel } from './components/CakeAndLetter';
import { EffectsLayer, launchConfetti, launchFirework } from './components/EffectsLayer';
import { BalloonLevel, ButterflyLevel, StarLevel } from './components/LevelArenas';
import {
  ACHIEVEMENTS,
  EGG_MESSAGES,
  GIFT_WISHES,
  TOTAL_STEPS,
  TREASURE_WISHES,
} from './data/birthdayData';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [loaderPct, setLoaderPct] = useState(0);
  const [loaderHidden, setLoaderHidden] = useState(false);

  const [sessionKey, setSessionKey] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [badgesModalOpen, setBadgesModalOpen] = useState(false);
  const [toastState, setToastState] = useState<{
    visible: boolean;
    icon: string;
    title: string;
    name: string;
  }>({
    visible: false,
    icon: '🏆',
    title: 'Achievement Unlocked!',
    name: '',
  });
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Level-specific state
  const [doorOpened, setDoorOpened] = useState(false);
  const [doorRevealShown, setDoorRevealShown] = useState(false);
  const [openedGifts, setOpenedGifts] = useState<number[]>([]);
  const [butterflyScore, setButterflyScore] = useState(0);
  const [balloonScore, setBalloonScore] = useState(0);
  const [collectedStars, setCollectedStars] = useState<number[]>([]);
  const [chestOpened, setChestOpened] = useState(false);
  const [litCandles, setLitCandles] = useState<boolean[]>(() => Array(18).fill(false));
  const [letterOpened, setLetterOpened] = useState(false);
  const [letterFinished, setLetterFinished] = useState(false);

  // Loading screen animation
  useEffect(() => {
    let pct = 0;
    const timer = setInterval(() => {
      pct += Math.random() * 24 + 14;
      if (pct >= 100) {
        setLoaderPct(100);
        clearInterval(timer);
        setTimeout(() => setLoaderHidden(true), 360);
      } else {
        setLoaderPct(Math.round(pct));
      }
    }, 140);
    return () => clearInterval(timer);
  }, []);

  const showToast = useCallback((icon: string, title: string, name: string, duration = 3200) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastState({ visible: true, icon, title, name });
    toastTimerRef.current = setTimeout(() => {
      setToastState((prev) => ({ ...prev, visible: false }));
    }, duration);
  }, []);

  const unlockAchievement = useCallback(
    (id: string) => {
      setUnlockedBadges((prev) => {
        if (prev.includes(id)) return prev;
        const ach = ACHIEVEMENTS.find((a) => a.id === id);
        if (ach) {
          showToast(ach.icon, 'Achievement Unlocked!', ach.name);
        }
        return [...prev, id];
      });
    },
    [showToast]
  );

  const triggerEasterEgg = useCallback(
    (key: string, x?: number, y?: number) => {
      audioEngine.playSfx('fanfare');
      launchConfetti(40, x ?? window.innerWidth / 2, y ?? window.innerHeight / 2);
      setUnlockedBadges((prev) => (prev.includes('egg') ? prev : [...prev, 'egg']));
      showToast('🐣', 'Secret Easter Egg Found!', EGG_MESSAGES[key] || EGG_MESSAGES.brand, 4200);
    },
    [showToast]
  );

  const goToLevel = useCallback((lvl: number) => {
    setCurrentLevel(lvl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    audioEngine.playSfx('chime');
  }, []);

  // Grand Finale fireworks loop
  useEffect(() => {
    if (currentLevel !== 10) return;
    audioEngine.playSfx('fanfare');
    launchConfetti(100, window.innerWidth / 2, window.innerHeight * 0.25);
    launchFirework(window.innerWidth * 0.2, window.innerHeight * 0.25);
    launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.18);
    launchFirework(window.innerWidth * 0.8, window.innerHeight * 0.25);

    const interval = setInterval(() => {
      launchFirework();
      if (Math.random() > 0.45) {
        launchConfetti(32, Math.random() * window.innerWidth, window.innerHeight * 0.22);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [currentLevel]);

  const handleToggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    audioEngine.setMusicEnabled(next);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    audioEngine.setSfxEnabled(next);
    if (next) audioEngine.playSfx('chime');
  };

  // Level 1 Start
  const handleStartAdventure = () => {
    audioEngine.init();
    audioEngine.playSfx('fanfare');
    launchConfetti(60, window.innerWidth / 2, window.innerHeight * 0.5);
    unlockAchievement('welcome');
    setTimeout(() => goToLevel(2), 420);
  };

  // Level 2 Door
  const handleOpenDoor = () => {
    if (doorOpened) return;
    setDoorOpened(true);
    audioEngine.playSfx('door');
    launchConfetti(55, window.innerWidth / 2, window.innerHeight * 0.45);
    launchFirework(window.innerWidth * 0.3, window.innerHeight * 0.25);
    launchFirework(window.innerWidth * 0.7, window.innerHeight * 0.25);
    unlockAchievement('door');
    setTimeout(() => setDoorRevealShown(true), 620);
  };

  // Level 3 Gifts
  const handleOpenGift = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (openedGifts.includes(idx)) return;
    audioEngine.playSfx('pop');
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(20, rect.left + rect.width / 2, rect.top + rect.height / 2);
    if (idx % 3 === 0) launchFirework(rect.left + rect.width / 2, rect.top);

    const next = [...openedGifts, idx];
    setOpenedGifts(next);
    if (next.length === 10) {
      unlockAchievement('gifts');
      audioEngine.playSfx('fanfare');
    }
  };

  // Level 7 Treasure Chest
  const handleOpenChest = () => {
    if (chestOpened) return;
    setChestOpened(true);
    audioEngine.playSfx('fanfare');
    launchConfetti(70, window.innerWidth / 2, window.innerHeight * 0.4);
    launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.24);
    launchFirework(window.innerWidth * 0.75, window.innerHeight * 0.24);
    unlockAchievement('chest');
  };

  // Replay everything from Level 1
  const replayAdventure = () => {
    setSessionKey((k) => k + 1);
    setDoorOpened(false);
    setDoorRevealShown(false);
    setOpenedGifts([]);
    setButterflyScore(0);
    setBalloonScore(0);
    setCollectedStars([]);
    setChestOpened(false);
    setLitCandles(Array(18).fill(false));
    setLetterOpened(false);
    setLetterFinished(false);
    goToLevel(1);
  };

  const progressPct = Math.round((currentLevel / TOTAL_STEPS) * 100);

  return (
    <div className="min-h-screen relative">
      <EffectsLayer intenseDecor={currentLevel === 10} />

      {/* Loading Screen */}
      <div
        className={`loading-screen ${loaderHidden ? 'hidden-screen' : ''}`}
        role="status"
        aria-label="Loading Jojamma's Birthday Adventure"
      >
        <div className="loader-crest">18</div>
        <h1 className="loader-title">Preparing Jojamma’s 18th Birthday Magic ✨</h1>
        <p className="text-[var(--text-soft)] text-base mb-6">
          Crafted with care &amp; stardust by Jaswanth…
        </p>
        <div className="w-[min(320px,82vw)] h-2 rounded-full bg-white/15 overflow-hidden border border-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#ff6fae] via-[#b983ff] to-[#ffd875] transition-all duration-200"
            style={{ width: `${loaderPct}%` }}
          />
        </div>
      </div>

      {/* Top HUD */}
      <header className="hud">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            className="brand-pill"
            onClick={(e) => triggerEasterEgg('brand', e.clientX, e.clientY)}
            title="Tap for a secret sparkle!"
          >
            👑 Jojamma · 18
          </button>
        </div>

        <div className="progress-wrap" aria-label="Adventure progress">
          <div className="progress-meta">
            <span>{currentLevel === 10 ? 'Grand Finale!' : `Level ${currentLevel} of ${TOTAL_STEPS}`}</span>
            <span>{progressPct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className={`icon-btn ${musicEnabled ? 'active' : ''}`}
            onClick={handleToggleMusic}
            aria-label="Toggle background music"
          >
            🎵 <span className="hidden sm:inline">Music: {musicEnabled ? 'ON' : 'OFF'}</span>
          </button>
          <button
            type="button"
            className={`icon-btn ${sfxEnabled ? 'active' : ''}`}
            onClick={handleToggleSfx}
            aria-label="Toggle sound effects"
          >
            🔔 <span className="hidden sm:inline">SFX: {sfxEnabled ? 'ON' : 'OFF'}</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              audioEngine.playSfx('chime');
              setBadgesModalOpen(true);
            }}
            aria-label="View achievements"
          >
            🏆 <span className="badge-count">{unlockedBadges.length}/{ACHIEVEMENTS.length}</span>
          </button>
        </div>
      </header>

      {/* Main Interactive Stage */}
      <main className="relative z-10 min-h-screen pt-[96px] sm:pt-[84px] pb-12 px-4 flex items-center justify-center">
        {/* LEVEL 1: MAGICAL WELCOME */}
        {currentLevel === 1 && (
          <section className="level-section" aria-label="Level 1 Magical Welcome">
            <div className="glass-card text-center">
              <div className="level-kicker">🌟 Level 1 · Magical Welcome</div>
              <div className="welcome-crest">
                <span className="num">18</span>
                <span className="tag">Years Shining</span>
              </div>
              <h1 className="heading-display">
                Welcome to Your 18th Birthday Wonderland, Jojamma! ✨
              </h1>
              <p className="script-accent mb-3.5">
                A magical birthday adventure created especially for you by Jaswanth 💖
              </p>
              <p className="subtitle">
                Today is not just any birthday — you’re turning <strong>18</strong>, stepping into a dazzling new chapter filled with dreams, confidence, laughter, and unforgettable memories. Follow the enchanted trail ahead to unlock every surprise waiting for you!
              </p>

              <p className="text-sm text-[var(--champagne)]/90 mb-7 tracking-wide">
                🦋 Enchanted Wishes · 🎈 Joyful Surprises · 🎂 18th Milestone Cake · 💌 Secret Letter
              </p>

              <div className="flex items-center justify-center gap-3.5 flex-wrap">
                <button
                  type="button"
                  className="btn-magic"
                  onClick={handleStartAdventure}
                >
                  Start the Surprise 🎁
                </button>
                <button
                  type="button"
                  className="easter-egg-btn"
                  onClick={(e) => triggerEasterEgg('welcome', e.clientX, e.clientY)}
                  title="Psst… a hidden sparkle!"
                  aria-label="Hidden surprise sparkle"
                >
                  ✨
                </button>
              </div>
            </div>
          </section>
        )}

        {/* LEVEL 2: THE MAGICAL DOOR */}
        {currentLevel === 2 && (
          <section className="level-section" aria-label="Level 2 The Magical Door">
            <div className="glass-card text-center">
              <div className="level-kicker">🚪 Level 2 · The Magical Door</div>
              <h2 className="heading-display">Unlock the Door to Eighteen</h2>
              <p className="subtitle">
                Beyond this glowing portal lies a world of celebration made just for you, Jojamma. Tap the enchanted door to open your 18th year!
              </p>

              <div className="door-stage">
                <button
                  type="button"
                  className={`door-frame ${doorOpened ? 'open' : ''}`}
                  onClick={handleOpenDoor}
                  aria-label="Open the magical birthday door"
                >
                  <div className="door-portal">
                    <span className="text-5xl drop-shadow-[0_0_18px_#fff]">🌟</span>
                  </div>
                  <div className="door-panel">
                    <div className="door-crest">18</div>
                    <span className="text-xs text-[var(--champagne)] tracking-widest font-bold">
                      TAP TO OPEN
                    </span>
                    <div className="door-knob" />
                  </div>
                </button>

                {doorRevealShown && (
                  <div className="door-reveal-box">
                    <p className="script-accent mb-2">Happy 18th Birthday, Jojamma! 🌸</p>
                    <p className="text-[var(--text-soft)] leading-relaxed max-w-[600px] mx-auto mb-5">
                      May turning 18 bring you bold wings, radiant joy, fearless curiosity, and days so bright they outshine every star. Jaswanth built this adventure to remind you how truly special you are!
                    </p>
                    <button
                      type="button"
                      className="btn-magic"
                      onClick={() => goToLevel(3)}
                    >
                      Enter Gift Kingdom 🎁
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* LEVEL 3: GIFT KINGDOM */}
        {currentLevel === 3 && (
          <section className="level-section" aria-label="Level 3 Gift Kingdom">
            <div className="glass-card text-center">
              <div className="level-kicker">🎁 Level 3 · Gift Kingdom</div>
              <h2 className="heading-display">10 Enchanted Birthday Gifts</h2>
              <p className="subtitle">
                Every floating gift box holds a unique 18th birthday wish for Jojamma. Unwrap all 10 gifts to unlock the Butterfly Garden!
              </p>

              <div className="status-bar-row">
                <span>
                  🎁 Gifts Unwrapped:{' '}
                  <strong className="text-[var(--gold)]">{openedGifts.length} / 10</strong>
                </span>
                <button
                  type="button"
                  className="easter-egg-btn"
                  onClick={(e) => triggerEasterEgg('gifts', e.clientX, e.clientY)}
                  title="Secret gift sparkle"
                  aria-label="Secret gift sparkle"
                >
                  💎
                </button>
              </div>

              <div className="gifts-grid">
                {GIFT_WISHES.map((item, idx) => {
                  const isOpened = openedGifts.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`gift-card ${isOpened ? 'opened' : ''}`}
                      onClick={(e) => handleOpenGift(idx, e)}
                      aria-label={isOpened ? `Gift ${idx + 1} unwrapped` : `Open Gift ${idx + 1}`}
                    >
                      {isOpened ? (
                        <>
                          <div className="text-2xl mb-1.5">{item.icon}</div>
                          <div className="text-sm leading-snug text-white">{item.text}</div>
                        </>
                      ) : (
                        <>
                          <div className="text-4xl mb-2">{item.boxIcon}</div>
                          <div className="text-sm font-bold text-[var(--champagne)]">
                            Gift #{idx + 1}
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn-magic"
                disabled={openedGifts.length < 10}
                onClick={() => goToLevel(4)}
              >
                Continue to Butterfly Challenge 🦋
              </button>
            </div>
          </section>
        )}

        {/* LEVEL 4: BUTTERFLY CHALLENGE */}
        {currentLevel === 4 && (
          <ButterflyLevel
            key={`butterfly-${sessionKey}`}
            score={butterflyScore}
            onCatch={(s) => {
              setButterflyScore(s);
              if (s >= 8) unlockAchievement('butterfly');
            }}
            onNext={() => goToLevel(5)}
          />
        )}

        {/* LEVEL 5: BALLOON WORLD */}
        {currentLevel === 5 && (
          <BalloonLevel
            key={`balloon-${sessionKey}`}
            score={balloonScore}
            onPop={(s) => {
              setBalloonScore(s);
              if (s >= 10) unlockAchievement('balloon');
            }}
            onNext={() => goToLevel(6)}
          />
        )}

        {/* LEVEL 6: STAR COLLECTION */}
        {currentLevel === 6 && (
          <StarLevel
            key={`stars-${sessionKey}`}
            collectedIndices={collectedStars}
            onCollect={(idx) => {
              const next = [...collectedStars, idx];
              setCollectedStars(next);
              if (next.length === 5) unlockAchievement('stars');
            }}
            onEgg={(x, y) => triggerEasterEgg('stars', x, y)}
            onNext={() => goToLevel(7)}
          />
        )}

        {/* LEVEL 7: TREASURE CHEST */}
        {currentLevel === 7 && (
          <section className="level-section" aria-label="Level 7 Treasure Chest">
            <div className="glass-card text-center">
              <div className="level-kicker">💎 Level 7 · Treasure Chest</div>
              <h2 className="heading-display">The Chest of 30 Birthday Wishes</h2>
              <p className="subtitle">
                Open the enchanted treasure chest to reveal <strong>30 glowing wish cards</strong> celebrating Jojamma’s incredible 18th year!
              </p>

              <button
                type="button"
                className="chest-trigger"
                onClick={handleOpenChest}
                aria-label="Open the magical treasure chest"
              >
                <div className="chest-icon">{chestOpened ? '👑' : '🧰'}</div>
                <span className="font-bold text-[var(--gold)]">
                  {chestOpened
                    ? '30 Golden Wishes Unlocked for Jojamma! ✨'
                    : 'Tap to Unlock 30 Glowing Wishes ✨'}
                </span>
              </button>

              {chestOpened && (
                <div className="treasure-grid">
                  {TREASURE_WISHES.map((w, idx) => (
                    <div
                      key={idx}
                      className="wish-card"
                      style={{ animationDelay: `${Math.min(idx * 0.04, 1.1)}s` }}
                    >
                      <div className="flex items-center justify-between mb-2 text-xl">
                        <span>{w.icon}</span>
                        <span className="text-xs font-bold text-[var(--gold)] bg-[#ffd875]/15 px-2.5 py-0.5 rounded-full tabular-nums">
                          Wish #{idx + 1}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--text-main)]">{w.text}</p>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <button
                  type="button"
                  className="btn-magic"
                  disabled={!chestOpened}
                  onClick={() => goToLevel(8)}
                >
                  Light the 18th Birthday Cake 🎂
                </button>
              </div>
            </div>
          </section>
        )}

        {/* LEVEL 8: BIRTHDAY CAKE */}
        {currentLevel === 8 && (
          <CakeLevel
            key={`cake-${sessionKey}`}
            litCandles={litCandles}
            onToggleCandle={(idx) => {
              setLitCandles((prev) => {
                const next = [...prev];
                next[idx] = true;
                if (next.every(Boolean)) unlockAchievement('cake');
                return next;
              });
            }}
            onLightAll={() => {
              setLitCandles(Array(18).fill(true));
              unlockAchievement('cake');
            }}
            onNext={() => goToLevel(9)}
          />
        )}

        {/* LEVEL 9: SECRET LETTER */}
        {currentLevel === 9 && (
          <SecretLetterLevel
            key={`letter-${sessionKey}`}
            opened={letterOpened}
            finishedTyping={letterFinished}
            onOpenEnvelope={() => {
              setLetterOpened(true);
              unlockAchievement('letter');
            }}
            onFinishTyping={() => setLetterFinished(true)}
            onNext={() => goToLevel(10)}
          />
        )}

        {/* LEVEL 10: GRAND FINALE */}
        {currentLevel === 10 && (
          <section className="level-section" aria-label="Level 10 Grand Finale">
            <div className="glass-card text-center">
              <div className="level-kicker">🎉 Grand Finale · Queen of 18</div>
              <h1 className="finale-banner">🎉 HAPPY BIRTHDAY! 🎂✨</h1>
              <p
                className="script-accent mb-4"
                style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' }}
              >
                Happy 18th Birthday, Jojamma! 👑💖
              </p>
              <p className="subtitle max-w-[760px]">
                May this magical 18th year surround you with boundless <strong>happiness</strong>, remarkable <strong>success</strong>, vibrant <strong>good health</strong>, thrilling <strong>adventures</strong>, unforgettable <strong>beautiful memories</strong>, unshakable <strong>confidence</strong>, and a brilliantly <strong>bright future</strong>. Never forget how amazing, radiant, and cherished you are!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6">
                <div className="p-4 rounded-2xl bg-white/10 border border-[#ffd875]/30 text-sm text-[var(--champagne)]">
                  🌟 Boundless Happiness &amp; Joy
                </div>
                <div className="p-4 rounded-2xl bg-white/10 border border-[#ffd875]/30 text-sm text-[var(--champagne)]">
                  🚀 Confidence &amp; Big Success
                </div>
                <div className="p-4 rounded-2xl bg-white/10 border border-[#ffd875]/30 text-sm text-[var(--champagne)]">
                  🌸 Good Health &amp; Peace
                </div>
                <div className="p-4 rounded-2xl bg-white/10 border border-[#ffd875]/30 text-sm text-[var(--champagne)]">
                  🦋 Bright Future &amp; Adventures
                </div>
              </div>

              <p className="text-[var(--gold)] font-bold mb-6 text-base">
                ✨ Crafted with warmth &amp; celebration by Jaswanth ✨
              </p>

              <div className="flex justify-center gap-3.5 flex-wrap">
                <button
                  type="button"
                  className="btn-magic"
                  onClick={() => {
                    audioEngine.playSfx('fanfare');
                    launchConfetti(85, window.innerWidth / 2, window.innerHeight * 0.3);
                    launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.25);
                    launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.16);
                    launchFirework(window.innerWidth * 0.75, window.innerHeight * 0.25);
                  }}
                >
                  Launch Extra Fireworks 🎆
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={replayAdventure}
                >
                  Replay Adventure 🔁
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Achievement Toast */}
      <div
        className={`achievement-toast ${toastState.visible ? 'show' : ''}`}
        role="status"
        aria-live="polite"
      >
        <div className="text-2xl shrink-0">{toastState.icon}</div>
        <div>
          <div className="text-[0.7rem] uppercase tracking-wider text-[var(--gold)] font-extrabold">
            {toastState.title}
          </div>
          <div className="text-sm font-bold text-white leading-snug">{toastState.name}</div>
        </div>
      </div>

      {/* Achievements Modal */}
      {badgesModalOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="badgesModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBadgesModalOpen(false);
          }}
        >
          <div className="modal-box text-center">
            <h3 id="badgesModalTitle" className="heading-display !text-3xl mb-2">
              Jojamma’s Adventure Badges 🏆
            </h3>
            <p className="text-[var(--text-soft)] text-sm mb-4">
              Unlock badges as you explore every surprise &amp; discover hidden Easter eggs!
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-4">
              {ACHIEVEMENTS.map((ach) => {
                const has = unlockedBadges.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      has
                        ? 'bg-[#ffd875]/15 border-[#ffd875]/55 opacity-100'
                        : 'bg-white/5 border-white/10 opacity-45'
                    }`}
                  >
                    <div className="text-2xl mb-1">{has ? ach.icon : '🔒'}</div>
                    <div className="text-xs font-bold text-white">{ach.name}</div>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              className="btn-magic mt-2 !py-2.5 !px-7"
              onClick={() => setBadgesModalOpen(false)}
            >
              Close ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
