"use client";
/* eslint-disable react-hooks/immutability -- react-three-fiber mutates three.js objects (camera, uniforms, transforms) inside useFrame by design; this is the documented R3F pattern and does not affect React state. */

/**
 * The Tower Hill "observatory": the crescent from the THE monogram rendered as a lit
 * orbit, with one object for each subject travelling around it.
 *   Biology → DNA helix   Chemistry → benzene ring   Physics → atom
 *   Mathematics → icosahedron   Psychology → neural cluster
 * Pointer moves the camera, scroll pulls it back, clicking an object opens that subject.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

export type Tier = "lite" | "full";
export type SubjectId = "biology" | "chemistry" | "physics" | "mathematics" | "psychology";

const NAVY = "#1e3f86";
const CHALK = "#e8eef8";
const ORANGE = "#f26a1b";

/* ---------- shared materials ---------- */
function useMaterials(tier: Tier) {
  return useMemo(() => {
    const navy =
      tier === "full"
        ? new THREE.MeshPhysicalMaterial({ color: NAVY, metalness: 0.35, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 })
        : new THREE.MeshStandardMaterial({ color: NAVY, metalness: 0.35, roughness: 0.35 });
    const chalk = new THREE.MeshStandardMaterial({ color: CHALK, metalness: 0.1, roughness: 0.35 });
    const ember = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: ORANGE, emissiveIntensity: 1.4, toneMapped: false });
    const glow = new THREE.MeshStandardMaterial({ color: "#ffb27a", emissive: "#ff8a3c", emissiveIntensity: 2.2, toneMapped: false });
    const wire = new THREE.MeshBasicMaterial({ color: "#9fb4dc", wireframe: true, transparent: true, opacity: 0.55 });
    const line = new THREE.LineBasicMaterial({ color: "#7d97cf", transparent: true, opacity: 0.6 });
    return { navy, chalk, ember, glow, wire, line };
  }, [tier]);
}
type Mats = ReturnType<typeof useMaterials>;

/** Cylinder between two points. */
function Bond({ a, b, r = 0.022, material }: { a: THREE.Vector3; b: THREE.Vector3; r?: number; material: THREE.Material }) {
  const { pos, quat, len } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return { pos: new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5), quat, len };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat} material={material}>
      <cylinderGeometry args={[r, r, len, 8]} />
    </mesh>
  );
}

/* ---------- subject objects ---------- */
function DNA({ m }: { m: Mats }) {
  const ref = useRef<THREE.Group>(null);
  const pts = useMemo(() => {
    const n = 18;
    return Array.from({ length: n }, (_, i) => {
      const t = (i / n) * Math.PI * 3.2;
      const y = (i / (n - 1) - 0.5) * 2.1;
      return [new THREE.Vector3(Math.cos(t) * 0.38, y, Math.sin(t) * 0.38), new THREE.Vector3(-Math.cos(t) * 0.38, y, -Math.sin(t) * 0.38)] as const;
    });
  }, []);
  useFrame((_, d) => ref.current && (ref.current.rotation.y += d * 0.6));
  return (
    <group ref={ref} rotation={[0, 0, 0.35]}>
      {pts.map(([a, b], i) => (
        <group key={i}>
          <mesh position={a} material={m.chalk}><sphereGeometry args={[0.065, 16, 16]} /></mesh>
          <mesh position={b} material={i % 3 === 0 ? m.ember : m.navy}><sphereGeometry args={[0.065, 16, 16]} /></mesh>
          {i % 2 === 0 && <Bond a={a} b={b} r={0.015} material={m.wire} />}
        </group>
      ))}
    </group>
  );
}

