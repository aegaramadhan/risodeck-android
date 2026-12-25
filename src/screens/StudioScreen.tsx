import { useEffect, useRef } from 'react';
import {
  ChevronLeft,
  Download,
  Images,
  Layers,
  RotateCw,
  Share2,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { TickSlider } from '../components/TickSlider';
import { EFFECT_DEFINITIONS } from '../data/palettes';
import { renderComposition } from '../engine/fxEngine';
import type { EffectLayer, EffectType } from '../types/studio';

interface StudioScreenProps {
  sourceCanvas: HTMLCanvasElement | null;
  layers: EffectLayer[];
  focusedLayerId: string | null;
  stackMode: boolean;
  seed: number;
  exportToast: string | null;
  onBackHome: () => void;
  onClearEffects: () => void;
  onExportPng: (shareAfter?: boolean) => void;
  onRerollSeed: () => void;
  onCycleSamplePhoto: () => void;
  onSelectEffect: (type: EffectType) => void;
  onChangeMix: (mix: number) => void;
  onToggleStackMode: () => void;
  onOpenTweakSheet: () => void;
}

interface EffectThumbnailProps {
  sourceCanvas: HTMLCanvasElement | null;
  type: EffectType;
  seed: number;
}

function EffectThumbnail({ sourceCanvas, type, seed }: EffectThumbnailProps) {
  const thumbRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const target = thumbRef.current;
    if (!target || !sourceCanvas) return;

    const mini = document.createElement('canvas');
    mini.width = 76;
    mini.height = 76;
    mini.getContext('2d')!.drawImage(sourceCanvas, 0, 0, 76, 76);

    const def = EFFECT_DEFINITIONS.find((d) => d.type === type)!;
    renderComposition(
      mini,
      target,
      [
        {
          id: `thumb-${type}`,
          type,
          enabled: true,
          mix: 85,
          form: def.defaultForm,
          colorId: def.defaultColor,
        },
      ],
      seed
    );
  }, [sourceCanvas, type, seed]);

  return (
    <canvas
      ref={thumbRef}
      width={76}
      height={76}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        borderRadius: '50%',
      }}
    />
  );
}

const circleOverlayStyle = {
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: 'rgba(14, 14, 18, 0.78)',
  border: '1px solid rgba(245, 245, 242, 0.16)',
  color: 'var(--color-text)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backdropFilter: 'blur(8px)',
} as const;

