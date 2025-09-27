#!/usr/bin/env node

console.log('🔧 Testing proxy configuration...\n');

const testUrls = [
  'http://localhost:5173/api/health',
  'http://127.0.0.1:5173/api/health',
  'http://localhost:4000/api/health'
];

async function testProxy() {
  for (const url of testUrls) {
    try {
      const response = await fetch(url);
      console.log(`✅ ${url} - Status: ${response.status}`);
    } catch (error) {
      console.log(`❌ ${url} - Error: ${error.message}`);
    }
  }
}

testProxy();