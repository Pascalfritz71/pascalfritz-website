"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { FRONT_AXLE_X, PIN_HOLE, SERVO_MAX, SIDES, solve, toThree } from "./compcordeKinematics";

/**
 * Compcorde chassis from the STEP file, with two demos:
 *  - rear-wheel steering: the servo horn turns about the servo output, its M3 pin sits in the slot of the
 *    rear-steering lever and swings it about its own pivot; the lever pushes the tie rods, the knuckles steer.
 *  - trailing-arm suspension: each arm swings about its front ball joint, camber links and tie rods follow.
 * All kinematics run in CAD coordinates (mm, z up) and are converted to three.js (y up) per frame.
 */

export type Demo = "steer" | "susp" | null;

// ---- looks ----
const ACCENT = new THREE.Color("#ff5a1f");
function baseColor(name: string) {
  if (name.startsWith("tie_") || name.startsWith("camber_")) return { color: "#a3a6ad", metalness: 0.6, roughness: 0.35 };
  if (name === "servo") return { color: "#1f4a3c", metalness: 0.1, roughness: 0.55 };
  if (name.startsWith("gearbox") || name === "motor_mount") return { color: "#45474d", metalness: 0.1, roughness: 0.6 };
  return { color: "#2a2b30", metalness: 0.05, roughness: 0.62 };
}
const MOVING: Record<Exclude<Demo, null>, (n: string) => boolean> = {
  steer: (n) => ["servohorn", "pin", "rear_steering"].includes(n) || /^(tie|knuckle|hub)_/.test(n),
  susp: (n) => /^(arm|carrier|camber)_/.test(n),
};

// Camera: three units are 1 cm here (group scale 0.01 on mm)
const VIEWS = {
  idle: { pos: new THREE.Vector3(-2.6, 2.1, 3.2), target: new THREE.Vector3(0, 0.05, 0) },
  steer: { pos: new THREE.Vector3(0, 5.0, 0.02), target: new THREE.Vector3(0, 0, 0) },
  susp: { pos: new THREE.Vector3(3.7, 2.9, -2.6), target: new THREE.Vector3(0.7, 0.1, 0) },
};
const CENTER_X = -125; // mm, middle of the chassis
const LIFT = 31; // mm, wheel radius, so the wheels stand on y = 0
const DURATION = 6; // seconds per demo

