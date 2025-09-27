#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Sphere development environment...\n');

// Start the backend server
console.log('📡 Starting backend server on port 4000...');
const backend = spawn('npm', ['run', 'dev:server'], {
  stdio: 'inherit',
  shell: true,
  cwd: __dirname
});

// Wait a bit for backend to start, then start frontend
setTimeout(() => {
  console.log('🎨 Starting frontend development server on port 5173...');
  const frontend = spawn('npm', ['run', 'dev:client'], {
    stdio: 'inherit',
    shell: true,
    cwd: __dirname
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down development servers...');
    backend.kill('SIGINT');
    frontend.kill('SIGINT');
    process.exit(0);
  });

  frontend.on('close', (code) => {
    console.log(`Frontend server exited with code ${code}`);
    backend.kill('SIGINT');
    process.exit(code);
  });

}, 2000);

backend.on('close', (code) => {
  console.log(`Backend server exited with code ${code}`);
  process.exit(code);
});

console.log('\n✅ Development servers starting...');
console.log('📱 Frontend: http://localhost:5173');
console.log('🔧 Backend API: http://localhost:4000/api');
console.log('📁 File uploads: http://localhost:4000/uploads');
console.log('\n💡 Press Ctrl+C to stop all servers\n');