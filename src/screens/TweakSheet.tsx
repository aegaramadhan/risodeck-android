import { useEffect } from 'react';
import { ShapeIcon } from '../components/ShapeIcon';
import { EFFECT_DEFINITIONS, FORM_SHAPES, INK_COLORS } from '../data/palettes';
import type { EffectLayer, FormShape, InkColorId } from '../types/studio';

interface TweakSheetProps {
  open: boolean;
  layers: EffectLayer[];
  focusedLayer: EffectLayer | null;
  onFocusLayer: (id: string) => void;
  onChangeForm: (form: FormShape) => void;
  onChangeColor: (colorId: InkColorId) => void;
  onClose: () => void;
}

export function TweakSheet({
  open,
  layers,
  focusedLayer,
  onFocusLayer,
  onChangeForm,
  onChangeColor,
  onClose,
}: TweakSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !focusedLayer) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 30,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        aria-label="Close tweak drawer"
        onClick={onClose}
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: 'rgba(6, 6, 8, 0.65)',
        }}
      />

      {/* Drawer surface */}
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Tweak effect form and color"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderTop: '1px solid var(--color-border)',
          borderTopLeftRadius: 'var(--radius-lg)',
          borderTopRightRadius: 'var(--radius-lg)',
          padding: '10px 16px 24px',
          boxShadow: 'var(--shadow-pop)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div
          style={{
            width: 40,
            height: 4,
            borderRadius: 999,
            backgroundColor: 'var(--color-border-input)',
            alignSelf: 'center',
          }}
        />

        {layers.length > 1 && (
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
            {layers.map((layer, index) => {
              const def = EFFECT_DEFINITIONS.find((d) => d.type === layer.type);
              const selected = layer.id === focusedLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => onFocusLayer(layer.id)}
                  className="mono-label"
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: selected ? 'var(--color-card-light)' : 'var(--color-surface)',
                    color: selected ? 'var(--color-text-on-light)' : 'var(--color-text-muted)',
                    border: '1px solid var(--color-border)',
                    fontSize: 10,
                  }}
                >
                  {index + 1}. {def?.label ?? layer.type}
                </button>
              );
            })}
          </div>
        )}

        {/* Form picker */}
        <div>
          <h2
            style={{
              margin: '0 0 10px',
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--color-text)',
            }}
          >
            Form
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {FORM_SHAPES.map((shape) => {
              const active = focusedLayer.form === shape.id;
              return (
                <button
                  key={shape.id}
                  type="button"
                  aria-label={`Form: ${shape.label}`}
                  aria-pressed={active}
                  onClick={() => onChangeForm(shape.id)}
                  style={{
                    height: 50,
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-text)',
                    border: active ? '2px solid var(--color-text)' : '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ShapeIcon shape={shape.id} size={22} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Color 3x3 swatch grid */}
        <div>
          <h2
            style={{
              margin: '0 0 10px',
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--color-text)',
            }}
          >
            Color
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {INK_COLORS.map((swatch) => {
              const active = focusedLayer.colorId === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  aria-label={`Color: ${swatch.label}`}
                  aria-pressed={active}
                  onClick={() => onChangeColor(swatch.id)}
                  style={{
                    height: 48,
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: swatch.hex,
                    color: swatch.textHex,
                    border: active ? '2.5px solid var(--color-text)' : '1px solid rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 6px',
                  }}
                >
                  <span className="mono-label" style={{ fontSize: 10, color: swatch.textHex }}>
                    {swatch.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
