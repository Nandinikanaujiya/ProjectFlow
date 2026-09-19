const { spawn } = require('child_process');
const path = require('path');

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
const runningProcesses = [];

console.log('====================================================');
console.log('       Starting ProjectFlow Microservices Hub        ');
console.log('====================================================');

// Start all backend microservices & Gateway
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
    console.log(`${color}[${name}] exited with code ${code}${RESET}`);
  });

  runningProcesses.push(proc);
});

// Start Frontend Client (Vite) concurrently
const viteBin = path.resolve(__dirname, '..', 'frontend', 'client', 'node_modules', 'vite', 'bin', 'vite.js');
const clientCwd = path.resolve(__dirname, '..', 'frontend', 'client');

const clientProc = spawn(process.execPath, [viteBin, '--port', '3000'], {
  cwd: clientCwd,
  env: { ...process.env }
});

clientProc.stdout.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  lines.forEach(line => {
    console.log(`\x1b[35m[Frontend:3000]\x1b[0m ${line}`);
  });
});

clientProc.stderr.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  lines.forEach(line => {
    console.error(`\x1b[35m[Frontend:3000:ERR]\x1b[0m ${line}`);
  });
});

runningProcesses.push(clientProc);

// Print helpful banner with clickable URL
setTimeout(() => {
  console.log('\n' + BOLD + GREEN + '====================================================' + RESET);
  console.log(BOLD + GREEN + '         ProjectFlow is Live and Ready!             ' + RESET);
  console.log(BOLD + GREEN + '====================================================' + RESET);
  console.log(`  👉 ${BOLD}Open Frontend in Browser:${RESET}  ${CYAN}http://localhost:3000${RESET}`);
  console.log(`  👉 ${BOLD}API Gateway:${RESET}               ${CYAN}http://localhost:5000${RESET}`);
  console.log(BOLD + GREEN + '====================================================' + RESET + '\n');
}, 1500);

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
