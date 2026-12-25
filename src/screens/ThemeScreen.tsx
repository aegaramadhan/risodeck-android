import { Check } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { THEME_COLORS } from '../data/palettes';
import type { ThemeColorId } from '../types/studio';

interface ThemeScreenProps {
  activeThemeId: ThemeColorId;
  onSelectTheme: (id: ThemeColorId) => void;
}

export function ThemeScreen({ activeThemeId, onSelectTheme }: ThemeScreenProps) {
  return (
    <main
      className="screen-theme"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-bg)',
        padding: '10px 8px 14px',
        overflowY: 'auto',
      }}
    >
      <h1 className="sr-only">Pick a color of the day</h1>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {THEME_COLORS.map((item, idx) => {
          const isActive = item.id === activeThemeId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              aria-label={`Select ${item.label} theme`}
              onClick={() => onSelectTheme(item.id)}
              style={{
                backgroundColor: item.bgHex,
                color: item.textHex,
                borderTopLeftRadius: 'var(--radius-lg)',
                borderTopRightRadius: 'var(--radius-lg)',
                borderBottomLeftRadius: idx === THEME_COLORS.length - 1 ? 'var(--radius-lg)' : 0,
                borderBottomRightRadius: idx === THEME_COLORS.length - 1 ? 'var(--radius-lg)' : 0,
                marginTop: idx === 0 ? 0 : -14,
                minHeight: idx === THEME_COLORS.length - 1 ? 104 : 96,
                padding: '18px 18px 26px',
                borderTop: '2px solid rgba(255,255,255,0.45)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                boxShadow: '0 -4px 14px rgba(0,0,0,0.3)',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <BrandMark color={item.textHex} size={32} />
                {isActive && (
                  <span
                    className="mono-label"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      backgroundColor: 'rgba(0,0,0,0.28)',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 10,
                    }}
                  >
                    <Check size={12} /> ACTIVE
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <span className="mono-label" style={{ fontSize: 11, color: item.textHex }}>
                  {item.label}
                </span>
                <span className="mono-label" style={{ fontSize: 9, color: item.mutedTextHex }}>
                  COLOR OF THE DAY
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
