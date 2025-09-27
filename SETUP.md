# Sphere Development Setup

## Quick Fix for Proxy Issues

If you're experiencing proxy or connection issues, run this command first:

```bash
npm run fix
```

This will automatically:
- ✅ Fix environment variables
- ✅ Create required directories
- ✅ Update configuration files
- ✅ Add helpful scripts

## Development Modes

### Option 1: Dual Server Mode (Recommended for Development)
```bash
npm run dev
```
- Frontend: http://localhost:5173
- Backend API: http://localhost:4000/api
- Hot reload for both frontend and backend

### Option 2: Single Server Mode (Production-like)
```bash
npm run dev:single
```
- Everything: http://localhost:4000
- Backend serves both API and frontend

## Verification

Check if everything is working:
```bash
npm run dev:verify
```

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill processes on ports 4000 and 5173
   npx kill-port 4000 5173
   ```

2. **Proxy not working**
   ```bash
   npm run fix
   npm run dev
   ```

3. **Database connection issues**
   - Check your `.env` file
   - Make sure PostgreSQL is running
   - Run: `npm run db:push`

4. **Module not found errors**
   ```bash
   npm run reset  # Clean install
   ```

### Environment Variables

Required in `.env`:
```env
SESSION_SECRET=your-secret-key
DATABASE_URL=postgresql://user:password@localhost:5432/sphere
PORT=4000
NODE_ENV=development
```

### File Structure

```
sphere/
├── client/          # React frontend
├── server/          # Express backend
├── shared/          # Shared types/schemas
├── uploads/         # File uploads
└── .env            # Environment variables
```

## Development Workflow

1. **Start development servers**
   ```bash
   npm run dev
   ```

2. **Make changes to code**
   - Frontend changes auto-reload
   - Backend changes auto-restart

3. **Test your changes**
   - Frontend: http://localhost:5173
   - API: http://localhost:4000/api/test

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

- `GET /api/test` - Health check
- `POST /api/login` - User login
- `POST /api/register` - User registration
- `GET /api/posts/feed` - Get posts feed
- `GET /api/users/me` - Get current user

## Need Help?

1. Run the fix script: `npm run fix`
2. Check the verification: `npm run dev:verify`
3. Look at the console logs for specific errors
4. Make sure all required services are running

## Production Deployment

1. Set production environment variables
2. Build the application: `npm run build`
3. Start production server: `npm start`
4. Server runs on the PORT environment variable (default: 4000)