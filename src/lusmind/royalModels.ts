import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const PI = Math.PI;
type Parent = T.Object3D;
type Mat = T.MeshStandardMaterial;
type Ctx = CanvasRenderingContext2D;
export type Stick = {
  part: T.Group;
  slot: number;
  lifted: number;
  base: T.Vector3;
};
export type Case = {
  root: T.Group;
  lid: T.Group;
  sticks: Stick[];
  slim: boolean;
};
function add<P extends Parent>(parent: Parent, child: P, x = 0, y = 0, z = 0) {
  parent.add(child);
  child.position.set(x, y, z);
  return child;
}
function mesh(
  p: Parent,
  g: T.BufferGeometry,
  m: Mat,
  x: number,
  y: number,
  z: number,
) {
  const item = add(p, new T.Mesh(g, m), x, y, z);
  item.castShadow = item.receiveShadow = true;
  return item;
}
function canvas(w: number, h: number) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el.getContext("2d", { willReadFrequently: true })!;
}
function tex(c: Ctx, color = true) {
  const t = new T.CanvasTexture(c.canvas);
  t.anisotropy = 8;
  if (color) t.colorSpace = T.SRGBColorSpace;
  return t;
}
function noise(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function text(
  c: Ctx,
  word: string,
  x: number,
  y: number,
  font: string,
  spacing = 0,
) {
  c.font = font;
  c.textAlign = "center";
  c.textBaseline = "middle";
  const letters = Array.from(word),
    widths = letters.map((l) => c.measureText(l).width);
  let left =
    x -
    (widths.reduce((a, b) => a + b, 0) + spacing * (letters.length - 1)) / 2;
  letters.forEach((l, i) => {
    c.fillText(l, left + widths[i] / 2, y);
    left += widths[i] + spacing;
  });
}
function line(c: Ctx, x: number, y: number, x1: number, y1: number, w: number) {
  c.beginPath();
  c.lineWidth = w;
  c.moveTo(x, y);
  c.lineTo(x1, y1);
  c.stroke();
}
function surface(
  color: string,
  metalness = 0,
  roughness = 0.52,
  options: T.MeshStandardMaterialParameters = {},
) {
  const m = new T.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    ...options,
  });
  // Broad falloff across the set, like the feathered edge of a stripbox.
  m.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 vStudio;\n" +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        "#include <project_vertex>\n vStudio=(modelMatrix*vec4(transformed,1.)).xyz;",
      );
    shader.fragmentShader =
      "varying vec3 vStudio;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      float sweep = vStudio.x + vStudio.z * .34 - vStudio.y * .42;
      float edge = exp(-pow(abs(sweep + 3.2)*.41,2.));
      float base = smoothstep(.08,3.25,vStudio.y);
      outgoingLight *= (.69+.28*base)*(.77+.62*edge);
      outgoingLight += vec3(.105,.084,.061)*edge*pow(abs(1.-abs(dot(normal,normalize(vViewPosition)))),3.);
      float streak = exp(-pow(abs(sweep - .54)*.88,2.));
      outgoingLight *= 1.0+.78*streak + .13*metalnessFactor;
      outgoingLight += (streak*.21+edge*.13+.06)*metalnessFactor*metalnessFactor*diffuseColor.rgb;
      #include <opaque_fragment>
    `,
      );
  };
  return m;
}
// R relief, G roughness, B foil. One mask keeps all three impressions in register.
function print(c: Ctx, mask: Ctx, grain: number) {
  const { width: w, height: h } = c.canvas,
    rand = noise(9231);
  const art = c.getImageData(0, 0, w, h),
    orm = mask.getImageData(0, 0, w, h);
  const a = art.data,
    m = orm.data;
  for (let i = 0; i < a.length; i += 4) {
    const k = m[i] / 255,
      fiber = rand() + rand() - 1,
      shade = fiber * grain;
    for (let j = 0; j < 3; j++) a[i + j] += shade * (k * 0.35 + 1);
    m[i] = 92 + fiber * 60 + k * 140;
    m[i + 1] = 178 - 115 * k + fiber * 27;
    m[i + 2] = k * 232;
    m[i + 3] = 255;
  }
  c.putImageData(art, 0, 0);
  mask.putImageData(orm, 0, 0);
  const map = tex(c),
    plate = tex(mask, false);
  return surface("#fff", 1, 1, {
    map,
    bumpMap: plate,
    bumpScale: 0.009,
    roughnessMap: plate,
    metalnessMap: plate,
  });
}
function insignia(c: Ctx, x: number, y: number, s: number) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  // Engraved fan built around three lancet leaves.
  for (let j = -2; j <= 2; j++) {
    c.save();
    c.rotate(j * 0.435);
    const l = 80 - 9 * Math.abs(j);
    c.beginPath();
    c.moveTo(0, -6);
    c.quadraticCurveTo(-18, -l * 0.58, 0, -l);
    c.quadraticCurveTo(18, -l * 0.58, 0, -6);
    c.closePath();
    c.lineWidth = 3;
    c.stroke();
    line(c, 0, -7, 0, -l + 9, 2);
    c.restore();
  }
  line(c, -29, 2, 29, 2, 3);
  line(c, -21, 9, 21, 9, 2.4);
  c.restore();
}
function casePrint(inside: boolean) {
  const w = 2048,
    h = 1056,
    c = canvas(w, h),
    mask = canvas(w, h);
  c.fillStyle = inside ? "#101014" : "#111116";
  c.fillRect(0, 0, w, h);
  // Blind-debossed guilloche border, faded inside the cartouche.
  c.save();
  c.translate(w / 2, h / 2);
  for (let i = 0; i < 72; i++) {
    c.strokeStyle = inside ? "rgba(112,94,64,.095)" : "rgba(150,118,77,.16)";
    c.beginPath();
    for (let a = 0; a <= 900; a++) {
      const t = (2 * PI * a) / 900,
        r = 0.92 + 0.078 * Math.cos(t * 23 + i * 0.087) + 0.001 * i;
      c.lineTo(Math.cos(t) * r * 752, Math.sin(t) * r * 365);
    }
    c.lineWidth = 1.35;
    c.stroke();
  }
  c.restore();
  const grad = c.createRadialGradient(1024, 528, 270, 1024, 528, 950);
  grad.addColorStop(0, "rgba(13,13,14,.65)");
  grad.addColorStop(1, "rgba(8,7,8,0)");
  c.fillStyle = grad;
  c.fillRect(0, 0, w, h);
  for (const p of [c, mask]) {
    p.strokeStyle = p.fillStyle = p === c ? "#ffda93" : "white";
    for (const [n, t] of [
      [27, 3.6],
      [37, 1.6],
      [58, 1.4],
    ]) {
      p.lineWidth = t;
      p.strokeRect(n, n, w - n * 2, h - n * 2);
    }
    for (const x of [0, w])
      for (const y of [0, h]) {
        p.save();
        p.translate(x, y);
        p.scale(x ? -1 : 1, y ? -1 : 1);
        for (let j = 0; j < 4; j++) {
          p.beginPath();
          p.arc(58, 58, 39 + j * 6, 0, PI / 2);
          p.stroke();
        }
        line(p, 76, 70, 120, 114, 2);
        line(p, 70, 76, 114, 120, 2);
        p.restore();
      }
    insignia(p, 1024, 334, 1.58);
    text(p, "LUSMIND", 1024, 536, 'italic 211px "Times New Roman",serif', 3);
    text(p, "ROYAL SLIM", 1024, 721, "500 45px Arial", 17);
    line(p, 568, 720, 755, 720, 2.5);
    line(p, 1293, 720, 1480, 720, 2.5);
  }
  const panel = print(c, mask, 15);
  panel.roughness = 0.91;
  return panel;
}
function classicPrint(top: boolean) {
  const w = 1024,
    h = top ? 395 : 1150,
    c = canvas(w, h),
    m = canvas(w, h);
  c.fillStyle = "#901328";
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate(0, top ? 0 : -395);
  c.strokeStyle = "rgba(67,0,10,.28)";
  for (let i = -1600; i < 1600; i += 15) {
    line(c, i, 0, i + 1440, 1580, 1.7);
    line(c, i + 1440, 0, i, 1580, 1.7);
  }
  c.beginPath();
  c.moveTo(80, 53);
  c.lineTo(944, 53);
  c.lineTo(512, 882);
  c.closePath();
  c.fillStyle = "#fff4d9";
  c.fill();
  c.restore();
  for (const p of [c, m]) {
    p.save();
    p.translate(0, top ? 0 : -395);
    p.strokeStyle = p.fillStyle = p === c ? "#ffdf98" : "white";
    line(p, 59, 40, 512, 912, 5);
    line(p, 965, 40, 512, 912, 5);
    line(p, 58, 41, 966, 41, 4);
    if (!top) {
      insignia(p, 512, 1115, 1.12);
      text(p, "LUSMIND", 512, 1237, 'bold 88px "Times New Roman",serif', 6);
      line(p, 448, 1321, 576, 1321, 3);
      text(p, "ROYAL CLASSIC", 512, 1405, "500 30px Arial", 7);
    }
    p.restore();
  }
  if (top) {
    c.fillStyle = "#920f23";
    c.save();
    c.translate(512, 175);
    c.scale(0.75, 1.1);
    text(c, "LUSMIND", 0, 0, "900 138px Arial", -4);
    c.restore();
  }
  return print(c, m, 16);
}
function cylinderPrint(slim: boolean, light = false) {
  const w = 384,
    h = 1536,
    c = canvas(w, h),
    m = canvas(w, h),
    rand = noise(355);
  c.fillStyle = slim ? (light ? "#613336" : "#1a191d") : "#fcf6e9";
  c.fillRect(0, 0, w, h);
  if (!slim) {
    c.fillStyle = "#bc7f42";
    c.fillRect(0, 0, w, 404);
    for (let i = 0; i < 3600; i++) {
      c.fillStyle =
        rand() > 0.48 ? "rgba(255,241,182,.56)" : "rgba(114,47,9,.27)";
      c.fillRect(rand() * w, rand() * 398, 1 + rand() * 5, 0.6 + rand() * 4);
    }
    const fade = c.createLinearGradient(0, 0, 0, 410);
    fade.addColorStop(0, "#32180000");
    fade.addColorStop(0.5, "#210e0308");
    fade.addColorStop(1, "#220a007f");
    c.fillStyle = fade;
    c.fillRect(0, 0, w, 404);
    c.fillStyle = "#a51925";
    c.fillRect(0, 403, w, 20);
    for (let j = 0; j < 2; j++) {
      c.strokeStyle = "#941224";
      line(c, 166, 316 + j * 23, 192, 333 + j * 23, 10);
      line(c, 192, 333 + j * 23, 218, 316 + j * 23, 10);
    }
    c.save();
    c.translate(w / 2, 615);
    c.rotate(-PI / 2);
    c.fillStyle = "#70151c";
    text(c, "LUSMIND", 0, 0, "bold 58px Arial", 2);
    c.restore();
  } else {
    // Gold silhouette of the LM mark in public/favicon.png (64 × 64).
    // Keep the short inner stem and the extended foot of the L.
    const lm = new Path2D(
      "M9 12.5 A3.5 3.5 0 0 1 16 12.5 V44 Q16 48 20 48 H38 " +
      "A4 4 0 0 1 38 56 H14 Q9 56 9 51 Z " +
      "M25 39.5 V13 Q25 8.7 29.4 8.7 Q33 8.7 34.2 12 L40 28.4 " +
      "L45.8 12 Q47 8.7 50.6 8.7 Q55 8.7 55 13 V53 " +
      "A3 3 0 0 1 49 53 V21.5 L43.3 35.6 Q42.5 38 40 38 " +
      "Q37.5 38 36.7 35.6 L31 21.5 V39.5 A3 3 0 0 1 25 39.5 Z",
    );
    for (const p of [c, m]) {
      p.save();
      // Read upright on the horizontal sticks, just clear of the filter rings.
      p.translate(w / 2, 57);
      p.rotate(-PI / 2);
      p.scale(1.44, 1.93);
      p.translate(-32, -32);
      p.fillStyle = p === m ? "white" : "#ffda9a";
      p.fill(lm);
      p.restore();
    }
  }
  const mat = print(c, m, slim ? 13 : 19);
  if (slim) {
    mat.metalnessMap = null;
    mat.metalness = 0.51;
    mat.roughness = 0.57;
  }
  return mat;
}
// Consolidate stationary panels per finish. Each stick remains separately pickable.
function batch(p: T.Group) {
  const groups = new Map<Mat, T.Mesh[]>();
  p.children.forEach((q) => {
    if (q instanceof T.Mesh)
      groups.set(q.material, [...(groups.get(q.material) || []), q]);
  });
  groups.forEach((items, m) => {
    if (items.length < 2) return;
    const geos = items.map((q) => {
      q.updateMatrix();
      const g = q.geometry.index
        ? q.geometry.toNonIndexed()
        : q.geometry.clone();
      return g.applyMatrix4(q.matrix);
    });
    const g = mergeGeometries(geos);
    geos.forEach((o) => o.dispose());
    if (!g) return;
    items.forEach((o) => {
      p.remove(o);
      o.geometry.dispose();
    });
    mesh(p, g, m, 0, 0, 0);
  });
}
export function buildCase(slim: boolean): Case {
  const root = new T.Group(),
    sticks: Stick[] = [];
  const body = add(root, new T.Group()),
    lid = add(root, new T.Group());
  const gold = surface("#eabc78", 0.93, 0.265),
    black = surface("#1a191b", 0.12, 0.47),
    velvet = surface("#161314", 0.02, 0.84),
    paper = surface("#fff3da", 0, 0.58),
    red = surface("#7f1422", 0.06, 0.41),
    liner = surface("#d7c7ab", 0.46, 0.46),
    dark = surface("#090809", 0.15, 0.36);
  function box(
    p: Parent,
    m: Mat,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    r = 0.025,
  ) {
    return mesh(p, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
  }
  function panel(
    p: Parent,
    m: Mat,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    angle = 0,
  ) {
    const q = mesh(p, new T.PlaneGeometry(w, h), m, x, y, z);
    q.castShadow = false;
    q.rotation.x = angle;
    return q;
  }
  const stickM = cylinderPrint(slim);
  function filterEnd() {
    const c = canvas(128, 128),
      rand = noise(41);
    c.fillStyle = "#efe5d3";
    c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 3800; i++) {
      c.fillStyle = rand() > 0.5 ? "#916b523f" : "#fffaf4ab";
      c.fillRect(rand() * 128, rand() * 128, 1, rand() * 5);
    }
    const g = c.createRadialGradient(64, 64, 34, 64, 64, 64);
    g.addColorStop(0, "#61432900");
    g.addColorStop(1, "#3b200eca");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
    return surface("#fdf8ee", 0, 0.89, { map: tex(c) });
  }
  const endpaper = slim ? null : filterEnd();
  const templates = new Map<Mat, T.Group>();
  function stick(x: number, y: number, z: number, slot: number, finish: Mat) {
    const r = slim ? 0.282 : 0.384,
      l = slim ? 11.89 : 8.42;
    let g = templates.get(finish);
    if (!g) {
      g = new T.Group();
      const tube = (
        m: Mat,
        rad: number,
        a: number,
        b: number,
        open = false,
      ) => {
        const q = mesh(
          g!,
          new T.CylinderGeometry(rad, rad, b - a, 48, 1, open),
          m,
          0,
          (a + b - l) / 2,
          0,
        );
        q.rotation.y = PI;
        return q;
      };
      const rim = (m: Mat, level: number, rad: number, wire: number) => {
        mesh(
          g!,
          new T.TorusGeometry(rad, wire, 8, 48),
          m,
          0,
          level - l / 2,
          0,
        ).rotation.x = PI / 2;
      };
      if (slim) {
        tube(finish, r, 0.022, 9.46);
        tube(dark, r * 0.974, 9.46, 9.62);
        tube(gold, r, 9.62, l - 0.026, true);
        rim(gold, l - 0.025, r - 0.024, 0.024);
        tube(dark, r - 0.02, l - 0.089, l - 0.064);
        tube(velvet, r * 0.7, l - 0.06, l - 0.052);
        for (const a of [9.43, 9.55, 9.65]) rim(gold, a, r - 0.009, 0.014);
        rim(finish, 0.024, r - 0.022, 0.022);
        tube(dark, r * 0.89, 0, 0.023);
      } else {
        tube(finish, r, 0.016, l - 0.019, true);
        rim(paper, l - 0.02, r - 0.018, 0.018);
        tube(endpaper!, r - 0.029, l - 0.055, l - 0.027);
        rim(gold, l - 2.34, r - 0.004, 0.009);
        tube(dark, r - 0.028, 0.02, 0.04);
        rim(paper, 0.018, r - 0.018, 0.018);
      }
      batch(g);
      templates.set(finish, g);
    }
    const part = add(root, g.clone(), x, y, z);
    if (!slim) part.rotation.y = 0.08 + 0.2 * Math.sin(x * 9 + z);
    if (slim) part.rotation.set(0, -0.98, -PI / 2, "ZXY");
    part.traverse((o) => (o.userData.slot = slot));
    sticks.push({ part, slot, base: part.position.clone(), lifted: 0 });
  }
  if (slim) {
    // x = entire long hinge. Both tray and lid share the same rear arris at z = -3.29.
    const W = 12.56,
      D = 6.58;
    lid.position.set(0, 0.89, -D / 2);
    box(body, black, W, 0.19, D, 0, 0.095, 0, 0.055);
    box(body, velvet, 12.31, 0.1, 6.34, 0, 0.233, 0);
    for (const sign of [-1, 1]) {
      box(body, black, W, 0.69, 0.135, 0, 0.53, sign * 3.22);
      box(body, black, 0.15, 0.69, 6.32, sign * 6.205, 0.53, 0);
      box(body, gold, W - 0.04, 0.033, 0.14, 0, 0.864, sign * 3.22, 0.012);
      box(body, gold, 0.14, 0.033, 6.33, sign * 6.205, 0.864, 0, 0.012);
      box(body, gold, W - 0.09, 0.016, 0.012, 0, 0.153, sign * 3.291, 0.004);
      box(body, black, 0.118, 0.515, 6.28, sign * 6.057, 0.53, 0);
      box(body, black, 12.1, 0.54, 0.14, 0, 0.535, sign * 3.072);
    }
    for (let k = 0; k < 10; k++) {
      const z = (k - 4.5) * 0.6;
      stick(0, 0.57, z, [0, 1, 2, 3, 4, 5, 0, 1, 2, 3][k], stickM);
      if (k !== 9)
        box(body, velvet, 11.99, 0.21, 0.045, 0, 0.374, z + 0.3, 0.019);
    }
    box(body, gold, 1.45, 0.144, 0.04, 0, 0.799, 3.294, 0.018);
    box(lid, black, W, 0.194, D, 0, 0.136, D / 2, 0.055);
    box(lid, gold, W - 0.025, 0.036, D - 0.025, 0, 0.035, D / 2, 0.014);
    box(lid, velvet, W - 0.15, 0.039, D - 0.15, 0, 0.008, D / 2, 0.018);
    panel(lid, casePrint(true), W - 0.2, D - 0.2, 0, -0.014, D / 2, PI / 2);
    panel(lid, casePrint(false), W - 0.1, D - 0.1, 0, 0.236, D / 2, -PI / 2);
    for (const x of [-4.8, 4.8]) {
      mesh(
        body,
        new T.CylinderGeometry(0.057, 0.057, 1.42, 32),
        gold,
        x,
        0.89,
        -3.29,
      ).rotation.z = PI / 2;
    }
  } else {
    // Folded king-size carton, open bottom of cap clears the paper collar.
    const W = 5.84,
      D = 2.52,
      H = 6.33;
    lid.position.set(0, H, -D / 2);
    box(body, red, W, 0.1, D, 0, 0.05, 0);
    box(body, red, W, H - 0.055, 0.087, 0, H / 2, 1.216, 0.04);
    box(body, red, W, H - 0.055, 0.087, 0, H / 2, -1.216, 0.04);
    panel(body, classicPrint(false), W - 0.072, H - 0.094, 0, H / 2, 1.262);
    for (const s of [-1, 1]) {
      box(body, red, 0.095, H - 0.055, 2.39, s * 2.87, H / 2, 0);
      box(body, liner, 0.055, 1.06, 2.29, s * 2.793, 6.6, 0);
      box(body, gold, 0.017, H - 0.4, 0.026, s * 2.919, H / 2, 0.922, 0.007);
      box(body, red, 0.029, H - 0.1, 0.25, s * 2.913, H / 2, -1.03, 0.011);
      box(body, paper, 0.34, 0.93, 0.069, s * 2.607, 6.715, 1.135);
    }
    box(body, paper, 5.54, 0.48, 0.07, 0, 6.414, 1.135);
    box(body, liner, 5.54, 0.9, 0.055, 0, 6.7, -1.143);
    box(body, gold, 5.52, 0.03, 0.018, 0, 6.625, 1.173, 0.006);
    box(lid, red, W, 2.17, 0.084, 0, 1.106, D - 0.042);
    panel(lid, classicPrint(true), W - 0.074, 2.1, 0, 1.106, D + 0.003);
    box(lid, red, W, 2.17, 0.084, 0, 1.106, 0.042);
    box(lid, red, W, 0.101, D, 0, 2.227, 1.26, 0.038);
    box(lid, paper, W - 0.19, 0.044, D - 0.2, 0, 2.158, 1.26);
    box(lid, paper, W - 0.19, 2.13, 0.023, 0, 1.115, D - 0.1);
    box(lid, paper, W - 0.19, 2.13, 0.023, 0, 1.115, 0.1);
    for (const s of [-1, 1])
      box(lid, red, 0.093, 2.17, 2.391, s * 2.871, 1.106, 1.26);
    for (let j = 0; j < 3; j++) {
      const n = j === 1 ? 6 : 7;
      for (let i = 0; i < n; i++)
        stick(
          (i - (n - 1) / 2) * 0.786,
          4.332 + Math.sin(i * 12.3 + j * 24.6) * 0.014,
          (j - 1) * 0.699,
          i % 6,
          stickM,
        );
    }
  }
  batch(body);
  batch(lid);
  return { root, lid, sticks, slim };
}

// Four seamless diffusion panels with dark flags in between. Linear HDR radiance.
export function lightRoom(renderer: T.WebGLRenderer) {
  const env = new T.Scene();
  env.background = new T.Color(0.098, 0.094, 0.1);
  for (const [x, y, z, w, h, power, tint] of [
    [-5, 3, 3, 2.6, 8, 3.9, 0xffeddb],
    [5, 1, 1, 1.05, 8, 2.1, 0xe1ecff],
    [0, 6, -1, 8, 1.8, 1.55, 0xffeddb],
    [2, 2, -5, 5, 1.7, 3.5, 0xffe5bb],
    [-0.8, 1, 6, 1, 6, 1.7, 0xffebd1],
    [4, 1, 5, 0.4, 7, 4.7, 0xfff3de],
  ]) {
    const p = add(
      env,
      new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({
          color: new T.Color(tint).multiplyScalar(power),
        }),
      ),
      x,
      y,
      z,
    );
    p.lookAt(0, 0, 0);
  }
  const pm = new T.PMREMGenerator(renderer),
    target = pm.fromScene(env, 0.025, 0.1, 30);
  pm.dispose();
  disposeTree(env);
  return target;
}
export function disposeTree(p: Parent) {
  const assets = new Set<T.BufferGeometry | T.Material | T.Texture>();
  p.traverse((q) => {
    if (q instanceof T.Mesh) {
      assets.add(q.geometry);
      for (const m of [q.material].flat()) {
        assets.add(m);
        for (const t of Object.values(m))
          if (t instanceof T.Texture) assets.add(t);
      }
    }
  });
  assets.forEach((a) => a.dispose());
}
