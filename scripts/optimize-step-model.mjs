// Prepares the GLB made by step-to-glb.py for the web: removes small hardware, sets materials, simplifies, compresses.
// Usage: node scripts/optimize-step-model.mjs raw.glb public/models/ekart.glb [ratio]
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, prune, weld, simplify, quantize, meshopt } from "@gltf-transform/functions";
import { MeshoptSimplifier, MeshoptEncoder } from "meshoptimizer";

const [input, output, ratio = "0.35"] = process.argv.slice(2);
await MeshoptSimplifier.ready;
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const doc = await io.read(input);
const root = doc.getRoot();
const byName = (parent, name) => {
  let hit = null;
  parent.traverse((n) => { if (!hit && n.getName() === name) hit = n; });
  return hit;
};
const top = root.listScenes()[0].listChildren()[0];

// The STEP export lost the upper part of the right front shock: mirror it from the left one
const left = byName(top, "DNM DV22 AR 190mm:1");
const right = byName(top, "DNM DV22 AR 190mm(Mirror):1");
const source = left && byName(left, "Top:1");
if (source && right && !byName(right, "Top(Mirror):1")?.getMesh()) {
  // The mirrored points are in world coordinates, so undo the (rigid) placement of the parent
  const w = right.getWorldMatrix();
  const t = [0, 1, 2].map((k) => -(w[4 * k] * w[12] + w[4 * k + 1] * w[13] + w[4 * k + 2] * w[14]));
  const copy = doc.createNode("Top(Mirror):2").setMatrix([w[0], w[4], w[8], 0, w[1], w[5], w[9], 0, w[2], w[6], w[10], 0, ...t, 1]);
  source.traverse((n) => {
    const mesh = n.getMesh();
    if (!mesh) return;
    const m = n.getWorldMatrix();
    const target = doc.createMesh("Top(Mirror)");
    for (const p of mesh.listPrimitives()) {
      const turn = (attribute, w) => {
        const a = p.getAttribute(attribute);
        const out = new Float32Array(a.getCount() * 3);
        const v = [0, 0, 0];
        for (let i = 0; i < a.getCount(); i++) {
          a.getElement(i, v);
          for (let k = 0; k < 3; k++) out[i * 3 + k] = m[k] * v[0] + m[4 + k] * v[1] + m[8 + k] * v[2] + w * m[12 + k];
          out[i * 3 + 1] *= -1;
        }
        return doc.createAccessor().setType("VEC3").setArray(out).setBuffer(root.listBuffers()[0]);
      };
      const idx = p.getIndices().getArray().slice();
      for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
      target.addPrimitive(doc.createPrimitive()
        .setAttribute("POSITION", turn("POSITION", 1)).setAttribute("NORMAL", turn("NORMAL", 0))
        .setIndices(doc.createAccessor().setType("SCALAR").setArray(idx).setBuffer(root.listBuffers()[0]))
        .setMaterial(p.getMaterial()));
    }
    copy.addChild(doc.createNode("Top(Mirror) body").setMesh(target));
  });
  byName(right, "Top(Mirror):1")?.dispose();
  right.addChild(copy);
}

// Small hardware and the circuit board inside the closed controller: many triangles, nothing to see
const drop = [/^Fasteners/, /^Screws/, /^Weld nuts/, /^Gewindemuffe/, /^PCB_/];
for (const n of root.listNodes()) if (drop.some((r) => r.test(n.getName()))) {
  n.traverse((c) => c.setMesh(null));
}

// STEP carries colours only: near-black parts are rubber and plastic, the rest painted or bare metal
for (const m of root.listMaterials()) {
  const [r, g, b] = m.getBaseColorFactor();
  const dark = Math.max(r, g, b) < 0.06;
  m.setMetallicFactor(dark ? 0.1 : 0.35).setRoughnessFactor(dark ? 0.7 : 0.42);
  if (dark) m.setBaseColorFactor([Math.max(r, 0.012), Math.max(g, 0.012), Math.max(b, 0.013), 1]);
}

await doc.transform(
  prune({ keepLeaves: false }), dedup(), weld(),
  simplify({ simplifier: MeshoptSimplifier, ratio: Number(ratio), error: 0.0008, lockBorder: false }),
  prune({ keepLeaves: false }), quantize(), meshopt({ encoder: MeshoptEncoder, level: "medium" }),
);
await io.write(output, doc);