function Benzene({ m }: { m: Mats }) {
  const ref = useRef<THREE.Group>(null);
  const atoms = useMemo(() => Array.from({ length: 6 }, (_, i) => new THREE.Vector3(Math.cos((i / 6) * Math.PI * 2) * 0.52, Math.sin((i / 6) * Math.PI * 2) * 0.52, 0)), []);
  const hs = useMemo(() => atoms.map((a) => a.clone().multiplyScalar(1.75)), [atoms]);
  useFrame((_, d) => {
    if (!ref.current) return;
    ref.current.rotation.z += d * 0.25;
    ref.current.rotation.x += d * 0.15;
  });
  return (
    <group ref={ref}>
      {atoms.map((a, i) => (
        <group key={i}>
          <mesh position={a} material={m.navy}><sphereGeometry args={[0.12, 24, 24]} /></mesh>
          <mesh position={hs[i]} material={m.chalk}><sphereGeometry args={[0.07, 16, 16]} /></mesh>
          <Bond a={a} b={atoms[(i + 1) % 6]} r={0.03} material={i % 2 ? m.chalk : m.ember} />
          <Bond a={a} b={hs[i]} r={0.02} material={m.chalk} />
        </group>
      ))}
    </group>
  );
}

function Atom({ m }: { m: Mats }) {
  const e = useRef<THREE.Group>(null);
  const tilts = [
    [0, 0, 0],
    [Math.PI / 3, 0, 0.4],
    [-Math.PI / 3, 0, -0.4],
  ] as const;
  useFrame(({ clock }) => {
    if (!e.current) return;
    e.current.children.forEach((c, i) => {
      const t = clock.elapsedTime * (1.6 + i * 0.35) + i * 2;
      const electron = c.children[1];
      electron.position.set(Math.cos(t) * 0.72, Math.sin(t) * 0.72, 0);
    });
  });
  return (
    <group>
      <mesh material={m.ember}><icosahedronGeometry args={[0.2, 2]} /></mesh>
      <group ref={e}>
        {tilts.map((r, i) => (
          <group key={i} rotation={r as unknown as THREE.Euler}>
            <mesh material={m.wire}><torusGeometry args={[0.72, 0.008, 8, 96]} /></mesh>
            <mesh material={m.chalk}><sphereGeometry args={[0.06, 16, 16]} /></mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function Polyhedron({ m }: { m: Mats }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (!ref.current) return;
    ref.current.rotation.y += d * 0.35;
    ref.current.rotation.x += d * 0.2;
  });
  return (
    <group ref={ref}>
      <mesh material={m.wire}><icosahedronGeometry args={[0.62, 0]} /></mesh>
      <mesh material={m.navy} scale={0.42}><octahedronGeometry args={[1, 0]} /></mesh>
    </group>
  );
}

function Neural({ m }: { m: Mats }) {
  const ref = useRef<THREE.Group>(null);
  const { nodes, geo } = useMemo(() => {
    const n = 18;
    const nodes = Array.from({ length: n }, (_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(0.58);
    });
    const seg: number[] = [];
    nodes.forEach((a, i) => nodes.forEach((b, j) => j > i && a.distanceTo(b) < 0.55 && seg.push(a.x, a.y, a.z, b.x, b.y, b.z)));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { nodes, geo };
  }, []);
  useFrame(({ clock }, d) => {
    if (!ref.current) return;
    ref.current.rotation.y += d * 0.3;
    const s = 1 + Math.sin(clock.elapsedTime * 2.2) * 0.04;
    ref.current.scale.setScalar(s);
  });
  return (
    <group ref={ref}>
      <lineSegments geometry={geo} material={m.line} />
      {nodes.map((p, i) => (
        <mesh key={i} position={p} material={i % 5 === 0 ? m.glow : m.chalk}>
          <sphereGeometry args={[i % 5 === 0 ? 0.07 : 0.045, 12, 12]} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- orbit ---------- */
const SATELLITES: { id: SubjectId; label: string; angle: number; C: (p: { m: Mats }) => React.ReactElement }[] = [
  { id: "physics", label: "Physics", angle: 100, C: Atom },
  { id: "biology", label: "Biology", angle: 165, C: DNA },
  { id: "chemistry", label: "Chemistry", angle: 228, C: Benzene },
  { id: "mathematics", label: "Mathematics", angle: 292, C: Polyhedron },
  { id: "psychology", label: "Psychology", angle: 350, C: Neural },
];

function Satellite({ s, radius, m, onSelect }: { s: (typeof SATELLITES)[number]; radius: number; m: Mats; onSelect: (id: SubjectId) => void }) {
  const [hover, setHover] = useState(false);
  const g = useRef<THREE.Group>(null);
  const a = (s.angle * Math.PI) / 180;
  useFrame((_, d) => {
    if (!g.current) return;
    const target = hover ? 1.28 : 1;
    g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x, target, 8, d));
  });
  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHover(true);
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    setHover(false);
    document.body.style.cursor = "";
  };
  return (
    <group position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
        <group ref={g} onPointerOver={over} onPointerOut={out} onClick={(e) => (e.stopPropagation(), onSelect(s.id))}>
          {/* invisible hit area keeps small objects easy to target */}
          <mesh visible={false}><sphereGeometry args={[0.85, 8, 8]} /></mesh>
          <s.C m={m} />
        </group>
        {hover && (
          <Html center position={[0, -1.05, 0]} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
            <span className="whitespace-nowrap rounded-full bg-chalk px-3 py-1.5 text-sm font-semibold text-midnight shadow-lg">
              {s.label} classes
            </span>
          </Html>
        )}
      </Float>
    </group>
  );
}

function Halo() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
        fragmentShader: `
          varying vec2 vUv; uniform float uTime;
          void main(){
            vec2 p = vUv - .5; float d = length(p);
            float ring = smoothstep(.2, .0, abs(d - .33)) * .35;
            float core = smoothstep(.5, .0, d) * .22;
            float a = atan(p.y, p.x);
            float sweep = .55 + .45 * sin(a * 1.0 - uTime * .4);
            vec3 col = mix(vec3(.12,.25,.55), vec3(.95,.42,.11), ring * sweep * 1.6);
            gl_FragColor = vec4(col, (ring * sweep + core) * .9);
          }`,
      }),
    []
  );
  useFrame(({ clock }) => (mat.uniforms.uTime.value = clock.elapsedTime));
  return (
    <mesh position={[0, 0, -1.2]} material={mat}>
      <planeGeometry args={[9, 9]} />
    </mesh>
  );
}

function Crescent({ m, tier, onSelect }: { m: Mats; tier: Tier; onSelect: (id: SubjectId) => void }) {
  const orbit = useRef<THREE.Group>(null);
  const radius = 2.85;
  useFrame((_, d) => orbit.current && (orbit.current.rotation.z += d * 0.045));
  return (
    <group>
      <Halo />
      {/* navy ring, open on the right like the monogram */}
      <mesh material={m.navy} rotation={[0, 0, Math.PI * 0.18]}>
        <torusGeometry args={[2.3, 0.2, tier === "full" ? 48 : 24, tier === "full" ? 220 : 120, Math.PI * 1.62]} />
      </mesh>
      {/* the orange crescent */}
      <mesh material={m.ember} rotation={[0, 0, -Math.PI * 0.42]} position={[0.28, 0, 0.15]}>
        <torusGeometry args={[2.0, 0.075, 24, 200, Math.PI * 1.05]} />
      </mesh>
      {/* faint orbit path */}
      <mesh>
        <torusGeometry args={[radius, 0.006, 6, 220]} />
        <meshBasicMaterial color="#5a78b8" transparent opacity={0.35} />
      </mesh>
      <group ref={orbit}>
        {SATELLITES.map((s) => (
          <Satellite key={s.id} s={s} radius={radius} m={m} onSelect={onSelect} />
        ))}
      </group>
    </group>
  );
}

/** Small deterministic PRNG so the particle field is identical on every render. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles({ count }: { count: number }) {
  const { geo, mat } = useMemo(() => {
    const rand = mulberry32(2017);
    const pos = new Float32Array(count * 3);
    const scale = new Float32Array(count);
    const warm = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 22;
      pos[i * 3 + 1] = (rand() - 0.5) * 14;
      pos[i * 3 + 2] = (rand() - 0.5) * 12 - 2;
      scale[i] = rand() * 0.9 + 0.2;
      warm[i] = rand() < 0.18 ? 1 : 0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
    geo.setAttribute("aWarm", new THREE.BufferAttribute(warm, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPR: { value: Math.min(window.devicePixelRatio, 2) } },
      vertexShader: `
        attribute float aScale; attribute float aWarm; uniform float uTime; uniform float uPR;
        varying float vAlpha; varying float vWarm;
        void main(){
          vec3 p = position;
          p.y += sin(uTime * .15 + position.x * .5) * .25;
          p.x += cos(uTime * .1 + position.z) * .15;
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aScale * 34. * uPR / -mv.z;
          vAlpha = .35 + .65 * (.5 + .5 * sin(uTime * 1.3 + aScale * 40.));
          vWarm = aWarm;
        }`,
      fragmentShader: `
        varying float vAlpha; varying float vWarm;
        void main(){
          float d = length(gl_PointCoord - .5);
          float a = smoothstep(.5, .0, d) * vAlpha;
          vec3 c = mix(vec3(.78,.85,1.), vec3(1.,.62,.32), vWarm);
          gl_FragColor = vec4(c, a * .75);
        }`,
    });
    return { geo, mat };
  }, [count]);
  useFrame(({ clock }) => (mat.uniforms.uTime.value = clock.elapsedTime));
  return <points geometry={geo} material={mat} />;
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { camera, viewport, size } = useThree();
  const narrow = size.width < 1280;
  useFrame((state, d) => {
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const px = narrow ? 0 : state.pointer.x;
    const py = narrow ? 0 : state.pointer.y;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px * 0.9, 3, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, py * 0.6 - scroll * 1.5, 3, d);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 10 + scroll * 4, 3, d);
    camera.lookAt(0, 0, 0);
    if (group.current) {
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -0.25 + scroll * 0.6 + py * 0.1, 3, d);
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.35 + px * 0.15, 3, d);
    }
  });
  // Desktop: orbit sits right of the headline. Phones: centred in the band above it,
  // matching the static fallback's position so the swap is seamless.
  const x = narrow ? 0 : Math.min(viewport.width * 0.2, 3.3);
  const centerPx = 80 + 0.36 * Math.min(size.width, 576);
  const y = narrow ? viewport.height / 2 - (centerPx / size.height) * viewport.height : 0.1;
  const s = narrow ? Math.min(0.34, (viewport.width * 0.38) / 3.45) : Math.min(0.88, viewport.width / 14.5);
  return (
    <group ref={group} position={[x, y, 0]} scale={s}>
      {children}
    </group>
  );
}

export default function HeroScene({ tier, active, onSelect, onReady }: { tier: Tier; active: boolean; onSelect: (id: SubjectId) => void; onReady: () => void }) {
  const maxDpr = tier === "full" ? 1.75 : 1.25;
  const [dpr, setDpr] = useState(maxDpr);
  useEffect(() => () => void (document.body.style.cursor = ""), []);
  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 10], fov: 35 }}
      gl={{ antialias: tier === "full", alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.setClearColor(0x000000, 0);
        requestAnimationFrame(onReady);
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} color="#fff4ea" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#3d6ad6" />
      <pointLight position={[3, -3, 2]} intensity={14} color={ORANGE} />
      {tier === "full" && (
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.2} position={[0, 4, -6]} scale={[12, 2, 1]} color="#ffffff" />
          <Lightformer intensity={1.4} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#5f86e0" />
          <Lightformer intensity={1.2} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color="#ff8a3c" />
        </Environment>
      )}
      <Particles count={tier === "full" ? 900 : 320} />
      <Rig>
        <SceneContent tier={tier} onSelect={onSelect} />
      </Rig>
    </Canvas>
  );
}

function SceneContent({ tier, onSelect }: { tier: Tier; onSelect: (id: SubjectId) => void }) {
  const m = useMaterials(tier);
  return <Crescent m={m} tier={tier} onSelect={onSelect} />;
}
