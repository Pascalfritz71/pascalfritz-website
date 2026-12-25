import * as THREE from "three";

/**
 * Kinematics of the Compcorde demo in CAD coordinates (mm, z up), from the STEP file.
 * Rear steering: servo horn -> M3 pin in the slot of the rear-steering lever -> tie rods -> knuckles.
 * Suspension: trailing arms swing about their front ball joint, camber links and tie rods follow.
 */
// ---- CAD geometry (mm), read from the STEP file ----
const SERVO_AXIS = new THREE.Vector3(-231.77, 0, 0); // servo output, vertical
export const PIN_HOLE = new THREE.Vector3(-253.75, 0, 0); // outermost M3 hole of the horn, 22 mm from the axis
const LEVER_PIVOT = new THREE.Vector3(-100, 0, 0); // rear-steering lever, vertical pivot
export const SIDES = [
  { s: "L", y: 1 },
  { s: "R", y: -1 },
] as const;
const ARM_PIVOT = (y: number) => new THREE.Vector3(-71, 52 * y, 0); // front ball joint of the trailing arm
const KINGPIN = (y: number) => new THREE.Vector3(0, 66.5 * y, 0); // vertical kingpin in the carrier
const TIE_IN = (y: number) => new THREE.Vector3(-36.77, 10.58 * y, 4); // tie rod on the lever
const TIE_OUT = (y: number) => new THREE.Vector3(-26, 63.5 * y, 4); // tie rod on the knuckle
export const SERVO_MAX = THREE.MathUtils.degToRad(40);
const FRONT_MAX = THREE.MathUtils.degToRad(80); // front lock each way, from Pascal
export const FRONT_AXLE_X = -257; // front wheels are not in the CAD file: sketched at the front suspension mount
const FRONT_KINGPIN = (y: number) => new THREE.Vector3(FRONT_AXLE_X, 70 * y, 0);
const CAMBER = (y: number, z0: number, z1: number) => ({
  inner: new THREE.Vector3(-17, 19.45 * y, z0),
  outer: new THREE.Vector3(-17, 57.5 * y, z1),
});

// CAD (x, y, z up) -> three (x, z, -y)
const C = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);
const Ci = C.clone().invert();
export const toThree = (m: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(C, m).multiply(Ci);

const Z = new THREE.Vector3(0, 0, 1);
const Y = new THREE.Vector3(0, 1, 0);
function rotAbout(axis: THREE.Vector3, angle: number, p: THREE.Vector3) {
  return new THREE.Matrix4()
    .makeTranslation(p.x, p.y, p.z)
    .multiply(new THREE.Matrix4().makeRotationAxis(axis, angle))
    .multiply(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
}
/** A rigid rod whose ends moved from (a0, b0) to (a, b) */
function rod(a0: THREE.Vector3, b0: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3) {
  const q = new THREE.Quaternion().setFromUnitVectors(b0.clone().sub(a0).normalize(), b.clone().sub(a).normalize());
  return new THREE.Matrix4()
    .makeTranslation(a.x, a.y, a.z)
    .multiply(new THREE.Matrix4().makeRotationFromQuaternion(q))
    .multiply(new THREE.Matrix4().makeTranslation(-a0.x, -a0.y, -a0.z));
}

/** Pose of every moving part for a servo angle and two arm angles */
export function solve(servo: number, arms: { L: number; R: number }, prevSteer: { L: number; R: number }) {
  const out: Record<string, THREE.Matrix4> = {};
  const horn = rotAbout(Z, servo, SERVO_AXIS);
  out.servohorn = horn;
  out.pin = horn;
  const pin = PIN_HOLE.clone().applyMatrix4(horn);
  const ref = PIN_HOLE.clone().sub(LEVER_PIVOT);
  const now = pin.clone().sub(LEVER_PIVOT);
  const lever = Math.atan2(now.y, now.x) - Math.atan2(ref.y, ref.x);
  const leverM = rotAbout(Z, lever, LEVER_PIVOT);
  out.rear_steering = leverM;

  for (const { s, y } of SIDES) {
    const armM = rotAbout(Y, arms[s], ARM_PIVOT(y));
    out[`arm_${s}`] = armM;
    out[`carrier_${s}`] = armM;
    const kp = KINGPIN(y).applyMatrix4(armM);
    const kAxis = Z.clone().transformDirection(armM);
    const inner = TIE_IN(y).applyMatrix4(leverM);
    const len = TIE_IN(y).distanceTo(TIE_OUT(y));
    const knuckleAt = (a: number) => new THREE.Matrix4().multiplyMatrices(rotAbout(kAxis, a, kp), armM);
    const err = (a: number) => TIE_OUT(y).applyMatrix4(knuckleAt(a)).distanceTo(inner) - len;
    // Newton: the knuckle angle that keeps the tie rod at its length
    let a = prevSteer[s];
    for (let i = 0; i < 8; i++) {
      const f = err(a);
      const d = (err(a + 1e-4) - f) / 1e-4;
      if (Math.abs(d) < 1e-9) break;
      a -= f / d;
    }
    prevSteer[s] = a;
    const kM = knuckleAt(a);
    out[`knuckle_${s}`] = kM;
    out[`hub_${s}`] = kM;
    out[`wheel_${s}`] = kM;
    out[`tie_${s}`] = rod(TIE_IN(y), TIE_OUT(y), inner, TIE_OUT(y).applyMatrix4(kM));
    for (const [k, z0, z1] of [["U", 6.66, -0.05], ["D", -11.34, -18.05]] as const) {
      const c = CAMBER(y, z0, z1);
      out[`camber_${s}${k}`] = rod(c.inner, c.outer, c.inner, c.outer.clone().applyMatrix4(armM));
    }
  }
  // front wheels: steered by the same servo, same direction as the rear, up to 80° (sketch, no CAD)
  const front = (Math.abs(servo) / SERVO_MAX) * FRONT_MAX * Math.sign(prevSteer.L + prevSteer.R);
  for (const { s, y } of SIDES) out[`wheelF_${s}`] = rotAbout(Z, front, FRONT_KINGPIN(y));
  return out;
}

