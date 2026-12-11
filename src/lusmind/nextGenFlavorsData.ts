export type NextGenFlavorProfile = {
  id: string;
  code: string;
  name: string;
  familyTag: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  surfaceTint: string;
  contrastVsCommon: string;
  tagline: string;
  description: string;
  volatilityPyramid: {
    top: { temp: string; notes: string };
    heart: { temp: string; notes: string };
    base: { temp: string; notes: string };
  };
  /** 6-axis radar scores (0..100) */
  radar: {
    botanicalDepth: number;
    coolingPrecision: number;
    brightAcidity: number;
    aromaProjection: number;
    cleanDryness: number;
    finishPersistence: number;
  };
  formulationSpecs: {
    sweetenerLoad: string;
    coolingArchitecture: string;
    targetPlatforms: string;
    nicotineMatrix: string;
  };
};

/**
 * Modular catalog for LusMind Next-Generation Vape Flavors (/flavor/next-gen).
 * Add, reorder, or replace entries and `image` paths here to customize the live showcase.
 */
export const NEXT_GEN_FLAVORS: NextGenFlavorProfile[] = [
  {
    id: "yuzu-hinoki",
    code: "01",
    name: "Yuzu Zest & Hinoki Cedar",
    familyTag: "CITRUS WOODS · BOTANICAL",
    image: "/assets/flavor/nextgen/yuzu-hinoki.jpg",
    imageAlt:
      "High-speed studio macro of golden-green Japanese yuzu citrus peel, shaved Hinoki cypress wood curl and crisp green shiso leaf in a crystal-clear liquid splash",
    accentColor: "#7a9e1a",
    surfaceTint: "rgba(182, 224, 58, 0.12)",
    contrastVsCommon: "Replaces synthetic lemon-lime candy with cold-pressed peel terpenes & dry temple wood.",
    tagline: "Electric Japanese yuzu oil grounded by dry shaved cypress and green shiso.",
    description:
      "Built like a niche eau de cologne for vapor delivery: sparkling cold-pressed Kochi yuzu rind opens with bitter-bright limonene lift before settling into clean green shiso leaf and resinous Japanese Hinoki cedar shavings.",
    volatilityPyramid: {
      top: {
        temp: "180 °C Flash",
        notes: "Cold-pressed Kochi yuzu zest & sparkling green mandarin oil",
      },
      heart: {
        temp: "202 °C Core",
        notes: "Crushed perilla shiso leaf & translucent mineral water accord",
      },
      base: {
        temp: "222 °C Lock",
        notes: "Freshly planed Hinoki cypress wood & dry crystalline cool finish",
      },
    },
    radar: {
      botanicalDepth: 92,
      coolingPrecision: 68,
      brightAcidity: 88,
      aromaProjection: 90,
      cleanDryness: 94,
      finishPersistence: 86,
    },
    formulationSpecs: {
      sweetenerLoad: "Ultra-Low (< 0.15% · Zero Coil Caramelization)",
      coolingArchitecture: "Micro-Dosed WS-23 + Natural Menthol Isomer",
      targetPlatforms: "Fusion One (0.8 Ω) · Arc Pod S · Bottled E-Liquid",
      nicotineMatrix: "Benzoate-Balanced Smooth Salt · 10–50 mg/mL",
    },
  },
  {
    id: "white-tea-osmanthus",
    code: "02",
    name: "White Peony Tea & Osmanthus Dew",
    familyTag: "TEA INFUSION · FLORAL NECTAR",
    image: "/assets/flavor/nextgen/white-tea-osmanthus.jpg",
    imageAlt:
      "Silver-tipped White Peony tea leaves unfurling with golden wild osmanthus blossoms in a weightless champagne-gold liquid wave",
    accentColor: "#c28b1e",
    surfaceTint: "rgba(232, 184, 74, 0.13)",
    contrastVsCommon: "Replaces syrupy peach-ice with airy silver-needle tea polyphenols & natural ionone florals.",
    tagline: "Weightless silver-tip tea steam kissed by apricot-gold wild osmanthus.",
    description:
      "Delicate Bai Mudan white tea buds require strict thermal protection so beta-ionone floral esters never scorch. Our phased glycol-ester carrier suspends wild golden osmanthus nectar inside a crisp, silky tea-tannin finish.",
    volatilityPyramid: {
      top: {
        temp: "176 °C Flash",
        notes: "First-flush silver needle tea steam & morning dew mist",
      },
      heart: {
        temp: "198 °C Core",
        notes: "Golden Guilin osmanthus blossom & sun-warmed apricot skin",
      },
      base: {
        temp: "216 °C Lock",
        notes: "Soft white-tea polyphenol astringency & featherlight palate chill",
      },
    },
    radar: {
      botanicalDepth: 90,
      coolingPrecision: 56,
      brightAcidity: 48,
      aromaProjection: 95,
      cleanDryness: 89,
      finishPersistence: 91,
    },
    formulationSpecs: {
      sweetenerLoad: "Botanical Steviol-Trace (Non-Cloying Tea Clarity)",
      coolingArchitecture: "Palate-Only Soft Chill (Zero Throat Freeze)",
      targetPlatforms: "Arc Pod S (1.2 Ω) · Royal Slim · Fusion One",
      nicotineMatrix: "Low-Impact Salicylate Salt · 20–35 mg/mL",
    },
  },
  {
    id: "oolong-fig",
    code: "03",
    name: "Roasted Tieguanyin & Green Fig",
    familyTag: "CHARCOAL TEA · VERDANT FRUIT",
    image: "/assets/flavor/nextgen/oolong-fig.jpg",
    imageAlt:
      "Charcoal-roasted oolong tea pearls in an amber tea splash alongside a halved green Mediterranean fig and sculpted fig leaf",
    accentColor: "#9c5624",
    surfaceTint: "rgba(196, 118, 56, 0.13)",
    contrastVsCommon: "Contrasts verdant milky fig-leaf stem sap against warm charcoal-baked oolong mineral roast.",
    tagline: "Crisp Mediterranean fig leaf sap layered over amber charcoal-roasted oolong.",
    description:
      "An architectural study in contrast: top-note stemmy green fig leaf and jammy ruby fig pulp meet the toasted orchid-mineral depth of traditional charcoal-baked Tieguanyin oolong, creating an all-day adult profile.",
    volatilityPyramid: {
      top: {
        temp: "184 °C Flash",
        notes: "Snapped green fig leaf, stem lactones & fresh orchard air",
      },
      heart: {
        temp: "206 °C Core",
        notes: "Ripe Mediterranean fig pulp & medium-roast Tieguanyin tea liquor",
      },
      base: {
        temp: "225 °C Lock",
        notes: "Toasted tea stem, warm mineral rock-rhyme & dry cedar",
      },
    },
    radar: {
      botanicalDepth: 96,
      coolingPrecision: 38,
      brightAcidity: 52,
      aromaProjection: 88,
      cleanDryness: 86,
      finishPersistence: 95,
    },
    formulationSpecs: {
      sweetenerLoad: "Natural Fruit-Ester Balance (0.25% Clean-Coil)",
      coolingArchitecture: "Ambient Cool Micro-Lift (Unmasked Roast Warmth)",
      targetPlatforms: "Fusion One · Arc Pod S (0.8 Ω) · AI Pulse",
      nicotineMatrix: "Dual-Acid Balanced Salt · 20 / 50 mg/mL",
    },
  },
  {
    id: "bergamot-vetiver",
    code: "04",
    name: "Salted Bergamot & Vetiver Mist",
    familyTag: "MINERAL CITRUS · GLACIAL ROOT",
    image: "/assets/flavor/nextgen/bergamot-vetiver.jpg",
    imageAlt:
      "Translucent Calabrian bergamot slices colliding with pyramid sea-salt crystals, woven vetiver roots and a glacial ice prism",
    accentColor: "#2d8a78",
    surfaceTint: "rgba(62, 184, 160, 0.12)",
    contrastVsCommon: "Elevates cooling flavors from flat menthol blast to saline Mediterranean citrus & earthy vetiver root.",
    tagline: "Crisp Calabrian bergamot rind, flaky sea-salt mineral bite and smoky vetiver ice.",
    description:
      "Designed for adult palates fatigued by sugary menthols. Sparkling green-gold bergamot and bitter white grapefruit pith are sharpened with a coastal saline accord and anchored by earthy, rooty Haitian vetiver.",
    volatilityPyramid: {
      top: {
        temp: "178 °C Flash",
        notes: "Expressed Calabrian bergamot peel & Atlantic sea-salt spray",
      },
      heart: {
        temp: "200 °C Core",
        notes: "White grapefruit pith, crushed juniper & crystalline glacial mist",
      },
      base: {
        temp: "220 °C Lock",
        notes: "Clean Haitian vetiver root & crisp mineral dryness",
      },
    },
    radar: {
      botanicalDepth: 88,
      coolingPrecision: 94,
      brightAcidity: 91,
      aromaProjection: 86,
      cleanDryness: 97,
      finishPersistence: 84,
    },
    formulationSpecs: {
      sweetenerLoad: "Zero Added Sucralose (100% Dry Mineral Profile)",
      coolingArchitecture: "Tri-Stage WS-23 + WS-5 + Frescolat Spatial Chill",
      targetPlatforms: "AI Pulse (Dual-Mesh) · Fusion One · Bottled E-Liquid",
      nicotineMatrix: "Crisp Throat-Defined Salt · 20 / 35 / 50 mg/mL",
    },
  },
  {
    id: "cardamom-sesame",
    code: "05",
    name: "Cardamom Cold Brew & Toasted Sesame",
    familyTag: "SPICED ROAST · GASTRONOMIC",
    image: "/assets/flavor/nextgen/cardamom-sesame.jpg",
    imageAlt:
      "Cracked green cardamom pods, glossy dark espresso cold-brew wave, toasted black sesame seeds and golden praline shards",
    accentColor: "#7d5428",
    surfaceTint: "rgba(156, 108, 52, 0.14)",
    contrastVsCommon: "Replaces heavy butter-caramel custards with aromatic green cardamom cineole & nutty black sesame.",
    tagline: "Aromatic green cardamom pods cracked over single-origin cold brew and black sesame.",
    description:
      "Inspired by Levantine specialty coffee craft and East Asian roasted patisserie. Bright camphoraceous green cardamom cuts effortlessly through dark cold-brewed Arabica and nutty, dry-skillet toasted black sesame.",
    volatilityPyramid: {
      top: {
        temp: "185 °C Flash",
        notes: "Freshly cracked green cardamom pod & aromatic eucalyptus-spice lift",
      },
      heart: {
        temp: "208 °C Core",
        notes: "18-hour single-origin cold brew concentrate & roasted black sesame",
      },
      base: {
        temp: "226 °C Lock",
        notes: "Crisp amber praline shard, dry cacao husk & zero-dairy clean finish",
      },
    },
    radar: {
      botanicalDepth: 94,
      coolingPrecision: 44,
      brightAcidity: 42,
      aromaProjection: 96,
      cleanDryness: 84,
      finishPersistence: 97,
    },
    formulationSpecs: {
      sweetenerLoad: "Controlled Amber Praline Trace (< 0.3% Clean-Mesh)",
      coolingArchitecture: "Sub-Threshold Cold-Brew Refreshment",
      targetPlatforms: "Royal Classic (1.0 Ω) · Arc Pod S · Middle East Range",
      nicotineMatrix: "Rich Body Levulinate Salt · 20–50 mg/mL",
    },
  },
  {
    id: "prickly-pear-peppercorn",
    code: "06",
    name: "Prickly Pear & Pink Peppercorn",
    familyTag: "EXOTIC FRUIT · SPICE CRYSTAL",
    image: "/assets/flavor/nextgen/prickly-pear-peppercorn.jpg",
    imageAlt:
      "Magenta desert prickly pear slice suspended in a clear splash with bursting rose-pink peppercorns, kaffir lime leaf and ice crystals",
    accentColor: "#c42958",
    surfaceTint: "rgba(218, 56, 106, 0.12)",
    contrastVsCommon: "Transforms tropical fruit delivery with dry piquant pink-peppercorn sparkle and kaffir lime leaf.",
    tagline: "Jewel-toned desert cactus fruit electrified by dry pink peppercorn and lime leaf.",
    description:
      "Where mainstream fruit vapes drown palate receptors in ethyl maltol, this next-gen composition pairs crisp, subtly floral magenta prickly pear nectar with dry, sparkling Schinus molle pink peppercorns and aromatic kaffir lime leaf.",
    volatilityPyramid: {
      top: {
        temp: "179 °C Flash",
        notes: "Crushed rose-pink peppercorn husk & makrut kaffir lime leaf oil",
      },
      heart: {
        temp: "201 °C Core",
        notes: "Chilled magenta prickly pear nectar & crisp white guava flesh",
      },
      base: {
        temp: "218 °C Lock",
        notes: "Faceted glacial mineral chill & dry botanical spice tingle",
      },
    },
    radar: {
      botanicalDepth: 89,
      coolingPrecision: 86,
      brightAcidity: 84,
      aromaProjection: 93,
      cleanDryness: 90,
      finishPersistence: 88,
    },
    formulationSpecs: {
      sweetenerLoad: "Balanced Natural Ester Lift (Zero Sticky Aftertaste)",
      coolingArchitecture: "Precision Mid-Draw Glacial Burst",
      targetPlatforms: "AI Pulse (25 W Dual-Mesh) · Fusion One · Bottled E-Liquid",
      nicotineMatrix: "High-Clarity Nicotine Salt · 20 / 50 mg/mL",
    },
  },
];

