"use client";

import { useEffect, useRef, useState } from "react";
import { buttonStyles } from "./ui";

const W = 720;
const H = 1280;
const DURATION = 8; // seconds

type Props = {
  before: string;
  after: string;
  title: string;
  businessName: string;
  pageLink: string;
  brandColor: string;
  watermark: boolean;
};

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load photo"));
    img.src = src;
  });
}

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, clipRight = W) {
  const scale = Math.max(W / img.width, H / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, clipRight, H);
  ctx.clip();
  ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
  ctx.restore();
}

function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, dark: boolean) {
  ctx.font = "800 34px Inter, system-ui, sans-serif";
  const width = ctx.measureText(text).width + 32;
  ctx.fillStyle = dark ? "rgba(14,42,48,.88)" : "#ffffff";
  ctx.beginPath();
  ctx.roundRect(x, y, width, 56, 14);
  ctx.fill();
  ctx.fillStyle = dark ? "#ffffff" : "#0e2a30";
  ctx.fillText(text, x + 16, y + 40);
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function drawFrame(ctx: CanvasRenderingContext2D, t: number, before: HTMLImageElement, after: HTMLImageElement, p: Props) {
  ctx.clearRect(0, 0, W, H);
  if (t < 6.6) {
    drawCover(ctx, after);
    // before covers the frame, then wipes away from right to left
    const wipe = t < 1.6 ? 1 : t < 4 ? 1 - ease((t - 1.6) / 2.4) : 0;
    if (wipe > 0) {
      drawCover(ctx, before, W * wipe);
      if (wipe < 1) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(W * wipe - 3, 0, 6, H);
      }
    }
    // title
    ctx.fillStyle = "rgba(0,0,0,.35)";
    ctx.fillRect(0, 0, W, 210);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 54px Inter, system-ui, sans-serif";
    wrap(ctx, p.title, W - 80).forEach((line, i) => ctx.fillText(line, 40, 90 + i * 62));
    if (wipe === 1) label(ctx, "BEFORE", 40, H - 200, true);
    if (wipe === 0) label(ctx, "AFTER", 40, H - 200, false);
    // footer
    ctx.fillStyle = "rgba(14,42,48,.85)";
    ctx.fillRect(0, H - 110, W, 110);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 32px Inter, system-ui, sans-serif";
    ctx.fillText(p.businessName.slice(0, 32), 40, H - 50);
  } else {
    // end card
    ctx.fillStyle = p.brandColor;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 64px Inter, system-ui, sans-serif";
    wrap(ctx, p.businessName, W - 120).forEach((line, i) => ctx.fillText(line, 60, 480 + i * 74));
    ctx.font = "600 38px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#ffc145";
    ctx.fillText("Free quotes:", 60, 720);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 40px Inter, system-ui, sans-serif";
    wrap(ctx, p.pageLink, W - 120).forEach((line, i) => ctx.fillText(line, 60, 780 + i * 50));
    if (p.watermark) {
      ctx.font = "600 26px Inter, system-ui, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,.75)";
      ctx.fillText("Made with DAYMAKER", 60, H - 80);
    }
  }
}

function pickMimeType() {
  const types = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"];
  return types.find((t) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(t)) ?? null;
}

export function VideoMaker(props: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const images = useRef<{ before: HTMLImageElement; after: HTMLImageElement } | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "recording" | "done" | "error" | "unsupported">("loading");
  const [video, setVideo] = useState<{ url: string; file: File } | null>(null);

  // Load photos and play a looping preview
  useEffect(() => {
    let raf = 0;
    let cancelled = false;
    const start = performance.now();
    Promise.all([loadImage(props.before), loadImage(props.after)])
      .then(([before, after]) => {
        if (cancelled) return;
        images.current = { before, after };
        setStatus(pickMimeType() ? "ready" : "unsupported");
        const ctx = canvasRef.current?.getContext("2d");
        const loop = (now: number) => {
          if (ctx && images.current) drawFrame(ctx, ((now - start) / 1000) % DURATION, before, after, props);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.before, props.after]);

  async function record() {
    const mimeType = pickMimeType();
    const source = images.current;
    if (!mimeType || !source) return;
    setStatus("recording");
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d")!;
    drawFrame(ctx, 0, source.before, source.after, props);
    const stream = canvas.captureStream(30);
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 5_000_000 });
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const finished = new Promise<void>((resolve) => (recorder.onstop = () => resolve()));
    recorder.start(250);
    const start = performance.now();
    await new Promise<void>((resolve) => {
      const tick = (now: number) => {
        const t = (now - start) / 1000;
        drawFrame(ctx, Math.min(t, DURATION - 0.01), source.before, source.after, props);
        if (t < DURATION) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
    recorder.stop();
    await finished;
    const ext = mimeType.startsWith("video/mp4") ? "mp4" : "webm";
    const blob = new Blob(chunks, { type: mimeType.split(";")[0] });
    const name = `${props.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "before-after"}.${ext}`;
    setVideo({ url: URL.createObjectURL(blob), file: new File([blob], name, { type: blob.type }) });
    setStatus("done");
  }

  async function share() {
    if (!video) return;
    if (navigator.canShare?.({ files: [video.file] })) {
      try {
        await navigator.share({ files: [video.file], title: props.title });
      } catch {
        /* user cancelled */
      }
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="aspect-[9/16] w-full max-w-[260px] rounded-2xl bg-ink shadow-lg"
        role="img"
        aria-label={`Preview of a before and after video for ${props.title}`}
      />
      {status === "error" ? <p className="text-sm text-bad">We couldn&apos;t load the photos for the video.</p> : null}
      {status === "unsupported" ? (
        <p className="text-center text-sm text-muted">This browser can&apos;t save videos. Try Chrome or Safari on your phone.</p>
      ) : null}
      <div className="flex w-full max-w-sm flex-col gap-2">
        {status !== "done" ? (
          <button type="button" className={buttonStyles.primary} onClick={record} disabled={status !== "ready"}>
            {status === "recording" ? "Making your video… (8 seconds)" : status === "loading" ? "Loading photos…" : "Make my video"}
          </button>
        ) : null}
        {video ? (
          <>
            <a href={video.url} download={video.file.name} className={buttonStyles.sun}>
              Download video
            </a>
            {typeof navigator !== "undefined" && "share" in navigator ? (
              <button type="button" className={buttonStyles.ghost} onClick={share}>
                Share to Instagram, TikTok…
              </button>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
}
