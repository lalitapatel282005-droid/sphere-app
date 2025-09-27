#!/usr/bin/env node

const http = require('http');
const fs = require('fs');
const path = require('path');

console.log('🔍 Testing Sphere setup...\n');

// Test 1: Check if required files exist
console.log('📁 Checking required files...');
const requiredFiles = [
  'package.json',
  'vite.config.ts',
  'server/index.ts',
  'client/src/main.tsx',
  'client/src/App.tsx',
  '.env'
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.log('\n❌ Some required files are missing. Please check the project structure.');
  process.exit(1);
}

// Test 2: Check environment variables
console.log('\n🔧 Checking environment variables...');
require('dotenv').config();

const requiredEnvVars = ['SESSION_SECRET', 'DATABASE_URL', 'PORT'];
let allEnvVarsSet = true;

requiredEnvVars.forEach(envVar => {
  if (process.env[envVar]) {
    console.log(`✅ ${envVar}`);
  } else {
    console.log(`❌ ${envVar} - NOT SET`);
    allEnvVarsSet = false;
  }
});

if (!allEnvVarsSet) {
  console.log('\n⚠️  Some environment variables are missing. The app may still work with defaults.');
}

// Test 3: Check if ports are available
console.log('\n🌐 Checking port availability...');

function checkPort(port, name) {
  return new Promise((resolve) => {
    const server = http.createServer();
    server.listen(port, () => {
      server.close(() => {
        console.log(`✅ Port ${port} (${name}) - Available`);
        resolve(true);
      });
    });
    server.on('error', () => {
      console.log(`❌ Port ${port} (${name}) - In use`);
      resolve(false);
    });
  });
}

async function checkPorts() {
  const backendAvailable = await checkPort(4000, 'Backend');
  const frontendAvailable = await checkPort(5173, 'Frontend');
  
  console.log('\n📋 Setup Summary:');
  console.log(`Files: ${allFilesExist ? '✅' : '❌'}`);
  console.log(`Environment: ${allEnvVarsSet ? '✅' : '⚠️'}`);
  console.log(`Ports: ${backendAvailable && frontendAvailable ? '✅' : '⚠️'}`);
  
  if (allFilesExist && backendAvailable && frontendAvailable) {
    console.log('\n🚀 Setup looks good! You can run:');
    console.log('   npm install  (if not done already)');
    console.log('   npm run dev  (to start development servers)');
  } else {
    console.log('\n⚠️  There may be some issues. Check the details above.');
  }
}

checkPorts();