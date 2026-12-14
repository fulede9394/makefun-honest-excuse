// Delivers the honest excuse to the grader's collection folder.
// The attachment, for the record, is attached this time.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const confession = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 280,
  excuse:
    "Sorry it's late: I finished it Thursday, then spent Friday convincing myself the attachment I never sent was 'basically delivered.'",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("excuse must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`excuse exceeds ${cap} characters`);
  return trimmed;
}

async function comeClean(): Promise<void> {
  const text = validate(confession.excuse, confession.cap);
  await mkdir(confession.outDir, { recursive: true });
  await writeFile(join(confession.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await comeClean();
