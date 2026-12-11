export type RoyalPackModelId = "royal-classic" | "royal-slim";

export type RoyalPackPlatformMeta = {
  id: RoyalPackModelId;
  code: string;
  name: string;
  subtitle: string;
  reservoir: string;
  battery: string;
  coils: string;
  proportionNote: string;
  productHref: string;
};

export const ROYAL_PACK_PLATFORMS: Record<
  RoyalPackModelId,
  RoyalPackPlatformMeta
> = {
  "royal-classic": {
    id: "royal-classic",
    code: "01B",
    name: "Royal Classic",
    subtitle: "Classic King-Size Proportion · Royal Red & Ivory",
    reservoir: "1.8 mL",
    battery: "200 mAh",
    coils: "1.0 / 1.5 Ω",
    proportionNote: "Full conventional cigarette silhouette",
    productHref: "/products/royal-classic",
  },
  "royal-slim": {
    id: "royal-slim",
    code: "01A",
    name: "Royal Slim",
    subtitle: "Elongated Superslim Couture · Obsidian & Champagne Gold",
    reservoir: "2.2 mL",
    battery: "250 mAh",
    coils: "1.0 / 1.5 Ω",
    proportionNote: "Long slender superslim silhouette",
    productHref: "/products/royal-slim",
  },
};

export type TobaccoLeafVisualSpec = {
  /** Width-to-length ratio of the botanical leaf blade (0.30 = slender Izmir, 0.58 = broad wrapper) */
  aspectRatio: number;
  /** Longitudinal arch bend along the central midrib */
  archAmount: number;
  /** Lateral canoe curl across leaf blade */
  curlAmount: number;
  /** Organic margin wave amplitude */
  edgeUndulation: number;
  /** Twist from petiole base to leaf apex */
  twistAmount: number;
  /** Number of secondary pinnate vein pairs */
  veinPairs: number;
  /** Botanical lamina palette */
  baseColor: string;
  midColor: string;
  highlightColor: string;
  mottleColor: string;
  veinColor: string;
  /** 3D stage lighting accents */
  rimLightHex: string;
  keyTintHex: string;
  accentCss: string;
  bandTintHex: string;
};

export type TobaccoFlavorArchetype = {
  id: string;
  code: string;
  name: string;
  cultivar: string;
  curingBadge: string;
  originRegion: string;
  headline: string;
  quickNotes: [string, string, string];
  summary: string;
  leafMorphologyNote: string;
  notes: {
    top: string;
    heart: string;
    finish: string;
  };
  metrics: {
    roastBody: number;
    naturalSweetness: number;
    woodSmoke: number;
    aromaticSpice: number;
    throatDefinition: number;
  };
  calibration: {
    recommendedCoil: string;
    thermalWindow: string;
    extractionProcess: string;
    matrixRatio: string;
    marketFit: string;
  };
  leafVisual: TobaccoLeafVisualSpec;
};

