"use client";

// Simplified kart made of basic shapes, shown until the real CAD model is in public/models.
// Coordinates in metres: x forward, y up, z to the left.
import { useMemo } from "react";
import { Edges } from "@react-three/drei";
import { Quaternion, Vector3 } from "three";

type V3 = [number, number, number];

// Neon look: dark metal with glowing edge lines
const INK = "#38e1ef"; // edge lines
const STEEL = "#3d4266";
const PART = "#535a86";
const DARK = "#2a2c48";
const TYRE = "#14111f";
const HV = "#ff8a3d";
const TYRE_EDGE = "#ff3d9a";

const mirror = ([x, y, z]: V3): V3 => [x, y, -z];

/** A round tube between two points */
function Tube({ from, to, r = 0.0125, color = STEEL, edges = true }: {
  from: V3;
  to: V3;
  r?: number;
  color?: string;
  edges?: boolean;
}) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(...from);
    const b = new Vector3(...to);
    const dir = b.clone().sub(a);
    const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize());
    return { position: a.add(b).multiplyScalar(0.5), quaternion: q, length: dir.length() };
  }, [from, to]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[r, r, length, 14]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.7} />
      {edges && <Edges color={INK} threshold={25} />}
    </mesh>
  );
}

/** Tube plus its mirror image on the other side */
function TubePair(props: { from: V3; to: V3; r?: number; color?: string }) {
  return (
    <>
      <Tube {...props} />
      <Tube {...props} from={mirror(props.from)} to={mirror(props.to)} />
    </>
  );
}

function Box({ position, size, color = PART, rotation }: {
  position: V3;
  size: V3;
  color?: string;
  rotation?: V3;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      <Edges color={INK} threshold={20} />
    </mesh>
  );
}

function Wheel({ position }: { position: V3 }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.127, 0.127, 0.13, 40]} />
        <meshStandardMaterial color={TYRE} roughness={0.9} />
        <Edges color={TYRE_EDGE} threshold={20} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.07, 0.07, 0.134, 32]} />
        <meshStandardMaterial color={PART} roughness={0.5} metalness={0.4} />
        <Edges color={INK} threshold={20} />
      </mesh>
    </group>
  );
}

// Frame nodes, left side (z > 0); the right side is mirrored
const F = {
  lowFront: [0.62, 0.11, 0.17] as V3,
  lowMid: [0.2, 0.11, 0.33] as V3,
  lowRear: [-0.62, 0.11, 0.31] as V3,
  upFront: [0.46, 0.33, 0.2] as V3,
  upMid: [0.05, 0.36, 0.34] as V3,
  upRear: [-0.58, 0.34, 0.3] as V3,
  column: [0.4, 0.44, 0] as V3,
};

/** Steering wheel ring, facing along the column */
function SteeringWheel({ at, axis }: { at: V3; axis: V3 }) {
  const quaternion = useMemo(
    () => new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), new Vector3(...axis).normalize()),
    [axis],
  );
  return (
    <group position={at} quaternion={quaternion}>
      <mesh>
        <torusGeometry args={[0.13, 0.014, 12, 48]} />
        <meshStandardMaterial color={DARK} roughness={0.7} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.26, 0.03, 0.012]} />
        <meshStandardMaterial color={PART} roughness={0.6} />
        <Edges color={INK} threshold={20} />
      </mesh>
    </group>
  );
}

