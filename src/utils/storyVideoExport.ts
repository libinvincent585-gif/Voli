export interface ExportableScene {
  id: number;
  title: string;
  imagePrompt: string;
  caption: string;
  voiceover: string;
  duration: number;
}

export function getSpeechRecognitionLang(uiLang?: string): string {
  switch (uiLang) {
    case 'ml':
      return 'ml-IN';
    case 'hi':
      return 'hi-IN';
    case 'kn':
      return 'kn-IN';
    case 'ta':
      return 'ta-IN';
    default:
      return 'en-US';
  }
}

export async function downloadImageToDevice(imageUrl: string, filename: string): Promise<void> {
  try {
    const res = await fetch(imageUrl);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.target = '_blank';
    a.download = filename;
    a.click();
  }
}

export async function saveAllSceneImagesToDevice(scenes: ExportableScene[]): Promise<void> {
  for (let i = 0; i < scenes.length; i++) {
    const s = scenes[i];
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(s.imagePrompt)}?width=1280&height=720&nologo=true`;
    await downloadImageToDevice(url, `voli-scene-${i + 1}.jpg`);
    await new Promise((r) => setTimeout(r, 250));
  }
}

function loadCorsImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timeout = setTimeout(() => resolve(null), 6500);
    img.onload = () => {
      clearTimeout(timeout);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timeout);
      resolve(null);
    };
    img.src = url;
  });
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

/**
 * Exports all story scenes to an animated 1280x720 .webm video file using Canvas + MediaRecorder.
 * Falls back gracefully to rich styled gradient backdrops if an image CDN blocks CORS pixel reads.
 */
export async function exportStoryScenesToWebM(
  scenes: ExportableScene[],
  storyTitle: string,
  onProgress?: (label: string) => void
): Promise<void> {
  if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) {
    throw new Error('Video recording (MediaRecorder) is not supported in this browser.');
  }
  if (!scenes.length) {
    throw new Error('No scenes available to export.');
  }

  onProgress?.('Preparing scene images...');
  const loadedImages = await Promise.all(
    scenes.map((s) =>
      loadCorsImage(
        `https://image.pollinations.ai/prompt/${encodeURIComponent(s.imagePrompt)}?width=1280&height=720&nologo=true`
      )
    )
  );

  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Unable to initialize canvas graphics context.');

  const mimeCandidates = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
  const stream = canvas.captureStream(24);
  const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
  const chunks: BlobPart[] = [];

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const recordingDone = new Promise<Blob>((resolve) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, { type: mimeType || 'video/webm' }));
    };
  });

  recorder.start(250);

  const palettes = [
    ['#0f172a', '#312e81', '#020617'],
    ['#1e1b4b', '#581c87', '#020617'],
    ['#042f2e', '#1e3a8a', '#020617'],
  ];

  const fps = 24;
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const img = loadedImages[i];
    const durationSec = Math.max(2, Math.min(8, scene.duration || 4));
    const totalFrames = Math.round(durationSec * fps);
    const pal = palettes[i % palettes.length];
    onProgress?.(`Rendering Scene ${i + 1} of ${scenes.length}...`);

    for (let f = 0; f < totalFrames; f++) {
      const t = f / totalFrames;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (img) {
        const scale = 1.0 + t * 0.08;
        const w = canvas.width * scale;
        const h = canvas.height * scale;
        const ox = -(w - canvas.width) / 2;
        const oy = -(h - canvas.height) / 2;
        ctx.drawImage(img, ox, oy, w, h);
      } else {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, pal[0]);
        grad.addColorStop(0.5, pal[1]);
        grad.addColorStop(1, pal[2]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Animated radial light sweep
        const rg = ctx.createRadialGradient(
          640 + Math.sin(t * Math.PI) * 180,
          300,
          40,
          640,
          320,
          520
        );
        rg.addColorStop(0, 'rgba(129, 140, 248, 0.35)');
        rg.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Vignette overlay for crisp readable captions
      const vGrad = ctx.createLinearGradient(0, 240, 0, canvas.height);
      vGrad.addColorStop(0, 'rgba(2, 6, 23, 0.05)');
      vGrad.addColorStop(0.65, 'rgba(2, 6, 23, 0.72)');
      vGrad.addColorStop(1, 'rgba(2, 6, 23, 0.94)');
      ctx.fillStyle = vGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Top Pill Badge
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(42, 34, 480, 44);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(42, 34, 480, 44);
      ctx.fillStyle = '#e9d5ff';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(scene.title.slice(0, 44), 60, 62);

      // Bottom Subtitle Box
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.fillRect(64, 515, canvas.width - 128, 165);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.45)';
      ctx.strokeRect(64, 515, canvas.width - 128, 165);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      const captionLines = wrapLines(ctx, scene.voiceover || scene.caption, canvas.width - 190);
      captionLines.forEach((line, li) => {
        ctx.fillText(line, 96, 560 + li * 34);
      });

      await new Promise((r) => setTimeout(r, 1000 / fps));
    }
  }

  recorder.stop();
  const blob = await recordingDone;
  onProgress?.('Saving .webm video...');

  const safeTitle = (storyTitle || 'voli-story').replace(/[^\w-]+/g, '_').slice(0, 40) || 'voli-story';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeTitle}.webm`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
