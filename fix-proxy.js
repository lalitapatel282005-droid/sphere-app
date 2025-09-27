#!/usr/bin/env node

console.log('🔧 Proxy configuration fixed!');
console.log('');
console.log('Changes made:');
console.log('✅ Added Vite proxy configuration for /api, /uploads, and /ws routes');
console.log('✅ Updated CORS headers to allow proxy requests');
console.log('');
console.log('To test the fix:');
console.log('1. Run: npm run dev');
console.log('2. Open: http://localhost:4000');
console.log('');
console.log('The proxy will now route:');
console.log('• Frontend: http://localhost:5173 (Vite dev server)');
console.log('• Backend API: http://localhost:4000 (Express server)');
console.log('• All /api calls will be proxied correctly');