export const TOBACCO_ARCHETYPES: TobaccoFlavorArchetype[] = [
  {
    id: "virginia-gold",
    code: "01",
    name: "Virginia Gold Leaf",
    cultivar: "Brightleaf Nicotiana · Flue-Cured Grade A",
    curingBadge: "FLUE-CURED · KILN BRIGHT",
    originRegion: "Piedmont Belt / Subtropical Loam Reference",
    headline: "Sun-cured golden clarity with natural honeyed grain.",
    quickNotes: ["Golden Hay", "Wildflower Honey", "Dry Grain"],
    summary:
      "Controlled indirect-heat kiln curing locks natural leaf sugars before chlorophyll oxidation completes, yielding an effortlessly crisp cigarette-reference draw with toasted wheat, wildflower honey and clean dry hay.",
    leafMorphologyNote:
      "Broad golden-amber elliptic leaf blade with luminous canary midribs and translucent sugar-rich cellular mottling.",
    notes: {
      top: "Warm golden hay & crisp citrus-zest volatile lift",
      heart: "Toasted brioche, wildflower honey & blonde Virginia leaf",
      finish: "Clean dry grain finish with zero cloying sweetener residue",
    },
    metrics: {
      roastBody: 58,
      naturalSweetness: 84,
      woodSmoke: 24,
      aromaticSpice: 42,
      throatDefinition: 68,
    },
    calibration: {
      recommendedCoil: "1.5 Ω Precision Cotton / Ceramic",
      thermalWindow: "192 °C – 206 °C",
      extractionProcess: "Subcritical CO₂ + Cold Dewaxed Distillate",
      matrixRatio: "50 VG / 50 PG · 2% / 5% Nicotine",
      marketFit: "UK / EU Travel Retail · Duty-Free · Classic Switchers",
    },
    leafVisual: {
      aspectRatio: 0.46,
      archAmount: 0.42,
      curlAmount: 0.26,
      edgeUndulation: 0.055,
      twistAmount: 0.24,
      veinPairs: 11,
      baseColor: "#8a5614",
      midColor: "#c88924",
      highlightColor: "#eec056",
      mottleColor: "#693c0a",
      veinColor: "#f7d983",
      rimLightHex: "#ffbe44",
      keyTintHex: "#ffe6b3",
      accentCss: "#eab84e",
      bandTintHex: "#e8b948",
    },
  },
  {
    id: "kentucky-fire",
    code: "02",
    name: "Kentucky Fire-Cured",
    cultivar: "Dark Heavy Leaf · Smoldering Hickory & Oak Cure",
    curingBadge: "FIRE-CURED · HARDWOOD SMOKE",
    originRegion: "Western Kentucky Barn-Smoked Reference",
    headline: "Resinous hickory smoke anchored by dark roasted oak.",
    quickNotes: ["Charred Hickory", "Roasted Oak", "Dark Molasses"],
    summary:
      "Hung above low-smoldering aged hickory and white oak embers for weeks, infusing thick oily leaves with natural guaiacol and syringol phenols—reconstructed minus combustion tar for an unmistakable smoky spine.",
    leafMorphologyNote:
      "Thick, leathery dark mahogany-umber leaf with blistered smoke-cured surface relief and ember-lit veins.",
    notes: {
      top: "Charred white oak & dry campfire cedar spark",
      heart: "Smoked dark leaf, roasted espresso husk & unsulfured molasses",
      finish: "Long dry phenolic warmth with structured throat authority",
    },
    metrics: {
      roastBody: 94,
      naturalSweetness: 32,
      woodSmoke: 96,
      aromaticSpice: 64,
      throatDefinition: 91,
    },
    calibration: {
      recommendedCoil: "1.5 Ω High-Definition MTL",
      thermalWindow: "205 °C – 218 °C",
      extractionProcess: "Selective Phenol Fractionation + Tar-Free Wash",
      matrixRatio: "45 VG / 55 PG · High Throat Definition",
      marketFit: "North America · Eastern Europe · Robust Cigarillo Transition",
    },
    leafVisual: {
      aspectRatio: 0.5,
      archAmount: 0.36,
      curlAmount: 0.34,
      edgeUndulation: 0.07,
      twistAmount: 0.3,
      veinPairs: 10,
      baseColor: "#36190d",
      midColor: "#6b331b",
      highlightColor: "#ab562b",
      mottleColor: "#1d0c06",
      veinColor: "#d67740",
      rimLightHex: "#ef6c33",
      keyTintHex: "#ffbfa0",
      accentCss: "#d96230",
      bandTintHex: "#c94c24",
    },
  },
  {
    id: "izmir-oriental",
    code: "03",
    name: "Izmir Sun Oriental",
    cultivar: "Aegean Micro-Leaf · Mediterranean Sun-Cured",
    curingBadge: "SUN-CURED · AROMATIC RESIN",
    originRegion: "Aegean Coastal Hillside Reference",
    headline: "High-terpene botanical spice forged by arid coastal sun.",
    quickNotes: ["Aegean Thyme", "Cedar Resin", "Spiced Blossom"],
    summary:
      "Grown in mineral-rich limestone soils where water stress concentrates surface trichome resins. Sun-rack curing unlocks exotic damascenone florals, dry cedarwood incense and subtle herbal acidity.",
    leafMorphologyNote:
      "Petite, slender lance-shaped olive-amber leaf with delicate upward-curling margins and dense aromatic resin sheen.",
    notes: {
      top: "Sun-warmed Mediterranean thyme, cardamom husk & dried tea rose",
      heart: "Resinous golden Turkish leaf, dry sandalwood & honeyed fig",
      finish: "Silky spiced aroma persistence with refined low-harshness draw",
    },
    metrics: {
      roastBody: 62,
      naturalSweetness: 64,
      woodSmoke: 35,
      aromaticSpice: 95,
      throatDefinition: 62,
    },
    calibration: {
      recommendedCoil: "1.0 Ω / 1.5 Ω Dual-Profile Validated",
      thermalWindow: "186 °C – 200 °C",
      extractionProcess: "Low-Temp Molecular Hydro-Distillation",
      matrixRatio: "50 VG / 50 PG · Aromatic Top-Note Lock",
      marketFit: "Middle East · Mediterranean Duty-Free · Prestige Gifting",
    },
    leafVisual: {
      aspectRatio: 0.32,
      archAmount: 0.52,
      curlAmount: 0.38,
      edgeUndulation: 0.08,
      twistAmount: 0.42,
      veinPairs: 13,
      baseColor: "#574818",
      midColor: "#8c7426",
      highlightColor: "#c5aa48",
      mottleColor: "#3c310f",
      veinColor: "#e2ca73",
      rimLightHex: "#d6c456",
      keyTintHex: "#f4ecc2",
      accentCss: "#d2be52",
      bandTintHex: "#c9b346",
    },
  },
  {
    id: "aged-burley",
    code: "04",
    name: "Aged White Burley",
    cultivar: "Barn Air-Cured Broadleaf · 18-Month Bale Aged",
    curingBadge: "AIR-CURED · NUT & CACAO SPINE",
    originRegion: "Limestone Valley / Open-Barn Reference",
    headline: "Velvety roasted hazelnut, dry cacao and zero-sugar poise.",
    quickNotes: ["Toasted Hazelnut", "Dry Cacao", "Warm Cedar"],
    summary:
      "Slow ambient air-curing over eight weeks metabolizes virtually all reducing sugars, leaving a porous, alkaloid-rich cinnamon-brown leaf famed for toasted hazelnut, unsweetened cocoa powder and classic American-blend body.",
    leafMorphologyNote:
      "Generous matte chestnut-cinnamon broadleaf with pronounced ivory-tan central rib and soft suede-like surface.",
    notes: {
      top: "Toasted filbert hazelnut & dry roasted barley",
      heart: "Unsweetened dark cacao nib, aged chestnut & warm cedar box",
      finish: "Crisp, dry velvet palate with authoritative nicotine satisfaction",
    },
    metrics: {
      roastBody: 84,
      naturalSweetness: 28,
      woodSmoke: 48,
      aromaticSpice: 58,
      throatDefinition: 85,
    },
    calibration: {
      recommendedCoil: "1.0 Ω Rich-Body Configuration",
      thermalWindow: "198 °C – 212 °C",
      extractionProcess: "Pyrazine-Enriched Solventless Maceration",
      matrixRatio: "50 VG / 50 PG · Full-Bodied Classic Architecture",
      marketFit: "Global Duty-Free · Americas · Traditional Blend Programs",
    },
    leafVisual: {
      aspectRatio: 0.52,
      archAmount: 0.34,
      curlAmount: 0.22,
      edgeUndulation: 0.045,
      twistAmount: 0.2,
      veinPairs: 10,
      baseColor: "#4b2816",
      midColor: "#7a4527",
      highlightColor: "#ad6b42",
      mottleColor: "#331a0d",
      veinColor: "#cfa078",
      rimLightHex: "#d68a54",
      keyTintHex: "#f2d3ba",
      accentCss: "#cc834e",
      bandTintHex: "#b86d3c",
    },
  },
  {
    id: "habano-maduro",
    code: "05",
    name: "Habano Maduro Wrapper",
    cultivar: "Pilón-Fermented Shade Broadleaf · Triple Turn",
    curingBadge: "DEEP FERMENTED · CIGAR RESERVE",
    originRegion: "Tropical Volcanic Valley Reference",
    headline: "Opulent dark chocolate, supple saddle leather and espresso crema.",
    quickNotes: ["Espresso Crema", "85% Cacao", "Aged Leather"],
    summary:
      "Natural thermal pilón stack fermentation transforms thick sun-grown wrapper leaves into an oily espresso-black reserve. Engineered specifically for 1.0 Ω warm delivery in executive gifting and tobacconist channels.",
    leafMorphologyNote:
      "Broad, rounded obsidian-espresso wrapper leaf with satin oil sheen and fine bronze micro-venation.",
    notes: {
      top: "Freshly pulled espresso crema & cracked black pepper",
      heart: "85% single-origin dark chocolate, cured leather & Spanish cedar",
      finish: "Lush, lingering roasted sweetness with zero harshness",
    },
    metrics: {
      roastBody: 96,
      naturalSweetness: 62,
      woodSmoke: 66,
      aromaticSpice: 78,
      throatDefinition: 80,
    },
    calibration: {
      recommendedCoil: "1.0 Ω Warm Dense Vapor Calibration",
      thermalWindow: "204 °C – 220 °C",
      extractionProcess: "Multi-Stage Ferment Absolute + Wax Cryo-Polish",
      matrixRatio: "55 VG / 45 PG · Velvet Mouthfeel",
      marketFit: "Premium Tobacconists · Executive Gifting · Travel Retail",
    },
    leafVisual: {
      aspectRatio: 0.57,
      archAmount: 0.28,
      curlAmount: 0.2,
      edgeUndulation: 0.035,
      twistAmount: 0.18,
      veinPairs: 9,
      baseColor: "#291a12",
      midColor: "#543524",
      highlightColor: "#8c5b3e",
      mottleColor: "#160d09",
      veinColor: "#b87c56",
      rimLightHex: "#db8b52",
      keyTintHex: "#e8c5a5",
      accentCss: "#c27a44",
      bandTintHex: "#9e5c2e",
    },
  },
  {
    id: "barrel-perique",
    code: "06",
    name: "Acadian Barrel Perique",
    cultivar: "St. James Red Burley · Bourbon-Oak Pressure Cured",
    curingBadge: "OAK BARREL FERMENT · RARE CONDIMENT",
    originRegion: "Mississippi Alluvial Parish Reference",
    headline: "Anaerobic oak-barrel depth with dark stewed fig and pepper.",
    quickNotes: ["Stewed Fig", "Bourbon Oak", "White Pepper"],
    summary:
      "Known as the truffle of tobacco blending: air-cured red leaves are packed under screw-jack pressure inside charred oak whiskey barrels for twelve months of anaerobic fermentation, producing vinous dark-fruit esters.",
    leafMorphologyNote:
      "Glistening deep burgundy-plum leaf blade with dark crimson veins and rich fermented sheen.",
    notes: {
      top: "Stewed black mission fig, dried plum & charred oak stave",
      heart: "Balsamic dark leaf, warm allspice & cacao-nib depth",
      finish: "Crisp white-pepper tingle and vinous dry sophistication",
    },
    metrics: {
      roastBody: 88,
      naturalSweetness: 56,
      woodSmoke: 58,
      aromaticSpice: 92,
      throatDefinition: 86,
    },
    calibration: {
      recommendedCoil: "1.5 Ω Precision Aromatic Coil",
      thermalWindow: "194 °C – 208 °C",
      extractionProcess: "Ester-Preserving Vacuum Cold Extraction",
      matrixRatio: "50 VG / 50 PG · Signature Reserve Blend",
      marketFit: "Connoisseur Capsules · Private-Label Prestige Editions",
    },
    leafVisual: {
      aspectRatio: 0.44,
      archAmount: 0.44,
      curlAmount: 0.3,
      edgeUndulation: 0.06,
      twistAmount: 0.32,
      veinPairs: 11,
      baseColor: "#38151b",
      midColor: "#702834",
      highlightColor: "#ad4252",
      mottleColor: "#1f090d",
      veinColor: "#db6777",
      rimLightHex: "#e8485d",
      keyTintHex: "#f5bac2",
      accentCss: "#d14155",
      bandTintHex: "#b8283b",
    },
  },
];

