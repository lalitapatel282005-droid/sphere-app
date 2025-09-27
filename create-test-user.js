import bcrypt from 'bcrypt';
import { PasswordService } from './server/lib/password.js';

// Create test user credentials
const testUser = {
  email: 'test@test.com',
  password: 'test123',
  username: 'testuser',
  displayName: 'Test User'
};

console.log('Test User Credentials:');
console.log('Email:', testUser.email);
console.log('Password:', testUser.password);
console.log('Username:', testUser.username);

// Hash the password
const passwordService = new PasswordService();
const hashedPassword = await passwordService.hashPassword(testUser.password);
console.log('Hashed Password:', hashedPassword);

console.log('\nUse these credentials to login:');
console.log('Email/Username: test@test.com or testuser');
console.log('Password: test123');