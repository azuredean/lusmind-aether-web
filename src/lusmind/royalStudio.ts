import * as T from "three";
import {
  buildCase,
  lightRoom,
  disposeTree,
  type Case,
  type Stick,
} from "./royalModels";
import { createBotanicalLeafGeometry, createTobaccoLeafTextures } from "./leaf";
import { TOBACCO_ARCHETYPES as origins } from "./tobaccoFlavorsData";

const clamp = T.MathUtils.clamp;
function ground() {
  // Contact occlusion and penumbra widen with distance from the base edges.
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uYaw: { value: 0 }, uSlim: { value: 0 }, uOpen: { value: 1 } },
    vertexShader: `varying vec2 vGround;
    void main(){vGround=position.xy*vec2(1.,-1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vGround;uniform float uYaw,uSlim,uOpen;
    float sdf(vec2 x,vec2 b){
      vec2 d=abs(x)-b;return length(max(d,vec2(0.)))+min(max(d.x,d.y),0.);
    }
    void main(){
      float s=sin(uYaw),c=cos(uYaw);mat2 inv=mat2(c,s,-s,c);
      vec2 ext=mix(vec2(2.92,1.26),vec2(6.28,3.29),uSlim);
      vec2 p=inv*vGround;
      float dist=max(0.,sdf(p,ext));
      float soft=0.;
      for(int i=1;i<=8;i++){
        float t=float(i)*.125;
        vec2 path=t*vec2(4.,-2.)*mix(1.,.32+uOpen*.4,uSlim);
        float blur=.24+2.*t;
        soft+=.080*(1.-smoothstep(-blur,blur,sdf(p-inv*path,ext)));
      }
      float occ=.65*exp(-dist*7.5)+.32*exp(-dist*2.3);
      // Mirror rays meet the front and side faces, fading with height on satin stone.
      vec2 dir=inv*vec2(0.,-1.);
      vec2 t0=(-ext-p)/(dir+vec2(.0001));
      vec2 t1=(ext-p)/(dir+vec2(.0001));
      float hit=max(min(t0.x,t1.x),min(t0.y,t1.y));
      float end=min(max(t0.x,t1.x),max(t0.y,t1.y));
      float mirror=smoothstep(0.,.48,end-hit)*step(.0,hit)*exp(-hit*1.5);
      float alpha=clamp(occ+soft+mirror*.23,0.,.97);
      gl_FragColor=vec4(.012,.007,.008,alpha);
    }`,
  });
  const plane = new T.Mesh(new T.PlaneGeometry(48, 48), material);
  plane.position.y = -0.004;
  plane.rotation.x = -Math.PI / 2;
  return plane;
}
type Options = {
  slim: boolean;
  open: boolean;
  index: number;
  zoom: boolean;
  reset: number;
};
export function studio(
  canvas: HTMLCanvasElement,
  initial: Options,
  choose: (i: number) => void,
  openCase: () => void,
) {
  const r = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 0.93;
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  const world = new T.Scene(),
    camera = new T.PerspectiveCamera(27, 1, 0.3, 135);
  const env = lightRoom(r);
  world.environment = env.texture;
  world.environmentIntensity = 0.76;
  const key = new T.DirectionalLight(0xffefde, 1.62);
  key.position.set(-8, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  Object.assign(key.shadow.camera, {
    left: -10,
    right: 10,
    top: 13,
    bottom: -7,
    near: 0.2,
    far: 36,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.011;
  key.shadow.bias = -0.00014;
  key.shadow.radius = 4;
  const kicker = new T.DirectionalLight(0xffdeb5, 1.37);
  kicker.position.set(5, 7, -7);
  world.add(key, kicker, new T.HemisphereLight(0xfff4ed, 0xd6bcb1, 0.19));
  const floor = ground();
  world.add(floor);
  function penumbra(slim: boolean, yaw: number, opening: number) {
    const { uYaw, uSlim, uOpen } = floor.material.uniforms;
    uYaw.value = yaw;
    uSlim.value = +slim;
    uOpen.value = opening;
  }
  const cache = new Map<boolean, Case>();
  function rig(slim: boolean) {
    if (!cache.has(slim)) {
      const q = buildCase(slim);
      world.add(q.root);
      cache.set(slim, q);
    }
    return cache.get(slim)!;
  }
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  let opts = initial,
    item = rig(opts.slim),
    width = 0,
    height = 0,
    frame = 0,
    then = 0,
    visible = true,
    dead = false;
  let rotation = 0,
    pitch = 0,
    wantAngle = 0,
    wantPitch = 0,
    opened = mq.matches ? +opts.open : 0;
  let zoom = 0,
    raised = 0,
    focus: Stick | undefined,
    hover: Stick | undefined,
    preferred: Stick | undefined;
  const leaves = new Map<number, T.Mesh>(),
    plant = new T.Group();
  world.add(plant);
  function showLeaf(index: number) {
    plant.children.forEach((q) => (q.visible = false));
    if (index < 0) return;
    let leaf = leaves.get(index);
    if (!leaf) {
      const spec = origins[index].leafVisual;
      leaf = new T.Mesh(
        createBotanicalLeafGeometry(spec),
        new T.MeshStandardMaterial({
          ...createTobaccoLeafTextures(spec),
          side: T.DoubleSide,
          bumpScale: 0.044,
          roughness: 0.69,
        }),
      );
      leaves.set(index, leaf);
      plant.add(leaf);
    }
    leaf.visible = true;
  }
  showLeaf(initial.index);
  function update(next: Options) {
    const change = next.slim !== opts.slim;
    if (change) {
      item.root.visible = false;
      item = rig(next.slim);
      item.root.visible = true;
      item.sticks.forEach((s) => (s.lifted = 0));
      opened = raised = 0;
      hover = focus = preferred = undefined;
    }
    if (change || next.reset !== opts.reset) {
      wantAngle = wantPitch = 0;
      if (change) rotation = pitch = 0;
    }
    if (next.index !== opts.index || change) {
      if (preferred?.slot !== next.index) preferred = undefined;
      showLeaf(next.index);
    }
    opts = next;
    wake();
  }
  let pixelRatio = 1;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    pixelRatio = Math.min(
      Math.max(1.5, devicePixelRatio),
      2,
      Math.sqrt(4100000 / (width * height)),
    );
    r.setPixelRatio(pixelRatio);
    r.setSize(width, height, false);
    wake();
  }
  function draw(now: number) {
    frame = 0;
    if (dead || !width || !height || !visible || document.hidden) return;
    const dt = now - then > 240 ? 0.025 : Math.min(0.09, (now - then) * 0.001);
    then = now;
    let more = false;
    function slide(v: number, to: number, speed = 8) {
      if (mq.matches || Math.abs(to - v) < 0.0007) return to;
      more = true;
      return T.MathUtils.lerp(v, to, 1 - Math.exp(-dt * speed));
    }
    const slim = item.slim,
      small = width < 820,
      active = opts.index >= 0;
    rotation = slide(rotation, wantAngle, 13);
    pitch = slide(pitch, wantPitch, 13);
    zoom = slide(zoom, +opts.zoom);
    raised = slide(raised, +active, 6);
    const retracting = item.sticks.some((s) => s.lifted > 0.005);
    opened = slide(
      opened,
      opts.open ? 1 : retracting && !mq.matches ? opened : 0,
      5,
    );
    const aperture = T.MathUtils.smoothstep(opened, 0, 1);
    item.lid.rotation.x = -(slim ? 1.967 : 1.82) * aperture;
    item.root.rotation.y = (slim ? -0.322 : -0.455) + rotation;
    penumbra(slim, item.root.rotation.y, aperture);
    const desired =
      preferred ??
      item.sticks
        .slice()
        .reverse()
        .find((s) => s.slot === opts.index);
    focus = opts.open && aperture > 0.94 ? desired : undefined;
    for (const s of item.sticks) {
      const end =
        s === focus
          ? 1
          : opts.open && aperture > 0.94 && s === hover
            ? 0.115
            : 0;
      s.lifted = slide(s.lifted, end, 8);
      s.part.position.copy(s.base);
      s.part.position.y += s.lifted * (slim ? 2.02 : 2.28);
      if (slim) s.part.rotation.z = -Math.PI / 2 + 0.075 * s.lifted;
    }
    // Fit the stage independently from the editorial column and the origin selector.
    const boxW = small ? width * 0.96 : width * 0.595;
    const boxH = small
      ? height * (slim ? 0.317 : 0.384)
      : height * (slim ? 0.52 : 0.608);
    const offsetX = small ? 0.5 : 0.65,
      offsetY = small ? (slim ? 0.548 : 0.532) : slim ? 0.466 : 0.445;
    const angle =
      (slim ? 0.82 - 0.184 * aperture : 0.327 + raised * 0.052) + pitch;
    const targetY = slim
      ? 0.56 + aperture * 1.78 + raised * 0.2
      : 4.36 + raised * 1.05;
    const spanX = slim ? 16.6 : 9.7,
      spanY = slim
        ? 8.4 + aperture * 2.18 + Math.abs(Math.sin(rotation)) * 2.15
        : 10.78 + raised * 2.07;
    const size =
      (Math.max(spanX / boxW, spanY / boxH) * height) /
      (1 + zoom * (small ? 0.14 : 0.24));
    const d = size / (2 * Math.tan((camera.fov * Math.PI) / 360));
    const z = slim ? -1.25 * aperture * Math.cos(rotation) : 0;
    camera.position.set(
      0,
      targetY + d * Math.sin(angle),
      z + d * Math.cos(angle),
    );
    camera.lookAt(0, targetY, z);
    camera.setViewOffset(
      width,
      height,
      (0.5 - offsetX) * width,
      (0.5 - offsetY) * height,
      width,
      height,
    );
    if (active) {
      plant.position.set(
        slim ? -6.12 : 4.18,
        slim ? 4.6 : 3.5,
        slim ? 0.67 : 0.64,
      );
      plant.rotation.set(-0.28, 0.12, slim ? 0.74 : -0.65);
      plant.scale.setScalar((slim ? 0.93 : 1.02) * raised);
    }
    plant.visible = active;
    const ratio = more
      ? Math.min(pixelRatio, 1.18, Math.sqrt(1850000 / (width * height)))
      : pixelRatio;
    if (r.getPixelRatio() !== ratio) r.setPixelRatio(ratio);
    r.render(world, camera);
    if (more) wake();
  }
  function wake() {
    if (!dead && !frame && visible && !document.hidden) {
      frame = requestAnimationFrame(draw);
    }
  }
  const ray = new T.Raycaster(),
    point = new T.Vector2();
  function hit(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    point.set(
      (2 * (e.clientX - rect.left)) / width - 1,
      1 - (2 * (e.clientY - rect.top)) / height,
    );
    ray.setFromCamera(point, camera);
    const match = ray.intersectObjects(item.root.children, true)[0]?.object;
    return {
      stick: match && item.sticks.find((s) => s.part === match.parent),
      match,
    };
  }
  let press:
      { x: number; y: number; a: number; b: number; id: number } | undefined,
    drag = false;
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = false;
    press = {
      x: e.clientX,
      y: e.clientY,
      a: wantAngle,
      b: wantPitch,
      id: e.pointerId,
    };
  }
  function move(e: PointerEvent) {
    if (!e.isPrimary) return;
    if (press) {
      const dx = e.clientX - press.x,
        dy = e.clientY - press.y;
      if (Math.hypot(dx, dy) > 5) drag = true;
      if (drag) {
        wantAngle = press.a + dx * (width < 820 ? 0.012 : 0.0075);
        wantPitch = clamp(
          press.b + dy * 0.005,
          item.slim ? -0.36 : -0.23,
          item.slim ? 0.54 : 0.75,
        );
        hover = undefined;
        canvas.style.cursor = "grabbing";
        wake();
      }
    } else if (e.pointerType !== "touch") {
      const { stick, match } = hit(e);
      canvas.style.cursor = stick || (!opts.open && match) ? "pointer" : "grab";
      if (hover !== stick) {
        hover = stick;
        wake();
      }
    }
  }
  function up(e: PointerEvent) {
    if (press?.id !== e.pointerId) return;
    press = undefined;
    canvas.style.cursor = "grab";
    if (drag) return;
    const { stick, match } = hit(e);
    if (!opts.open && match) {
      openCase();
      return;
    }
    if (stick && opts.open) {
      preferred = stick;
      choose(stick === focus ? -1 : stick.slot);
      wake();
    }
  }
  function cancel() {
    press = undefined;
    leave();
  }
  function leave() {
    hover = undefined;
    wake();
  }
  function visibility() {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else wake();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  io.observe(canvas);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  canvas.addEventListener("pointerleave", leave);
  document.addEventListener("visibilitychange", visibility);
  resize();
  return {
    update,
    dispose() {
      dead = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", cancel);
      canvas.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
      disposeTree(world);
      env.dispose();
      key.shadow.dispose();
      r.dispose();
    },
  };
}
