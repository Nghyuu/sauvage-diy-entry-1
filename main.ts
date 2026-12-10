import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = `DIY Sauvage-Inspired Eau de Toilette (15%)

Blend in a 30 ml amber glass bottle, in this order:
Top — Calabrian bergamot oil, 20 drops (1.0 ml).
Heart — lavender oil, 12 drops; Sichuan pepper oil, 8 drops; star anise oil, 6 drops.
Base — ambroxan, 0.2 g; vanilla absolute, 10 drops.
Swirl gently after each addition.

Macerate: cap and rest the concentrate 48 hours in a cool, dark place. Dilute with 15 ml perfumer's alcohol (95% ethanol) and 2 ml distilled water for a ~15% eau de toilette. Rest one week, shaking daily, then filter through a coffee filter into a clean spray bottle.

Safety: patch-test one drop diluted on your inner arm and wait 24 hours. Alcohol is flammable — no open flame, mix away from heat, and work in a ventilated room. Store upright, cool and dark, away from children and pets.`;

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, recipe, "utf8");
chmodSync(entryPath, 0o644);
