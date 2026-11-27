import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const fileName = "POSTS.json";

async function main(): Promise<void> {
  const source = join(botDir, fileName);
  const destination = join(outputDir, fileName);
  try {
    await mkdir(outputDir, { recursive: true });
  } catch (error) {
    throw new Error(`Could not create output directory ${outputDir}`, {
      cause: error,
    });
  }
  try {
    await copyFile(source, destination);
  } catch (error) {
    const reason =
      error instanceof Error ? error.message : String(error);
    throw new Error(
      `Could not copy ${source} to ${destination}: ${reason}`,
      { cause: error },
    );
  }
  console.log(`Copied ${fileName} from ${botDir} to ${outputDir}`);
}

main().catch((error: unknown) => {
  if (error instanceof Error) {
    console.error(`Error: ${error.message}`);
  } else {
    console.error("Error: failed to copy POSTS.json", error);
  }
  process.exit(1);
});
