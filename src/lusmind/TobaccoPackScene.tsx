import { useEffect, useRef, useState } from "react";
import {
  TOBACCO_ARCHETYPES as flavors,
  ROYAL_PACK_PLATFORMS as models,
  type RoyalPackModelId,
} from "./tobaccoFlavorsData";
import { studio } from "./royalStudio";
import "./royal-stage.css";

export type TobaccoPackSceneProps = {
  packModel: RoyalPackModelId;
  selectedId: string | null;
  onSelectFlavor: (id: string | null) => void;
  onModelChange: (id: RoyalPackModelId) => void;
};
function Icon({ d }: { d: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
export default function TobaccoPackScene({
  packModel,
  selectedId,
  onSelectFlavor,
  onModelChange,
}: TobaccoPackSceneProps) {
  const canvas = useRef<HTMLCanvasElement>(null),
    engine = useRef<ReturnType<typeof studio>>();
  const [open, setOpen] = useState(true),
    [zoom, setZoom] = useState(false),
    [reset, setReset] = useState(0),
    [failed, fail] = useState(false);
  const slim = packModel === "royal-slim",
    model = models[packModel];
  const index = flavors.findIndex((f) => f.id === selectedId),
    flavor = flavors[index];
  const select = useRef(onSelectFlavor);
  select.current = onSelectFlavor;
  const initial = useRef({ slim, open, index, zoom, reset });
  useEffect(() => {
    const el = canvas.current!;
    if (
      !el.getContext("webgl2", {
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      })
    ) {
      fail(true);
      return;
    }
    const lost = (e: Event) => {
      e.preventDefault();
      engine.current?.dispose();
      engine.current = undefined;
      fail(true);
    };
    try {
      engine.current = studio(
        el,
        initial.current,
        (i) => select.current(flavors[i]?.id ?? null),
        () => setOpen(true),
      );
    } catch (error) {
      console.error(error);
      fail(true);
    }
    el.addEventListener("webglcontextlost", lost);
    return () => {
      engine.current?.dispose();
      engine.current = undefined;
      el.removeEventListener("webglcontextlost", lost);
    };
  }, []);
  useEffect(() => {
    if (index >= 0) setOpen(true);
  }, [index]);
  useEffect(() => {
    engine.current?.update({ slim, open, index, zoom, reset });
  }, [slim, open, index, zoom, reset]);
  function home() {
    setReset((n) => n + 1);
    setZoom(false);
    setOpen(true);
    onSelectFlavor(null);
  }
  return (
    <div className={"rs " + (slim ? "rs-slim" : "rs-classic")}>
      <div className="rs-bg" aria-hidden="true"></div>
      <canvas
        ref={canvas}
        aria-label={model.name + " 3D model. Drag to rotate or select a stick."}
        hidden={failed}
      />
      {failed && (
        <img
          className="rs-fallback"
          alt={model.name}
          src={
            (window as Window & { royalPosters?: Record<string, string> })
              .royalPosters?.[packModel] ??
            "/assets/royal-studio/" + packModel + ".webp"
          }
        />
      )}
      <div className="rs-copy">
        <p className="rs-kicker">
          Tobacco flavors <span /> {model.code}
        </p>
        <h1 id="tobacco-hero-title">
          Royal <em>{slim ? "Slim" : "Classic"}</em>
        </h1>
        <div className="rs-models" role="group" aria-label="Royal series">
          {(["royal-slim", "royal-classic"] as const).map((id) => (
            <button
              type="button"
              key={id}
              aria-pressed={packModel === id}
              onClick={() => {
                if (packModel !== id) {
                  setOpen(true);
                  setZoom(false);
                  onModelChange(id);
                }
              }}
            >
              <i />
              {models[id].name}
            </button>
          ))}
        </div>
        <div className="rs-note" aria-live="polite">
          {flavor ? (
            <>
              <div className="rs-chosen">
                <strong>{flavor.name}</strong>
                <button
                  type="button"
                  aria-label="Clear flavor"
                  onClick={() => onSelectFlavor(null)}
                >
                  ×
                </button>
              </div>
              <p>{flavor.quickNotes.join("  ·  ")}</p>
              <div className="rs-metrics">
                {[
                  ["Body", flavor.metrics.roastBody],
                  ["Smoke", flavor.metrics.woodSmoke],
                  ["Spice", flavor.metrics.aromaticSpice],
                ].map(([k, v]) => (
                  <span key={k}>
                    {k} <b>{v}</b>
                  </span>
                ))}
              </div>
              <small>
                {flavor.calibration.recommendedCoil.match(/\d\.\d\s*Ω/)?.[0]}{" "}
                &nbsp; / &nbsp; {flavor.calibration.thermalWindow}
              </small>
            </>
          ) : (
            <>
              <p>Tobacco, reconstructed from the leaf.</p>
              <small>
                {model.reservoir} &nbsp; / &nbsp; {model.battery} &nbsp; /
                &nbsp; {model.coils}
              </small>
            </>
          )}
        </div>
      </div>
      {!failed && (
        <div className="rs-tools">
          <span className="rs-drag">
            <Icon d="M3 12h18m-5-5 5 5-5 5M8 7l-5 5 5 5" /> Drag to rotate
          </span>
          <button
            type="button"
            onClick={() => {
              if (open) onSelectFlavor(null);
              setOpen(!open);
            }}
          >
            <Icon d="M3 11h18v9H3zM3 8l16-5 1 3L4 11M10 14h4" />
            {open ? "Close" : "Open"} case
          </button>
          <button
            type="button"
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            title={zoom ? "Zoom out" : "Zoom in"}
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            <Icon
              d={
                "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6" +
                (zoom ? "" : "M10 7v6")
              }
            />
          </button>
          <button
            type="button"
            aria-label="Reset view"
            title="Reset view"
            onClick={home}
          >
            <Icon d="M4 11a8 8 0 1 1 2 7M4 4v7h7" />
          </button>
        </div>
      )}
      <div
        className="rs-flavors"
        role="group"
        aria-label="Explore six leaf origins"
      >
        {flavors.map((f, i) => (
          <button
            type="button"
            key={f.id}
            aria-pressed={index === i}
            onClick={() => onSelectFlavor(index === i ? null : f.id)}
          >
            <span>{f.code}</span>
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}