export function StudioScreen({
  sourceCanvas,
  layers,
  focusedLayerId,
  stackMode,
  seed,
  exportToast,
  onBackHome,
  onClearEffects,
  onExportPng,
  onRerollSeed,
  onCycleSamplePhoto,
  onSelectEffect,
  onChangeMix,
  onToggleStackMode,
  onOpenTweakSheet,
}: StudioScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const target = canvasRef.current;
    if (!target || !sourceCanvas) return;
    renderComposition(sourceCanvas, target, layers, seed);
  }, [sourceCanvas, layers, seed]);

  const focusedLayer = layers.find((l) => l.id === focusedLayerId) ?? layers[layers.length - 1] ?? null;

  return (
    <main
      className="screen-studio"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-bg)',
        padding: '10px 12px 14px',
        gap: 12,
      }}
    >
      {/* Main interactive composition stage */}
      <div
        style={{
          flex: 1,
          minHeight: 340,
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          position: 'relative',
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          display: 'flex',
        }}
      >
        <canvas
          ref={canvasRef}
          aria-label={`Studio canvas with ${layers.length} active effects`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* Top overlay controls */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            right: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div style={{ display: 'flex', gap: 8, pointerEvents: 'auto' }}>
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to home screen"
              style={circleOverlayStyle}
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              onClick={onClearEffects}
              disabled={layers.length === 0}
              aria-label="Clear active effects"
              style={circleOverlayStyle}
            >
              <Trash2 size={17} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, pointerEvents: 'auto' }}>
            <button
              type="button"
              onClick={() => onExportPng(true)}
              aria-label="Share composition"
              style={circleOverlayStyle}
            >
              <Share2 size={17} />
            </button>
            <button
              type="button"
              onClick={() => onExportPng(false)}
              aria-label="Export PNG image"
              style={circleOverlayStyle}
            >
              <Download size={18} />
            </button>
          </div>
        </div>

        {/* Bottom-right canvas quick tools */}
        <div
          style={{
            position: 'absolute',
            right: 12,
            bottom: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <button
            type="button"
            onClick={onRerollSeed}
            aria-label="Randomize pattern layout"
            style={circleOverlayStyle}
          >
            <RotateCw size={17} />
          </button>
          <button
            type="button"
            onClick={onCycleSamplePhoto}
            aria-label="Switch sample photo"
            style={circleOverlayStyle}
          >
            <Images size={17} />
          </button>
        </div>

        {exportToast && (
          <div
            role="status"
            style={{
              position: 'absolute',
              bottom: 14,
              left: 14,
              backgroundColor: 'rgba(10, 10, 12, 0.88)',
              border: '1px solid var(--color-success)',
              color: 'var(--color-text)',
              padding: '7px 12px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
            }}
          >
            {exportToast}
          </div>
        )}
      </div>

      {/* Horizontal Effect Wheel */}
      <section aria-label="Graphic effects">
        <div
          style={{
            display: 'flex',
            gap: 12,
            overflowX: 'auto',
            padding: '4px 4px 6px',
            scrollbarWidth: 'none',
          }}
        >
          {EFFECT_DEFINITIONS.map((def) => {
            const idx = layers.findIndex((l) => l.type === def.type);
            const active = idx !== -1;
            const isFocused = focusedLayer?.type === def.type;

            return (
              <button
                key={def.type}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectEffect(def.type)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  minWidth: 74,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    padding: 2,
                    border: isFocused
                      ? '2.5px solid var(--color-text)'
                      : active
                      ? '2px solid var(--color-accent-readable)'
                      : '1.5px solid var(--color-border)',
                    position: 'relative',
                    backgroundColor: 'var(--color-surface-elevated)',
                  }}
                >
                  <EffectThumbnail sourceCanvas={sourceCanvas} type={def.type} seed={seed} />
                  {active && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: -2,
                        right: -2,
                        minWidth: 20,
                        height: 20,
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-card-light)',
                        color: 'var(--color-text-on-light)',
                        fontSize: 10,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid var(--color-bg)',
                      }}
                    >
                      {idx + 1}
                    </span>
                  )}
                </div>
                <span
                  className="mono-label"
                  style={{
                    fontSize: 10,
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                  }}
                >
                  {def.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Tweak + Tick Mix Slider + Stack Mode Bar */}
      <footer
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <button
          type="button"
          onClick={onOpenTweakSheet}
          disabled={!focusedLayer}
          aria-label="Tweak form and color"
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <SlidersHorizontal size={18} />
        </button>

        <TickSlider
          value={focusedLayer?.mix ?? 0}
          disabled={!focusedLayer}
          onChange={onChangeMix}
        />

        <button
          type="button"
          onClick={onToggleStackMode}
          aria-pressed={stackMode}
          aria-label={stackMode ? 'Multi-effect stack mode enabled' : 'Multi-effect stack mode disabled'}
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            backgroundColor: stackMode ? 'var(--color-card-light)' : 'var(--color-surface)',
            color: stackMode ? 'var(--color-text-on-light)' : 'var(--color-text)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <Layers size={18} />
          {layers.length > 1 && (
            <span
              style={{
                position: 'absolute',
                top: -3,
                right: -3,
                width: 18,
                height: 18,
                borderRadius: '50%',
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-on-accent)',
                fontSize: 10,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {layers.length}
            </span>
          )}
        </button>
      </footer>
    </main>
  );
}
