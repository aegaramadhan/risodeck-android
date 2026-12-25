import { useEffect, useRef } from 'react';
import type React from 'react';
import { Camera, Image as ImageIcon } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { WaveformBar } from '../components/WaveformBar';
import { renderComposition } from '../engine/fxEngine';
import type { ThemeColorDef } from '../data/palettes';
import type { EffectLayer, StreakState } from '../types/studio';

interface HomeScreenProps {
  theme: ThemeColorDef;
  streak: StreakState;
  sourceCanvas: HTMLCanvasElement | null;
  layers: EffectLayer[];
  seed: number;
  statusMessage: string | null;
  onOpenThemePicker: () => void;
  onOpenStreak: () => void;
  onOpenStudio: () => void;
  onPickGallery: () => void;
  onCaptureCamera: () => void;
  galleryInputRef: React.RefObject<HTMLInputElement | null>;
  cameraInputRef: React.RefObject<HTMLInputElement | null>;
  onFileSelected: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function HomeScreen({
  theme,
  streak,
  sourceCanvas,
  layers,
  seed,
  statusMessage,
  onOpenThemePicker,
  onOpenStreak,
  onOpenStudio,
  onPickGallery,
  onCaptureCamera,
  galleryInputRef,
  cameraInputRef,
  onFileSelected,
}: HomeScreenProps) {
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const target = previewCanvasRef.current;
    if (!target || !sourceCanvas) return;
    renderComposition(sourceCanvas, target, layers, seed);
  }, [sourceCanvas, layers, seed]);

  return (
    <main
      className="screen-home"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-bg)',
      }}
    >
      {/* Top theme-reactive header bar */}
      <header
        style={{
          backgroundColor: theme.bgHex,
          color: theme.textHex,
          padding: '14px 16px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: theme.id === 'obsidian' ? '1px solid var(--color-border)' : 'none',
          transition: 'background-color var(--motion-base) var(--motion-ease)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BrandMark color={theme.textHex} size={34} />
          <span className="sr-only">PocketFX</span>
        </div>

        <button
          type="button"
          onClick={onOpenThemePicker}
          aria-label={`Active color of the day: ${theme.label}. Tap to change color theme.`}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            textAlign: 'right',
            padding: '4px 6px',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          <span
            className="mono-label"
            style={{ fontSize: 11, color: theme.textHex, display: 'flex', alignItems: 'center', gap: 5 }}
          >
            {theme.label}
            <span
              aria-hidden="true"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                border: `2px solid ${theme.textHex}`,
                display: 'inline-block',
              }}
            />
          </span>
          <span className="mono-label" style={{ fontSize: 9, color: theme.mutedTextHex }}>
            COLOR OF THE DAY
          </span>
        </button>
      </header>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          padding: '12px 14px 14px',
        }}
      >
        {/* 30-bar daily streak waveform */}
        <WaveformBar activeDays={streak.currentDays} variant="compact" onClick={onOpenStreak} />

        {statusMessage && (
          <div
            role="status"
            style={{
              backgroundColor: 'var(--color-surface-elevated)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '8px 12px',
              fontSize: 12,
              color: 'var(--color-text)',
            }}
          >
            {statusMessage}
          </div>
        )}

        {/* Dual primary intake cards */}
        <section
          aria-label="Import photo"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
          }}
        >
          <button
            type="button"
            onClick={onPickGallery}
            style={{
              backgroundColor: 'var(--color-card-light)',
              color: 'var(--color-text-on-light)',
              borderRadius: 'var(--radius-lg)',
              minHeight: 158,
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <span
              className="mono-label"
              style={{ fontSize: 11, color: 'var(--color-text-on-light)', lineHeight: 1.45 }}
            >
              SELECT A PHOTO
              <br />
              FROM YOUR
              <br />
              LIBRARY
            </span>
            <ImageIcon size={26} strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onCaptureCamera}
            style={{
              backgroundColor: 'var(--color-card-light)',
              color: 'var(--color-text-on-light)',
              borderRadius: 'var(--radius-lg)',
              minHeight: 158,
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <span
              className="mono-label"
              style={{ fontSize: 11, color: 'var(--color-text-on-light)', lineHeight: 1.45 }}
            >
              OR CAPTURE
              <br />
              A NEW FRAME
              <br />
              AROUND YOU
            </span>
            <Camera size={26} strokeWidth={2} aria-hidden="true" />
          </button>
        </section>

        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          onChange={onFileSelected}
          aria-label="Upload photo from library"
          className="sr-only"
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onFileSelected}
          aria-label="Capture photo from camera"
          className="sr-only"
        />

        {/* Active / sample composition preview card */}
        <button
          type="button"
          onClick={onOpenStudio}
          aria-label="Open current experiment in Studio"
          style={{
            flex: 1,
            minHeight: 240,
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            display: 'flex',
          }}
        >
          <canvas
            ref={previewCanvasRef}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <span
            className="mono-label"
            style={{
              position: 'absolute',
              bottom: 12,
              right: 12,
              backgroundColor: 'rgba(10, 10, 12, 0.78)',
              color: 'var(--color-text)',
              padding: '5px 10px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--color-border)',
              fontSize: 10,
            }}
          >
            OPEN STUDIO
          </span>
        </button>
      </div>
    </main>
  );
}
