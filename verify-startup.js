#!/usr/bin/env node

const http = require('http');

console.log('🔍 Verifying Sphere startup...');

// Test backend server
function testBackend() {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 4000,
      path: '/api/test',
      method: 'GET'
    }, (res) => {
      console.log('✅ Backend server is responding');
      resolve(true);
    });
    
    req.on('error', () => {
      console.log('❌ Backend server is not responding');
      resolve(false);
    });
    
    req.setTimeout(5000, () => {
      console.log('⏰ Backend server timeout');
      resolve(false);
    });
    
    req.end();
  });
}

// Test frontend server (if running separately)
function testFrontend() {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 5173,
      path: '/',
      method: 'GET'
    }, (res) => {
      console.log('✅ Frontend server is responding');
      resolve(true);
    });
    
    req.on('error', () => {
      console.log('❌ Frontend server is not responding (this is OK if using single server mode)');
      resolve(false);
    });
    
    req.setTimeout(3000, () => {
      console.log('⏰ Frontend server timeout (this is OK if using single server mode)');
      resolve(false);
    });
    
    req.end();
  });
}

async function verify() {
  console.log('\n🔍 Testing servers...');
  
  const backendOk = await testBackend();
  const frontendOk = await testFrontend();
  
  console.log('\n📋 Status Summary:');
  console.log(`Backend (port 4000): ${backendOk ? '✅' : '❌'}`);
  console.log(`Frontend (port 5173): ${frontendOk ? '✅' : '⚠️  (OK if using single server)'}`);
  
  if (backendOk) {
    console.log('\n🎉 Sphere is ready!');
    console.log('🌐 Open http://localhost:4000 in your browser');
  } else {
    console.log('\n⚠️  Backend server is not running. Start it with: npm run dev:server');
  }
}

// Wait a bit for servers to start, then verify
setTimeout(verify, 3000);