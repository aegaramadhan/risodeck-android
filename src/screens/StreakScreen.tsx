import { WaveformBar } from '../components/WaveformBar';
import type { ThemeColorDef } from '../data/palettes';
import type { StreakState } from '../types/studio';

interface StreakScreenProps {
  theme: ThemeColorDef;
  streak: StreakState;
  onBack: () => void;
}

export function StreakScreen({ theme, streak, onBack }: StreakScreenProps) {
  const days = streak.currentDays;
  const unlocked = days >= 30 || streak.milestoneUnlocked;

  return (
    <main
      className="screen-streak"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '32px 18px 20px',
        background: `radial-gradient(circle at 50% 22%, ${theme.glowHex}88 0%, #0a0a0c 64%)`,
      }}
    >
      <div />

      <section
        aria-label="Daily streak progress"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 18,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1,
              fontWeight: 800,
              color: 'var(--color-text)',
              letterSpacing: '-0.03em',
            }}
          >
            {days}
          </div>
          <p
            className="mono-label"
            style={{
              margin: '8px 0 0',
              fontSize: 12,
              color: 'var(--color-text-muted)',
              textTransform: 'none',
            }}
          >
            {days === 1 ? 'day creating in PocketFX' : 'days creating in PocketFX'}
          </p>
        </div>

        <div style={{ width: '100%', padding: '8px 0' }}>
          <WaveformBar activeDays={days} variant="milestone" />
        </div>

        {unlocked ? (
          <p
            style={{
              margin: 0,
              maxWidth: 290,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              lineHeight: 1.6,
              color: 'var(--color-text)',
            }}
          >
            30-day milestone unlocked: keep bending rules, layering grain, and shipping fearless visuals.
          </p>
        ) : (
          <p
            style={{
              margin: 0,
              maxWidth: 290,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              lineHeight: 1.6,
              color: 'var(--color-text-muted)',
            }}
          >
            Reach 30 consecutive days to unlock a secret studio note. Built offline, purely for creative experimentation.
          </p>
        )}
      </section>

      <button
        type="button"
        onClick={onBack}
        style={{
          width: '100%',
          height: 54,
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--color-card-light)',
          color: 'var(--color-text-on-light)',
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        BACK TO WORKSPACE
      </button>
    </main>
  );
}
