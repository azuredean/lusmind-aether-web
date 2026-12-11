import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FlavorAgeGate,
  FlavorFooter,
  FlavorHeader,
  FlavorReveal,
  useFlavorRevealObserver,
} from "@/lusmind/FlavorChrome";
import {
  NEXT_GEN_FLAVORS,
  NEXT_GEN_TECH_MODULES,
  type NextGenFlavorProfile,
} from "@/lusmind/nextGenFlavorsData";
import { useStylesheet } from "@/lusmind/useStylesheet";
import "@/lusmind/flavor-subpages.css";

const RADAR_AXES: Array<{
  key: keyof NextGenFlavorProfile["radar"];
  label: string;
}> = [
  { key: "botanicalDepth", label: "Botanical" },
  { key: "coolingPrecision", label: "Cooling" },
  { key: "brightAcidity", label: "Acidity" },
  { key: "aromaProjection", label: "Projection" },
  { key: "cleanDryness", label: "Dryness" },
  { key: "finishPersistence", label: "Finish" },
];

function SensoryRadarSvg({ profile }: { profile: NextGenFlavorProfile }) {
  const cx = 130;
  const cy = 122;
  const maxR = 78;

  const pointAt = (axisIdx: number, normVal: number) => {
    const angle = -Math.PI / 2 + (axisIdx * Math.PI * 2) / RADAR_AXES.length;
    const r = maxR * normVal;
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    };
  };

  const rings = [0.33, 0.66, 1.0];
  const polyPoints = RADAR_AXES.map((axis, idx) => {
    const score = profile.radar[axis.key] / 100;
    const pt = pointAt(idx, score);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(" ");

  return (
    <svg
      viewBox="0 0 260 244"
      className="nextgen-radar-svg"
      role="img"
      aria-label={`Sensory radar chart for ${profile.name}`}
    >
      {rings.map((ring) => {
        const pts = RADAR_AXES.map((_, idx) => {
          const p = pointAt(idx, ring);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }).join(" ");
        return (
          <polygon
            key={ring}
            points={pts}
            fill="none"
            stroke="rgba(19, 24, 18, 0.12)"
            strokeWidth="1"
          />
        );
      })}

      {RADAR_AXES.map((axis, idx) => {
        const end = pointAt(idx, 1);
        const labelPos = pointAt(idx, 1.24);
        return (
          <g key={axis.key}>
            <line
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="rgba(19, 24, 18, 0.14)"
              strokeWidth="1"
            />
            <text
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="nextgen-radar-svg__label"
            >
              {axis.label}
            </text>
          </g>
        );
      })}

      <polygon
        points={polyPoints}
        fill={profile.accentColor}
        fillOpacity="0.18"
        stroke={profile.accentColor}
        strokeWidth="2"
        className="nextgen-radar-svg__shape"
      />

      {RADAR_AXES.map((axis, idx) => {
        const pt = pointAt(idx, profile.radar[axis.key] / 100);
        return (
          <circle
            key={axis.key}
            cx={pt.x}
            cy={pt.y}
            r="3.4"
            fill={profile.accentColor}
          />
        );
      })}
    </svg>
  );
}

export default function FlavorNextGen() {
  const allReady = useStylesheet("/styles.css");

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useFlavorRevealObserver(allReady);

  useEffect(() => {
    NEXT_GEN_FLAVORS.forEach((flavor) => {
      const img = new Image();
      img.src = flavor.image;
    });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % NEXT_GEN_FLAVORS.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) =>
            (prev - 1 + NEXT_GEN_FLAVORS.length) % NEXT_GEN_FLAVORS.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const activeFlavor = NEXT_GEN_FLAVORS[activeIndex];

  return (
    <div
      className="flavor-page flavor-subpage flavor-subpage--nextgen"
      style={
        {
          visibility: allReady ? "visible" : "hidden",
          "--nextgen-accent": activeFlavor.accentColor,
          "--nextgen-tint": activeFlavor.surfaceTint,
        } as React.CSSProperties
      }
    >
      <a className="skip-link" href="#nextgen-main">
        Skip to next-generation vape flavors
      </a>
      <FlavorAgeGate />
      <FlavorHeader activeRoute="next-gen" theme="light" />

      <main id="nextgen-main">
        {/* ================================================================
            HERO & INTERACTIVE SIGNATURE FLAVOR VISUAL GALLERY
           ================================================================ */}
        <section
          className="nextgen-showcase"
          aria-labelledby="nextgen-hero-title"
        >
          <div className="page-width">
            <div className="nextgen-showcase__intro">
              <div>
                <p className="eyebrow">
                  02 / NEXT-GENERATION VAPE FLAVORS · MOLECULAR AROMA STUDIO
                </p>
                <h1 id="nextgen-hero-title">
                  Beyond commodity sweetness. Built like fine perfumery.
                </h1>
              </div>
              <p className="nextgen-showcase__lede">
                Mainstream disposables rely on single-note candy esters and
                heavy sucralose that fatigue adult palates. Select each
                signature direction below to inspect how LusMind layers culinary
                botanicals, roasted teas, rare woods and spatial cooling.
              </p>
            </div>

            <div className="nextgen-gallery" id="nextgen-gallery">
              <div
                className="nextgen-selector"
                role="tablist"
                aria-label="Representative next-generation vape flavors"
              >
                <div className="nextgen-selector__header">
                  <span>SIGNATURE ARCHETYPES / 06</span>
                  <span>SELECT TO SWITCH VISUAL</span>
                </div>
                {NEXT_GEN_FLAVORS.map((flavor, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`nextgen-panel-${flavor.id}`}
                      className={`nextgen-selector__item${
                        isSelected ? " is-active" : ""
                      }`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <span
                        className="nextgen-selector__bar"
                        style={{ background: flavor.accentColor }}
                        aria-hidden="true"
                      />
                      <span className="nextgen-selector__code">
                        {flavor.code}
                      </span>
                      <span className="nextgen-selector__text">
                        <strong>{flavor.name}</strong>
                        <small>{flavor.familyTag}</small>
                      </span>
                      <span
                        className="nextgen-selector__arrow"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id={`nextgen-panel-${activeFlavor.id}`}
                role="tabpanel"
                className="nextgen-stage-panel"
              >
                <div className="nextgen-visual-frame">
                  {NEXT_GEN_FLAVORS.map((flavor, idx) => {
                    const isVisible = idx === activeIndex;
                    return (
                      <figure
                        key={flavor.id}
                        className={`nextgen-visual-slide${
                          isVisible ? " is-active" : ""
                        }`}
                        aria-hidden={!isVisible}
                      >
                        <img
                          src={flavor.image}
                          alt={flavor.imageAlt}
                          loading={idx === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </figure>
                    );
                  })}

                  <div className="nextgen-visual-frame__topbar">
                    <span className="nextgen-visual-frame__tag">
                      <i
                        style={{ background: activeFlavor.accentColor }}
                        aria-hidden="true"
                      />
                      {activeFlavor.code} / {activeFlavor.familyTag}
                    </span>
                    <div className="nextgen-visual-frame__nav">
                      <button
                        type="button"
                        aria-label="Previous flavor"
                        onClick={() =>
                          setActiveIndex(
                            (prev) =>
                              (prev - 1 + NEXT_GEN_FLAVORS.length) %
                              NEXT_GEN_FLAVORS.length,
                          )
                        }
                      >
                        ←
                      </button>
                      <span>
                        {activeFlavor.code} / 0{NEXT_GEN_FLAVORS.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Next flavor"
                        onClick={() =>
                          setActiveIndex(
                            (prev) => (prev + 1) % NEXT_GEN_FLAVORS.length,
                          )
                        }
                      >
                        →
                      </button>
                    </div>
                  </div>

                  <div className="nextgen-visual-frame__caption">
                    <div>
                      <p className="nextgen-visual-frame__cn">
                        {activeFlavor.familyTag}
                      </p>
                      <h2>{activeFlavor.name}</h2>
                      <p className="nextgen-visual-frame__tagline">
                        {activeFlavor.tagline}
                      </p>
                    </div>
                    <span className="nextgen-visual-frame__diff">
                      <strong>DIFFERENTIATION:</strong>{" "}
                      {activeFlavor.contrastVsCommon}
                    </span>
                  </div>
                </div>

                <div className="nextgen-readout">
                  <div className="nextgen-readout__story">
                    <p className="eyebrow">Aroma Architecture &amp; Coil Release</p>
                    <p className="nextgen-readout__desc">
                      {activeFlavor.description}
                    </p>

                    <div className="nextgen-pyramid">
                      <div className="nextgen-pyramid__tier">
                        <span className="nextgen-pyramid__phase">
                          TOP · {activeFlavor.volatilityPyramid.top.temp}
                        </span>
                        <p>{activeFlavor.volatilityPyramid.top.notes}</p>
                      </div>
                      <div className="nextgen-pyramid__tier">
                        <span className="nextgen-pyramid__phase">
                          HEART · {activeFlavor.volatilityPyramid.heart.temp}
                        </span>
                        <p>{activeFlavor.volatilityPyramid.heart.notes}</p>
                      </div>
                      <div className="nextgen-pyramid__tier">
                        <span className="nextgen-pyramid__phase">
                          BASE · {activeFlavor.volatilityPyramid.base.temp}
                        </span>
                        <p>{activeFlavor.volatilityPyramid.base.notes}</p>
                      </div>
                    </div>
                  </div>

                  <div className="nextgen-readout__telemetry">
                    <div className="nextgen-radar-card">
                      <span className="nextgen-radar-card__title">
                        SENSORY GEOMETRY
                      </span>
                      <SensoryRadarSvg profile={activeFlavor} />
                    </div>

                    <dl className="nextgen-spec-list">
                      <div>
                        <dt>Sweetener Architecture</dt>
                        <dd>{activeFlavor.formulationSpecs.sweetenerLoad}</dd>
                      </div>
                      <div>
                        <dt>Cooling Matrix</dt>
                        <dd>
                          {activeFlavor.formulationSpecs.coolingArchitecture}
                        </dd>
                      </div>
                      <div>
                        <dt>Validated Hardware</dt>
                        <dd>{activeFlavor.formulationSpecs.targetPlatforms}</dd>
                      </div>
                      <div>
                        <dt>Nicotine Stoichiometry</dt>
                        <dd>{activeFlavor.formulationSpecs.nicotineMatrix}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 01 — FORMULATION & AROMA ENGINEERING ADVANTAGE
           ================================================================ */}
        <section
          className="nextgen-engineering"
          aria-labelledby="nextgen-eng-title"
        >
          <div className="page-width">
            <FlavorReveal className="nextgen-engineering__header">
              <p className="eyebrow">01 / Formulation Science &amp; Coil Longevity</p>
              <h2 id="nextgen-eng-title">
                Engineered so complex botanicals survive real-world wattage.
              </h2>
              <p>
                Creating an unconventional tea, wood or spiced citrus flavor in
                a tasting vial is easy; keeping it stable across 10,000+ puffs
                on a high-flux mesh coil is chemistry. Here is how our e-liquid
                R&amp;D lab bridges fine aroma creation and hardware physics.
              </p>
            </FlavorReveal>

            <div className="nextgen-tech-grid">
              {NEXT_GEN_TECH_MODULES.map((mod) => (
                <FlavorReveal key={mod.code} className="nextgen-tech-card">
                  <div className="nextgen-tech-card__meta">
                    <span>{mod.code}</span>
                    <b>{mod.metric}</b>
                  </div>
                  <h3>{mod.title}</h3>
                  <p>{mod.summary}</p>
                </FlavorReveal>
              ))}
            </div>

            <FlavorReveal className="nextgen-compare">
              <div className="nextgen-compare__title">
                <p className="eyebrow">Commercial Differentiation Benchmark</p>
                <h3>
                  Why Next-Generation Profiles Drive Higher Distributor Reorders
                </h3>
              </div>
              <div
                className="nextgen-compare__table"
                role="table"
                aria-label="Formulation comparison"
              >
                <div
                  className="nextgen-compare__row nextgen-compare__row--head"
                  role="row"
                >
                  <span role="columnheader">Formulation Dimension</span>
                  <span role="columnheader">Generic Commodity Vape SKUs</span>
                  <span role="columnheader">LusMind Next-Gen Aroma System</span>
                </div>
                <div className="nextgen-compare__row" role="row">
                  <strong role="cell">Aroma Volatility Curve</strong>
                  <span role="cell">
                    Single low-boiling ester spike; flattens after 30% reservoir
                    depletion
                  </span>
                  <span role="cell">
                    3-phase boiling-point lock (175–228 °C) sustaining top,
                    heart &amp; base balance
                  </span>
                </div>
                <div className="nextgen-compare__row" role="row">
                  <strong role="cell">Sweetener &amp; Coil Carbonization</strong>
                  <span role="cell">
                    1.5%–3.0% heavy sucralose causing dark coil gunk and burnt
                    off-notes
                  </span>
                  <span role="cell">
                    &lt; 0.25% clean-mesh stereoisomers; 2.4× mesh lifespan and
                    crisp dry finish
                  </span>
                </div>
                <div className="nextgen-compare__row" role="row">
                  <strong role="cell">Cooling Agent Integration</strong>
                  <span role="cell">
                    Blunt menthol/WS-23 overload that masks subtle fruit and tea
                    nuance
                  </span>
                  <span role="cell">
                    Spatial isomer layering placing chill on exhale without
                    muting aromatics
                  </span>
                </div>
                <div className="nextgen-compare__row" role="row">
                  <strong role="cell">Shelf &amp; Brand Positioning</strong>
                  <span role="cell">
                    Price-war commodity flavor names indistinguishable across
                    competitors
                  </span>
                  <span role="cell">
                    Proprietary signature profiles tailored to regional adult
                    taste culture
                  </span>
                </div>
              </div>
            </FlavorReveal>
          </div>
        </section>

        {/* ================================================================
            SECTION 02 — HARDWARE PAIRING & E-LIQUID PORTFOLIO LINK
           ================================================================ */}
        <section
          className="nextgen-platforms-section"
          aria-labelledby="nextgen-platforms-title"
        >
          <img
            src="/assets/flavor/nextgen/platforms-white-bg.jpg"
            alt=""
            aria-hidden="true"
            className="nextgen-platforms-section__bg"
            loading="lazy"
            decoding="async"
          />
          <div
            className="nextgen-platforms-section__scrim"
            aria-hidden="true"
          />
          <div className="nextgen-platforms page-width">
            <FlavorReveal className="nextgen-platforms__intro">
              <p className="eyebrow">02 / Multi-Platform Calibration</p>
              <h2 id="nextgen-platforms-title">
                One sensory direction, calibrated across every LusMind chassis.
              </h2>
            </FlavorReveal>

            <div className="nextgen-platforms__cards">
              <FlavorReveal className="nextgen-platform-item">
                <span>PLATFORM 02 · HYBRID</span>
                <h3>Fusion One (0.8 / 1.2 Ω)</h3>
                <p>
                  Tuned for crisp citrus-woods and chilled botanicals with clean
                  2 mL pod wicking.
                </p>
                <Link className="text-link" to="/products/fusion-one">
                  View Fusion One <span aria-hidden="true">↗</span>
                </Link>
              </FlavorReveal>

              <FlavorReveal className="nextgen-platform-item">
                <span>PLATFORM 03 · REFILLABLE</span>
                <h3>Arc Pod S (14 W System)</h3>
                <p>
                  Ideal for nuanced tea infusions and gastronomic roast layers
                  requiring steady 14 W output.
                </p>
                <Link className="text-link" to="/products/arc-pod-s">
                  View Arc Pod S <span aria-hidden="true">↗</span>
                </Link>
              </FlavorReveal>

              <FlavorReveal className="nextgen-platform-item">
                <span>PLATFORM 05 · DUAL-MESH</span>
                <h3>AI Pulse (Up to 25 W)</h3>
                <p>
                  Dual-mesh thermal stability prevents sweetener degradation
                  across high-capacity 30 mL programs.
                </p>
                <Link className="text-link" to="/products/ai-pulse">
                  View AI Pulse <span aria-hidden="true">↗</span>
                </Link>
              </FlavorReveal>

              <FlavorReveal className="nextgen-platform-item">
                <span>PLATFORM 06 · BOTTLED RANGE</span>
                <h3>24-Profile E-Liquid Line</h3>
                <p>
                  Inspect our commercial bottled lineup alongside custom
                  private-label next-gen extensions.
                </p>
                <Link className="text-link" to="/products/e-liquid">
                  Explore E-Liquid Range <span aria-hidden="true">↗</span>
                </Link>
              </FlavorReveal>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 03 — CUSTOM BRIEF CTA & TOBACCO 3D PORTAL
           ================================================================ */}
        <section className="flavor-cross-portal flavor-cross-portal--light">
          <div className="page-width flavor-cross-portal__grid">
            <FlavorReveal className="flavor-cross-portal__cta">
              <p className="eyebrow">Bespoke Flavor Development</p>
              <h2>Co-create an exclusive flavor signature for your market.</h2>
              <p>
                Looking to launch a proprietary botanical, tea, culinary or
                localized flavor line that competitors cannot copy off the
                shelf? Start a structured sensory brief with our formulation
                laboratory.
              </p>
              <div className="flavor-cross-portal__actions">
                <a
                  className="button button--acid"
                  href="mailto:support@lusmind.com?subject=Next-Generation%20Vape%20Flavor%20Brief"
                >
                  Start a custom flavor brief{" "}
                  <span aria-hidden="true">↗</span>
                </a>
                <Link className="button button--ink-outline" to="/#contact">
                  Partner inquiry
                </Link>
              </div>
            </FlavorReveal>

            <FlavorReveal className="flavor-cross-portal__next">
              <Link to="/flavor/tobacco" className="portal-banner">
                <img
                  src="/assets/products/royal-classic.webp"
                  alt="Royal Classic interactive 3D tobacco leaf experience"
                  loading="lazy"
                />
                <div className="portal-banner__shade portal-banner__shade--crimson" />
                <div className="portal-banner__content">
                  <p className="eyebrow">Division 01 / Interactive 3D</p>
                  <h3>Tobacco Flavors &amp; Leaf Origins</h3>
                  <p>
                    Switch between the 3D Royal Classic and Royal Slim packs and
                    click individual sticks to explore six cured tobacco leaf
                    architectures in optical depth of field.
                  </p>
                  <span className="portal-banner__cta">
                    Launch 3D Tobacco Stage <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </FlavorReveal>
          </div>
        </section>
      </main>

      <FlavorFooter topTarget="#nextgen-main" />
    </div>
  );
}
