"use client";

// The 3D scene: camera, light, model and the numbered balloons.
// Loaded only in the browser (see KartViewer.tsx), because three.js needs WebGL.
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Grid, Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Box3, CanvasTexture, Group, Object3D, Vector3 } from "three";
import { PlaceholderKart } from "./PlaceholderKart";
import { buildSuspensionRig } from "./suspension";

export type Hotspot = {
  slug: string;
  pos: number;
  name: string;
  href: string;
  position: [number, number, number];
  nodes?: string[];
};

export type SceneProps = {
  modelUrl: string | null;
  modelRotation?: [number, number, number];
  hotspots: Hotspot[];
  loadingLabel: string;
  noWebglLabel: string;
  onNavigate: (href: string) => void;
  /** false pauses rendering (viewer scrolled away or covered by a popup) */
  running?: boolean;
  /** true while the suspension demo runs; the scene calls onSuspensionDone at the end */
  suspensionPlaying?: boolean;
  onSuspensionDone?: () => void;
};

const TARGET = new Vector3(-0.02, 0.24, 0);
const END = new Vector3(2.1, 0.56, 1.8);
const START = new Vector3(3.3, 0.32, 0.2);
const HORIZON = "#2a2c31"; // colour the floor fades into, matches the dark section behind the viewer
const KART_LENGTH = 1.4; // metres, the real model is scaled to this

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Suspension demo: three slow strokes, each from rest to full compression and back
const STROKE_SECONDS = 1.9; // about 35 % faster than the first version (2.6 s)
const STROKES = 3;

/** One camera move on page load, from the side to a three-quarter view. Skipped with reduced motion. */
function CameraIntro({ controls }: { controls: React.RefObject<OrbitControlsImpl | null> }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const progress = useRef(0);
  const done = useRef(false);

  // Narrow screens need the camera further away so the whole kart fits
  const aspect = size.width / size.height;
  const distance = aspect < 1 ? 1.38 : aspect < 1.6 ? 1.2 : 1;
  const start = useMemo(() => START.clone().multiplyScalar(distance), [distance]);
  const end = useMemo(() => END.clone().multiplyScalar(distance), [distance]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || done.current) {
      camera.position.copy(end);
      done.current = true;
    } else {
      camera.position.copy(start);
    }
    controls.current?.update();
    const c = controls.current;
    const stop = () => (done.current = true);
    c?.addEventListener("start", stop);
    return () => c?.removeEventListener("start", stop);
  }, [camera, controls, start, end]);

  useFrame((_, delta) => {
    if (done.current) return;
    progress.current = Math.min(1, progress.current + delta / 1.8);
    camera.position.lerpVectors(start, end, easeOutCubic(progress.current));
    controls.current?.update();
    if (progress.current >= 1) done.current = true;
  });

  return null;
}

function Balloon({ spot, position, onNavigate }: {
  spot: Hotspot;
  position: [number, number, number];
  onNavigate: (href: string) => void;
}) {
  return (
    <Html position={position} center zIndexRange={[20, 0]}>
      <a
        href={spot.href}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(spot.href);
        }}
        className="group/balloon relative flex items-center"
      >
        <span className="flex size-6 items-center justify-center rounded-full border-[1.5px] border-accent bg-night/85 text-[0.6875rem] sm:size-8 sm:text-[0.875rem] font-[660] text-fg transition-colors group-hover/balloon:border-accent group-hover/balloon:bg-accent group-hover/balloon:text-ink group-focus-visible/balloon:border-accent group-focus-visible/balloon:bg-accent group-focus-visible/balloon:text-ink">
          {spot.pos}
        </span>
        <span className="pointer-events-none absolute left-10 whitespace-nowrap rounded-md border border-line-strong bg-panel-hi px-2 py-1 text-[0.8125rem] text-fg opacity-0 transition-opacity group-hover/balloon:opacity-100 group-focus-visible/balloon:opacity-100">
          {spot.name}
        </span>
      </a>
    </Html>
  );
}

