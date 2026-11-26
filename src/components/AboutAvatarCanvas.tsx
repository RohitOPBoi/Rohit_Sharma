import React, { useEffect, useRef, useState } from 'react';

interface AboutAvatarCanvasProps {
  isPlaying?: boolean;
}

const SPRITE_PATHS = [
  '/media/about_sprite_1.jpg',
  '/media/about_sprite_2.jpg',
  '/media/about_sprite_3.jpg',
] as const;

// Crisp 5x7 pixel-art glyphs for authentic 16-bit "HELLO!" speech bubble
const PIXEL_FONT: Record<string, string[]> = {
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  '!': ['01100', '01100', '01100', '01100', '00000', '01100', '01100'],
};

function keyOutOuterBackground(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0, w, h);

  // Exterior 4-border flood-fill removes outer #0A0A0A while keeping inner dark hair/outlines intact.
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  const visited = new Uint8Array(w * h);
  const stack = new Int32Array(w * h);
  let top = 0;

  const isBg = (idx: number) => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    return r < 30 && g < 30 && b < 30 && Math.max(r, g, b) - Math.min(r, g, b) < 12;
  };

  const pushIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (!visited[idx] && isBg(idx)) {
      visited[idx] = 1;
      stack[top++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (top > 0) {
    const idx = stack[--top];
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) pushIfBg(x - 1, y);
    if (x < w - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < h - 1) pushIfBg(x, y + 1);
  }

  ctx.putImageData(imageData, 0, 0);
  return off;
}

function drawPixelBubble(
  ctx: CanvasRenderingContext2D,
  canvasW: number,
  canvasH: number,
  popProgress: number
) {
  if (popProgress <= 0) return;

  const unit = Math.max(4, Math.round(canvasW / 128));
  const bubbleCols = 44;
  const bubbleRows = 14;
  const bw = bubbleCols * unit;
  const bh = bubbleRows * unit;

  const centerX = canvasW * 0.56;
  const anchorY = canvasH * 0.14;

  // Overshoot pop easing without bounce CSS flags
  const s =
    popProgress < 0.7
      ? 0.55 + (popProgress / 0.7) * 0.51
      : 1.06 - ((popProgress - 0.7) / 0.3) * 0.06;

  ctx.save();
  ctx.translate(centerX, anchorY);
  ctx.scale(s, s);
  ctx.globalAlpha = Math.min(1, popProgress * 2.2);

  const left = -bw / 2;
  const top = -bh / 2;

  // Hard pixel drop shadow
  ctx.fillStyle = '#050505';
  ctx.fillRect(left + unit, top + unit, bw, bh);

  // Outer pixel outline & cream fill
  ctx.fillStyle = '#181818';
  ctx.fillRect(left + unit, top, bw - unit * 2, bh);
  ctx.fillRect(left, top + unit, bw, bh - unit * 2);

  ctx.fillStyle = '#F7F3ED';
  ctx.fillRect(left + unit * 2, top + unit, bw - unit * 4, bh - unit * 2);
  ctx.fillRect(left + unit, top + unit * 2, bw - unit * 2, bh - unit * 4);

  // Stepped speech-bubble tail pointing down-left toward head
  const tailX = left + bw * 0.34;
  const tailY = top + bh;
  ctx.fillStyle = '#181818';
  ctx.fillRect(tailX - unit, tailY - unit, unit * 5, unit * 2);
  ctx.fillRect(tailX - unit * 2, tailY + unit, unit * 4, unit * 2);
  ctx.fillRect(tailX - unit * 2, tailY + unit * 3, unit * 2, unit);

  ctx.fillStyle = '#F7F3ED';
  ctx.fillRect(tailX, tailY - unit * 2, unit * 3, unit * 3);
  ctx.fillRect(tailX - unit, tailY + unit, unit * 2, unit * 2);

  // Pixel bitmap text: "HELLO!"
  const word = 'HELLO!';
  const glyphs = word.split('').map((ch) => PIXEL_FONT[ch]);
  const glyphWidth = 5;
  const spacing = 1;
  const totalCols = glyphs.length * glyphWidth + (glyphs.length - 1) * spacing;
  const textStartX = -((totalCols * unit) / 2);
  const textStartY = -((7 * unit) / 2);

  ctx.fillStyle = '#111111';
  glyphs.forEach((rows, gIdx) => {
    const gx = textStartX + gIdx * (glyphWidth + spacing) * unit;
    rows.forEach((rowStr, rIdx) => {
      for (let cIdx = 0; cIdx < rowStr.length; cIdx++) {
        if (rowStr[cIdx] === '1') {
          ctx.fillRect(gx + cIdx * unit, textStartY + rIdx * unit, unit, unit);
        }
      }
    });
  });

  ctx.restore();
}

