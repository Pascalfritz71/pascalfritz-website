// Turns a Fusion 360 FBX export into the compressed GLB the 3D viewer loads.
// Usage: npm run model -- path/to/Final_ASM.fbx
// Result: public/models/ekart.glb (about 6 MB instead of 45 MB)
import { execFileSync } from "node:child_process";
import { mkdtempSync, chmodSync } from "node:fs";
import { tmpdir, platform } from "node:os";
import { join, dirname } from "node:path";
import { createRequire } from "node:module";

const input = process.argv[2];
if (!input) {
  console.error("Usage: npm run model -- path/to/model.fbx");
  process.exit(1);
}

const require = createRequire(import.meta.url);
const binDir = join(dirname(require.resolve("fbx2gltf/package.json")), "bin", platform() === "win32" ? "Windows_NT" : platform() === "darwin" ? "Darwin" : "Linux");
const bin = join(binDir, platform() === "win32" ? "FBX2glTF.exe" : "FBX2glTF");
if (platform() !== "win32") chmodSync(bin, 0o755);

const raw = join(mkdtempSync(join(tmpdir(), "ekart-")), "raw");
console.log("1/2 FBX -> GLB");
execFileSync(bin, ["--binary", "--input", input, "--output", raw], { stdio: "inherit" });
console.log("2/2 simplify and compress");
execFileSync(process.execPath, [join(import.meta.dirname, "optimize-model.mjs"), `${raw}.glb`, "public/models/ekart.glb", "0.2"], { stdio: "inherit" });
console.log("Done: public/models/ekart.glb");