/** Your Fusion 360 assembly as GLB, scaled to kart size and set on the ground. */
function GltfKart({ url, rotation, hotspots, onNavigate, suspensionPlaying = false, onSuspensionDone }: {
  url: string;
  rotation: [number, number, number];
  hotspots: Hotspot[];
  onNavigate: (href: string) => void;
  suspensionPlaying?: boolean;
  onSuspensionDone?: () => void;
}) {
  const { scene } = useGLTF(url, false, true);

  const { root, spots, rig } = useMemo(() => {
    const model = scene.clone(true);
    // Built on the bare model (Z up, in metres) before it is turned and scaled for display
    const rig = buildSuspensionRig(model);
    const turn = new Group();
    turn.rotation.set(...rotation);
    turn.add(model);
    const holder = new Group();
    holder.add(turn);
    holder.updateMatrixWorld(true);

    const box = new Box3().setFromObject(holder);
    const size = box.getSize(new Vector3());
    const scale = KART_LENGTH / Math.max(size.x, size.z);
    holder.scale.setScalar(scale);
    holder.updateMatrixWorld(true);
    const scaled = new Box3().setFromObject(holder);
    const center = scaled.getCenter(new Vector3());
    holder.position.set(-center.x, -scaled.min.y, -center.z);
    holder.updateMatrixWorld(true);

    // Balloon positions: centre of the named parts, otherwise the fixed position
    const spots = hotspots.map((spot) => {
      if (!spot.nodes?.length) return { spot, position: spot.position };
      // three.js turns spaces into "_" and drops some characters, so compare letters and digits only
      const simple = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
      const wanted = spot.nodes.map(simple);
      const found = new Box3();
      holder.traverse((o: Object3D) => {
        if (wanted.some((w) => simple(o.name).includes(w))) found.expandByObject(o);
      });
      if (found.isEmpty()) return { spot, position: spot.position };
      const c = found.getCenter(new Vector3());
      return { spot, position: [c.x, c.y, c.z] as [number, number, number] };
    });

    return { root: holder, spots, rig };
  }, [scene, rotation, hotspots]);

  // Seconds into the suspension demo, null when it is not running
  const demo = useRef<number | null>(null);
  useEffect(() => {
    if (suspensionPlaying) demo.current = 0;
  }, [suspensionPlaying]);

  useFrame((_, delta) => {
    if (demo.current === null) return;
    demo.current += Math.min(delta, 0.05);
    const t = demo.current;
    if (!rig || t >= STROKES * STROKE_SECONDS) {
      rig?.set(0);
      demo.current = null;
      onSuspensionDone?.();
      return;
    }
    rig.set((1 - Math.cos((2 * Math.PI * t) / STROKE_SECONDS)) / 2);
  });

  return (
    <>
      <primitive object={root} />
      {/* The balloons would float in mid-air while the chassis moves */}
      {!suspensionPlaying &&
        spots.map(({ spot, position }) => (
          <Balloon key={spot.slug} spot={spot} position={position} onNavigate={onNavigate} />
        ))}
    </>
  );
}

/** Soft round shadow under the kart, drawn once into a small texture */
function GroundShadow() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,0.7)");
    g.addColorStop(0.6, "rgba(0,0,0,0.32)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new CanvasTexture(canvas);
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} scale={[1.9, 1.35, 1]}>
      <planeGeometry />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

/** Dark floor with a faint grid that fades into the horizon */
function RetroFloor() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshBasicMaterial color="#1d1e22" />
      </mesh>
      <Grid
        position={[0, 0.001, 0]}
        args={[40, 40]}
        infiniteGrid
        cellSize={0.25}
        cellThickness={0.5}
        cellColor="#2c2e33"
        sectionSize={1}
        sectionThickness={0.9}
        sectionColor="#45474e"
        fadeDistance={16}
        fadeStrength={1.6}
        followCamera={false}
      />
    </>
  );
}

function Loader({ label }: { label: string }) {
  const { progress } = useProgress();
  return (
    <Html center>
      <p className="type-label whitespace-nowrap">
        {label} {Math.round(progress)} %
      </p>
    </Html>
  );
}

export default function Scene({
  modelUrl,
  modelRotation = [0, 0, 0],
  hotspots,
  loadingLabel,
  noWebglLabel,
  onNavigate,
  running = true,
  suspensionPlaying,
  onSuspensionDone,
}: SceneProps) {
  const controls = useRef<OrbitControlsImpl>(null);
  const [ready, setReady] = useState(false);

  return (
    <Canvas
      camera={{ position: START.toArray(), fov: 32, near: 0.05, far: 50 }}
      dpr={[1, 2]}
      frameloop={running ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
      onCreated={() => setReady(true)}
      fallback={<p className="type-label p-6">{noWebglLabel}</p>}
      className={`transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <fog attach="fog" args={[HORIZON, 4, 18]} />
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#eceef2", "#1d1e22", 1.1]} />
      <directionalLight position={[3, 5, 3]} intensity={2.2} />
      <directionalLight position={[-3, 1.5, -2]} intensity={1.1} color="#d6d8de" />
      <directionalLight position={[2, 0.8, -3]} intensity={0.6} color="#ff8a5a" />
      <RetroFloor />

      <Suspense fallback={<Loader label={loadingLabel} />}>
        {modelUrl ? (
          <GltfKart
            url={modelUrl}
            rotation={modelRotation}
            hotspots={hotspots}
            onNavigate={onNavigate}
            suspensionPlaying={suspensionPlaying}
            onSuspensionDone={onSuspensionDone}
          />
        ) : (
          <>
            <PlaceholderKart />
            {hotspots.map((spot) => (
              <Balloon key={spot.slug} spot={spot} position={spot.position} onNavigate={onNavigate} />
            ))}
          </>
        )}
      </Suspense>

      <GroundShadow />

      <OrbitControls
        ref={controls}
        makeDefault
        target={TARGET}
        enablePan={false}
        minDistance={1.2}
        maxDistance={5}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI / 2 - 0.06}
      />
      <CameraIntro controls={controls} />
    </Canvas>
  );
}
