import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { createDefaultLayer, getThemeColor } from './data/palettes';
import { imageToScaledCanvas, renderComposition } from './engine/fxEngine';
import { renderSampleScene, SAMPLE_SCENES } from './engine/samplePhotos';
import { HomeScreen } from './screens/HomeScreen';
import { StreakScreen } from './screens/StreakScreen';
import { StudioScreen } from './screens/StudioScreen';
import { ThemeScreen } from './screens/ThemeScreen';
import { TweakSheet } from './screens/TweakSheet';
import { exportPngToDevice, pickPhotoFromPlatform } from './services/androidBridge';
import {
  advanceStreakForToday,
  DEFAULT_STREAK,
  loadStreakState,
  loadThemeColor,
  saveLastProject,
  saveStreakState,
  saveThemeColor,
} from './services/storage';
import type {
  EffectLayer,
  EffectType,
  FormShape,
  InkColorId,
  ScreenId,
  StreakState,
  ThemeColorId,
} from './types/studio';

export function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [themeId, setThemeId] = useState<ThemeColorId>('obsidian');
  const [streak, setStreak] = useState<StreakState>(DEFAULT_STREAK);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [sourceCanvas, setSourceCanvas] = useState<HTMLCanvasElement | null>(null);
  const [layers, setLayers] = useState<EffectLayer[]>(() => [createDefaultLayer('stencil')]);
  const [focusedLayerId, setFocusedLayerId] = useState<string | null>(null);
  const [stackMode, setStackMode] = useState(false);
  const [tweakOpen, setTweakOpen] = useState(false);
  const [seed, setSeed] = useState(42);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [exportToast, setExportToast] = useState<string | null>(null);

  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSourceCanvas(renderSampleScene(SAMPLE_SCENES[0].id));
    void loadThemeColor().then(setThemeId);
    void loadStreakState().then(setStreak);
  }, []);

  useEffect(() => {
    if (!focusedLayerId && layers.length > 0) {
      setFocusedLayerId(layers[layers.length - 1].id);
    }
  }, [layers, focusedLayerId]);

  useEffect(() => {
    void saveLastProject({
      sampleId: SAMPLE_SCENES[sampleIndex].id,
      seed,
      layers,
      updatedAt: new Date().toISOString(),
    });
  }, [sampleIndex, seed, layers]);

  const theme = getThemeColor(themeId);

  const loadImageUrlToCanvas = useCallback((url: string) => {
    const img = new Image();
    img.onload = () => {
      setSourceCanvas(imageToScaledCanvas(img, 720));
      setStatusMessage(null);
      setScreen('studio');
    };
    img.onerror = () => {
      setStatusMessage('Could not decode selected image. Please try another file.');
    };
    img.src = url;
  }, []);

  const handlePickGallery = async () => {
    try {
      const nativeDataUrl = await pickPhotoFromPlatform('gallery');
      if (nativeDataUrl) {
        loadImageUrlToCanvas(nativeDataUrl);
      } else {
        galleryInputRef.current?.click();
      }
    } catch {
      setStatusMessage('Gallery permission denied or cancelled.');
    }
  };

  const handleCaptureCamera = async () => {
    try {
      const nativeDataUrl = await pickPhotoFromPlatform('camera');
      if (nativeDataUrl) {
        loadImageUrlToCanvas(nativeDataUrl);
      } else {
        cameraInputRef.current?.click();
      }
    } catch {
      setStatusMessage('Camera permission denied or unavailable.');
    }
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        loadImageUrlToCanvas(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSelectEffect = (type: EffectType) => {
    if (!stackMode) {
      const next = createDefaultLayer(type);
      setLayers([next]);
      setFocusedLayerId(next.id);
      return;
    }

    const existing = layers.find((l) => l.type === type);
    if (existing) {
      if (layers.length > 1) {
        const filtered = layers.filter((l) => l.id !== existing.id);
        setLayers(filtered);
        setFocusedLayerId(filtered[filtered.length - 1]?.id ?? null);
      } else {
        setFocusedLayerId(existing.id);
      }
      return;
    }

    const next = createDefaultLayer(type);
    setLayers((prev) => [...prev, next]);
    setFocusedLayerId(next.id);
  };

  const updateFocusedLayer = (patch: Partial<EffectLayer>) => {
    const targetId = focusedLayerId ?? layers[layers.length - 1]?.id;
    if (!targetId) return;
    setLayers((prev) => prev.map((l) => (l.id === targetId ? { ...l, ...patch } : l)));
  };

  const handleExportPng = async (shareAfter = false) => {
    if (!sourceCanvas) return;
    const out = document.createElement('canvas');
    renderComposition(sourceCanvas, out, layers, seed);
    const dataUrl = out.toDataURL('image/png');
    const filename = `risodeck-${Date.now()}.png`;

    try {
      await exportPngToDevice(dataUrl, filename, shareAfter);
      const nextStreak = advanceStreakForToday(streak);
      setStreak(nextStreak);
      await saveStreakState(nextStreak);
      setExportToast(shareAfter ? 'READY TO SHARE' : 'SAVED PNG');
      window.setTimeout(() => setExportToast(null), 2400);
    } catch {
      setExportToast('EXPORT FAILED');
      window.setTimeout(() => setExportToast(null), 2400);
    }
  };

  const handleCycleSamplePhoto = () => {
    const nextIdx = (sampleIndex + 1) % SAMPLE_SCENES.length;
    setSampleIndex(nextIdx);
    setSourceCanvas(renderSampleScene(SAMPLE_SCENES[nextIdx].id));
  };

  const handleSelectTheme = async (id: ThemeColorId) => {
    setThemeId(id);
    await saveThemeColor(id);
    setScreen('home');
  };

  const focusedLayer =
    layers.find((l) => l.id === focusedLayerId) ?? layers[layers.length - 1] ?? null;

  return (
    <div className="app-viewport">
      <div className="phone-shell">
        {screen === 'home' && (
          <HomeScreen
            theme={theme}
            streak={streak}
            sourceCanvas={sourceCanvas}
            layers={layers}
            seed={seed}
            statusMessage={statusMessage}
            onOpenThemePicker={() => setScreen('theme')}
            onOpenStreak={() => setScreen('streak')}
            onOpenStudio={() => setScreen('studio')}
            onPickGallery={() => void handlePickGallery()}
            onCaptureCamera={() => void handleCaptureCamera()}
            galleryInputRef={galleryInputRef}
            cameraInputRef={cameraInputRef}
            onFileSelected={handleFileSelected}
          />
        )}

        {screen === 'studio' && (
          <>
            <StudioScreen
              sourceCanvas={sourceCanvas}
              layers={layers}
              focusedLayerId={focusedLayerId}
              stackMode={stackMode}
              seed={seed}
              exportToast={exportToast}
              onBackHome={() => {
                setTweakOpen(false);
                setScreen('home');
              }}
              onClearEffects={() => {
                setLayers([]);
                setFocusedLayerId(null);
              }}
              onExportPng={(shareAfter) => void handleExportPng(shareAfter)}
              onRerollSeed={() => setSeed((s) => s + 17)}
              onCycleSamplePhoto={handleCycleSamplePhoto}
              onSelectEffect={handleSelectEffect}
              onChangeMix={(mix) => updateFocusedLayer({ mix })}
              onToggleStackMode={() => setStackMode((m) => !m)}
              onOpenTweakSheet={() => setTweakOpen(true)}
            />
            <TweakSheet
              open={tweakOpen}
              layers={layers}
              focusedLayer={focusedLayer}
              onFocusLayer={(id) => setFocusedLayerId(id)}
              onChangeForm={(form: FormShape) => updateFocusedLayer({ form })}
              onChangeColor={(colorId: InkColorId) => updateFocusedLayer({ colorId })}
              onClose={() => setTweakOpen(false)}
            />
          </>
        )}

        {screen === 'streak' && (
          <StreakScreen theme={theme} streak={streak} onBack={() => setScreen('home')} />
        )}

        {screen === 'theme' && (
          <ThemeScreen activeThemeId={themeId} onSelectTheme={(id) => void handleSelectTheme(id)} />
        )}
      </div>
    </div>
  );
}
export default App;
