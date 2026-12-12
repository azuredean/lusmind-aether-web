import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FlavorAgeGate,
  FlavorFooter,
  FlavorHeader,
  FlavorReveal,
  useFlavorRevealObserver,
} from "@/lusmind/FlavorChrome";
import {
  ROYAL_PACK_PLATFORMS,
  TOBACCO_ARCHETYPES,
  TOBACCO_ENGINEERING_PILLARS,
  type RoyalPackModelId,
} from "@/lusmind/tobaccoFlavorsData";
import { useStylesheet } from "@/lusmind/useStylesheet";
import "@/lusmind/flavor-subpages.css";

const TobaccoPackScene = lazy(() => import("@/lusmind/TobaccoPackScene"));

const COIL_PROFILES = {
  "1.5": {
    ohm: "1.5 Ω",
    label: "Cigarette-Referenced Dry MTL",
    power: "8.5 – 10.2 W",
    temp: "190 – 206 °C",
    vgPg: "50 VG / 50 PG (High-Clarity Distillate)",
    drawFeel: "Tight 1:1 conventional cigarette draw resistance",
    bestCultivars:
      "Virginia Gold Leaf · Izmir Sun Oriental · Acadian Barrel Perique",
    description:
      "Engineered for Royal Classic's primary cigarette-format experience. Controlled lower wattage preserves delicate flue-cured hay sugars and sun-cured Oriental terpenes while delivering a crisp, dry finish with zero lingering sweetness.",
  },
  "1.0": {
    ohm: "1.0 Ω",
    label: "Warm Full-Bodied Reserve",
    power: "12.0 – 14.5 W",
    temp: "204 – 220 °C",
    vgPg: "55 VG / 45 PG (Deep-Roast Fractions)",
    drawFeel: "Saturated warm plume with dense mid-palate weight",
    bestCultivars:
      "Habano Maduro Wrapper · Kentucky Fire-Cured · Aged White Burley",
    description:
      "Higher thermal flux unlocks heavier low-volatility roasted pyrazines, dark cacao notes and hickory smoke phenols—ideal for duty-free cigarillo switchers, premium tobacconist lounges and hospitality gifting lines.",
  },
} as const;