export const NEXT_GEN_TECH_MODULES = [
  {
    code: "NG-01",
    title: "Boiling-Point Synchronized Volatility",
    metric: "3-PHASE LOCK",
    summary:
      "Commodity e-liquids cluster 90% of their aroma load in fast-flashing top esters, causing flavor collapse midway through a pod. LusMind maps low-, mid- and high-boiling aroma molecules (175 °C → 228 °C) across the exact ramp-up curve of mesh and ceramic heating elements.",
  },
  {
    code: "NG-02",
    title: "Low-Sucralose Clean-Mesh Chemistry",
    metric: "2.4× COIL LIFE",
    summary:
      "Excess sucralose masks poor aroma architecture and carbonizes rapidly on high-flux mesh coils. By replacing bulk sweeteners with high-impact natural stereoisomers and botanical lactones, our formulations preserve pure top-note clarity across up to 30 mL reservoirs.",
  },
  {
    code: "NG-03",
    title: "Spatial Cooling Isomer Architecture",
    metric: "ZERO AROMA MUTE",
    summary:
      "Raw menthol overwhelms delicate tea, wood and spice notes. We blend micro-ratios of WS-23, WS-3, WS-5 and purified menthyl lactate to place cooling selectively on the soft palate or exhale—delivering crisp refreshment without numbing olfactory receptors.",
  },
  {
    code: "NG-04",
    title: "Global Regulatory & TPD / PMTA Readiness",
    metric: "100% TRACEABLE",
    summary:
      "Every next-generation compound is formulated from diacetyl-free, acetyl-propionyl-free toxicological white-lists with full GC-MS emissions documentation, SDS dossiers and market-specific nicotine stoichiometries ready for EU TPD, UK MHRA and Middle East compliance.",
  },
] as const;
