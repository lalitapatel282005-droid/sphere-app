import { initializeDatabase, db } from './server/db';
import { users } from '@shared/schema';
import bcrypt from 'bcrypt';

async function createTestUser() {
  try {
    await initializeDatabase();
    
    const hashedPassword = await bcrypt.hash('test123', 10);
    
    const testUser = await db.insert(users).values({
      username: 'testuser',
      email: 'test@example.com',
      password: hashedPassword,
      displayName: 'Test User',
      bio: 'This is a test user for Sphere'
    }).returning();
    
    console.log('Test user created successfully:', testUser[0]);
  } catch (error) {
    console.error('Error creating test user:', error);
  }
}

createTestUser();