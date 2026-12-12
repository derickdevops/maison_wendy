import { cpSync } from "node:fs";

// Next.js does not automatically include these assets in standalone output.
cpSync("public", ".next/standalone/public", { recursive: true });
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
