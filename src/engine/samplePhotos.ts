export interface SampleScene {
  id: string;
  label: string;
  render: (width: number, height: number) => HTMLCanvasElement;
}

function makeCanvas(width: number, height: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return c;
}

/**
 * Clean-room procedural scenes so the studio works offline with zero bundled copyrighted photos.
 */
export const SAMPLE_SCENES: SampleScene[] = [
  {
    id: 'botanical-silhouette',
    label: 'Park Silhouette',
    render(width, height) {
      const canvas = makeCanvas(width, height);
      const ctx = canvas.getContext('2d')!;

      // Bright overcast sky (high luminance so Stencil / threshold splits dramatically)
      const sky = ctx.createLinearGradient(0, 0, 0, height * 0.56);
      sky.addColorStop(0, '#eef2f6');
      sky.addColorStop(1, '#cfd8e3');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height * 0.56);

      // Ground & walkway
      const ground = ctx.createLinearGradient(0, height * 0.54, 0, height);
      ground.addColorStop(0, '#5a6358');
      ground.addColorStop(1, '#262928');
      ctx.fillStyle = ground;
      ctx.fillRect(0, height * 0.54, width, height * 0.46);

      // Sidewalk diagonal
      ctx.fillStyle = '#8b8f8c';
      ctx.beginPath();
      ctx.moveTo(0, height * 0.72);
      ctx.lineTo(width, height * 0.62);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Foliage canopy clusters
      const greens = ['#2f472e', '#3e5e3b', '#1e301e', '#587852'];
      for (let i = 0; i < 42; i++) {
        const cx = ((i * 73) % 100) * 0.01 * width;
        const cy = height * (0.44 + ((i * 31) % 18) * 0.01);
        const r = width * (0.06 + ((i * 17) % 6) * 0.012);
        ctx.fillStyle = greens[i % greens.length];
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Overhanging dark branches
      ctx.strokeStyle = '#181a18';
      ctx.lineWidth = Math.max(4, width * 0.022);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, height * 0.42);
      ctx.quadraticCurveTo(width * 0.38, height * 0.49, width * 0.72, height * 0.44);
      ctx.stroke();

      // Centered subject silhouette
      const sx = width * 0.46;
      const sy = height * 0.58;
      ctx.fillStyle = '#111214';
      // Coat / torso
      ctx.beginPath();
      ctx.ellipse(sx, sy + height * 0.2, width * 0.14, height * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Head
      ctx.fillStyle = '#d4b499';
      ctx.beginPath();
      ctx.arc(sx - width * 0.01, sy + height * 0.02, width * 0.065, 0, Math.PI * 2);
      ctx.fill();
      // Hair cap
      ctx.fillStyle = '#241c18';
      ctx.beginPath();
      ctx.arc(sx + width * 0.004, sy + height * 0.008, width * 0.068, Math.PI * 0.9, Math.PI * 2.15);
      ctx.fill();

      return canvas;
    },
  },
  {
    id: 'brutalist-arch',
    label: 'Concrete Arch',
    render(width, height) {
      const canvas = makeCanvas(width, height);
      const ctx = canvas.getContext('2d')!;
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#f4f4f0');
      sky.addColorStop(1, '#b8c4d4');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Architectural concrete geometry
      ctx.fillStyle = '#2e3138';
      ctx.fillRect(width * 0.14, height * 0.22, width * 0.72, height * 0.78);

      ctx.fillStyle = '#e8e6e1';
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.55, width * 0.24, Math.PI, 0);
      ctx.lineTo(width * 0.74, height);
      ctx.lineTo(width * 0.26, height);
      ctx.closePath();
      ctx.fill();

      // Sun disc
      ctx.fillStyle = '#ff6b4a';
      ctx.beginPath();
      ctx.arc(width * 0.76, height * 0.18, width * 0.09, 0, Math.PI * 2);
      ctx.fill();

      // Stair stripes
      ctx.fillStyle = '#181a1f';
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(width * 0.26, height * (0.7 + i * 0.05), width * 0.48, height * 0.022);
      }
      return canvas;
    },
  },
  {
    id: 'studio-still',
    label: 'Grid Study',
    render(width, height) {
      const canvas = makeCanvas(width, height);
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(0, 0, width, height);

      // Bold graphic blocks for halftone / optical effects
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(0, height * 0.58, width, height * 0.42);

      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.44,
        width * 0.05,
        width * 0.5,
        height * 0.44,
        width * 0.36
      );
      grad.addColorStop(0, '#fafafa');
      grad.addColorStop(0.5, '#78716c');
      grad.addColorStop(1, '#1c1917');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.44, width * 0.32, 0, Math.PI * 2);
      ctx.fill();

      return canvas;
    },
  },
];

export function renderSampleScene(sampleId: string, width = 540, height = 720): HTMLCanvasElement {
  const scene = SAMPLE_SCENES.find((s) => s.id === sampleId) ?? SAMPLE_SCENES[0];
  return scene.render(width, height);
}