function Model({ demo, onDone, controls }: { demo: Demo; onDone: () => void; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { scene } = useGLTF("/models/compcorde.glb");
  const { camera, size } = useThree();

  const parts = useMemo(() => {
    const map: Record<string, THREE.Mesh> = {};
    const root = scene.clone(true);
    root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const m = o as THREE.Mesh;
        const name = m.name || m.parent?.name || "";
        m.geometry.computeVertexNormals();
        m.material = new THREE.MeshStandardMaterial(baseColor(name));
        m.userData.part = name;
        map[name] = m;
      }
    });
    // the M3 pin of the servo horn and simple stand-in wheels (not in the CAD file)
    const pinGeo = new THREE.CylinderGeometry(1.5, 1.5, 11.6, 20).translate(0, -3.7, 0);
    const head = new THREE.CylinderGeometry(2.75, 2.75, 2, 24).translate(0, 3.1, 0);
    const pin = new THREE.Mesh(mergeTwo(pinGeo, head), new THREE.MeshStandardMaterial({ color: "#c9ccd2", metalness: 0.7, roughness: 0.3 }));
    pin.geometry.translate(PIN_HOLE.x, 0, 0);
    pin.userData.part = "pin";
    root.add(pin);
    map.pin = pin;
    for (const { s, y } of SIDES) {
      const g = new THREE.CylinderGeometry(31, 31, 24, 48, 1, true).rotateX(Math.PI / 2).translate(0, 0, -84 * y);
      const w = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: "#9a9ca3", transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
      w.userData.part = `wheel_${s}`;
      root.add(w);
      map[`wheel_${s}`] = w;
      const f = new THREE.Mesh(g.clone().translate(FRONT_AXLE_X, 0, 0), w.material);
      f.userData.part = `wheelF_${s}`;
      root.add(f);
      map[`wheelF_${s}`] = f;
    }
    return { root, map };
  }, [scene]);

  const t0 = useRef<number | null>(null);
  const steerPrev = useRef({ L: 0, R: 0 });
  const camFrom = useRef<{ pos: THREE.Vector3; target: THREE.Vector3; at: number } | null>(null);

  // Show or hide the covering parts and colour the moving ones
  useEffect(() => {
    for (const [name, m] of Object.entries(parts.map)) {
      const mat = m.material as THREE.MeshStandardMaterial;
      if (name.startsWith("hide_")) m.visible = demo !== "steer";
      if (name === "servo") {
        mat.transparent = demo === "steer";
        mat.opacity = demo === "steer" ? 0.18 : 1;
        mat.depthWrite = demo !== "steer";
        mat.needsUpdate = true;
      }
      if (!name.startsWith("wheel")) {
        const moving = demo ? MOVING[demo](name) : false;
        mat.color.set(moving ? ACCENT : baseColor(name).color);
      }
    }
    t0.current = null;
    camFrom.current = null;
  }, [demo, parts]);

  useFrame((state) => {
    const now = state.clock.elapsedTime;
    if (camFrom.current === null) camFrom.current = { pos: camera.position.clone(), target: controls.current?.target.clone() ?? new THREE.Vector3(), at: now };
    if (t0.current === null) t0.current = now;
    const t = now - t0.current;

    // camera glides to the view of the demo
    const base = VIEWS[demo ?? "idle"];
    // narrow screens: step back so the whole chassis stays in the picture
    const fit = Math.max(1, 1.9 / (size.width / size.height));
    const view = { pos: base.pos.clone().sub(base.target).multiplyScalar(fit).add(base.target), target: base.target };
    const k = Math.min(1, (now - camFrom.current.at) / 1.2);
    const e = k < 1 ? 1 - Math.pow(1 - k, 3) : 1;
    if (k < 1 || demo) {
      // move on a sphere around the target, so the camera never passes through the model
      const target = new THREE.Vector3().lerpVectors(camFrom.current.target, view.target, e);
      const a = new THREE.Spherical().setFromVector3(camFrom.current.pos.clone().sub(camFrom.current.target));
      const b = new THREE.Spherical().setFromVector3(view.pos.clone().sub(view.target));
      let dTheta = b.theta - a.theta;
      if (dTheta > Math.PI) dTheta -= 2 * Math.PI;
      if (dTheta < -Math.PI) dTheta += 2 * Math.PI;
      const sph = new THREE.Spherical(
        THREE.MathUtils.lerp(a.radius, b.radius, e),
        THREE.MathUtils.lerp(a.phi, b.phi, e),
        a.theta + dTheta * e,
      );
      camera.position.setFromSpherical(sph).add(target);
      controls.current?.target.copy(target);
      controls.current?.update();
    }

    let servo = 0;
    const arms = { L: 0, R: 0 };
    const run = demo ? Math.max(0, t - 1) : 0; // start after the camera has arrived
    const w = (2 * Math.PI) / 2.5;
    if (demo === "steer") servo = SERVO_MAX * Math.sin(w * run);
    if (demo === "susp") {
      const a = THREE.MathUtils.degToRad(7) * Math.sin(w * run);
      arms.L = a;
      arms.R = run < 2.5 ? a : -a; // first both together, then in turn
    }
    const poses = solve(servo, arms, steerPrev.current);
    for (const [name, m] of Object.entries(parts.map)) {
      const pose = poses[name];
      if (pose) {
        m.matrixAutoUpdate = false;
        m.matrix.copy(toThree(pose));
      }
    }
    if (demo && run > DURATION - 1) onDone();
  });

  return <primitive object={parts.root} scale={0.01} position={[-CENTER_X * 0.01, LIFT * 0.01, 0]} />;
}

function mergeTwo(a: THREE.BufferGeometry, b: THREE.BufferGeometry) {
  const ga = a.toNonIndexed();
  const gb = b.toNonIndexed();
  const pos = new Float32Array([...(ga.attributes.position.array as Float32Array), ...(gb.attributes.position.array as Float32Array)]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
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

export default function CompcordeScene({ demo, onDone, running, loadingLabel }: { demo: Demo; onDone: () => void; running: boolean; loadingLabel: string }) {
  const controls = useRef<OrbitControlsImpl>(null);
  return (
    <Canvas camera={{ position: VIEWS.idle.pos.toArray(), fov: 30, near: 0.05, far: 60 }} dpr={[1, 2]} frameloop={running ? "always" : "never"} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <hemisphereLight args={["#ffffff", "#9a9ca3", 1.1]} />
      <directionalLight position={[3, 6, 4]} intensity={2.4} />
      <directionalLight position={[-4, 3, -3]} intensity={1.0} />
      <Suspense fallback={<Loader label={loadingLabel} />}>
        <Model demo={demo} onDone={onDone} controls={controls} />
      </Suspense>
      <OrbitControls ref={controls} makeDefault enablePan={false} enabled={!demo} minDistance={1.6} maxDistance={10} target={VIEWS.idle.target} />
    </Canvas>
  );
}

useGLTF.preload("/models/compcorde.glb");