export default function FlavorTobacco() {
  const allReady = useStylesheet("/styles.css");

  const [packModel, setPackModel] = useState<RoyalPackModelId>("royal-slim");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [clientMounted, setClientMounted] = useState(false);
  const [coilMode, setCoilMode] = useState<"1.5" | "1.0">("1.5");
  const stageSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setClientMounted(true);
  }, []);

  useFlavorRevealObserver(allReady);

  const activePlatform = ROYAL_PACK_PLATFORMS[packModel];
  const activeCoil = COIL_PROFILES[coilMode];

  const handleJumpAndSelect = (id: string) => {
    setSelectedId(id);
    stageSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      className="flavor-page flavor-subpage flavor-subpage--tobacco"
      style={{ visibility: allReady ? "visible" : "hidden" }}
    >
      <a className="skip-link" href="#tobacco-main">
        Skip to tobacco flavors
      </a>
      <FlavorAgeGate />
      <FlavorHeader activeRoute="tobacco" theme="dark" />

      <main id="tobacco-main">
        {/* ================================================================
            INTERACTIVE 3D ROYAL CLASSIC & ROYAL SLIM STAGE
           ================================================================ */}
        <section ref={stageSectionRef} aria-label="Royal series tobacco flavors">
          {clientMounted ? (
            <Suspense fallback={<div className="tobacco-stage__loading" style={{minHeight:"100svh"}}>Royal Series</div>}>
              <TobaccoPackScene
                packModel={packModel}
                selectedId={selectedId}
                onSelectFlavor={setSelectedId}
                onModelChange={setPackModel}
              />
            </Suspense>
          ) : <h1 className="sr-only">Royal Series Tobacco Flavors</h1>}
        </section>

        {/* ================================================================
            SECTION 01 — TOBACCO EXTRACTION & FORMULATION ENGINEERING
           ================================================================ */}
        <section
          className="tobacco-tech"
          id="tobacco-engineering"
          aria-labelledby="tobacco-tech-title"
        >
          <div className="page-width">
            <FlavorReveal className="tobacco-tech__header">
              <p className="eyebrow">01 / Tobacco Formulation Technology</p>
              <h2 id="tobacco-tech-title">
                Authentic leaf authority without combustion residue.
              </h2>
              <p>
                Translating cured tobacco leaf into an electronic reservoir
                requires more than synthetic caramel flavorings. LusMind
                combines selective botanical extraction, cryo-dewaxing and
                coil-specific thermal mapping so the 400th puff tastes as clean
                and structured as the first.
              </p>
            </FlavorReveal>

            <div className="tobacco-pillars">
              {TOBACCO_ENGINEERING_PILLARS.map((pillar) => (
                <FlavorReveal
                  key={pillar.index}
                  className="tobacco-pillar-card"
                >
                  <div className="tobacco-pillar-card__top">
                    <span className="tobacco-pillar-card__idx">
                      TECH / {pillar.index}
                    </span>
                    <div className="tobacco-pillar-card__metric">
                      <b>{pillar.metricValue}</b>
                      <small>{pillar.metricLabel}</small>
                    </div>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p className="tobacco-pillar-card__sub">{pillar.subtitle}</p>
                  <p className="tobacco-pillar-card__body">{pillar.body}</p>
                </FlavorReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            HARDWARE × E-LIQUID CO-ENGINEERING — WHITE-BACKDROP STUDIO BAND
           ================================================================ */}
        <section
          className="tobacco-coengineering-section"
          aria-labelledby="tobacco-coeng-title"
        >
          <img
            src="/assets/flavor/tobacco/coil-coengineering-white-bg.jpg"
            alt=""
            aria-hidden="true"
            className="tobacco-coengineering-section__bg"
            loading="lazy"
            decoding="async"
          />
          <div
            className="tobacco-coengineering-section__scrim"
            aria-hidden="true"
          />
          <div className="tobacco-coengineering page-width">
            <FlavorReveal className="tobacco-coil-bench">
              <div className="tobacco-coil-bench__intro">
                <p className="eyebrow">Hardware × E-Liquid Co-Engineering</p>
                <h3 id="tobacco-coeng-title">
                  Royal Series Selectable Coil Calibration
                </h3>
                <p>
                  Both <strong>Royal Classic</strong> (1.8 mL / 200 mAh) and{" "}
                  <strong>Royal Slim</strong> (2.2 mL / 250 mAh) feature
                  selectable <strong>1.5 Ω</strong> and <strong>1.0 Ω</strong>{" "}
                  coils. Toggle impedance below to inspect how our flavorists
                  rebalance volatile fractions for each thermal curve.
                </p>
                <div
                  className="tobacco-coil-bench__switch"
                  role="group"
                  aria-label="Select coil resistance"
                >
                  <button
                    type="button"
                    className={coilMode === "1.5" ? "is-active" : ""}
                    onClick={() => setCoilMode("1.5")}
                  >
                    <span>1.5 Ω</span> Cigarette-Reference MTL
                  </button>
                  <button
                    type="button"
                    className={coilMode === "1.0" ? "is-active" : ""}
                    onClick={() => setCoilMode("1.0")}
                  >
                    <span>1.0 Ω</span> Warm Reserve Plume
                  </button>
                </div>
                <div className="tobacco-coil-bench__links">
                  <Link className="text-link" to="/products/royal-classic">
                    Royal Classic 01B specs <span aria-hidden="true">↗</span>
                  </Link>
                  <Link className="text-link" to="/products/royal-slim">
                    Royal Slim 01A specs <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>

              <div className="tobacco-coil-bench__readout">
                <div className="tobacco-coil-bench__head">
                  <span>CALIBRATION PROFILE</span>
                  <strong>
                    {activeCoil.ohm} — {activeCoil.label}
                  </strong>
                </div>
                <p className="tobacco-coil-bench__desc">
                  {activeCoil.description}
                </p>
                <dl className="tobacco-coil-bench__grid">
                  <div>
                    <dt>Output Window</dt>
                    <dd>{activeCoil.power}</dd>
                  </div>
                  <div>
                    <dt>Coil Core Temp</dt>
                    <dd>{activeCoil.temp}</dd>
                  </div>
                  <div>
                    <dt>Carrier Matrix</dt>
                    <dd>{activeCoil.vgPg}</dd>
                  </div>
                  <div>
                    <dt>Draw Geometry</dt>
                    <dd>{activeCoil.drawFeel}</dd>
                  </div>
                  <div className="is-wide">
                    <dt>Optimal Leaf Pairings</dt>
                    <dd>{activeCoil.bestCultivars}</dd>
                  </div>
                </dl>
              </div>
            </FlavorReveal>
          </div>
        </section>

        {/* ================================================================
            SECTION 02 — COMPLETE 6-CULTIVAR TRADE MATRIX
           ================================================================ */}
        <section
          className="tobacco-atlas"
          aria-labelledby="tobacco-atlas-title"
        >
          <div className="page-width">
            <FlavorReveal className="tobacco-atlas__intro">
              <p className="eyebrow">02 / Leaf Library &amp; Regional Fit</p>
              <h2 id="tobacco-atlas-title">
                Six foundational leaf architectures. Endless regional blends.
              </h2>
              <p>
                Select any leaf standard below to preview it directly inside the
                3D Royal Classic &amp; Royal Slim stage above, or combine
                primary base leaves with condiment fractions for a
                market-exclusive distributor SKU.
              </p>
            </FlavorReveal>

            <div className="tobacco-atlas__grid">
              {TOBACCO_ARCHETYPES.map((item) => {
                const isSelected = selectedId === item.id;
                return (
                  <FlavorReveal
                    key={item.id}
                    className={`tobacco-card${isSelected ? " is-selected" : ""}`}
                  >
                    <div className="tobacco-card__top">
                      <span
                        className="tobacco-card__swatch"
                        style={{ background: item.leafVisual.accentCss }}
                      />
                      <b>{item.code}</b>
                      <span className="tobacco-card__badge">
                        {item.curingBadge}
                      </span>
                    </div>
                    <h3>{item.name}</h3>
                    <p className="tobacco-card__cn">{item.originRegion}</p>
                    <p className="tobacco-card__headline">{item.headline}</p>
                    <p className="tobacco-card__morph">
                      <strong>Leaf signature:</strong> {item.leafMorphologyNote}
                    </p>
                    <div className="tobacco-card__market">
                      <span>CHANNEL &amp; MARKET FIT</span>
                      <p>{item.calibration.marketFit}</p>
                    </div>
                    <button
                      type="button"
                      className="tobacco-card__trigger"
                      onClick={() => handleJumpAndSelect(item.id)}
                    >
                      Preview in 3D {activePlatform.name} stage{" "}
                      <span aria-hidden="true">↑</span>
                    </button>
                  </FlavorReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 03 — TRADE BRIEF CTA & NEXT-GEN CROSSOVER PORTAL
           ================================================================ */}
        <section className="flavor-cross-portal flavor-cross-portal--dark">
          <div className="page-width flavor-cross-portal__grid">
            <FlavorReveal className="flavor-cross-portal__cta">
              <p className="eyebrow">Custom Tobacco Briefing</p>
              <h2>Commission a regional tobacco reference.</h2>
              <p>
                Share your target adult market, regulatory nicotine ceiling
                (20 mg/mL TPD, 50 mg/mL export, or zero-nicotine) and hardware
                format. Our flavorists deliver calibrated lab samples within
                12–18 days.
              </p>
              <div className="flavor-cross-portal__actions">
                <a
                  className="button button--crimson"
                  href="mailto:support@lusmind.com?subject=Tobacco%20Flavor%20Sample%20Brief%20%E2%80%94%20Royal%20Classic"
                >
                  Request tobacco tasting kit{" "}
                  <span aria-hidden="true">↗</span>
                </a>
                <Link
                  className="button button--line"
                  to={activePlatform.productHref}
                >
                  Explore {activePlatform.name} {activePlatform.code}
                </Link>
              </div>
            </FlavorReveal>

            <FlavorReveal className="flavor-cross-portal__next">
              <Link to="/flavor/next-gen" className="portal-banner">
                <img
                  src="/assets/flavor/nextgen/yuzu-hinoki.jpg"
                  alt="Next-generation botanical vape flavors"
                  loading="lazy"
                />
                <div className="portal-banner__shade" />
                <div className="portal-banner__content">
                  <p className="eyebrow">Next Division / 02</p>
                  <h3>Next-Generation Vape Flavors</h3>
                  <p>
                    Explore avant-garde botanical, tea, citrus-wood and spiced
                    roast profiles engineered beyond generic fruit-ice.
                  </p>
                  <span className="portal-banner__cta">
                    Enter Next-Gen Flavor Gallery{" "}
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </FlavorReveal>
          </div>
        </section>
      </main>

      <FlavorFooter topTarget="#tobacco-main" />
    </div>
  );
}
