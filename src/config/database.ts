import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

// Validate DATABASE_URL
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in environment variables');
}

// Parse connection string manually for pg Pool
const connectionString = process.env.DATABASE_URL;

// Create PostgreSQL connection pool with explicit configuration
const pool = new pg.Pool({
    connectionString: connectionString,
});

// Create adapter
const adapter = new PrismaPg(pool);

// Create a single instance of PrismaClient with adapter
const prisma = new PrismaClient({
    adapter,
    log: ['query', 'info', 'warn', 'error'], // Enable logging for development
});

// Handle graceful shutdown
process.on('beforeExit', async () => {
    await prisma.$disconnect();
    await pool.end();
});

export default prisma;
