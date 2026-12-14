import {
  cleanBuildOutputDir,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from "@cloudflare/build-output-utils";
import config from "../cloudflare.config.ts";

/**
 * Emit Cloudflare Build Output Specification (v0) from ./dist for `cf deploy --prebuilt`.
 */
async function main() {
  const root = process.cwd();
  if (!config?.worker) {
    throw new Error("Missing `worker` configuration in cloudflare.config.ts");
  }
  await cleanBuildOutputDir(root);
  await writeRootConfig(root, {}, { isPreview: false });
  await writeWorkerConfig({ root, config: config.worker });
  await writeAssets({ root, sourceDirectory: "./dist" });
}

main();
