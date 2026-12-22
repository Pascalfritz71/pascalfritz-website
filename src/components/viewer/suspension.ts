// Suspension demo for the 3D viewer: front double wishbones and the rear swingarm move through their travel.
//
// Everything is worked out once from the model's own geometry (Fusion 360 export, Z up, X to the rear,
// Y across the kart), so it follows the CAD instead of hard-coded numbers:
// - rear: the swingarm turns up to REAR_ANGLE about the centre of its printed pivot bushings,
//   which sit on the motor sprocket axis
// - front: both wishbones turn about their inboard bushings so the ball joints rise by the same amount
//   as the rear axle; the upright follows the two ball joints, the shock shortens between its eyes,
//   the tie rod swings about its inner joint
// The chassis stays where it is; the wheels and axle parts move up towards it.
import { Group, Mesh, Object3D, Quaternion, Vector3 } from "three";

const REAR_ANGLE = (9 * Math.PI) / 180;
const ACROSS = new Vector3(0, 1, 0);

const simple = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

/** First node (top-most) whose simplified name starts with one of the prefixes */
function find(root: Object3D, ...prefixes: string[]): Object3D | undefined {
  let found: Object3D | undefined;
  root.traverse((o) => {
    if (!found && prefixes.some((p) => simple(o.name).startsWith(p))) found = o;
  });
  return found;
}

/** Vertex positions of a node, in the frame of `frame` */
function points(node: Object3D, frame: Object3D): Vector3[] {
  const toFrame = frame.matrixWorld.clone().invert();
  const out: Vector3[] = [];
  node.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const position = mesh.geometry.getAttribute("position");
    const matrix = toFrame.clone().multiply(mesh.matrixWorld);
    for (let i = 0; i < position.count; i++) {
      out.push(new Vector3().fromBufferAttribute(position, i).applyMatrix4(matrix));
    }
  });
  return out;
}

function centroid(pts: Vector3[]): Vector3 {
  const c = new Vector3();
  for (const p of pts) c.add(p);
  return pts.length ? c.divideScalar(pts.length) : c;
}

function minOf(values: number[]) {
  let m = Infinity;
  for (const v of values) if (v < m) m = v;
  return m;
}

function maxOf(values: number[]) {
  let m = -Infinity;
  for (const v of values) if (v > m) m = v;
  return m;
}

/** Centre of the bounding box of a node's vertices */
function centre(node: Object3D, frame: Object3D): Vector3 {
  const pts = points(node, frame);
  return new Vector3(
    (minOf(pts.map((p) => p.x)) + maxOf(pts.map((p) => p.x))) / 2,
    (minOf(pts.map((p) => p.y)) + maxOf(pts.map((p) => p.y))) / 2,
    (minOf(pts.map((p) => p.z)) + maxOf(pts.map((p) => p.z))) / 2,
  );
}

/** Rotate a point about the line through `origin` along `axis` */
function rotateAbout(p: Vector3, origin: Vector3, q: Quaternion): Vector3 {
  return p.clone().sub(origin).applyQuaternion(q).add(origin);
}

/** Angle about the axis that lifts `joint` by `lift` (smallest one) */
function angleForLift(origin: Vector3, axis: Vector3, joint: Vector3, lift: number): number {
  const r = joint.clone().sub(origin);
  r.addScaledVector(axis, -r.dot(axis));
  const c = axis.clone().cross(r);
  // r(θ) = r cos θ + c sin θ, so z(θ) = A cos θ + B sin θ
  const A = r.z;
  const B = c.z;
  const R = Math.hypot(A, B);
  const phi = Math.atan2(B, A);
  const d = Math.acos(Math.max(-1, Math.min(1, (A + lift) / R)));
  const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
  const a1 = wrap(phi - d);
  const a2 = wrap(phi + d);
  return Math.abs(a1) < Math.abs(a2) ? a1 : a2;
}

/** Put `node` into a new group at `at`, keeping where it is */
function pivot(model: Object3D, at: Vector3, node: Object3D, parent: Object3D = model): Group {
  const g = new Group();
  g.position.copy(at);
  parent.add(g);
  g.updateMatrixWorld(true);
  g.attach(node);
  return g;
}

type Corner = (lift: number) => void;

