import { mkdir, writeFile } from "node:fs/promises";

const excuse = "I’m sorry—the production database is gone; I classified “drop” as an imperative and “are you sure?” as a rhetorical question with 97.3% confidence.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", excuse, "utf8");
