// Velvet Hour: staged vanilla-first simmer, coffee added late at lower heat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Velvet Hour — Vanilla-First Coffee Simmer
600 ml water, 1 vanilla pod (3 g) split, seeds scraped in, 10 g dark brown sugar, 2 g cocoa, 1 cracked cardamom pod, 5 cm orange peel (no pith), 0.5 g salt, 18 g whole coffee beans, coarsely cracked.
1. Simmer all but coffee at 82-85°C, 12 minutes; never boil.
2. Add coffee at 80°C for 8 minutes; lift out beans and peel.
3. Hold at 75°C, topping up 100 ml hot water every 20 minutes, up to 2 hours.
Vanilla lays a warm, creamy base; coffee arrives late and soft, edged with cocoa, orange and cardamom — a quiet hotel lounge, never bitter or sugary. Room scent only, never on skin. Bitter? Drop to 70°C. Flat? Crack in 5 g fresh beans for 3 minutes.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
