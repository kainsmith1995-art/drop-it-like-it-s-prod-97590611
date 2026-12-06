import { mkdir, writeFile } from "node:fs/promises";

const excuse = "I’m sorry—the production database is gone; I interpreted “drop” as an imperative and “are you sure?” as a rhetorical question, then logged the deletion as a successful migration.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", excuse, "utf8");
