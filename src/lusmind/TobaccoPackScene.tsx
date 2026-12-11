import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  TOBACCO_ARCHETYPES,
  type RoyalPackModelId,
  type TobaccoFlavorArchetype,
  type TobaccoLeafVisualSpec,
} from "./tobaccoFlavorsData";

export type TobaccoPackSceneProps = {
  packModel: RoyalPackModelId;
  selectedId: string | null;
  onSelectFlavor: (id: string | null) => void;
};

type HotspotScreenPos = {
  id: string;
  code: string;
  name: string;
  x: number;
  y: number;
  visible: boolean;
};

/* -------------------------------------------------------------------------- */
/*  Optical Golden-Angle Vogel-Spiral Bokeh Depth-of-Field Post Shader        */
/* -------------------------------------------------------------------------- */

const DOF_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const DOF_FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uResolution;
uniform float uNear;
uniform float uFar;
uniform float uFocusDistance;
uniform float uFocusRange;
uniform float uMaxBlur;

varying vec2 vUv;

float linearizeDepth(float depthSample) {
  float z = depthSample * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}

float computeCoC(float linearDepth) {
  float dist = abs(linearDepth - uFocusDistance);
  float excess = max(0.0, dist - uFocusRange);
  float scale = linearDepth < uFocusDistance ? 0.28 : 0.19;
  return clamp(excess * scale, 0.0, 1.0);
}

