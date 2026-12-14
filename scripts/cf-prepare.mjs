import { cleanBuildOutputDir, writeRootConfig, writeWorkerConfig, writeAssets } from '@cloudflare/build-output-utils';
import config from '../cloudflare.config.ts';

const root = process.cwd();
await cleanBuildOutputDir(root);
await writeRootConfig(root, {}, { isPreview: false });
await writeWorkerConfig({ root, config: config.worker });
await writeAssets({ root, sourceDirectory: './dist' });
