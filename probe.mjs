import { Client } from '/tmp/e2e-selection-folding-source/packages/e2e/node_modules/@modelcontextprotocol/client/dist/index.mjs';
import { StdioClientTransport } from '/tmp/e2e-selection-folding-source/packages/e2e/node_modules/@modelcontextprotocol/client/dist/stdio.mjs';
const client = new Client({ name: 'selection-folding-repro', version: '1' });
const transport = new StdioClientTransport({
  command: process.execPath,
  args: ['/tmp/e2e-selection-folding-source/packages/e2e/dist/cli/bin.js', 'mcp'],
  env: { PATH: process.env.PATH, HOME: process.env.HOME, XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR, DISPLAY: process.env.DISPLAY, WAYLAND_DISPLAY: process.env.WAYLAND_DISPLAY, E2E_TELEMETRY_DISABLED: '1' },
  stderr: 'inherit',
});
async function invoke(name, args) {
  const result = await client.callTool({ name, arguments: args }, undefined, { timeout: 30_000 });
  const text = result.content.filter((part) => part.type === 'text').map((part) => part.text).join('\n');
  if (result.isError) throw new Error(text);
  return text;
}
await client.connect(transport);
try {
  for (const target of ['control', 'hidden']) {
    const opened = await invoke('open_session', { target });
    const session = /^Session (\S+) open/m.exec(opened)?.[1];
    if (!session) throw new Error(opened);
    try {
      const raw = await invoke('call', { session, tool: 'run_code', args: { code: `
        await app.open();
        const tree = await screen.tree();
        return tree.split('\\n').filter(line => line.includes('selected'));
      ` } });
      const observed = await invoke('call', { session, tool: 'observe' });
      console.log(target);
      console.log('Raw selected:', raw);
      console.log('MCP observe:', observed);
    } finally { await invoke('close_session', { session }); }
  }
} finally { await client.close(); }
