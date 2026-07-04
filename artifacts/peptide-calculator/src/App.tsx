import { useMemo, useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const DOSE_PRESETS = [0.1, 0.25, 0.5, 1, 2, 2.5, 5, 7.5, 10, 12.5, 15];
const STRENGTH_PRESETS = [1, 5, 10, 15, 20, 50];
const WATER_PRESETS = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0];

function formatNumber(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.round(value * 10 ** maxDecimals) / 10 ** maxDecimals;
  return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(maxDecimals).replace(/0+$/, "").replace(/\.$/, "");
}

interface PresetColumnProps {
  label: string;
  unit: string;
  presets: number[];
  value: number | null;
  isCustom: boolean;
  customValue: string;
  onSelectPreset: (value: number) => void;
  onCustomChange: (value: string) => void;
}

function PresetColumn({
  label,
  unit,
  presets,
  value,
  isCustom,
  customValue,
  onSelectPreset,
  onCustomChange,
}: PresetColumnProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl md:text-2xl font-bold text-black tracking-tight">{label}</h2>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => {
          const active = !isCustom && value === preset;
          return (
            <button
              key={preset}
              type="button"
              onClick={() => onSelectPreset(preset)}
              data-testid={`button-preset-${label.toLowerCase().split(" ")[0]}-${preset}`}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                active
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-black/15 hover:border-black/40"
              }`}
            >
              {formatNumber(preset)}
              {unit}
            </button>
          );
        })}
      </div>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        placeholder={`Enter custom ${label.toLowerCase().replace(" of peptide", "")} (${unit})`}
        value={customValue}
        onChange={(e) => onCustomChange(e.target.value)}
        data-testid={`input-custom-${label.toLowerCase().split(" ")[0]}`}
        className={`w-full rounded-full border px-5 py-3 text-sm text-black placeholder:text-black/40 outline-none transition-colors duration-150 ${
          isCustom ? "border-black" : "border-black/15"
        } focus:border-black`}
      />
    </div>
  );
}

interface SyringeVisualProps {
  units: number;
}

function SyringeVisual({ units }: SyringeVisualProps) {
  const clamped = Math.max(0, Math.min(units, 100));
  const barrelX = 70;
  const barrelWidth = 830;
  const fillWidth = (clamped / 100) * barrelWidth;

  const majorTicks = Array.from({ length: 11 }, (_, i) => i * 10);
  const minorTicks = Array.from({ length: 101 }, (_, i) => i).filter((i) => i % 10 !== 0);

  return (
    <div className="w-full max-w-2xl" data-testid="visual-syringe">
      <svg viewBox="0 0 1000 220" className="w-full h-auto" role="img" aria-label="Syringe fill visual">
        <line x1={0} y1={110} x2={barrelX} y2={110} stroke="#1c2733" strokeWidth={4} strokeLinecap="round" />

        <rect x={barrelX - 14} y={60} width={14} height={100} rx={3} fill="#1c2733" />

        <rect
          x={barrelX}
          y={60}
          width={barrelWidth}
          height={100}
          rx={10}
          fill="#eef2fa"
          stroke="#1c2733"
          strokeWidth={4}
        />

        <rect
          x={barrelX + 2}
          y={62}
          width={Math.max(fillWidth - 4, 0)}
          height={96}
          rx={8}
          fill="#c1cde7"
          className="transition-all duration-500 ease-out"
          data-testid="fill-syringe"
        />

        {minorTicks.map((tick) => (
          <line
            key={tick}
            x1={barrelX + (tick / 100) * barrelWidth}
            y1={68}
            x2={barrelX + (tick / 100) * barrelWidth}
            y2={tick % 5 === 0 ? 86 : 78}
            stroke="#7c8aa0"
            strokeWidth={1.5}
          />
        ))}

        {majorTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={barrelX + (tick / 100) * barrelWidth}
              y1={64}
              x2={barrelX + (tick / 100) * barrelWidth}
              y2={100}
              stroke="#1c2733"
              strokeWidth={2}
            />
            <text
              x={barrelX + (tick / 100) * barrelWidth}
              y={148}
              textAnchor="middle"
              fontSize={20}
              fontWeight={600}
              fill="#1c2733"
            >
              {tick}
            </text>
          </g>
        ))}

        <rect
          x={barrelX + Math.max(fillWidth - 6, 0)}
          y={60}
          width={8}
          height={100}
          fill="#e0393e"
          opacity={clamped > 0 ? 1 : 0}
        />

        <rect x={barrelX + barrelWidth} y={54} width={16} height={112} rx={3} fill="#1c2733" />
        <line
          x1={barrelX + barrelWidth + 16}
          y1={110}
          x2={barrelX + barrelWidth + 60}
          y2={110}
          stroke="#1c2733"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <circle cx={barrelX + barrelWidth + 80} cy={110} r={22} fill="#3a4757" />
      </svg>
      <p className="mt-3 text-center text-sm font-semibold text-black/80" data-testid="text-syringe-fill">
        Fill to {formatNumber(clamped, 1)} units
      </p>
    </div>
  );
}

function useNumericField(initialPreset: number) {
  const [preset, setPreset] = useState<number | null>(initialPreset);
  const [custom, setCustom] = useState("");
  const [isCustom, setIsCustom] = useState(false);

  const value = isCustom ? (custom.trim() === "" ? null : Number(custom)) : preset;
  const numericValue = value !== null && Number.isFinite(value) && value > 0 ? value : null;

  const selectPreset = (v: number) => {
    setPreset(v);
    setIsCustom(false);
    setCustom("");
  };

  const setCustomText = (v: string) => {
    setCustom(v);
    setIsCustom(true);
    setPreset(null);
  };

  return { numericValue, preset, isCustom, custom, selectPreset, setCustomText };
}

function Calculator() {
  const dose = useNumericField(DOSE_PRESETS[0]!);
  const strength = useNumericField(STRENGTH_PRESETS[0]!);
  const water = useNumericField(WATER_PRESETS[0]!);

  const results = useMemo(() => {
    const doseMg = dose.numericValue;
    const strengthMg = strength.numericValue;
    const waterMl = water.numericValue;

    if (!doseMg || !strengthMg || !waterMl) return null;

    const concentration = strengthMg / waterMl; // mg/mL
    const volumeToDraw = doseMg / concentration; // mL
    const units = volumeToDraw * 100; // syringe units (1mL = 100 units)
    const dosesPerVial = Math.floor(strengthMg / doseMg);
    const fillPercent = Math.min((units / 100) * 67, 67);

    return {
      concentration,
      volumeToDraw,
      units,
      dosesPerVial,
      fillPercent,
      overCapacity: units > 100,
    };
  }, [dose.numericValue, strength.numericValue, water.numericValue]);

  return (
    <div className="min-h-screen w-full bg-white text-black">
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <header className="mb-10 md:mb-14 text-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">
            Peptide Calculator
          </h1>
          <p className="mt-3 text-sm md:text-base text-black/60 max-w-xl mx-auto">
            Enter your dose, peptide strength, and reconstitution water to calculate exactly how
            much to draw up.
          </p>
        </header>

        <section
          className="rounded-[20px] border border-[#e8e8e8] bg-white p-6 md:p-10 shadow-sm"
          data-testid="section-inputs"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            <PresetColumn
              label="Dose of Peptide"
              unit="mg"
              presets={DOSE_PRESETS}
              value={dose.preset}
              isCustom={dose.isCustom}
              customValue={dose.custom}
              onSelectPreset={dose.selectPreset}
              onCustomChange={dose.setCustomText}
            />
            <PresetColumn
              label="Strength of Peptide"
              unit="mg"
              presets={STRENGTH_PRESETS}
              value={strength.preset}
              isCustom={strength.isCustom}
              customValue={strength.custom}
              onSelectPreset={strength.selectPreset}
              onCustomChange={strength.setCustomText}
            />
            <PresetColumn
              label="Water of Peptide"
              unit="mL"
              presets={WATER_PRESETS}
              value={water.preset}
              isCustom={water.isCustom}
              customValue={water.custom}
              onSelectPreset={water.selectPreset}
              onCustomChange={water.setCustomText}
            />
          </div>
        </section>

        <section
          className="mt-8 rounded-[20px] border border-[#e8e8e8] bg-white p-6 md:p-10"
          data-testid="section-results"
        >
          <h2 className="text-xl md:text-2xl font-bold text-black tracking-tight text-center mb-8">
            Your Results
          </h2>

          {!results ? (
            <p className="text-center text-black/50 text-sm md:text-base py-10" data-testid="text-empty-state">
              Select a dose, strength, and water amount above to see your draw volume.
            </p>
          ) : (
            <div className="flex flex-col items-center gap-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-2xl text-center">
                <div>
                  <p className="text-xs uppercase tracking-wide text-black/50">Draw Volume</p>
                  <p className="mt-1 text-2xl md:text-3xl font-bold" data-testid="text-volume">
                    {formatNumber(results.volumeToDraw, 3)} mL
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-black/50">Syringe Units</p>
                  <p className="mt-1 text-2xl md:text-3xl font-bold" data-testid="text-units">
                    {formatNumber(results.units, 1)} units
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-black/50">Doses per Vial</p>
                  <p className="mt-1 text-2xl md:text-3xl font-bold" data-testid="text-doses-per-vial">
                    {results.dosesPerVial}
                  </p>
                </div>
              </div>

              <p className="text-sm text-black/60" data-testid="text-concentration">
                Concentration: {formatNumber(results.concentration, 3)} mg/mL
              </p>

              {results.overCapacity && (
                <p className="text-sm font-medium text-red-600" data-testid="text-warning-overcapacity">
                  This dose requires more than a full 1mL (100 unit) syringe. Consider using a
                  larger syringe or less water.
                </p>
              )}

              <SyringeVisual units={Math.min(results.units, 100)} />
            </div>
          )}
        </section>

        <footer className="mt-10 text-center text-xs text-black/40">
          For informational purposes only. Always confirm calculations with your prescriber or
          pharmacist.
        </footer>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Calculator} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
