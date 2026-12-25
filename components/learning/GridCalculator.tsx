"use client";

import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";

type PaperPreset = {
  label: string;
  width: number;
  height: number;
};

const paperPresets: PaperPreset[] = [
  { label: "A5 (148 × 210 mm)", width: 148, height: 210 },
  { label: "A4 (210 × 297 mm)", width: 210, height: 297 },
  { label: "A3 (297 × 420 mm)", width: 297, height: 420 },
  { label: "Letter (216 × 279 mm)", width: 216, height: 279 },
  { label: "Custom", width: 0, height: 0 },
];

export default function GridCalculatorTool() {
  const [paperWidth, setPaperWidth] = useState(210);
  const [paperHeight, setPaperHeight] = useState(297);
  const [refWidth, setRefWidth] = useState(10);
  const [refHeight, setRefHeight] = useState(15);
  const [gridCols, setGridCols] = useState(4);
  const [gridRows, setGridRows] = useState(6);
  const [margin, setMargin] = useState(15);
  const [selectedPreset, setSelectedPreset] = useState("A4 (210 × 297 mm)");

  function handlePresetChange(value: string) {
    setSelectedPreset(value);
    const preset = paperPresets.find((p) => p.label === value);
    if (preset && preset.width > 0) {
      setPaperWidth(preset.width);
      setPaperHeight(preset.height);
    }
  }

  function autoCalculateGrid() {
    if (refWidth <= 0 || refHeight <= 0) return;

    const ratio = refWidth / refHeight;
    const drawableW = paperWidth - margin * 2;
    const drawableH = paperHeight - margin * 2;

    let drawW: number, drawH: number;
    if (drawableW / drawableH > ratio) {
      drawH = drawableH;
      drawW = drawH * ratio;
    } else {
      drawW = drawableW;
      drawH = drawW / ratio;
    }

    const cellSize = Math.min(drawW / gridCols, drawH / gridRows);
    const cols = Math.floor(drawW / cellSize);
    const rows = Math.floor(drawH / cellSize);

    setGridCols(Math.max(2, cols));
    setGridRows(Math.max(2, rows));
  }

  const drawableWidth = paperWidth - margin * 2;
  const drawableHeight = paperHeight - margin * 2;
  const refRatio = refWidth / refHeight || 1;

  let drawingWidth: number, drawingHeight: number;
  if (drawableWidth / drawableHeight > refRatio) {
    drawingHeight = drawableHeight;
    drawingWidth = drawingHeight * refRatio;
  } else {
    drawingWidth = drawableWidth;
    drawingHeight = drawingWidth / refRatio;
  }

  const cellWidth = drawingWidth / gridCols;
  const cellHeight = drawingHeight / gridRows;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Inputs */}
      <div className="space-y-6">
        <fieldset className="rounded-2xl border border-border bg-white p-6">
          <legend className="px-2 text-sm font-semibold text-charcoal-soft">
            Paper Size
          </legend>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-muted">
                Preset
              </label>
              <select
                value={selectedPreset}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
              >
                {paperPresets.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-sm text-muted">
                  Width (mm)
                </label>
                <input
                  type="number"
                  min={50}
                  max={1000}
                  value={paperWidth}
                  onChange={(e) => setPaperWidth(Number(e.target.value))}
                  className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-muted">
                  Height (mm)
                </label>
                <input
                  type="number"
                  min={50}
                  max={1000}
                  value={paperHeight}
                  onChange={(e) => setPaperHeight(Number(e.target.value))}
                  className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted">
                Margin (mm)
              </label>
              <input
                type="number"
                min={0}
                max={50}
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-border bg-white p-6">
          <legend className="px-2 text-sm font-semibold text-charcoal-soft">
            Reference Image Size
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm text-muted">
                Width (cm)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                step={0.5}
                value={refWidth}
                onChange={(e) => setRefWidth(Number(e.target.value))}
                className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted">
                Height (cm)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                step={0.5}
                value={refHeight}
                onChange={(e) => setRefHeight(Number(e.target.value))}
                className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-border bg-white p-6">
          <legend className="px-2 text-sm font-semibold text-charcoal-soft">
            Grid Divisions
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm text-muted">
                Columns
              </label>
              <input
                type="number"
                min={2}
                max={30}
                value={gridCols}
                onChange={(e) => setGridCols(Number(e.target.value))}
                className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted">
                Rows
              </label>
              <input
                type="number"
                min={2}
                max={30}
                value={gridRows}
                onChange={(e) => setGridRows(Number(e.target.value))}
                className="w-full rounded-xl border border-border-dark bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gold"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={autoCalculateGrid}
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-gold-text transition hover:underline"
          >
            <Calculator className="h-4 w-4" />
            Auto-calculate from ratio
          </button>
        </fieldset>
      </div>

      {/* Results */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-border-dark bg-gold-bg p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-charcoal-soft">
            <ArrowRight className="h-4 w-4 text-gold-muted" />
            Your Grid Measurements
          </h3>

          <dl className="mt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <dt className="text-body">Drawing area</dt>
              <dd className="font-medium text-charcoal-soft">
                {drawingWidth.toFixed(1)} × {drawingHeight.toFixed(1)} mm
              </dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-body">Grid</dt>
              <dd className="font-medium text-charcoal-soft">
                {gridCols} columns × {gridRows} rows
              </dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-body">Each cell</dt>
              <dd className="font-medium text-charcoal-soft">
                {cellWidth.toFixed(1)} × {cellHeight.toFixed(1)} mm
              </dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-body">Scale factor</dt>
              <dd className="font-medium text-charcoal-soft">
                {(drawingWidth / (refWidth * 10)).toFixed(2)}×
              </dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-body">Total cells</dt>
              <dd className="font-medium text-charcoal-soft">
                {gridCols * gridRows}
              </dd>
            </div>
          </dl>
        </div>

        {/* Visual preview */}
        <div className="rounded-2xl border border-border bg-white p-6">
          <h3 className="mb-4 text-sm font-semibold text-charcoal-soft">
            Preview
          </h3>
          <div className="flex items-center justify-center">
            <div
              className="relative border border-border-dark"
              style={{
                width: `${Math.min(280, paperWidth * 0.8)}px`,
                height: `${Math.min(380, paperHeight * 0.8)}px`,
                background: "#fff",
              }}
            >
              <div
                className="absolute border border-gold"
                style={{
                  left: `${(margin / paperWidth) * 100}%`,
                  top: `${(margin / paperHeight) * 100}%`,
                  width: `${(drawingWidth / paperWidth) * 100}%`,
                  height: `${(drawingHeight / paperHeight) * 100}%`,
                  backgroundImage: `
                    repeating-linear-gradient(
                      0deg,
                      transparent,
                      transparent calc(${100 / gridRows}% - 1px),
                      rgba(200, 161, 101, 0.4) calc(${100 / gridRows}% - 1px),
                      rgba(200, 161, 101, 0.4) calc(${100 / gridRows}%)
                    ),
                    repeating-linear-gradient(
                      90deg,
                      transparent,
                      transparent calc(${100 / gridCols}% - 1px),
                      rgba(200, 161, 101, 0.4) calc(${100 / gridCols}% - 1px),
                      rgba(200, 161, 101, 0.4) calc(${100 / gridCols}%)
                    )
                  `,
                }}
              />
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-subtle">
            Paper outline with drawing area and grid overlay
          </p>
        </div>

        <div className="rounded-xl bg-gold-light p-4 text-sm leading-6 text-body">
          <strong className="text-charcoal-soft">How to use:</strong> Measure
          and mark the grid lines on your physical paper using a ruler and
          light pencil. Start {margin} mm from each edge. Each column is{" "}
          {cellWidth.toFixed(1)} mm wide and each row is{" "}
          {cellHeight.toFixed(1)} mm tall.
        </div>
      </div>
    </div>
  );
}