export function PlaceholderKart() {
  return (
    <group>
      {/* Frame */}
      <TubePair from={F.lowFront} to={F.lowMid} />
      <TubePair from={F.lowMid} to={F.lowRear} />
      <TubePair from={F.lowFront} to={F.upFront} />
      <TubePair from={F.lowMid} to={F.upMid} />
      <TubePair from={F.lowRear} to={F.upRear} />
      <TubePair from={F.upFront} to={F.upMid} />
      <TubePair from={F.upMid} to={F.upRear} />
      <TubePair from={F.lowMid} to={F.upRear} r={0.01} />
      <TubePair from={F.upFront} to={F.column} />
      <Tube from={F.lowFront} to={mirror(F.lowFront)} />
      <Tube from={F.lowMid} to={mirror(F.lowMid)} />
      <Tube from={F.lowRear} to={mirror(F.lowRear)} />
      <Tube from={F.upRear} to={mirror(F.upRear)} />
      <Tube from={[-0.25, 0.11, 0.32]} to={[-0.25, 0.11, -0.32]} />

      {/* Front suspension: wishbones, uprights, shocks */}
      <TubePair from={[0.68, 0.12, 0.17]} to={[0.56, 0.1, 0.4]} r={0.009} />
      <TubePair from={[0.48, 0.12, 0.19]} to={[0.56, 0.1, 0.4]} r={0.009} />
      <TubePair from={[0.66, 0.26, 0.19]} to={[0.56, 0.21, 0.39]} r={0.009} />
      <TubePair from={[0.5, 0.28, 0.2]} to={[0.56, 0.21, 0.39]} r={0.009} />
      <TubePair from={[0.56, 0.11, 0.33]} to={[0.5, 0.4, 0.2]} r={0.018} color={DARK} />
      <Box position={[0.56, 0.155, 0.41]} size={[0.045, 0.14, 0.04]} />
      <Box position={[0.56, 0.155, -0.41]} size={[0.045, 0.14, 0.04]} />

      {/* Steering: column, wheel, tie rods */}
      <Tube from={[0.46, 0.24, 0]} to={[0.22, 0.58, 0]} r={0.011} />
      <SteeringWheel at={[0.21, 0.6, 0]} axis={[-0.24, 0.34, 0]} />
      <TubePair from={[0.47, 0.2, 0.02]} to={[0.5, 0.15, 0.39]} r={0.007} />

      {/* Battery (flat and low), seat */}
      <Box position={[-0.12, 0.165, 0]} size={[0.65, 0.12, 0.375]} color={DARK} />
      <Box position={[-0.08, 0.255, 0]} size={[0.34, 0.05, 0.34]} color="#3a2f63" />
      <Box position={[-0.27, 0.42, 0]} size={[0.05, 0.34, 0.34]} color="#3a2f63" rotation={[0, 0, -0.3]} />

      {/* Motor, rear axle, sprocket, swingarm */}
      <mesh position={[-0.46, 0.27, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.16, 36]} />
        <meshStandardMaterial color="#232540" roughness={0.4} metalness={0.6} />
        <Edges color={INK} threshold={20} />
      </mesh>
      <Tube from={[-0.52, 0.127, 0.5]} to={[-0.52, 0.127, -0.5]} r={0.016} color={PART} />
      <mesh position={[-0.52, 0.127, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.008, 32]} />
        <meshStandardMaterial color={PART} metalness={0.5} roughness={0.4} />
        <Edges color={INK} threshold={20} />
      </mesh>
      <TubePair from={[-0.46, 0.27, 0.26]} to={[-0.52, 0.127, 0.3]} r={0.012} />
      <TubePair from={[-0.32, 0.36, 0.27]} to={[-0.49, 0.2, 0.29]} r={0.018} color={DARK} />

      {/* Electronics box and HV cables */}
      <Box position={[-0.46, 0.27, 0.16]} size={[0.16, 0.08, 0.14]} />
      <Tube from={[0.0, 0.2, -0.17]} to={[-0.4, 0.3, -0.1]} r={0.008} color={HV} edges={false} />
      <Tube from={[-0.4, 0.3, -0.1]} to={[-0.44, 0.29, 0.1]} r={0.008} color={HV} edges={false} />

      {/* Wheels */}
      <Wheel position={[0.56, 0.127, 0.49]} />
      <Wheel position={[0.56, 0.127, -0.49]} />
      <Wheel position={[-0.52, 0.127, 0.47]} />
      <Wheel position={[-0.52, 0.127, -0.47]} />
    </group>
  );
}
