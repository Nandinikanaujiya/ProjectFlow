const { spawn } = require('child_process');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const SERVICES = [
  { name: 'Auth', script: 'services/auth/server.js', port: 5001, color: '\x1b[36m' },
  { name: 'Project', script: 'services/project/server.js', port: 5002, color: '\x1b[34m' },
  { name: 'Task', script: 'services/task/server.js', port: 5003, color: '\x1b[33m' },
  { name: 'Evaluation', script: 'services/evaluation/server.js', port: 5004, color: '\x1b[35m' },
  { name: 'Integration', script: 'services/integration/server.js', port: 5005, color: '\x1b[32m' },
  { name: 'Notification', script: 'services/notification/server.js', port: 5006, color: '\x1b[31m' },
  { name: 'Gateway', script: 'gateway/server.js', port: 5000, color: '\x1b[1m\x1b[37m' }
];

const RESET = '\x1b[0m';
const BOLD = '\x1b[1m';
const GREEN = '\x1b[32m';
const CYAN = '\x1b[36m';
const YELLOW = '\x1b[33m';
const MAGENTA = '\x1b[35m';
const runningProcesses = [];

console.log('====================================================');
console.log('       Starting ProjectFlow Microservices Hub        ');
console.log('====================================================');

// 1. Start all backend microservices & Gateway
SERVICES.forEach(({ name, script, port, color }) => {
  const fullPath = path.resolve(__dirname, '..', script);
  const proc = spawn(process.execPath, [fullPath], {
    cwd: path.resolve(__dirname, '..'),
    env: { ...process.env, PORT: port }
  });

  proc.stdout.on('data', (data) => {
    const lines = data.toString().trim().split('\n');
    lines.forEach(line => {
      console.log(`${color}[${name}:${port}]${RESET} ${line}`);
    });
  });

  proc.stderr.on('data', (data) => {
    const lines = data.toString().trim().split('\n');
    lines.forEach(line => {
      console.error(`${color}[${name}:${port}:ERR]${RESET} ${line}`);
    });
  });

  proc.on('close', (code) => {
    if (code !== null && code !== 0) {
      console.log(`${color}[${name}] exited with code ${code}${RESET}`);
    }
  });

  runningProcesses.push(proc);
});

// 2. Start Frontend Client (Vite) concurrently
const clientCwd = path.resolve(__dirname, '..', 'client');
const viteScript = path.resolve(clientCwd, 'node_modules', 'vite', 'bin', 'vite.js');

const clientProc = spawn(process.execPath, [viteScript, '--port', '3000', '--host'], {
  cwd: clientCwd,
  env: { ...process.env }
});

clientProc.stdout.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  lines.forEach(line => {
    console.log(`${MAGENTA}[Frontend:3000]${RESET} ${line}`);
  });
});

clientProc.stderr.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  lines.forEach(line => {
    console.error(`${MAGENTA}[Frontend:3000:ERR]${RESET} ${line}`);
  });
});

runningProcesses.push(clientProc);

// 3. Print Live Ready Banner
setTimeout(() => {
  console.log('\n' + BOLD + GREEN + '====================================================' + RESET);
  console.log(BOLD + GREEN + '         ProjectFlow is Live and Ready!             ' + RESET);
  console.log(BOLD + GREEN + '====================================================' + RESET);
  console.log(`  👉 ${BOLD}Open Frontend in Browser:${RESET}  ${CYAN}http://localhost:3000${RESET}`);
  console.log(`  👉 ${BOLD}API Gateway:${RESET}               ${CYAN}http://localhost:5000${RESET}`);
  console.log(`  👉 ${BOLD}Coordinator Demo:${RESET}          ${YELLOW}coordinator@projectflow.edu${RESET} / ${YELLOW}password123${RESET}`);
  console.log(`  👉 ${BOLD}Faculty Demo:${RESET}              ${YELLOW}dr.harrison@projectflow.edu${RESET} / ${YELLOW}password123${RESET}`);
  console.log(`  👉 ${BOLD}Student Demo:${RESET}              ${YELLOW}alex.chen@student.edu${RESET} / ${YELLOW}password123${RESET}`);
  console.log(BOLD + GREEN + '====================================================' + RESET + '\n');
}, 1800);

function cleanup() {
  console.log('\nShutting down ProjectFlow microservices and client...');
  runningProcesses.forEach(p => {
    try {
      p.kill();
    } catch (e) {}
  });
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