export const TOBACCO_ENGINEERING_PILLARS = [
  {
    index: "01",
    title: "Subcritical Selective Leaf Extraction",
    subtitle: "Retaining volatile aroma markers while eliminating combustion tars",
    body:
      "Conventional tobacco absolutes carry heavy plant waxes, sugars and chlorophyll macromolecules that caramelize on micro-coils within 0.6 mL. LusMind isolates low-molecular-weight aroma compounds—damascenone, solanone, megastigmatrienone and roasted pyrazines—at subcritical temperatures, followed by -25 °C cryo-dewaxing for crystal-clear coil longevity.",
    metricLabel: "COIL RESIDUE REDUCTION",
    metricValue: "−78%",
  },
  {
    index: "02",
    title: "Dual-Impedance Thermal Calibration (1.0 Ω / 1.5 Ω)",
    subtitle: "Engineered specifically around Royal Heat delivery geometry",
    body:
      "Tobacco notes fracture if overheated: golden Virginia top-esters flash off around 188 °C while Maduro cacao-leather bases bloom above 205 °C. Every LusMind tobacco formulation is dual-mapped across Royal Classic's selectable 1.0 Ω (warm, full-bodied plume) and 1.5 Ω (crisp, tight cigarette-referenced draw) resistance curves.",
    metricLabel: "THERMAL STABILITY WINDOW",
    metricValue: "185–220 °C",
  },
  {
    index: "03",
    title: "Tri-Tier Nicotine & Throat-Hit Architecture",
    subtitle: "Separating harshness from authentic cigarette-referenced authority",
    body:
      "Adult switchers judge a tobacco product in the first three puffs. By balancing organic acid stoichiometry between freebase alkalinity and smooth nicotine-salt kinetics, we tune precise pharyngeal impact ('throat hit') independently from nicotine concentration across 20 mg/mL (EU/UK TPD) and 50 mg/mL markets.",
    metricLabel: "BATCH SENSORY VARIANCE",
    metricValue: "< 1.5%",
  },
] as const;
