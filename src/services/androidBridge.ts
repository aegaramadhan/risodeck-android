import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

export async function pickPhotoFromPlatform(source: 'gallery' | 'camera'): Promise<string | null> {
  if (!Capacitor.isNativePlatform()) {
    return null; // Handled via web file input fallback so desktop/Playwright works seamlessly
  }
  const photo = await Camera.getPhoto({
    quality: 92,
    allowEditing: false,
    resultType: CameraResultType.DataUrl,
    source: source === 'camera' ? CameraSource.Camera : CameraSource.Photos,
  });
  return photo.dataUrl ?? null;
}

export async function exportPngToDevice(
  dataUrl: string,
  filename: string,
  shareAfter = false
): Promise<{ savedPath: string }> {
  if (Capacitor.isNativePlatform()) {
    const base64 = dataUrl.split(',')[1] ?? '';
    const res = await Filesystem.writeFile({
      path: filename,
      data: base64,
      directory: Directory.Documents,
    });
    if (shareAfter) {
      await Share.share({
        title: 'Graphic Experiment',
        url: res.uri,
        dialogTitle: 'Share your composition',
      });
    }
    return { savedPath: res.uri };
  }

  // Web / Chromium / PWA download fallback
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  return { savedPath: filename };
}
