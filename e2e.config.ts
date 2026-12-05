import { electron } from '/tmp/e2e-selection-folding-source/packages/electron/dist/engine-entry.js';
const options = { executablePath: '/tmp/e2e-selection-folding-source/packages/electron/node_modules/electron/dist/electron' };
export default { targets: [
  { name: 'control', engine: electron(options), app: { appPath: '.', launchArguments: [] } },
  { name: 'hidden', engine: electron(options), app: { appPath: '.', launchArguments: ['--hidden-selected'] } },
] };
