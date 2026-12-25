"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  Upload,
  Grid3X3,
  Minus,
  Plus,
  RotateCcw,
  Eye,
  EyeOff,
} from "lucide-react";

export default function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [gridSize, setGridSize] = useState(4);
  const [showGrid, setShowGrid] = useState(true);
  const [gridColor, setGridColor] = useState("#e74c3c");
  const [gridOpacity, setGridOpacity] = useState(0.5);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (image) {
      const scale = Math.min(
        canvas.width / image.width,
        canvas.height / image.height
      );
      const x = (canvas.width - image.width * scale) / 2;
      const y = (canvas.height - image.height * scale) / 2;
      ctx.drawImage(image, x, y, image.width * scale, image.height * scale);

      if (showGrid) {
        ctx.save();
        ctx.globalAlpha = gridOpacity;
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;

        const imgW = image.width * scale;
        const imgH = image.height * scale;
        const cellW = imgW / gridSize;
        const cellH = imgH / gridSize;

        for (let i = 0; i <= gridSize; i++) {
          ctx.beginPath();
          ctx.moveTo(x + i * cellW, y);
          ctx.lineTo(x + i * cellW, y + imgH);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x, y + i * cellH);
          ctx.lineTo(x + imgW, y + i * cellH);
          ctx.stroke();
        }

        ctx.font = "11px sans-serif";
        ctx.fillStyle = gridColor;
        ctx.globalAlpha = gridOpacity + 0.2;
        for (let row = 0; row < gridSize; row++) {
          for (let col = 0; col < gridSize; col++) {
            const label = `${String.fromCharCode(65 + row)}${col + 1}`;
            ctx.fillText(label, x + col * cellW + 4, y + row * cellH + 14);
          }
        }

        ctx.restore();
      }
    } else {
      ctx.fillStyle = "#f3eee6";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#8b8175";
      ctx.font = "14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        "Upload a reference image to begin",
        canvas.width / 2,
        canvas.height / 2
      );
      ctx.textAlign = "start";
    }
  }, [image, gridSize, showGrid, gridColor, gridOpacity]);

  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeObserver = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      drawCanvas();
    });

    resizeObserver.observe(canvas);
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    drawCanvas();

    return () => resizeObserver.disconnect();
  }, [drawCanvas]);

  function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const img = new Image();
    img.onload = () => {
      setImage(img);
    };
    img.src = URL.createObjectURL(file);
  }

  function resetCanvas() {
    setImage(null);
    setGridSize(4);
    setShowGrid(true);
    setGridOpacity(0.5);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="grid-image-upload"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg border border-[#e7dfd4] bg-white px-4 py-2.5 text-sm font-medium text-[#514a42] transition hover:border-[#C8A165]"
        >
          <Upload className="h-4 w-4" />
          Upload Image
        </button>

        <div className="flex items-center gap-1.5 rounded-lg border border-[#e7dfd4] bg-white px-2 py-1.5">
          <button
            type="button"
            onClick={() => setGridSize(Math.max(2, gridSize - 1))}
            className="rounded p-1 text-[#514a42] transition hover:bg-[#f1e8d9]"
            aria-label="Decrease grid size"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[3rem] text-center text-sm font-medium text-[#332c23]">
            <Grid3X3 className="mr-1 inline h-4 w-4 text-[#b18a52]" />
            {gridSize}×{gridSize}
          </span>
          <button
            type="button"
            onClick={() => setGridSize(Math.min(20, gridSize + 1))}
            className="rounded p-1 text-[#514a42] transition hover:bg-[#f1e8d9]"
            aria-label="Increase grid size"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowGrid(!showGrid)}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
            showGrid
              ? "border-[#C8A165] bg-[#f1e8d9] text-[#98713d]"
              : "border-[#e7dfd4] bg-white text-[#514a42]"
          }`}
        >
          {showGrid ? (
            <Eye className="h-4 w-4" />
          ) : (
            <EyeOff className="h-4 w-4" />
          )}
          Grid
        </button>

        <label className="flex items-center gap-2 text-sm text-[#625b52]">
          Opacity
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={gridOpacity}
            onChange={(e) => setGridOpacity(Number(e.target.value))}
            className="h-1.5 w-20 cursor-pointer accent-[#C8A165]"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-[#625b52]">
          Colour
          <input
            type="color"
            value={gridColor}
            onChange={(e) => setGridColor(e.target.value)}
            className="h-7 w-7 cursor-pointer rounded border border-[#e7dfd4]"
          />
        </label>

        <button
          type="button"
          onClick={resetCanvas}
          className="ml-auto inline-flex items-center gap-2 rounded-lg border border-[#e7dfd4] bg-white px-3 py-2.5 text-sm text-[#514a42] transition hover:border-[#C8A165]"
          aria-label="Reset"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Canvas */}
      <div className="overflow-hidden rounded-2xl border border-[#e9e1d6] bg-white">
        <canvas
          ref={canvasRef}
          className="h-[500px] w-full sm:h-[600px]"
        />
      </div>

      {/* Instructions */}
      {!image && (
        <p className="text-center text-sm text-[#8b8175]">
          Upload a reference photo, then adjust the grid size to match your
          drawing paper. Use the grid squares to transfer proportions accurately.
        </p>
      )}
    </div>
  );
}
