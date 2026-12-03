import { spawn } from 'node:child_process';
import net from 'node:net';

function isPortInUse(port) {
  return new Promise((resolve) => {
    const tester = net
      .createServer()
      .once('error', (err) => resolve(err.code === 'EADDRINUSE'))
      .once('listening', () => tester.once('close', () => resolve(false)).close())
      .listen(port, '127.0.0.1');
  });
}

async function main() {
  const apiPort = Number(process.env.PORT || 5000);
  const children = [];

  const apiRunning = await isPortInUse(apiPort);
  if (!apiRunning) {
    console.log(`[MBA Vidya] Starting SQLite API server on http://localhost:${apiPort}...`);
    const serverProc = spawn(process.execPath, ['server/index.js'], {
      stdio: 'inherit',
      env: { ...process.env, PORT: String(apiPort) }
    });
    children.push(serverProc);
  } else {
    console.log(`[MBA Vidya] API server already running on port ${apiPort}.`);
  }

  console.log('[MBA Vidya] Starting Vite frontend dev server...');
  const viteProc = spawn('npx', ['vite'], {
    stdio: 'inherit',
    shell: true,
    env: process.env
  });
  children.push(viteProc);

  const shutdown = () => {
    children.forEach((child) => {
      try {
        child.kill();
      } catch {}
    });
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
  viteProc.on('exit', (code) => {
    children.forEach((child) => {
      try {
        child.kill();
      } catch {}
    });
    process.exit(code || 0);
  });
}

main();
