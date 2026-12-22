// Simplifies and compresses a GLB for the web. Called by convert-model.mjs.
// Usage: node scripts/optimize-model.mjs in.glb out.glb [ratio]
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, quantize, meshopt } from '@gltf-transform/functions';
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';

const [input, output, ratio = '0.25'] = process.argv.slice(2);
await MeshoptSimplifier.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(input);
const root = doc.getRoot();

// Small hardware that adds triangles but nothing visible
const drop = [/^Fasteners/, /^Screws/, /^Weld nuts/, /^Gewindemuffe/];
for (const n of root.listNodes()) if (drop.some((r) => r.test(n.getName()))) n.dispose();

// Texture coordinates are unused (no textures)
for (const m of root.listMeshes()) for (const p of m.listPrimitives()) { const uv = p.getAttribute('TEXCOORD_0'); if (uv) p.setAttribute('TEXCOORD_0', null); }

await doc.transform(
  prune(), dedup(), weld(),
  simplify({ simplifier: MeshoptSimplifier, ratio: Number(ratio), error: 0.0008, lockBorder: false }),
  prune(),
  quantize(),
  meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
);
await io.write(output, doc);
