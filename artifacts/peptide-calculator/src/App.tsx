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

              <div className="w-full max-w-2xl">
                <div className="relative h-16 w-full rounded-full border-2 border-black bg-white overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-[#c1cde7] transition-all duration-500 ease-out"
                    style={{ width: `${results.fillPercent}%` }}
                    data-testid="fill-syringe"
                  />
                  <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
                    {Array.from({ length: 11 }).map((_, i) => (
                      <div key={i} className="h-full w-px bg-black/10" />
                    ))}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-sm font-semibold text-black/80">
                      Fill to {formatNumber(results.units, 1)} units
                    </span>
                  </div>
                </div>
                <div className="mt-2 flex justify-between text-xs text-black/40">
                  <span>0</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>100</span>
                </div>
              </div>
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