export const AboutAvatarCanvas: React.FC<AboutAvatarCanvasProps> = ({ isPlaying = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<HTMLCanvasElement[] | null>(null);
  const [replayCount, setReplayCount] = useState(0);
  const [framesReady, setFramesReady] = useState(false);

  // Preload and key out all 3 sprite frames once
  useEffect(() => {
    let cancelled = false;
    Promise.all(
      SPRITE_PATHS.map(
        (src) =>
          new Promise<HTMLCanvasElement>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(keyOutOuterBackground(img));
            img.onerror = reject;
            img.src = src;
          })
      )
    )
      .then((processed) => {
        if (cancelled || !processed.length) return;
        framesRef.current = processed;
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = processed[0].width;
          canvas.height = processed[0].height;
        }
        setFramesReady(true);
      })
      .catch(() => {
        // Ignore transient image load error on unmount
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Run walk -> turn -> two-hand "HELLO!" greeting sequence when triggered
  useEffect(() => {
    const canvas = canvasRef.current;
    const frames = framesRef.current;
    if (!canvas || !frames || !framesReady) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderState = (frameIdx: number, xOffset: number, yOffset: number, bubblePop: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = false;

      // Grounding floor shadow directly under feet
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.ellipse(w * 0.5 + xOffset, h * 0.885, w * 0.16, h * 0.018, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const sprite = frames[frameIdx] ?? frames[0];
      ctx.drawImage(sprite, xOffset, yOffset, w, h);

      if (bubblePop > 0) {
        drawPixelBubble(ctx, w, h, bubblePop);
      }
    };

    if (reducedMotion) {
      renderState(2, 0, 0, 1);
      return;
    }

    if (!isPlaying) {
      renderState(0, -w * 0.2, 0, 0);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;

      if (elapsed < 0.55) {
        // Phase 1: Walking in from left with arcade step bounce
        const p = elapsed / 0.55;
        const easeOut = 1 - Math.pow(1 - p, 2);
        const xOff = -w * 0.2 * (1 - easeOut) + -w * 0.05 * easeOut;
        const stepHop = -Math.abs(Math.sin(p * Math.PI * 2)) * (h * 0.016);
        renderState(0, xOff, stepHop, 0);
      } else if (elapsed < 0.92) {
        // Phase 2: Stepping together and turning toward the viewer
        const p = (elapsed - 0.55) / 0.37;
        const ease = 1 - Math.pow(1 - p, 3);
        const xOff = -w * 0.05 * (1 - ease);
        const stepHop = -Math.sin(p * Math.PI) * (h * 0.01);
        renderState(1, xOff, stepHop, 0);
      } else {
        // Phase 3: Both hands raised joyfully + "HELLO!" pixel speech bubble
        const bubbleElapsed = elapsed - 0.92;
        const popP = Math.min(1, bubbleElapsed / 0.32);
        const settleHop =
          bubbleElapsed < 0.22 ? -Math.sin((bubbleElapsed / 0.22) * Math.PI) * (h * 0.012) : 0;
        renderState(2, 0, settleHop, popP);

        if (bubbleElapsed >= 0.36) {
          renderState(2, 0, 0, 1);
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [framesReady, isPlaying, replayCount]);

  return (
    <div
      role="img"
      aria-label="Retro 2D pixel-art animation of Rohit walking in and raising both hands to say Hello"
      onClick={() => setReplayCount((c) => c + 1)}
      className="relative w-full max-w-[390px] aspect-square mx-auto select-none cursor-pointer"
      title="Click to replay greeting"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
};
