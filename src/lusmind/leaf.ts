import * as THREE from "three";
import type { TobaccoLeafVisualSpec } from "./tobaccoFlavorsData";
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

      const halfW =
        maxHalfWidth * Math.max(0.015, profile + marginWave * profile);
      const x = signedU * halfW;
      const y = (v - 0.5) * length;

      const archZ =
        -Math.pow(v - 0.34, 2) * spec.archAmount * 1.9 -
        Math.pow(Math.max(0, v - 0.68), 2.1) * spec.archAmount * 1.35;

      const cupZ = Math.pow(absU, 1.65) * spec.curlAmount * 0.72 * profile;
      const midribRidge =
        Math.exp(-absU * absU * 95.0) * 0.055 * (1.0 - v * 0.72);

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
  const size = 320;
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
          ? Math.exp(
              -Math.pow(distToVein / Math.max(0.018, secVeinThickness), 2.0),
            ) *
            (1.0 - Math.pow(absU, 3.0))
          : 0.0;

      const netA = Math.abs(
        Math.sin((u * 34.0 + v * 28.0 + n2 * 2.2) * Math.PI),
      );
      const netB = Math.abs(
        Math.sin((u * 31.0 - v * 25.0 + n1 * 2.5) * Math.PI),
      );
      const tertVeinMask =
        v > 0.08
          ? Math.pow(Math.max(0, 1.0 - Math.min(netA, netB) * 3.2), 2.0) * 0.28
          : 0.0;

      const totalVein = Math.min(
        1.0,
        midribMask * 0.95 + secVeinMask * 0.7 + tertVeinMask,
      );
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
export { createTobaccoLeafTextures, createBotanicalLeafGeometry };