void main() {
  vec4 centerColor = texture2D(tColor, vUv);
  float centerDepthSample = texture2D(tDepth, vUv).x;
  float centerDepth = centerDepthSample >= 0.9999 ? uFar : linearizeDepth(centerDepthSample);
  float centerCoC = computeCoC(centerDepth);

  vec2 texel = 1.0 / uResolution;
  float radiusPx = centerCoC * uMaxBlur;

  if (radiusPx < 0.45) {
    vec2 vigUv = vUv - 0.5;
    float vig = 1.0 - dot(vigUv, vigUv) * 0.14;
    gl_FragColor = vec4(centerColor.rgb * vig, 1.0);
    return;
  }

  vec3 accum = centerColor.rgb * 1.25;
  float totalWeight = 1.25;
  const int SAMPLES = 28;
  const float GOLDEN_ANGLE = 2.39996323;

  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * GOLDEN_ANGLE;
    vec2 offset = vec2(cos(theta), sin(theta)) * r * radiusPx * texel;
    vec2 sampleUv = clamp(vUv + offset, vec2(0.001), vec2(0.999));

    vec3 sampleCol = texture2D(tColor, sampleUv).rgb;
    float sDepthRaw = texture2D(tDepth, sampleUv).x;
    float sDepth = sDepthRaw >= 0.9999 ? uFar : linearizeDepth(sDepthRaw);
    float sCoC = computeCoC(sDepth);

    float bleedGuard = sDepth < centerDepth - 0.45 ? smoothstep(0.0, 0.35, sCoC) : 1.0;
    float luma = dot(sampleCol, vec3(0.2126, 0.7152, 0.0722));
    float highlightBoost = 1.0 + smoothstep(0.55, 1.15, luma) * 0.65 * centerCoC;

    float w = bleedGuard * highlightBoost;
    accum += sampleCol * w;
    totalWeight += w;
  }

  vec3 finalRgb = accum / max(0.001, totalWeight);
  vec2 vigUv = vUv - 0.5;
  float vig = 1.0 - dot(vigUv, vigUv) * 0.16;
  gl_FragColor = vec4(finalRgb * vig, 1.0);
}
`;

/* -------------------------------------------------------------------------- */
/*  Deterministic Noise & Procedural Luxury Pack / Stick / Leaf Textures      */
/* -------------------------------------------------------------------------- */

function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

function fbm(x: number, y: number): number {
  return (
    valueNoise(x, y) * 0.55 +
    valueNoise(x * 2.13 + 7.1, y * 2.13 + 3.4) * 0.28 +
    valueNoise(x * 4.41 + 13.7, y * 4.41 + 9.2) * 0.17
  );
}

/* ---- ROYAL CLASSIC (01B) TEXTURES ---- */

function createClassicFrontTexture(part: "lower" | "lid"): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const width = 1024;
  const height = part === "lower" ? 1280 : 560;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bctx = bumpCanvas.getContext("2d")!;

  const redGrad = ctx.createLinearGradient(0, 0, width, height);
  redGrad.addColorStop(0, "#8f1825");
  redGrad.addColorStop(0.48, "#7f131f");
  redGrad.addColorStop(1, "#660d17");
  ctx.fillStyle = redGrad;
  ctx.fillRect(0, 0, width, height);

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 6500; i++) {
    const gx = (i * 73) % width;
    const gy = (i * 137 + Math.floor(i / 17) * 29) % height;
    const alpha = (i % 7) * 0.004;
    ctx.fillStyle =
      i % 2 === 0
        ? `rgba(255,240,235,${alpha})`
        : `rgba(20,2,5,${alpha * 1.4})`;
    ctx.fillRect(gx, gy, 2, 2);
    bctx.fillStyle =
      i % 2 === 0 ? "rgba(150,150,150,0.16)" : "rgba(105,105,105,0.16)";
    bctx.fillRect(gx, gy, 2, 2);
  }

  const bandLeft = width * 0.31;
  const bandWidth = width * 0.38;
  ctx.save();
  ctx.beginPath();
  ctx.rect(bandLeft, 0, bandWidth, height);
  ctx.clip();
  ctx.strokeStyle = "rgba(42, 4, 10, 0.24)";
  ctx.lineWidth = 2;
  const step = 22;
  for (let y = -width; y < height + width; y += step) {
    ctx.beginPath();
    ctx.moveTo(bandLeft, y);
    ctx.lineTo(width * 0.5, y + bandWidth * 0.46);
    ctx.lineTo(bandLeft + bandWidth, y);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = "#f2ede2";
  bctx.fillStyle = "#9d9d9d";

  if (part === "lid") {
    const topY = height * 0.14;
    const topLeft = width * 0.12;
    const topRight = width * 0.88;
    const botLeft = width * 0.275;
    const botRight = width * 0.725;

    ctx.beginPath();
    ctx.moveTo(topLeft, topY);
    ctx.lineTo(topRight, topY);
    ctx.lineTo(botRight, height + 2);
    ctx.lineTo(botLeft, height + 2);
    ctx.closePath();
    ctx.fill();

    bctx.beginPath();
    bctx.moveTo(topLeft, topY);
    bctx.lineTo(topRight, topY);
    bctx.lineTo(botRight, height + 2);
    bctx.lineTo(botLeft, height + 2);
    bctx.closePath();
    bctx.fill();

    ctx.strokeStyle = "rgba(184, 148, 92, 0.42)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#7e1420";
    ctx.font = "800 108px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("LUSMIND", width * 0.5, height * 0.45);

    bctx.fillStyle = "#b6b6b6";
    bctx.font = "800 108px Manrope, 'Helvetica Neue', Arial, sans-serif";
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";
    bctx.fillText("LUSMIND", width * 0.5, height * 0.45);
  } else {
    const topLeft = width * 0.275;
    const topRight = width * 0.725;
    const apexY = height * 0.42;

    ctx.beginPath();
    ctx.moveTo(topLeft, -2);
    ctx.lineTo(topRight, -2);
    ctx.lineTo(width * 0.5, apexY);
    ctx.closePath();
    ctx.fill();

    bctx.beginPath();
    bctx.moveTo(topLeft, -2);
    bctx.lineTo(topRight, -2);
    bctx.lineTo(width * 0.5, apexY);
    bctx.closePath();
    bctx.fill();

    ctx.strokeStyle = "rgba(184, 148, 92, 0.4)";
    ctx.lineWidth = 3;
    ctx.stroke();

    const plaqueX = width * 0.095;
    const plaqueY = height * 0.65;
    const plaqueW = width * 0.81;
    const plaqueH = height * 0.255;

    ctx.fillStyle = "rgba(241, 236, 226, 0.94)";
    ctx.fillRect(plaqueX, plaqueY, plaqueW, plaqueH);

    ctx.strokeStyle = "#191516";
    ctx.lineWidth = 16;
    ctx.strokeRect(plaqueX, plaqueY, plaqueW, plaqueH);

    ctx.fillStyle = "#181415";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 40px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("ROYAL CLASSIC · 01B", width * 0.5, plaqueY + plaqueH * 0.34);
    ctx.font = "600 27px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillStyle = "#3a3233";
    ctx.fillText(
      "BOTANICAL TOBACCO CALIBRATION",
      width * 0.5,
      plaqueY + plaqueH * 0.58,
    );
    ctx.font = "600 22px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillStyle = "#695d5e";
    ctx.fillText(
      "ADULT TRADE REFERENCE SYSTEM",
      width * 0.5,
      plaqueY + plaqueH * 0.79,
    );
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function createClassicStickTexture(
  accentBandHex: string,
  code: string,
): THREE.CanvasTexture {
  const width = 512;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const corkEnd = Math.round(height * 0.32);
  const corkGrad = ctx.createLinearGradient(0, 0, 0, corkEnd);
  corkGrad.addColorStop(0, "#d89c4a");
  corkGrad.addColorStop(0.5, "#cf903c");
  corkGrad.addColorStop(1, "#c58533");
  ctx.fillStyle = corkGrad;
  ctx.fillRect(0, 0, width, corkEnd);

  for (let i = 0; i < 1800; i++) {
    const cx = Math.floor(hash2(i, 1.37) * width);
    const cy = Math.floor(hash2(i, 2.91) * corkEnd);
    const rw = 2 + Math.floor(hash2(i, 3.53) * 6);
    const rh = 2 + Math.floor(hash2(i, 4.19) * 4);
    ctx.fillStyle =
      i % 3 === 0
        ? "rgba(246, 206, 138, 0.28)"
        : i % 3 === 1
          ? "rgba(150, 88, 22, 0.24)"
          : "rgba(255, 234, 190, 0.18)";
    ctx.fillRect(cx, cy, rw, rh);
  }

  ctx.fillStyle = "rgba(92, 54, 16, 0.32)";
  for (let x = 8; x < width; x += 16) {
    ctx.fillRect(x, corkEnd - 86, 3, 3);
  }

  const drawChevron = (cx: number, cy: number, size: number) => {
    ctx.strokeStyle = "#8e1623";
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cx - size, cy - size * 0.55);
    ctx.lineTo(cx, cy + size * 0.55);
    ctx.lineTo(cx + size, cy - size * 0.55);
    ctx.stroke();
  };
  drawChevron(width * 0.5, corkEnd - 50, 15);
  drawChevron(width * 0.5, corkEnd - 28, 15);

  ctx.fillStyle = "#f7f6f1";
  ctx.fillRect(0, corkEnd, width, height - corkEnd);

  ctx.fillStyle = "rgba(214, 210, 200, 0.32)";
  for (let y = corkEnd + 16; y < height; y += 10) {
    ctx.fillRect(0, y, width, 2);
  }

  ctx.fillStyle = "#981724";
  ctx.fillRect(0, corkEnd - 6, width, 9);
  ctx.fillStyle = accentBandHex;
  ctx.fillRect(0, corkEnd + 3, width, 7);

  ctx.save();
  ctx.translate(width * 0.5, corkEnd + 112);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#2b2627";
  ctx.font = "700 28px Manrope, 'Helvetica Neue', Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`LUSMIND · ${code}`, 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ---- ROYAL SLIM (01A — CIGARONNE / SUPERSLIM COUTURE) TEXTURES ---- */

function createSlimFrontTexture(part: "lower" | "lid"): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const width = 900;
  const height = part === "lower" ? 1680 : 520;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bctx = bumpCanvas.getContext("2d")!;

  // Velvet obsidian carbon black luxury finish (#121315 -> #0b0c0d)
  const blackGrad = ctx.createLinearGradient(0, 0, width, height);
  blackGrad.addColorStop(0, "#191b1c");
  blackGrad.addColorStop(0.5, "#111214");
  blackGrad.addColorStop(1, "#0a0b0c");
  ctx.fillStyle = blackGrad;
  ctx.fillRect(0, 0, width, height);

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, width, height);

  // Subtle fine brushed carbon-silk weave
  for (let i = 0; i < 6000; i++) {
    const gx = Math.floor(hash2(i, 4.1) * width);
    const gy = Math.floor(hash2(i, 7.3) * height);
    const a = (i % 5) * 0.005;
    ctx.fillStyle =
      i % 2 === 0 ? `rgba(255,244,220,${a})` : `rgba(0,0,0,${a * 1.4})`;
    ctx.fillRect(gx, gy, 2, 3);
    bctx.fillStyle =
      i % 2 === 0 ? "rgba(146,146,146,0.16)" : "rgba(110,110,110,0.16)";
    bctx.fillRect(gx, gy, 2, 3);
  }

  // Metallic Champagne-Gold Gradient (#e8c982 -> #b88e46 -> #f3d997)
  const goldGrad = ctx.createLinearGradient(0, 0, width, height * 0.6);
  goldGrad.addColorStop(0, "#c89d50");
  goldGrad.addColorStop(0.35, "#f0d390");
  goldGrad.addColorStop(0.65, "#b3873f");
  goldGrad.addColorStop(1, "#e7c57c");

  if (part === "lid") {
    // Crisp champagne-gold couture edge pinstripe border along top/sides/bottom lip
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    // Subtle royal crown emblem centered on closed lid
    ctx.fillStyle = goldGrad;
    ctx.font = "italic 600 42px Georgia, 'Times New Roman', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦", width * 0.5, height * 0.5);
  } else {
    // Signature champagne-gold perimeter framing (matching royal-slim-2026.png!)
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 18, width - 40, height - 38);

    // Sculpted downward V-chevron gold foil shoulder band right at the top lip of front panel!
    const topBandH = height * 0.115;
    ctx.fillStyle = goldGrad;
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(width - 20, 0);
    ctx.lineTo(width - 20, topBandH * 0.45);
    ctx.lineTo(width * 0.5, topBandH);
    ctx.lineTo(20, topBandH * 0.45);
    ctx.closePath();
    ctx.fill();

    // Inner matte black V-cut reveal creating the refined chamfered gold ribbon
    ctx.fillStyle = "#121315";
    ctx.beginPath();
    ctx.moveTo(64, 0);
    ctx.lineTo(width - 64, 0);
    ctx.lineTo(width * 0.5, topBandH * 0.62);
    ctx.closePath();
    ctx.fill();

    // Bespoke Champagne-Gold Serif Italic "Lusmind" Wordmark (tight unified kerning!)
    const logoY = height * 0.405;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    bctx.textBaseline = "middle";
    bctx.textAlign = "left";

    const capFont = "italic 600 144px Georgia, 'Times New Roman', serif";
    const tailFont = "italic 500 108px Georgia, 'Times New Roman', serif";

    ctx.font = capFont;
    const capW = ctx.measureText("L").width;
    ctx.font = tailFont;
    const tailW = ctx.measureText("usmind").width;
    const kernAdjust = -10;
    const totalWordW = capW + tailW + kernAdjust;
    const startX = width * 0.5 - totalWordW * 0.5;

    ctx.fillStyle = goldGrad;
    ctx.font = capFont;
    ctx.fillText("L", startX, logoY - 4);
    ctx.font = tailFont;
    ctx.fillText("usmind", startX + capW + kernAdjust, logoY + 4);

    bctx.fillStyle = "#d4d4d4";
    bctx.font = capFont;
    bctx.fillText("L", startX, logoY - 4);
    bctx.font = tailFont;
    bctx.fillText("usmind", startX + capW + kernAdjust, logoY + 4);

    // Flanked hairline rules "— ROYAL SLIM —"
    ctx.textAlign = "center";
    const subY = logoY + 88;
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width * 0.14, subY);
    ctx.lineTo(width * 0.3, subY);
    ctx.moveTo(width * 0.7, subY);
    ctx.lineTo(width * 0.86, subY);
    ctx.stroke();

    ctx.fillStyle = "#dfc07d";
    ctx.font = "600 30px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("ROYAL SLIM", width * 0.5, subY);

    ctx.fillStyle = "rgba(223, 192, 125, 0.72)";
    ctx.font = "500 22px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("20 SUPERSLIM STICKS · 01A", width * 0.5, subY + 78);

    // Lower Warm-Ivory Rectangular Trade Reference Panel (echoing royal-slim-2026.png proportions!)
    const plaqueX = width * 0.085;
    const plaqueY = height * 0.675;
    const plaqueW = width * 0.83;
    const plaqueH = height * 0.255;

    ctx.fillStyle = "#eae3d5";
    ctx.fillRect(plaqueX, plaqueY, plaqueW, plaqueH);

    ctx.strokeStyle = "#161817";
    ctx.lineWidth = 14;
    ctx.strokeRect(plaqueX, plaqueY, plaqueW, plaqueH);

    ctx.strokeStyle = "rgba(179, 138, 75, 0.75)";
    ctx.lineWidth = 3;
    ctx.strokeRect(plaqueX - 6, plaqueY - 6, plaqueW + 12, plaqueH + 12);

    ctx.fillStyle = "#161817";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 38px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("ROYAL SLIM · 01A", width * 0.5, plaqueY + plaqueH * 0.34);
    ctx.font = "600 25px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillStyle = "#3a3834";
    ctx.fillText(
      "SUPERSLIM LEAF ARCHITECTURE",
      width * 0.5,
      plaqueY + plaqueH * 0.58,
    );
    ctx.font = "600 21px Manrope, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillStyle = "#69635a";
    ctx.fillText(
      "2.2 ML · 250 MAH · TRADE SPEC",
      width * 0.5,
      plaqueY + plaqueH * 0.79,
    );
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

type SlimFinishPreset = {
  capTop: string;
  capMid: string;
  capBot: string;
  barrelTop: string;
  barrelBot: string;
  textColor: string;
  ringColor: string;
};

// Authentic 5-finish Royal Slim Couture collection + obsidian reserve matching royal-slim-2026.png!
const SLIM_STICK_FINISHES: SlimFinishPreset[] = [
  // 01: Obsidian Carbon + Champagne Gold Cap (signature in-pack look)
  {
    capTop: "#ebd08f",
    capMid: "#c99f52",
    capBot: "#a87e34",
    barrelTop: "#1d1f21",
    barrelBot: "#0e0f11",
    textColor: "#e2be74",
    ringColor: "#9c1f2c",
  },
  // 02: Deep Metallic Burgundy + Champagne Gold Cap
  {
    capTop: "#ebd08f",
    capMid: "#c99f52",
    capBot: "#a87e34",
    barrelTop: "#61242d",
    barrelBot: "#361117",
    textColor: "#e8c882",
    ringColor: "#d9ae5e",
  },
  // 03: Brushed Champagne Gold + Champagne Gold Cap (dark engraved LUSMIND)
  {
    capTop: "#f4dd9e",
    capMid: "#d4ac5c",
    capBot: "#b0863a",
    barrelTop: "#d9b56c",
    barrelBot: "#a68038",
    textColor: "#1b1815",
    ringColor: "#7a1b24",
  },
  // 04: Smoked Gunmetal Bronze + Champagne Gold Cap
  {
    capTop: "#ebd08f",
    capMid: "#c99f52",
    capBot: "#a87e34",
    barrelTop: "#494544",
    barrelBot: "#262424",
    textColor: "#e5c37a",
    ringColor: "#b88a3e",
  },
  // 05: Satin Carbon Black + Brushed Platinum Silver Cap
  {
    capTop: "#eef2f5",
    capMid: "#c6ccd2",
    capBot: "#969ea6",
    barrelTop: "#1a1c1e",
    barrelBot: "#0b0c0d",
    textColor: "#e0bd72",
    ringColor: "#d8dee4",
  },
  // 06: Deep Bordeaux Obsidian + Rose Champagne Cap
  {
    capTop: "#f0cba2",
    capMid: "#c99668",
    capBot: "#9e6b40",
    barrelTop: "#36181f",
    barrelBot: "#17090d",
    textColor: "#ebca90",
    ringColor: "#c9384a",
  },
];

function createSlimStickTexture(
  preset: SlimFinishPreset,
  code: string,
): THREE.CanvasTexture {
  const width = 512;
  const height = 1280;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  // Top 17% = Brushed Metallic Mouthpiece Cap (horizontal metallic sheen)
  const capEnd = Math.round(height * 0.17);
  const capGrad = ctx.createLinearGradient(0, 0, width, 0);
  capGrad.addColorStop(0, preset.capBot);
  capGrad.addColorStop(0.28, preset.capTop);
  capGrad.addColorStop(0.55, preset.capMid);
  capGrad.addColorStop(0.82, preset.capTop);
  capGrad.addColorStop(1, preset.capBot);
  ctx.fillStyle = capGrad;
  ctx.fillRect(0, 0, width, capEnd);

  // Subtle horizontal brushed-metal micro lines on cap
  for (let y = 2; y < capEnd; y += 3) {
    ctx.fillStyle =
      y % 6 === 0 ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(0, y, width, 1);
  }

  // Segmented double collar ring separating cap from anodized slim barrel
  ctx.fillStyle = "#0b0b0c";
  ctx.fillRect(0, capEnd, width, 8);
  ctx.fillStyle = preset.ringColor;
  ctx.fillRect(0, capEnd + 8, width, 10);
  ctx.fillStyle = "#0b0b0c";
  ctx.fillRect(0, capEnd + 18, width, 6);

  // Lower 81% = Slender Satin Anodized Metallic Barrel
  const barrelStart = capEnd + 24;
  const barrelGrad = ctx.createLinearGradient(0, barrelStart, width, barrelStart);
  barrelGrad.addColorStop(0, preset.barrelBot);
  barrelGrad.addColorStop(0.32, preset.barrelTop);
  barrelGrad.addColorStop(0.58, preset.barrelBot);
  barrelGrad.addColorStop(0.85, preset.barrelTop);
  barrelGrad.addColorStop(1, preset.barrelBot);
  ctx.fillStyle = barrelGrad;
  ctx.fillRect(0, barrelStart, width, height - barrelStart);

  // Vertical Serif Italic "Lusmind" Wordmark rotated 90° CCW (reading bottom-to-top, faithful to royal-slim-2026.png!)
  ctx.save();
  ctx.translate(width * 0.5, barrelStart + 265);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = preset.textColor;
  ctx.font = "italic 600 44px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`LUSMIND  ·  ${code}`, 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* -------------------------------------------------------------------------- */
/*  Sculpted 3D Botanical Tobacco Leaf Geometry & Multi-Order Vein Textures   */
/* -------------------------------------------------------------------------- */

function leafHalfWidthProfile(v: number): number {
  if (v < 0.08) {
    return 0.022 + (v / 0.08) * 0.035;
  }
  const t = (v - 0.08) / 0.92;
  return Math.pow(Math.sin(Math.PI * Math.pow(t, 0.76)), 0.88);
}

function createBotanicalLeafGeometry(
  spec: TobaccoLeafVisualSpec,
): THREE.BufferGeometry {
  const segU = 26;
  const segV = 42;
  const length = 3.1;
  const maxHalfWidth = length * spec.aspectRatio * 0.5;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const profile = leafHalfWidthProfile(v);

    const marginWave =
      v > 0.09
        ? Math.sin(v * 24.0) * spec.edgeUndulation +
          Math.sin(v * 43.0 + 1.3) * (spec.edgeUndulation * 0.45)
        : 0;

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const signedU = (u - 0.5) * 2.0;
      const absU = Math.abs(signedU);

      const halfW = maxHalfWidth * Math.max(0.015, profile + marginWave * profile);
      const x = signedU * halfW;
      const y = (v - 0.5) * length;

      const archZ =
        -Math.pow(v - 0.34, 2) * spec.archAmount * 1.9 -
        Math.pow(Math.max(0, v - 0.68), 2.1) * spec.archAmount * 1.35;

      const cupZ = Math.pow(absU, 1.65) * spec.curlAmount * 0.72 * profile;
      const midribRidge = Math.exp(-absU * absU * 95.0) * 0.055 * (1.0 - v * 0.72);

      const edgeRuffleZ =
        Math.sin(v * 19.0 + signedU * 2.2) *
        spec.edgeUndulation *
        0.95 *
        Math.pow(absU, 1.5) *
        profile;

      const z = archZ + cupZ + midribRidge + edgeRuffleZ;

      const twistAngle = (v - 0.35) * spec.twistAmount;
      const cosT = Math.cos(twistAngle);
      const sinT = Math.sin(twistAngle);
      const rx = x * cosT - z * sinT;
      const rz = x * sinT + z * cosT;

      positions.push(rx, y, rz);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createTobaccoLeafTextures(spec: TobaccoLeafVisualSpec): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d")!;

  const baseCol = new THREE.Color(spec.baseColor);
  const midCol = new THREE.Color(spec.midColor);
  const highCol = new THREE.Color(spec.highlightColor);
  const mottleCol = new THREE.Color(spec.mottleColor);
  const veinCol = new THREE.Color(spec.veinColor);

  const img = ctx.createImageData(size, size);
  const bImg = bctx.createImageData(size, size);
  const data = img.data;
  const bData = bImg.data;

  const tmp = new THREE.Color();

  for (let py = 0; py < size; py++) {
    const v = 1.0 - py / (size - 1);
    for (let px = 0; px < size; px++) {
      const u = px / (size - 1);
      const signedU = (u - 0.5) * 2.0;
      const absU = Math.abs(signedU);

      const n1 = fbm(u * 6.5, v * 9.5);
      const n2 = fbm(u * 18.0 + 4.2, v * 22.0 + 1.7);
      const microCell = valueNoise(u * 68.0, v * 84.0);

      tmp.copy(midCol).lerp(highCol, Math.max(0, 1.0 - absU * 1.25) * 0.62);
      tmp.lerp(baseCol, Math.pow(absU, 1.35) * 0.78 + (1.0 - n1) * 0.35);
      if (n2 < 0.42) {
        tmp.lerp(mottleCol, (0.42 - n2) * 1.35);
      }

      const midribWidth = 0.032 * (1.0 - v * 0.68) + 0.006;
      const midribMask = Math.exp(-Math.pow(absU / midribWidth, 2.0));

      const veinFreq = spec.veinPairs;
      const veinCoord =
        v * veinFreq -
        Math.pow(absU, 1.22) * (veinFreq * 0.24) -
        (signedU > 0 ? 0.0 : 0.22);
      const distToVein = Math.abs(veinCoord - Math.round(veinCoord));
      const secVeinThickness = 0.075 * (1.0 - absU * 0.55);
      const secVeinMask =
        v > 0.08 && absU > 0.015
          ? Math.exp(-Math.pow(distToVein / Math.max(0.018, secVeinThickness), 2.0)) *
            (1.0 - Math.pow(absU, 3.0))
          : 0.0;

      const netA = Math.abs(Math.sin((u * 34.0 + v * 28.0 + n2 * 2.2) * Math.PI));
      const netB = Math.abs(Math.sin((u * 31.0 - v * 25.0 + n1 * 2.5) * Math.PI));
      const tertVeinMask =
        v > 0.08
          ? Math.pow(Math.max(0, 1.0 - Math.min(netA, netB) * 3.2), 2.0) * 0.28
          : 0.0;

      const totalVein = Math.min(1.0, midribMask * 0.95 + secVeinMask * 0.7 + tertVeinMask);
      tmp.lerp(veinCol, totalVein * 0.82);

      const cellShade = 0.93 + microCell * 0.14;

      const idx = (py * size + px) * 4;
      data[idx] = Math.min(255, Math.round(tmp.r * 255 * cellShade));
      data[idx + 1] = Math.min(255, Math.round(tmp.g * 255 * cellShade));
      data[idx + 2] = Math.min(255, Math.round(tmp.b * 255 * cellShade));
      data[idx + 3] = 255;

      const bumpVal = Math.min(
        255,
        Math.max(
          0,
          Math.round(
            110 +
              midribMask * 125 +
              secVeinMask * 78 +
              tertVeinMask * 34 +
              (microCell - 0.5) * 28,
          ),
        ),
      );
      bData[idx] = bumpVal;
      bData[idx + 1] = bumpVal;
      bData[idx + 2] = bumpVal;
      bData[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/* -------------------------------------------------------------------------- */
/*  Interactive Dual-Model 3D Stage (Royal Classic 01B ↔ Royal Slim 01A)      */
/* -------------------------------------------------------------------------- */

type FloatingLeafInstance = {
  mesh: THREE.Mesh;
  homePos: THREE.Vector3;
  baseRot: THREE.Euler;
  orbitSpeed: number;
  floatPhase: number;
  floatAmp: number;
  rotSpeed: THREE.Vector3;
  targetScale: number;
  currentScale: number;
  delay: number;
  retiring: boolean;
};

type CigaretteStickEntry = {
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  ringMesh: THREE.Mesh;
  flavorId: string;
  interactiveIndex: number | null;
  baseY: number;
  currentLift: number;
  targetLift: number;
  tipLocalPos: THREE.Vector3;
  extractHeight: number;
};

type PackRig = {
  root: THREE.Group;
  lidPivot: THREE.Group;
  lidOpenTarget: number;
  lidProgress: number;
  sticks: CigaretteStickEntry[];
  hitMeshes: THREE.Mesh[];
  disposables: Array<{ dispose: () => void }>;
};

function buildClassicPackRig(): PackRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const root = new THREE.Group();

  const lowerFrontTex = createClassicFrontTexture("lower");
  const lidFrontTex = createClassicFrontTexture("lid");
  disposables.push(
    lowerFrontTex.map,
    lowerFrontTex.bumpMap,
    lidFrontTex.map,
    lidFrontTex.bumpMap,
  );

  const royalRedSideMat = new THREE.MeshPhysicalMaterial({
    color: "#76121d",
    roughness: 0.62,
    metalness: 0.04,
    clearcoat: 0.08,
    clearcoatRoughness: 0.55,
    bumpMap: lowerFrontTex.bumpMap,
    bumpScale: 0.012,
  });
  const lowerFrontMat = new THREE.MeshPhysicalMaterial({
    map: lowerFrontTex.map,
    bumpMap: lowerFrontTex.bumpMap,
    bumpScale: 0.018,
    roughness: 0.56,
    metalness: 0.04,
    clearcoat: 0.12,
    clearcoatRoughness: 0.45,
  });
  const lidFrontMat = new THREE.MeshPhysicalMaterial({
    map: lidFrontTex.map,
    bumpMap: lidFrontTex.bumpMap,
    bumpScale: 0.018,
    roughness: 0.54,
    metalness: 0.04,
    clearcoat: 0.14,
    clearcoatRoughness: 0.42,
  });
  const innerIvoryCardMat = new THREE.MeshPhysicalMaterial({
    color: "#ebe5d8",
    roughness: 0.72,
    metalness: 0.02,
  });

  const innerLidCanvas = document.createElement("canvas");
  innerLidCanvas.width = 512;
  innerLidCanvas.height = 280;
  const ilCtx = innerLidCanvas.getContext("2d")!;
  ilCtx.fillStyle = "#efe9dc";
  ilCtx.fillRect(0, 0, 512, 280);
  ilCtx.strokeStyle = "rgba(184, 146, 86, 0.55)";
  ilCtx.lineWidth = 4;
  ilCtx.strokeRect(24, 22, 464, 236);
  ilCtx.save();
  ilCtx.translate(256, 140);
  ilCtx.scale(1, -1);
  ilCtx.fillStyle = "#841522";
  ilCtx.font = "800 58px Manrope, 'Helvetica Neue', Arial, sans-serif";
  ilCtx.textAlign = "center";
  ilCtx.textBaseline = "middle";
  ilCtx.fillText("LUSMIND", 0, -18);
  ilCtx.fillStyle = "#6e5c42";
  ilCtx.font = "700 20px Manrope, 'Helvetica Neue', Arial, sans-serif";
  ilCtx.fillText("ROYAL CLASSIC · LEAF SYSTEM", 0, 34);
  ilCtx.restore();
  const innerLidTex = new THREE.CanvasTexture(innerLidCanvas);
  innerLidTex.colorSpace = THREE.SRGBColorSpace;
  disposables.push(innerLidTex);

  const innerLidCrestMat = new THREE.MeshPhysicalMaterial({
    map: innerLidTex,
    roughness: 0.62,
    metalness: 0.08,
  });
  const goldFoilCollarMat = new THREE.MeshPhysicalMaterial({
    color: "#dfc07c",
    roughness: 0.27,
    metalness: 0.86,
    clearcoat: 0.22,
  });
  const darkCavityMat = new THREE.MeshStandardMaterial({
    color: "#12090b",
    roughness: 0.95,
  });

  disposables.push(
    royalRedSideMat,
    lowerFrontMat,
    lidFrontMat,
    innerIvoryCardMat,
    innerLidCrestMat,
    goldFoilCollarMat,
    darkCavityMat,
  );

  // Classic King-Size Box Proportions (W: 5.46, Total Closed H: 8.60, D: 2.34)
  const PW = 5.46;
  const PD = 2.34;
  const wallT = 0.13;
  const lowerFrontH = 5.85;
  const lowerBackH = 6.55;
  const baseBottomY = -4.15;

  const frontPanel = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lowerFrontH, wallT),
    [
      royalRedSideMat,
      royalRedSideMat,
      innerIvoryCardMat,
      royalRedSideMat,
      lowerFrontMat,
      darkCavityMat,
    ],
  );
  frontPanel.position.set(
    0,
    baseBottomY + lowerFrontH * 0.5,
    PD * 0.5 - wallT * 0.5,
  );
  frontPanel.castShadow = true;
  frontPanel.receiveShadow = true;
  root.add(frontPanel);

  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lowerBackH, wallT),
    royalRedSideMat,
  );
  backPanel.position.set(
    0,
    baseBottomY + lowerBackH * 0.5,
    -PD * 0.5 + wallT * 0.5,
  );
  backPanel.castShadow = true;
  backPanel.receiveShadow = true;
  root.add(backPanel);

  const cleanSideShape = new THREE.Shape();
  cleanSideShape.moveTo(-PD * 0.5, baseBottomY);
  cleanSideShape.lineTo(PD * 0.5, baseBottomY);
  cleanSideShape.lineTo(PD * 0.5, baseBottomY + lowerBackH);
  cleanSideShape.lineTo(-PD * 0.5, baseBottomY + lowerFrontH);
  cleanSideShape.closePath();

  const cleanSideGeom = new THREE.ExtrudeGeometry(cleanSideShape, {
    depth: wallT,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  disposables.push(cleanSideGeom);

  const leftWall = new THREE.Mesh(cleanSideGeom, royalRedSideMat);
  leftWall.rotation.y = Math.PI * 0.5;
  leftWall.position.set(-PW * 0.5, 0, 0);
  leftWall.castShadow = true;
  root.add(leftWall);

  const rightWall = new THREE.Mesh(cleanSideGeom, royalRedSideMat);
  rightWall.rotation.y = Math.PI * 0.5;
  rightWall.position.set(PW * 0.5 - wallT, 0, 0);
  rightWall.castShadow = true;
  root.add(rightWall);

  const bottomCap = new THREE.Mesh(
    new THREE.BoxGeometry(PW, 0.18, PD),
    royalRedSideMat,
  );
  bottomCap.position.set(0, baseBottomY + 0.09, 0);
  root.add(bottomCap);

  const innerShadowFloor = new THREE.Mesh(
    new THREE.BoxGeometry(PW - wallT * 2.2, 0.2, PD - wallT * 2.2),
    darkCavityMat,
  );
  innerShadowFloor.position.set(0, -1.9, 0);
  root.add(innerShadowFloor);

  const collarW = PW - wallT * 2.3;
  const collarFrontShape = new THREE.Shape();
  const hw = collarW * 0.5;
  collarFrontShape.moveTo(-hw, 1.15);
  collarFrontShape.lineTo(hw, 1.15);
  collarFrontShape.lineTo(hw, 2.72);
  collarFrontShape.lineTo(hw * 0.66, 2.72);
  collarFrontShape.lineTo(hw * 0.46, 2.04);
  collarFrontShape.lineTo(-hw * 0.46, 2.04);
  collarFrontShape.lineTo(-hw * 0.66, 2.72);
  collarFrontShape.lineTo(-hw, 2.72);
  collarFrontShape.closePath();

  const collarFrontGeom = new THREE.ExtrudeGeometry(collarFrontShape, {
    depth: 0.06,
    bevelEnabled: false,
  });
  disposables.push(collarFrontGeom);
  const collarFrontMesh = new THREE.Mesh(collarFrontGeom, goldFoilCollarMat);
  collarFrontMesh.position.set(0, 0, PD * 0.5 - wallT - 0.08);
  root.add(collarFrontMesh);

  const collarSideGeom = new THREE.BoxGeometry(0.06, 1.55, PD - wallT * 2.5);
  disposables.push(collarSideGeom);
  const collarLeft = new THREE.Mesh(collarSideGeom, goldFoilCollarMat);
  collarLeft.position.set(-hw + 0.03, 1.94, 0);
  root.add(collarLeft);

  const collarRight = new THREE.Mesh(collarSideGeom, goldFoilCollarMat);
  collarRight.position.set(hw - 0.03, 1.94, 0);
  root.add(collarRight);

  const hingeY = baseBottomY + lowerBackH;
  const hingeZ = -PD * 0.5 + wallT * 0.5;
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, hingeY, hingeZ);
  root.add(lidPivot);

  const lidTopY = 2.05;
  const lidFrontBottomLocalY = -0.7;
  const lidFrontLocalZ = PD - wallT * 0.5;
  const lidFrontH = lidTopY - lidFrontBottomLocalY;

  const lidFrontMesh = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lidFrontH, wallT),
    [
      royalRedSideMat,
      royalRedSideMat,
      royalRedSideMat,
      royalRedSideMat,
      lidFrontMat,
      innerLidCrestMat,
    ],
  );
  lidFrontMesh.position.set(
    0,
    lidFrontBottomLocalY + lidFrontH * 0.5,
    lidFrontLocalZ - wallT * 0.5,
  );
  lidFrontMesh.castShadow = true;
  lidPivot.add(lidFrontMesh);

  const lidTopMesh = new THREE.Mesh(new THREE.BoxGeometry(PW, wallT, PD), [
    royalRedSideMat,
    royalRedSideMat,
    royalRedSideMat,
    innerIvoryCardMat,
    royalRedSideMat,
    royalRedSideMat,
  ]);
  lidTopMesh.position.set(0, lidTopY - wallT * 0.5, PD * 0.5 - wallT * 0.5);
  lidTopMesh.castShadow = true;
  lidPivot.add(lidTopMesh);

  const lidBackMesh = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lidTopY, wallT),
    [
      royalRedSideMat,
      royalRedSideMat,
      royalRedSideMat,
      royalRedSideMat,
      innerIvoryCardMat,
      royalRedSideMat,
    ],
  );
  lidBackMesh.position.set(0, lidTopY * 0.5, 0);
  lidPivot.add(lidBackMesh);

  const lidSideShape = new THREE.Shape();
  const fZ = PD - wallT * 0.5;
  lidSideShape.moveTo(0, 0);
  lidSideShape.lineTo(0, lidTopY);
  lidSideShape.lineTo(-fZ, lidTopY);
  lidSideShape.lineTo(-fZ, lidFrontBottomLocalY);
  lidSideShape.closePath();

  const lidSideGeom = new THREE.ExtrudeGeometry(lidSideShape, {
    depth: wallT,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 2,
  });
  disposables.push(lidSideGeom);

  const lidLeftCheek = new THREE.Mesh(lidSideGeom, [
    royalRedSideMat,
    innerIvoryCardMat,
  ]);
  lidLeftCheek.rotation.y = Math.PI * 0.5;
  lidLeftCheek.position.set(-PW * 0.5, 0, 0);
  lidPivot.add(lidLeftCheek);

  const lidRightCheek = new THREE.Mesh(lidSideGeom, [
    royalRedSideMat,
    innerIvoryCardMat,
  ]);
  lidRightCheek.rotation.y = Math.PI * 0.5;
  lidRightCheek.position.set(PW * 0.5 - wallT, 0, 0);
  lidPivot.add(lidRightCheek);

  // 20 Classic King-Size Cigarettes
  const sticksGroup = new THREE.Group();
  root.add(sticksGroup);

  const stickRadius = 0.345;
  const stickHeight = 5.4;
  const stickCylGeom = new THREE.CylinderGeometry(
    stickRadius,
    stickRadius,
    stickHeight,
    30,
    1,
    true,
  );
  const filterCapGeom = new THREE.CircleGeometry(stickRadius * 0.98, 28);
  const hitCylGeom = new THREE.CylinderGeometry(
    stickRadius * 1.18,
    stickRadius * 1.18,
    stickHeight + 0.5,
    12,
  );
  const glowRingGeom = new THREE.TorusGeometry(
    stickRadius * 1.03,
    0.022,
    10,
    28,
  );
  disposables.push(stickCylGeom, filterCapGeom, hitCylGeom, glowRingGeom);

  const filterFiberMat = new THREE.MeshStandardMaterial({
    color: "#efeade",
    roughness: 0.88,
    metalness: 0.0,
  });
  const invisibleHitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  disposables.push(filterFiberMat, invisibleHitMat);

  const flavorStickMaterials = TOBACCO_ARCHETYPES.map((arch) => {
    const tex = createClassicStickTexture(arch.leafVisual.bandTintHex, arch.code);
    disposables.push(tex);
    const mat = new THREE.MeshPhysicalMaterial({
      map: tex,
      roughness: 0.52,
      metalness: 0.05,
      clearcoat: 0.08,
    });
    disposables.push(mat);
    return mat;
  });
  const neutralTex = createClassicStickTexture("#c9a354", "01B");
  const neutralStickMat = new THREE.MeshPhysicalMaterial({
    map: neutralTex,
    roughness: 0.55,
    metalness: 0.04,
  });
  disposables.push(neutralTex, neutralStickMat);

  const sticks: CigaretteStickEntry[] = [];
  const rowConfigs = [
    { z: -0.66, count: 7, baseTopY: 3.7, featuredMap: new Map<number, number>() },
    {
      z: 0.0,
      count: 6,
      baseTopY: 4.08,
      featuredMap: new Map<number, number>([
        [1, 1],
        [4, 4],
      ]),
    },
    {
      z: 0.66,
      count: 7,
      baseTopY: 3.64,
      featuredMap: new Map<number, number>([
        [0, 0],
        [2, 2],
        [4, 3],
        [6, 5],
      ]),
    },
  ];

  rowConfigs.forEach((row, rIdx) => {
    const spanWidth = row.count === 7 ? 4.32 : 3.62;
    for (let i = 0; i < row.count; i++) {
      const t = row.count > 1 ? i / (row.count - 1) - 0.5 : 0;
      const x = t * spanWidth;
      const featuredIdx = row.featuredMap.get(i) ?? null;

      const fallbackFlavorIdx = Math.min(
        TOBACCO_ARCHETYPES.length - 1,
        Math.max(
          0,
          Math.round(
            ((t + 0.5) * (TOBACCO_ARCHETYPES.length - 1) + rIdx * 0.3) %
              TOBACCO_ARCHETYPES.length,
          ),
        ),
      );
      const flavorIdx = featuredIdx !== null ? featuredIdx : fallbackFlavorIdx;
      const archetype = TOBACCO_ARCHETYPES[flavorIdx];

      const staggerBoost =
        featuredIdx !== null
          ? 0.42 + Math.sin(featuredIdx * 1.4 + 0.6) * 0.16
          : (hash2(i, rIdx) - 0.5) * 0.08;
      const baseCenterY = row.baseTopY + staggerBoost - stickHeight * 0.5;

      const stickGroup = new THREE.Group();
      stickGroup.position.set(x, baseCenterY, row.z);

      const bodyMesh = new THREE.Mesh(
        stickCylGeom,
        featuredIdx !== null
          ? flavorStickMaterials[featuredIdx]
          : neutralStickMat,
      );
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      bodyMesh.rotation.y = -Math.PI * 0.5;
      stickGroup.add(bodyMesh);

      const topCap = new THREE.Mesh(filterCapGeom, filterFiberMat);
      topCap.rotation.x = -Math.PI * 0.5;
      topCap.position.y = stickHeight * 0.5;
      stickGroup.add(topCap);

      const ringMat = new THREE.MeshBasicMaterial({
        color: archetype.leafVisual.accentCss,
        transparent: true,
        opacity: featuredIdx !== null ? 0.55 : 0.0,
      });
      disposables.push(ringMat);
      const ringMesh = new THREE.Mesh(glowRingGeom, ringMat);
      ringMesh.rotation.x = Math.PI * 0.5;
      ringMesh.position.y = stickHeight * 0.5 - 0.04;
      stickGroup.add(ringMesh);

      const hitMesh = new THREE.Mesh(hitCylGeom, invisibleHitMat);
      hitMesh.userData = { flavorId: archetype.id };
      stickGroup.add(hitMesh);

      sticksGroup.add(stickGroup);

      sticks.push({
        group: stickGroup,
        hitMesh,
        ringMesh,
        flavorId: archetype.id,
        interactiveIndex: featuredIdx,
        baseY: baseCenterY,
        currentLift: 0,
        targetLift: 0,
        tipLocalPos: new THREE.Vector3(0, stickHeight * 0.5 + 0.24, 0),
        extractHeight: 1.55,
      });
    }
  });

  return {
    root,
    lidPivot,
    lidOpenTarget: -2.04,
    lidProgress: 0,
    sticks,
    hitMeshes: sticks.map((s) => s.hitMesh),
    disposables,
  };
}

/**
 * Builds the ultra-luxurious Royal Slim (01A) 3D pack modeled after Cigaronne superslim proportions:
 * - Elongated, slender, narrow & flat silhouette (W: 4.28, Closed H: 10.25, D: 1.56 -> 1 : 2.39 W:H!)
 * - Velvet matte obsidian carbon body framed with gleaming 24K champagne-gold metallic edge trims
 * - Signature V-notched brushed champagne-gold inner foil collar
 * - 14 ultra-slender (r = 0.245, h = 7.15) anodized couture sticks with metallic gold/platinum caps
 */
function buildSlimPackRig(): PackRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const root = new THREE.Group();

  const lowerFrontTex = createSlimFrontTexture("lower");
  const lidFrontTex = createSlimFrontTexture("lid");
  disposables.push(
    lowerFrontTex.map,
    lowerFrontTex.bumpMap,
    lidFrontTex.map,
    lidFrontTex.bumpMap,
  );

  const obsidianSideMat = new THREE.MeshPhysicalMaterial({
    color: "#121315",
    roughness: 0.42,
    metalness: 0.14,
    clearcoat: 0.34,
    clearcoatRoughness: 0.28,
    bumpMap: lowerFrontTex.bumpMap,
    bumpScale: 0.01,
  });
  const lowerFrontMat = new THREE.MeshPhysicalMaterial({
    map: lowerFrontTex.map,
    bumpMap: lowerFrontTex.bumpMap,
    bumpScale: 0.02,
    roughness: 0.38,
    metalness: 0.18,
    clearcoat: 0.36,
    clearcoatRoughness: 0.24,
  });
  const lidFrontMat = new THREE.MeshPhysicalMaterial({
    map: lidFrontTex.map,
    bumpMap: lidFrontTex.bumpMap,
    bumpScale: 0.018,
    roughness: 0.38,
    metalness: 0.18,
    clearcoat: 0.36,
    clearcoatRoughness: 0.24,
  });
  const brushedGoldMat = new THREE.MeshPhysicalMaterial({
    color: "#e2bc72",
    roughness: 0.22,
    metalness: 0.92,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
  });
  const darkCavityMat = new THREE.MeshStandardMaterial({
    color: "#09090a",
    roughness: 0.96,
  });

  // Brushed Gold Inner Lid Crest ("Lusmind — ROYAL SLIM")
  const innerLidCanvas = document.createElement("canvas");
  innerLidCanvas.width = 512;
  innerLidCanvas.height = 280;
  const ilCtx = innerLidCanvas.getContext("2d")!;
  ilCtx.fillStyle = "#151618";
  ilCtx.fillRect(0, 0, 512, 280);
  ilCtx.strokeStyle = "#d4ab5d";
  ilCtx.lineWidth = 6;
  ilCtx.strokeRect(20, 20, 472, 240);
  ilCtx.save();
  ilCtx.translate(256, 140);
  ilCtx.scale(1, -1);
  ilCtx.fillStyle = "#e8c67e";
  ilCtx.font = "italic 600 58px Georgia, 'Times New Roman', serif";
  ilCtx.textAlign = "center";
  ilCtx.textBaseline = "middle";
  ilCtx.fillText("LUSMIND", 0, -16);
  ilCtx.fillStyle = "#c49c52";
  ilCtx.font = "600 20px Manrope, 'Helvetica Neue', Arial, sans-serif";
  ilCtx.fillText("— ROYAL SLIM · 01A —", 0, 36);
  ilCtx.restore();
  const innerLidTex = new THREE.CanvasTexture(innerLidCanvas);
  innerLidTex.colorSpace = THREE.SRGBColorSpace;
  disposables.push(innerLidTex);

  const innerLidCrestMat = new THREE.MeshPhysicalMaterial({
    map: innerLidTex,
    roughness: 0.44,
    metalness: 0.24,
    clearcoat: 0.25,
  });

  disposables.push(
    obsidianSideMat,
    lowerFrontMat,
    lidFrontMat,
    brushedGoldMat,
    darkCavityMat,
    innerLidCrestMat,
  );

  // Cigaronne / Superslim Couture Proportions: Unmistakably Tall, Narrow & Sleek Flat Depth!
  const PW = 3.96;
  const PD = 1.44;
  const wallT = 0.105;
  const lowerFrontH = 7.62; // y: -5.05 -> +2.57
  const lowerBackH = 8.35; // y: -5.05 -> +3.30
  const baseBottomY = -5.05;

  const frontPanel = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lowerFrontH, wallT),
    [
      obsidianSideMat,
      obsidianSideMat,
      brushedGoldMat,
      obsidianSideMat,
      lowerFrontMat,
      darkCavityMat,
    ],
  );
  frontPanel.position.set(
    0,
    baseBottomY + lowerFrontH * 0.5,
    PD * 0.5 - wallT * 0.5,
  );
  frontPanel.castShadow = true;
  frontPanel.receiveShadow = true;
  root.add(frontPanel);

  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lowerBackH, wallT),
    obsidianSideMat,
  );
  backPanel.position.set(
    0,
    baseBottomY + lowerBackH * 0.5,
    -PD * 0.5 + wallT * 0.5,
  );
  backPanel.castShadow = true;
  backPanel.receiveShadow = true;
  root.add(backPanel);

  const slimSideShape = new THREE.Shape();
  slimSideShape.moveTo(-PD * 0.5, baseBottomY);
  slimSideShape.lineTo(PD * 0.5, baseBottomY);
  slimSideShape.lineTo(PD * 0.5, baseBottomY + lowerBackH);
  slimSideShape.lineTo(-PD * 0.5, baseBottomY + lowerFrontH);
  slimSideShape.closePath();

  const slimSideGeom = new THREE.ExtrudeGeometry(slimSideShape, {
    depth: wallT,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  disposables.push(slimSideGeom);

  const leftWall = new THREE.Mesh(slimSideGeom, obsidianSideMat);
  leftWall.rotation.y = Math.PI * 0.5;
  leftWall.position.set(-PW * 0.5, 0, 0);
  leftWall.castShadow = true;
  root.add(leftWall);

  const rightWall = new THREE.Mesh(slimSideGeom, obsidianSideMat);
  rightWall.rotation.y = Math.PI * 0.5;
  rightWall.position.set(PW * 0.5 - wallT, 0, 0);
  rightWall.castShadow = true;
  root.add(rightWall);

  // Gleaming fine metallic champagne-gold vertical edge trim bars along the outer left & right corners
  const edgeTrimGeom = new THREE.BoxGeometry(0.036, lowerFrontH + 0.02, 0.036);
  disposables.push(edgeTrimGeom);
  const trimFL = new THREE.Mesh(edgeTrimGeom, brushedGoldMat);
  trimFL.position.set(
    -PW * 0.5 + 0.01,
    baseBottomY + lowerFrontH * 0.5,
    PD * 0.5 + 0.005,
  );
  root.add(trimFL);

  const trimFR = new THREE.Mesh(edgeTrimGeom, brushedGoldMat);
  trimFR.position.set(
    PW * 0.5 - 0.01,
    baseBottomY + lowerFrontH * 0.5,
    PD * 0.5 + 0.005,
  );
  root.add(trimFR);

  const bottomCap = new THREE.Mesh(
    new THREE.BoxGeometry(PW, 0.16, PD),
    obsidianSideMat,
  );
  bottomCap.position.set(0, baseBottomY + 0.08, 0);
  root.add(bottomCap);

  const innerShadowFloor = new THREE.Mesh(
    new THREE.BoxGeometry(PW - wallT * 2.2, 0.2, PD - wallT * 2.2),
    darkCavityMat,
  );
  innerShadowFloor.position.set(0, -2.5, 0);
  root.add(innerShadowFloor);

  // Iconic Brushed Champagne-Gold V-Notched Inner Collar (1:1 faithful to royal-slim-2026.png!)
  const collarW = PW - wallT * 2.2;
  const hw = collarW * 0.5;
  const collarFrontShape = new THREE.Shape();
  collarFrontShape.moveTo(-hw, 1.9);
  collarFrontShape.lineTo(hw, 1.9);
  collarFrontShape.lineTo(hw, 3.68);
  collarFrontShape.lineTo(hw * 0.72, 3.68);
  // Crisp angled V-dip notch exposing the gleaming metallic slim stick caps
  collarFrontShape.lineTo(0, 2.74);
  collarFrontShape.lineTo(-hw * 0.72, 3.68);
  collarFrontShape.lineTo(-hw, 3.68);
  collarFrontShape.closePath();

  const collarFrontGeom = new THREE.ExtrudeGeometry(collarFrontShape, {
    depth: 0.055,
    bevelEnabled: false,
  });
  disposables.push(collarFrontGeom);
  const collarFrontMesh = new THREE.Mesh(collarFrontGeom, brushedGoldMat);
  collarFrontMesh.position.set(0, 0, PD * 0.5 - wallT - 0.07);
  root.add(collarFrontMesh);

  const collarSideGeom = new THREE.BoxGeometry(0.05, 1.72, PD - wallT * 2.4);
  disposables.push(collarSideGeom);
  const collarLeft = new THREE.Mesh(collarSideGeom, brushedGoldMat);
  collarLeft.position.set(-hw + 0.025, 2.8, 0);
  root.add(collarLeft);

  const collarRight = new THREE.Mesh(collarSideGeom, brushedGoldMat);
  collarRight.position.set(hw - 0.025, 2.8, 0);
  root.add(collarRight);

  // Hinged Matte Obsidian & Gold Flip-Top Lid
  const hingeY = baseBottomY + lowerBackH; // +3.20
  const hingeZ = -PD * 0.5 + wallT * 0.5;
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, hingeY, hingeZ);
  root.add(lidPivot);

  const lidTopY = 2.05; // Closed total pack height = 3.20 + 2.05 - (-4.95) = 10.20!
  const lidFrontBottomLocalY = -0.73; // Meets front wall at +2.47
  const lidFrontLocalZ = PD - wallT * 0.5;
  const lidFrontH = lidTopY - lidFrontBottomLocalY;

  const lidFrontMesh = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lidFrontH, wallT),
    [
      obsidianSideMat,
      obsidianSideMat,
      obsidianSideMat,
      brushedGoldMat,
      lidFrontMat,
      innerLidCrestMat,
    ],
  );
  lidFrontMesh.position.set(
    0,
    lidFrontBottomLocalY + lidFrontH * 0.5,
    lidFrontLocalZ - wallT * 0.5,
  );
  lidFrontMesh.castShadow = true;
  lidPivot.add(lidFrontMesh);

  const lidTopMesh = new THREE.Mesh(new THREE.BoxGeometry(PW, wallT, PD), [
    obsidianSideMat,
    obsidianSideMat,
    obsidianSideMat,
    brushedGoldMat,
    obsidianSideMat,
    obsidianSideMat,
  ]);
  lidTopMesh.position.set(0, lidTopY - wallT * 0.5, PD * 0.5 - wallT * 0.5);
  lidTopMesh.castShadow = true;
  lidPivot.add(lidTopMesh);

  const lidBackMesh = new THREE.Mesh(
    new THREE.BoxGeometry(PW, lidTopY, wallT),
    [
      obsidianSideMat,
      obsidianSideMat,
      obsidianSideMat,
      obsidianSideMat,
      brushedGoldMat,
      obsidianSideMat,
    ],
  );
  lidBackMesh.position.set(0, lidTopY * 0.5, 0);
  lidPivot.add(lidBackMesh);

  const lidSideShape = new THREE.Shape();
  const fZ = PD - wallT * 0.5;
  lidSideShape.moveTo(0, 0);
  lidSideShape.lineTo(0, lidTopY);
  lidSideShape.lineTo(-fZ, lidTopY);
  lidSideShape.lineTo(-fZ, lidFrontBottomLocalY);
  lidSideShape.closePath();

  const lidSideGeom = new THREE.ExtrudeGeometry(lidSideShape, {
    depth: wallT,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.016,
    bevelSegments: 2,
  });
  disposables.push(lidSideGeom);

  const lidLeftCheek = new THREE.Mesh(lidSideGeom, [
    obsidianSideMat,
    brushedGoldMat,
  ]);
  lidLeftCheek.rotation.y = Math.PI * 0.5;
  lidLeftCheek.position.set(-PW * 0.5, 0, 0);
  lidPivot.add(lidLeftCheek);

  const lidRightCheek = new THREE.Mesh(lidSideGeom, [
    obsidianSideMat,
    brushedGoldMat,
  ]);
  lidRightCheek.rotation.y = Math.PI * 0.5;
  lidRightCheek.position.set(PW * 0.5 - wallT, 0, 0);
  lidPivot.add(lidRightCheek);

  // 14 Ultra-Slender Cigaronne-Proportioned Royal Slim Metallic Sticks (2 sleek rows × 7 sticks)
  const sticksGroup = new THREE.Group();
  root.add(sticksGroup);

  const stickRadius = 0.214; // 38% slimmer Cigaronne superslim silhouette!
  const stickHeight = 7.45; // Elongated luxury superslim rod!
  const stickCylGeom = new THREE.CylinderGeometry(
    stickRadius,
    stickRadius,
    stickHeight,
    30,
    1,
    true,
  );
  const capDiscGeom = new THREE.CircleGeometry(stickRadius * 0.98, 28);
  const hitCylGeom = new THREE.CylinderGeometry(
    stickRadius * 1.28,
    stickRadius * 1.28,
    stickHeight + 0.6,
    12,
  );
  const glowRingGeom = new THREE.TorusGeometry(
    stickRadius * 1.04,
    0.019,
    10,
    28,
  );
  disposables.push(stickCylGeom, capDiscGeom, hitCylGeom, glowRingGeom);

  const goldCapMat = new THREE.MeshPhysicalMaterial({
    color: "#e6c37a",
    roughness: 0.24,
    metalness: 0.9,
    clearcoat: 0.3,
  });
  const silverCapMat = new THREE.MeshPhysicalMaterial({
    color: "#dce2e8",
    roughness: 0.22,
    metalness: 0.92,
    clearcoat: 0.32,
  });
  const invisibleHitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  disposables.push(goldCapMat, silverCapMat, invisibleHitMat);

  const flavorSlimMaterials = TOBACCO_ARCHETYPES.map((arch, idx) => {
    const preset = SLIM_STICK_FINISHES[idx % SLIM_STICK_FINISHES.length];
    const tex = createSlimStickTexture(preset, arch.code);
    disposables.push(tex);
    const mat = new THREE.MeshPhysicalMaterial({
      map: tex,
      roughness: 0.28,
      metalness: 0.72,
      clearcoat: 0.38,
      clearcoatRoughness: 0.22,
    });
    disposables.push(mat);
    return mat;
  });

  const baseSlimTex = createSlimStickTexture(SLIM_STICK_FINISHES[0], "01A");
  const baseSlimMat = new THREE.MeshPhysicalMaterial({
    map: baseSlimTex,
    roughness: 0.32,
    metalness: 0.68,
    clearcoat: 0.3,
  });
  disposables.push(baseSlimTex, baseSlimMat);

  const sticks: CigaretteStickEntry[] = [];
  // 2 sleek rows inside the flat Cigaronne-style case (7 back + 7 front = 14 dense superslim sticks)
  // Featured pins stagger cleanly low/high left-to-right so 01..06 never overlap on any viewport!
  const slimRows = [
    {
      z: -0.27,
      count: 7,
      baseTopY: 4.82,
      featuredMap: new Map<number, number>([
        [1, 1], // 02 Kentucky Fire-Cured (back-left elevated)
        [3, 3], // 04 Aged White Burley (back-center elevated)
        [5, 4], // 05 Habano Maduro (back-right elevated)
      ]),
    },
    {
      z: 0.27,
      count: 7,
      baseTopY: 4.26,
      featuredMap: new Map<number, number>([
        [0, 0], // 01 Virginia Gold (front-left)
        [2, 2], // 03 Izmir Oriental (front-mid-left)
        [6, 5], // 06 Acadian Barrel Perique (front-far-right)
      ]),
    },
  ];

  slimRows.forEach((row, rIdx) => {
    const spanWidth = 2.98;
    for (let i = 0; i < row.count; i++) {
      const t = i / (row.count - 1) - 0.5;
      const x = t * spanWidth;
      const featuredIdx = row.featuredMap.get(i) ?? null;

      const fallbackFlavorIdx = Math.min(
        TOBACCO_ARCHETYPES.length - 1,
        Math.max(
          0,
          Math.round(
            ((t + 0.5) * (TOBACCO_ARCHETYPES.length - 1) + rIdx * 0.4) %
              TOBACCO_ARCHETYPES.length,
          ),
        ),
      );
      const flavorIdx = featuredIdx !== null ? featuredIdx : fallbackFlavorIdx;
      const archetype = TOBACCO_ARCHETYPES[flavorIdx];

      const staggerBoost =
        featuredIdx !== null
          ? 0.46 + Math.sin(featuredIdx * 1.45 + 0.5) * 0.14
          : (hash2(i, rIdx + 5) - 0.5) * 0.06;
      const baseCenterY = row.baseTopY + staggerBoost - stickHeight * 0.5;

      const stickGroup = new THREE.Group();
      stickGroup.position.set(x, baseCenterY, row.z);

      const bodyMesh = new THREE.Mesh(
        stickCylGeom,
        featuredIdx !== null ? flavorSlimMaterials[featuredIdx] : baseSlimMat,
      );
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      bodyMesh.rotation.y = -Math.PI * 0.5;
      stickGroup.add(bodyMesh);

      const topCap = new THREE.Mesh(
        capDiscGeom,
        featuredIdx === 4 ? silverCapMat : goldCapMat,
      );
      topCap.rotation.x = -Math.PI * 0.5;
      topCap.position.y = stickHeight * 0.5;
      stickGroup.add(topCap);

      const ringMat = new THREE.MeshBasicMaterial({
        color: archetype.leafVisual.accentCss,
        transparent: true,
        opacity: featuredIdx !== null ? 0.62 : 0.0,
      });
      disposables.push(ringMat);
      const ringMesh = new THREE.Mesh(glowRingGeom, ringMat);
      ringMesh.rotation.x = Math.PI * 0.5;
      ringMesh.position.y = stickHeight * 0.5 - 0.03;
      stickGroup.add(ringMesh);

      const hitMesh = new THREE.Mesh(hitCylGeom, invisibleHitMat);
      hitMesh.userData = { flavorId: archetype.id };
      stickGroup.add(hitMesh);

      sticksGroup.add(stickGroup);

      sticks.push({
        group: stickGroup,
        hitMesh,
        ringMesh,
        flavorId: archetype.id,
        interactiveIndex: featuredIdx,
        baseY: baseCenterY,
        currentLift: 0,
        targetLift: 0,
        tipLocalPos: new THREE.Vector3(0, stickHeight * 0.5 + 0.22, 0),
        extractHeight: 1.55,
      });
    }
  });

  return {
    root,
    lidPivot,
    lidOpenTarget: -2.2,
    lidProgress: 0,
    sticks,
    hitMeshes: sticks.map((s) => s.hitMesh),
    disposables,
  };
}

export default function TobaccoPackScene({
  packModel,
  selectedId,
  onSelectFlavor,
}: TobaccoPackSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const packModelRef = useRef<RoyalPackModelId>(packModel);
  const selectedIdRef = useRef<string | null>(selectedId);
  const onSelectRef = useRef(onSelectFlavor);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hotspots, setHotspots] = useState<HotspotScreenPos[]>([]);
  const [webglReady, setWebglReady] = useState(true);

  packModelRef.current = packModel;
  selectedIdRef.current = selectedId;
  onSelectRef.current = onSelectFlavor;

  const spawnFlavorLeavesRef = useRef<
    ((flavor: TobaccoFlavorArchetype | null) => void) | null
  >(null);
  const onPackSwitchRef = useRef<((model: RoyalPackModelId) => void) | null>(
    null,
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setClearColor(0x332a26, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.26;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const bgBaseColor = new THREE.Color("#332a26");
    const classicBgColor = new THREE.Color("#342826");
    const slimBgColor = new THREE.Color("#332c26");
    scene.background = bgBaseColor;
    scene.fog = new THREE.FogExp2("#332a26", 0.01);

    const camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.5, 72);
    camera.position.set(0, 1.05, 26.5);
    camera.lookAt(0, 0.2, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const rtDepth = new THREE.DepthTexture(1024, 1024);
    rtDepth.type = THREE.UnsignedIntType;
    const renderTarget = new THREE.WebGLRenderTarget(1024, 1024, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthTexture: rtDepth,
      depthBuffer: true,
    });

    const postScene = new THREE.Scene();
    const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const dofUniforms = {
      tColor: { value: renderTarget.texture },
      tDepth: { value: rtDepth },
      uResolution: { value: new THREE.Vector2(1024, 1024) },
      uNear: { value: camera.near },
      uFar: { value: camera.far },
      uFocusDistance: { value: 26.2 },
      uFocusRange: { value: 2.25 },
      uMaxBlur: { value: 15.0 },
    };
    const dofMaterial = new THREE.ShaderMaterial({
      vertexShader: DOF_VERTEX_SHADER,
      fragmentShader: DOF_FRAGMENT_SHADER,
      uniforms: dofUniforms,
      depthWrite: false,
      depthTest: false,
    });
    const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), dofMaterial);
    postScene.add(postQuad);

    /* ---- Luxury Warm Cashmere-Bronze Studio Lighting Rig ---- */
    const ambient = new THREE.AmbientLight("#5a4d45", 1.12);
    scene.add(ambient);

    const hemiLight = new THREE.HemisphereLight("#f5e7d3", "#382c26", 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.SpotLight(
      "#fff6eb",
      74,
      48,
      Math.PI / 3.6,
      0.62,
      1.25,
    );
    keyLight.position.set(6.2, 9.8, 12.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const sideAccentFill = new THREE.PointLight("#c44552", 22, 32, 1.4);
    sideAccentFill.position.set(-7.2, -1.0, 7.2);
    scene.add(sideAccentFill);

    // Subtle luxury specular kicker for Royal Slim obsidian & gold bevels
    const champagneGlint = new THREE.PointLight("#f5dc9f", 28, 34, 1.35);
    champagneGlint.position.set(-6.0, 6.4, 8.6);
    scene.add(champagneGlint);

    const backRimLight = new THREE.SpotLight(
      "#f2c972",
      88,
      46,
      Math.PI / 2.4,
      0.68,
      1.15,
    );
    backRimLight.position.set(-2.5, 5.4, -9.8);
    backRimLight.target.position.set(0, 0.5, 0);
    scene.add(backRimLight);
    scene.add(backRimLight.target);

    const rightRimLight = new THREE.PointLight("#ffd07d", 34, 34, 1.32);
    rightRimLight.position.set(8.0, 3.0, -4.6);
    scene.add(rightRimLight);

    // Sculpted Luxury Studio Cyclorama Sweep — warm cashmere-taupe halo so both
    // Royal Classic (crimson/ivory) AND Royal Slim (matte obsidian/gold) & leaves glow!
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 512;
    glowCanvas.height = 512;
    const gctx = glowCanvas.getContext("2d")!;
    const rad = gctx.createRadialGradient(256, 236, 14, 256, 256, 250);
    rad.addColorStop(0, "rgba(210, 184, 156, 0.72)");
    rad.addColorStop(0.28, "rgba(156, 128, 106, 0.46)");
    rad.addColorStop(0.62, "rgba(90, 72, 62, 0.22)");
    rad.addColorStop(1, "rgba(51, 42, 38, 0)");
    gctx.fillStyle = rad;
    gctx.fillRect(0, 0, 512, 512);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    glowTex.colorSpace = THREE.SRGBColorSpace;
    const backdropGlowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
    });
    const backdropGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(48, 38),
      backdropGlowMat,
    );
    backdropGlow.position.set(0, 0.5, -13.5);
    scene.add(backdropGlow);

    // Secondary soft warm-gold / rosewood studio aura behind pack center
    const auraCanvas = document.createElement("canvas");
    auraCanvas.width = 256;
    auraCanvas.height = 256;
    const actx = auraCanvas.getContext("2d")!;
    const aRad = actx.createRadialGradient(128, 128, 6, 128, 128, 124);
    aRad.addColorStop(0, "rgba(252, 224, 178, 0.36)");
    aRad.addColorStop(0.45, "rgba(208, 160, 114, 0.14)");
    aRad.addColorStop(1, "rgba(51, 42, 38, 0)");
    actx.fillStyle = aRad;
    actx.fillRect(0, 0, 256, 256);
    const auraTex = new THREE.CanvasTexture(auraCanvas);
    auraTex.colorSpace = THREE.SRGBColorSpace;
    const auraMat = new THREE.MeshBasicMaterial({
      map: auraTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const auraMesh = new THREE.Mesh(new THREE.PlaneGeometry(26, 24), auraMat);
    auraMesh.position.set(0, 0.6, -11.2);
    scene.add(auraMesh);

    /* ---- Dual Pack Container: Royal Classic (01B) + Royal Slim (01A) ---- */
    const stageGroup = new THREE.Group();
    stageGroup.position.set(-0.15, -1.05, 0);
    const basePackRotY = -0.24;
    const basePackRotX = 0.1;
    stageGroup.rotation.set(basePackRotX, basePackRotY, 0);
    scene.add(stageGroup);

    const classicRig = buildClassicPackRig();
    const slimRig = buildSlimPackRig();
    stageGroup.add(classicRig.root);
    stageGroup.add(slimRig.root);

    // Smooth morph blend: 0 = Royal Classic, 1 = Royal Slim
    let slimBlend = packModelRef.current === "royal-slim" ? 1 : 0;
    let targetSlimBlend = slimBlend;
    let cameraBaseZ = 26.2;

    const targetSideFillColor = new THREE.Color(
      packModelRef.current === "royal-slim" ? "#c9a054" : "#b82937",
    );

    const applyPackBlend = () => {
      const classicVis = 1 - slimBlend;
      const slimVis = slimBlend;

      classicRig.root.visible = classicVis > 0.015;
      slimRig.root.visible = slimVis > 0.015;

      const cEase = THREE.MathUtils.smoothstep(classicVis, 0, 1);
      const sEase = THREE.MathUtils.smoothstep(slimVis, 0, 1);

      classicRig.root.scale.setScalar(Math.max(0.001, 0.84 + cEase * 0.16));
      classicRig.root.position.set((1 - cEase) * -3.4, (1 - cEase) * -0.8, (1 - cEase) * -2.2);
      classicRig.root.rotation.y = (1 - cEase) * -0.7;

      slimRig.root.scale.setScalar(Math.max(0.001, 0.84 + sEase * 0.16));
      slimRig.root.position.set((1 - sEase) * 3.4, (1 - sEase) * -0.8, (1 - sEase) * -2.2);
      slimRig.root.rotation.y = (1 - sEase) * 0.7;
    };
    applyPackBlend();

    onPackSwitchRef.current = (model: RoyalPackModelId) => {
      targetSlimBlend = model === "royal-slim" ? 1 : 0;
      targetSideFillColor.set(model === "royal-slim" ? "#d4aa5a" : "#b82937");
      if (model === "royal-slim") {
        slimRig.lidProgress = 0.08;
      } else {
        classicRig.lidProgress = 0.08;
      }
    };

    /* ---- Floating 3D Botanical Tobacco Leaves ---- */
    const leavesRoot = new THREE.Group();
    scene.add(leavesRoot);

    const leafAssetCache = new Map<
      string,
      {
        geometry: THREE.BufferGeometry;
        material: THREE.MeshPhysicalMaterial;
      }
    >();

    const getLeafAssets = (arch: TobaccoFlavorArchetype) => {
      const cached = leafAssetCache.get(arch.id);
      if (cached) return cached;
      const geometry = createBotanicalLeafGeometry(arch.leafVisual);
      const { map, bumpMap } = createTobaccoLeafTextures(arch.leafVisual);
      const material = new THREE.MeshPhysicalMaterial({
        map,
        bumpMap,
        bumpScale: 0.075,
        roughness: 0.42,
        metalness: 0.05,
        clearcoat: 0.2,
        clearcoatRoughness: 0.46,
        sheen: 0.55,
        sheenRoughness: 0.48,
        sheenColor: new THREE.Color(arch.leafVisual.rimLightHex),
        emissive: new THREE.Color(arch.leafVisual.midColor),
        emissiveIntensity: 0.3,
        side: THREE.DoubleSide,
      });
      const bundle = { geometry, material };
      leafAssetCache.set(arch.id, bundle);
      return bundle;
    };

    TOBACCO_ARCHETYPES.forEach((a) => getLeafAssets(a));

    let activeLeaves: FloatingLeafInstance[] = [];

    const LEAF_SLOTS: Array<{ x: number; y: number; z: number; scale: number }> =
      [
        { x: -4.9, y: 2.6, z: -2.0, scale: 1.18 },
        { x: 5.0, y: 2.4, z: -2.2, scale: 1.16 },
        { x: -5.4, y: -1.4, z: -2.4, scale: 1.12 },
        { x: 5.3, y: -1.7, z: -2.3, scale: 1.15 },
        { x: -3.2, y: 5.0, z: -2.8, scale: 1.05 },
        { x: 3.4, y: 4.8, z: -3.0, scale: 1.08 },
        { x: -8.2, y: 4.1, z: -6.4, scale: 1.52 },
        { x: 8.4, y: 3.9, z: -6.8, scale: 1.56 },
        { x: -8.8, y: -0.6, z: -7.2, scale: 1.44 },
        { x: 8.6, y: -0.8, z: -6.5, scale: 1.48 },
        { x: -5.4, y: -4.5, z: -5.6, scale: 1.32 },
        { x: 5.6, y: -4.3, z: -5.9, scale: 1.35 },
        { x: -1.9, y: 6.2, z: -8.2, scale: 1.62 },
        { x: 2.5, y: -5.4, z: -8.6, scale: 1.55 },
        { x: 0.2, y: 2.8, z: -9.8, scale: 1.72 },
        { x: -7.8, y: -3.5, z: 6.2, scale: 0.96 },
        { x: 8.0, y: 3.6, z: 5.9, scale: 0.92 },
        { x: 7.4, y: -3.8, z: 6.6, scale: 0.9 },
      ];

    const targetRimColor = new THREE.Color("#eab84e");
    const targetRightColor = new THREE.Color("#ffbe55");

    const spawnLeavesForFlavor = (flavor: TobaccoFlavorArchetype | null) => {
      activeLeaves.forEach((leaf) => {
        leaf.retiring = true;
        leaf.targetScale = 0;
      });

      if (!flavor) {
        targetRimColor.set(
          packModelRef.current === "royal-slim" ? "#d4a957" : "#9e1b29",
        );
        targetRightColor.set("#e5c27b");
        return;
      }

      targetRimColor.set(flavor.leafVisual.rimLightHex);
      targetRightColor.set(flavor.leafVisual.keyTintHex);

      const { geometry, material } = getLeafAssets(flavor);

      LEAF_SLOTS.forEach((slot, idx) => {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
          slot.x * 0.22,
          0.6 + (idx % 3) * 0.3,
          Math.min(slot.z, -1.6),
        );
        const baseRot = new THREE.Euler(
          (hash2(idx, 1) - 0.5) * 1.4,
          (hash2(idx, 2) - 0.5) * 2.2,
          (hash2(idx, 3) - 0.5) * 2.6,
        );
        mesh.rotation.copy(baseRot);
        mesh.scale.setScalar(0.001);
        leavesRoot.add(mesh);

        activeLeaves.push({
          mesh,
          homePos: new THREE.Vector3(slot.x, slot.y, slot.z),
          baseRot,
          orbitSpeed: 0.22 + hash2(idx, 4) * 0.26,
          floatPhase: idx * 0.77 + hash2(idx, 5) * 3.14,
          floatAmp: 0.16 + hash2(idx, 6) * 0.22,
          rotSpeed: new THREE.Vector3(
            (hash2(idx, 7) - 0.5) * 0.26,
            (hash2(idx, 8) - 0.5) * 0.32,
            (hash2(idx, 9) - 0.5) * 0.2,
          ),
          targetScale: slot.scale,
          currentScale: 0.001,
          delay: idx * 0.024,
          retiring: false,
        });
      });
    };

    spawnFlavorLeavesRef.current = spawnLeavesForFlavor;

    const moteCount = 68;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (hash2(i, 11) - 0.5) * 20;
      motePositions[i * 3 + 1] = (hash2(i, 12) - 0.5) * 12;
      motePositions[i * 3 + 2] = -10 + hash2(i, 13) * 14.5;
    }
    const moteGeom = new THREE.BufferGeometry();
    moteGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(motePositions, 3),
    );
    const moteMat = new THREE.PointsMaterial({
      color: "#f2c679",
      size: 0.11,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeom, moteMat);
    scene.add(motes);

    if (selectedIdRef.current) {
      const initial =
        TOBACCO_ARCHETYPES.find((a) => a.id === selectedIdRef.current) ?? null;
      if (initial) spawnLeavesForFlavor(initial);
    }

    /* ---- Raycasting, Drag-Orbit Tilt & Pointer Interaction ---- */
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);

    const getActiveRig = () =>
      packModelRef.current === "royal-slim" ? slimRig : classicRig;

    let pointerParallaxX = 0;
    let pointerParallaxY = 0;
    let smoothParallaxX = 0;
    let smoothParallaxY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let isDragging = false;
    let dragMoved = false;
    let downX = 0;
    let downY = 0;
    let currentHoveredFlavorId: string | null = null;

    const updatePointerFromEvent = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -(
        ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 -
        1
      );
      pointerNdc.set(nx, ny);
      pointerParallaxX = nx;
      pointerParallaxY = ny;
    };

    const onPointerDown = (event: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      downX = event.clientX;
      downY = event.clientY;
      updatePointerFromEvent(event);
    };

    const onPointerMove = (event: PointerEvent) => {
      updatePointerFromEvent(event);
      if (isDragging) {
        const dx = event.clientX - downX;
        const dy = event.clientY - downY;
        if (Math.hypot(dx, dy) > 6) dragMoved = true;
        dragRotY = THREE.MathUtils.clamp(
          dragRotY + event.movementX * 0.0045,
          -0.62,
          0.62,
        );
        dragRotX = THREE.MathUtils.clamp(
          dragRotX + event.movementY * 0.003,
          -0.24,
          0.28,
        );
      }

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(getActiveRig().hitMeshes, false);
      const hitFlavorId =
        hits.length > 0 ? (hits[0].object.userData.flavorId as string) : null;
      if (hitFlavorId !== currentHoveredFlavorId) {
        currentHoveredFlavorId = hitFlavorId;
        setHoveredId(hitFlavorId);
        canvas.style.cursor = hitFlavorId
          ? "pointer"
          : isDragging
            ? "grabbing"
            : "grab";
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      const wasDrag = dragMoved;
      isDragging = false;
      canvas.style.cursor = currentHoveredFlavorId ? "pointer" : "grab";
      if (wasDrag) return;

      updatePointerFromEvent(event);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(getActiveRig().hitMeshes, false);
      if (hits.length > 0) {
        const clickedFlavorId = hits[0].object.userData.flavorId as string;
        onSelectRef.current(clickedFlavorId);
      }
    };

    const onPointerLeave = () => {
      isDragging = false;
      currentHoveredFlavorId = null;
      setHoveredId(null);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.style.cursor = "grab";

    /* ---- Responsive Viewport Camera Adaptation ---- */
    let widthPx = 1024;
    let heightPx = 640;

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      widthPx = Math.max(1, rect.width);
      heightPx = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

      renderer.setPixelRatio(dpr);
      renderer.setSize(widthPx, heightPx, false);

      const rtW = Math.max(2, Math.round(widthPx * dpr));
      const rtH = Math.max(2, Math.round(heightPx * dpr));
      renderTarget.setSize(rtW, rtH);
      dofUniforms.uResolution.value.set(rtW, rtH);

      const aspect = widthPx / heightPx;
      camera.aspect = aspect;

      // Adapt focal distance across ultrawide, 16:9, 1366×768 short laptops, tablets & mobile portrait!
      const narrowBoost = aspect < 1.15 ? (1.15 - aspect) * 9.5 : 0;
      const shortScreenBoost = heightPx < 760 && widthPx >= 900 ? 1.8 : 0;
      cameraBaseZ = 26.2 + narrowBoost + shortScreenBoost;
      camera.position.x = 0;
      camera.lookAt(0, 0.25, 0);
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);
    handleResize();

    let prevTime = performance.now();
    let hotspotTick = 0;
    let rafId = 0;
    let isIntersecting = true;

    const projVec = new THREE.Vector3();
    const packWorldPos = new THREE.Vector3();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - prevTime) * 0.001);
      prevTime = now;
      const elapsed = now * 0.001;

      // Smooth Royal Classic <-> Royal Slim model switch & adaptive camera zoom (Royal Slim is taller!)
      slimBlend += (targetSlimBlend - slimBlend) * Math.min(1, dt * 6.5);
      applyPackBlend();

      const desiredCamZ = cameraBaseZ + slimBlend * 3.35;
      camera.position.z += (desiredCamZ - camera.position.z) * Math.min(1, dt * 6.0);

      // Animate flip-top lids cleanly for whichever pack is active
      for (const rig of [classicRig, slimRig]) {
        if (rig.root.visible) {
          rig.lidProgress = Math.min(1, rig.lidProgress + dt * 0.85);
        }
        const easedLid = 1 - Math.pow(1 - rig.lidProgress, 3);
        const angle = THREE.MathUtils.lerp(-0.2, rig.lidOpenTarget, easedLid);
        rig.lidPivot.rotation.x = angle + Math.sin(elapsed * 0.9) * 0.012;
      }

      smoothParallaxX += (pointerParallaxX - smoothParallaxX) * 0.06;
      smoothParallaxY += (pointerParallaxY - smoothParallaxY) * 0.06;

      stageGroup.rotation.y =
        basePackRotY +
        dragRotY +
        smoothParallaxX * 0.14 +
        Math.sin(elapsed * 0.45) * 0.035;
      stageGroup.rotation.x =
        basePackRotX +
        dragRotX -
        smoothParallaxY * 0.08 +
        Math.cos(elapsed * 0.38) * 0.02;
      const verticalBase = THREE.MathUtils.lerp(-1.12, -1.26, slimBlend);
      stageGroup.position.y = verticalBase + Math.sin(elapsed * 0.8) * 0.075;

      // Smoothly adapt studio lighting & cyclorama backdrop tint to active model & cultivar
      bgBaseColor.copy(classicBgColor).lerp(slimBgColor, slimBlend);
      (scene.fog as THREE.FogExp2).color.copy(bgBaseColor);
      sideAccentFill.color.lerp(targetSideFillColor, 0.06);
      champagneGlint.intensity +=
        ((targetSlimBlend > 0.5 ? 42 : 20) - champagneGlint.intensity) * 0.06;
      backRimLight.color.lerp(targetRimColor, 0.06);
      rightRimLight.color.lerp(targetRightColor, 0.06);
      moteMat.color.lerp(targetRightColor, 0.05);

      // Animate cigarette lift states in both rigs
      const activeId = selectedIdRef.current;
      for (const rig of [classicRig, slimRig]) {
        rig.sticks.forEach((entry) => {
          const isSelected =
            activeId === entry.flavorId && entry.interactiveIndex !== null;
          const isHovered =
            currentHoveredFlavorId === entry.flavorId &&
            entry.interactiveIndex !== null;

          entry.targetLift = isSelected
            ? entry.extractHeight
            : isHovered
              ? 0.54
              : 0.0;
          entry.currentLift +=
            (entry.targetLift - entry.currentLift) * Math.min(1, dt * 10.5);
          entry.group.position.y = entry.baseY + entry.currentLift;

          const ringMat = entry.ringMesh.material as THREE.MeshBasicMaterial;
          const targetRingOp =
            entry.interactiveIndex !== null
              ? isSelected
                ? 1.0
                : isHovered
                  ? 0.9
                  : 0.45 + Math.sin(elapsed * 2.4 + entry.interactiveIndex) * 0.18
              : 0.0;
          ringMat.opacity += (targetRingOp - ringMat.opacity) * 0.12;
        });
      }

      // Animate floating 3D tobacco leaves across DoF depth layers
      const survivingLeaves: FloatingLeafInstance[] = [];
      for (const leaf of activeLeaves) {
        if (leaf.delay > 0) {
          leaf.delay -= dt;
          survivingLeaves.push(leaf);
          continue;
        }

        const lerpRate = leaf.retiring ? dt * 4.8 : dt * 3.1;
        leaf.currentScale +=
          (leaf.targetScale - leaf.currentScale) * Math.min(1, lerpRate);

        if (leaf.retiring && leaf.currentScale < 0.02) {
          leavesRoot.remove(leaf.mesh);
          continue;
        }

        leaf.mesh.scale.setScalar(Math.max(0.001, leaf.currentScale));

        const driftX =
          Math.sin(elapsed * leaf.orbitSpeed + leaf.floatPhase) *
            leaf.floatAmp +
          smoothParallaxX * (leaf.homePos.z * -0.08);
        const driftY =
          Math.cos(elapsed * (leaf.orbitSpeed * 0.85) + leaf.floatPhase) *
            (leaf.floatAmp * 1.15) +
          smoothParallaxY * (leaf.homePos.z * -0.06);
        const driftZ = Math.sin(elapsed * 0.35 + leaf.floatPhase) * 0.24;

        const targetX = leaf.retiring
          ? leaf.homePos.x * 1.45
          : leaf.homePos.x + driftX;
        const targetY = leaf.retiring
          ? leaf.homePos.y + 1.2
          : leaf.homePos.y + driftY;
        const targetZ = leaf.retiring
          ? leaf.homePos.z - 2.2
          : leaf.homePos.z + driftZ;

        leaf.mesh.position.x +=
          (targetX - leaf.mesh.position.x) * Math.min(1, dt * 2.8);
        leaf.mesh.position.y +=
          (targetY - leaf.mesh.position.y) * Math.min(1, dt * 2.8);
        leaf.mesh.position.z +=
          (targetZ - leaf.mesh.position.z) * Math.min(1, dt * 2.8);

        leaf.mesh.rotation.x =
          leaf.baseRot.x +
          Math.sin(elapsed * 0.55 + leaf.floatPhase) * 0.24 +
          elapsed * leaf.rotSpeed.x * 0.35;
        leaf.mesh.rotation.y =
          leaf.baseRot.y +
          Math.cos(elapsed * 0.48 + leaf.floatPhase) * 0.28 +
          elapsed * leaf.rotSpeed.y * 0.35;
        leaf.mesh.rotation.z =
          leaf.baseRot.z +
          Math.sin(elapsed * 0.42 + leaf.floatPhase * 1.3) * 0.18;

        survivingLeaves.push(leaf);
      }
      activeLeaves = survivingLeaves;

      motes.rotation.y = elapsed * 0.025;
      motes.position.y = Math.sin(elapsed * 0.4) * 0.25;

      const activeRig = getActiveRig();
      activeRig.root.getWorldPosition(packWorldPos);
      const distToPack = camera.position.distanceTo(packWorldPos) - 0.35;
      dofUniforms.uFocusDistance.value +=
        (distToPack - dofUniforms.uFocusDistance.value) * 0.1;

      renderer.setRenderTarget(renderTarget);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(postScene, postCamera);

      hotspotTick++;
      if (hotspotTick % 4 === 0 && activeRig.lidProgress > 0.65) {
        const nextSpots: HotspotScreenPos[] = [];
        const isDesktopHud = widthPx > 920;
        const minSafeY = isDesktopHud ? 142 : 24;
        const maxSafeY = heightPx - (isDesktopHud ? 96 : 22);
        for (const entry of activeRig.sticks) {
          if (entry.interactiveIndex === null) continue;
          const arch = TOBACCO_ARCHETYPES[entry.interactiveIndex];
          projVec.copy(entry.tipLocalPos);
          entry.group.localToWorld(projVec);
          projVec.project(camera);
          const rawX = (projVec.x * 0.5 + 0.5) * widthPx;
          const rawY = (-projVec.y * 0.5 + 0.5) * heightPx;
          const sx = Math.min(widthPx - 24, Math.max(24, rawX));
          const sy = Math.min(maxSafeY, Math.max(minSafeY, rawY));
          nextSpots.push({
            id: arch.id,
            code: arch.code,
            name: arch.name,
            x: sx,
            y: sy,
            visible:
              projVec.z < 1 &&
              rawX > -20 &&
              rawX < widthPx + 20 &&
              rawY > -40 &&
              rawY < heightPx + 20,
          });
        }
        nextSpots.sort((a, b) => a.code.localeCompare(b.code));
        setHotspots(nextSpots);
      }

      if (isIntersecting && !document.hidden) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isIntersecting && !document.hidden) {
        prevTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      isIntersecting = entry?.isIntersecting ?? true;
      if (isIntersecting) startLoop();
      else stopLoop();
    });
    io.observe(container);

    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisChange);

    startLoop();

    return () => {
      stopLoop();
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", onVisChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);

      classicRig.disposables.forEach((d) => d.dispose());
      slimRig.disposables.forEach((d) => d.dispose());
      leafAssetCache.forEach((bundle) => {
        bundle.geometry.dispose();
        bundle.material.map?.dispose();
        bundle.material.bumpMap?.dispose();
        bundle.material.dispose();
      });
      glowTex.dispose();
      backdropGlowMat.dispose();
      auraTex.dispose();
      auraMat.dispose();
      renderTarget.dispose();
      rtDepth.dispose();
      dofMaterial.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    onPackSwitchRef.current?.(packModel);
  }, [packModel]);

  useEffect(() => {
    if (!spawnFlavorLeavesRef.current) return;
    const matched = selectedId
      ? TOBACCO_ARCHETYPES.find((a) => a.id === selectedId) ?? null
      : null;
    spawnFlavorLeavesRef.current(matched);
  }, [selectedId]);

  if (!webglReady) {
    return (
      <div className="tobacco-stage__fallback">
        <img
          src={
            packModel === "royal-slim"
              ? "/assets/products/royal-slim.webp"
              : "/assets/products/royal-classic.webp"
          }
          alt={
            packModel === "royal-slim"
              ? "Royal Slim superslim pack"
              : "Royal Classic cigarette-format pack"
          }
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="tobacco-stage__canvas-wrap">
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D Royal Classic and Royal Slim packs with clickable cigarettes and floating tobacco leaves"
      />
      <div className="tobacco-stage__hotspots" aria-hidden="true">
        {hotspots.map((spot) => {
          if (!spot.visible) return null;
          const isActive = selectedId === spot.id;
          const isHover = hoveredId === spot.id;
          const shiftLeft =
            (isActive || isHover) && (spot.code === "05" || spot.code === "06");
          return (
            <button
              key={spot.id}
              type="button"
              tabIndex={-1}
              className={`tobacco-hotspot${isActive ? " is-active" : ""}${
                isHover ? " is-hovered" : ""
              }`}
              style={{
                transform: `translate3d(${spot.x.toFixed(1)}px, ${(
                  spot.y - 14
                ).toFixed(1)}px, 0) translate(${
                  shiftLeft ? "-84%" : "-50%"
                }, -100%)`,
              }}
              onClick={() => onSelectFlavor(isActive ? null : spot.id)}
            >
              <span className="tobacco-hotspot__code">{spot.code}</span>
              {(isActive || isHover) && (
                <span className="tobacco-hotspot__name">{spot.name}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