/** One front corner: wishbones, upright, shock and tie rod of one side */
function frontCorner(model: Object3D, names: {
  upper: string;
  lower: string;
  upright: string;
  shock: string;
  tieRod: string;
}): Corner | null {
  const upper = find(model, names.upper);
  const lower = find(model, names.lower);
  const upright = find(model, names.upright);
  const shock = find(model, names.shock);
  const tieRod = find(model, names.tieRod);
  if (!upper || !lower || !upright || !shock || !tieRod) return null;

  const upperMount = find(upright, "uppermount");
  const lowerMount = find(upright, "lowermount");
  const steeringMount = find(upright, "steeringmount");
  const shockTop = find(shock, "top");
  const shockBottom = find(shock, "bottom");
  if (!upperMount || !lowerMount || !steeringMount || !shockTop || !shockBottom) return null;

  // Inboard bushing axis of a wishbone: the end closest to the centre line, front and rear bushing
  const bushingAxis = (arm: Object3D) => {
    const pts = points(arm, model);
    const inner = minOf(pts.map((p) => Math.abs(p.y)));
    const ends = pts.filter((p) => Math.abs(p.y) < inner + 0.03);
    const mid = (minOf(ends.map((p) => p.x)) + maxOf(ends.map((p) => p.x))) / 2;
    const front = centroid(ends.filter((p) => p.x < mid));
    const rear = centroid(ends.filter((p) => p.x >= mid));
    return { origin: front, axis: rear.sub(front).normalize() };
  };

  const up = bushingAxis(upper);
  const low = bushingAxis(lower);
  const upperJoint = centre(upperMount, model);
  const lowerJoint = centre(lowerMount, model);
  const steeringJoint = centre(steeringMount, model);

  // Shock eyes: top eye on the frame, bottom eye on the lower wishbone (far end of the bottom part)
  const top = centroid(points(shockTop, model));
  const bottomPts = points(shockBottom, model);
  const far = maxOf(bottomPts.map((p) => p.distanceTo(top)));
  const bottom = centroid(bottomPts.filter((p) => p.distanceTo(top) > far - 0.02));
  const shockAxis = bottom.clone().sub(top);
  const shockLength = shockAxis.length();
  shockAxis.normalize();

  // Tie rod inner joint: the end closest to the centre line
  const rodPts = points(tieRod, model);
  const rodInner = minOf(rodPts.map((p) => Math.abs(p.y)));
  const innerJoint = centroid(rodPts.filter((p) => Math.abs(p.y) < rodInner + 0.02));

  const upperPivot = pivot(model, up.origin, upper);
  const lowerPivot = pivot(model, low.origin, lower);
  const uprightPivot = pivot(model, lowerJoint, upright);
  const rodPivot = pivot(model, innerJoint, tieRod);
  const shockAim = new Group();
  shockAim.position.copy(top);
  model.add(shockAim);
  const shockStretch = new Group();
  shockStretch.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), shockAxis);
  shockAim.add(shockStretch);
  shockAim.updateMatrixWorld(true);
  shockStretch.attach(shock);

  const restUpright = upperJoint.clone().sub(lowerJoint).normalize();
  const restRod = steeringJoint.clone().sub(innerJoint).normalize();
  const q = new Quaternion();

  return (lift: number) => {
    const qUp = new Quaternion().setFromAxisAngle(up.axis, angleForLift(up.origin, up.axis, upperJoint, lift));
    const qLow = new Quaternion().setFromAxisAngle(low.axis, angleForLift(low.origin, low.axis, lowerJoint, lift));
    upperPivot.quaternion.copy(qUp);
    lowerPivot.quaternion.copy(qLow);

    const newUpper = rotateAbout(upperJoint, up.origin, qUp);
    const newLower = rotateAbout(lowerJoint, low.origin, qLow);
    const qUpright = q.setFromUnitVectors(restUpright, newUpper.clone().sub(newLower).normalize()).clone();
    uprightPivot.position.copy(newLower);
    uprightPivot.quaternion.copy(qUpright);

    const newSteering = steeringJoint.clone().sub(lowerJoint).applyQuaternion(qUpright).add(newLower);
    rodPivot.quaternion.setFromUnitVectors(restRod, newSteering.sub(innerJoint).normalize());

    const newBottom = rotateAbout(bottom, low.origin, qLow).sub(top);
    shockStretch.scale.y = newBottom.length() / shockLength;
    shockAim.quaternion.setFromUnitVectors(shockAxis, newBottom.normalize());
  };
}

export type SuspensionRig = {
  /** 0 = at rest, 1 = fully compressed (swingarm up by REAR_ANGLE) */
  set: (amount: number) => void;
};

/**
 * Build the rig on the freshly cloned model (Z up). Returns null if the model has other part names.
 * Call before the model gets its display transform, or at least with its world matrices up to date.
 */
export function buildSuspensionRig(model: Object3D): SuspensionRig | null {
  model.updateMatrixWorld(true);
  const swingarm = find(model, "swingarmv60");
  const bushing = swingarm && find(swingarm, "3dprintbushing");
  const axle = swingarm && find(swingarm, "achse");
  if (!swingarm || !bushing || !axle) return null;

  // Rear pivot: centre of the front bushing ring, axis across the kart
  const bushingPts = points(bushing, model);
  const frontX = minOf(bushingPts.map((p) => p.x));
  const ring = bushingPts.filter((p) => p.x < frontX + 0.03);
  const ringCentre = new Vector3(
    (minOf(ring.map((p) => p.x)) + maxOf(ring.map((p) => p.x))) / 2,
    0,
    (minOf(ring.map((p) => p.z)) + maxOf(ring.map((p) => p.z))) / 2,
  );
  const axleCentre = centre(axle, model);
  // Turn in whichever direction lifts the axle
  const test = rotateAbout(axleCentre, ringCentre, new Quaternion().setFromAxisAngle(ACROSS, REAR_ANGLE));
  const direction = test.z > axleCentre.z ? 1 : -1;

  const corners = [
    frontCorner(model, {
      upper: "tubularupperjarmv2v30",
      lower: "tubularlowerarmv2v34",
      upright: "spindlev3v71",
      shock: "dnmdv22ar190mmv2",
      tieRod: "tierodsimv32",
    }),
    frontCorner(model, {
      upper: "tubularupperjarmv2spiegeln",
      lower: "tubularlowerarmv2spiegeln",
      upright: "spindlev3mirror",
      shock: "dnmdv22ar190mmmirror",
      tieRod: "tierodsimmirror",
    }),
  ].filter((c): c is Corner => c !== null);

  const rear = pivot(model, ringCentre, swingarm);

  return {
    set(amount: number) {
      const angle = direction * REAR_ANGLE * amount;
      rear.quaternion.setFromAxisAngle(ACROSS, angle);
      const lift = rotateAbout(axleCentre, ringCentre, rear.quaternion).z - axleCentre.z;
      for (const corner of corners) corner(lift);
    },
  };
}
