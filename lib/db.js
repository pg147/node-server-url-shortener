// Environment variable config
import 'dotenv/config';

// Drizzle ORM
import { drizzle } from 'drizzle-orm/node-postgres';

// Postgres utilities
import { Pool } from 'pg';

// Database schema
import * as schema from '../models/index.js';

// Create a new pool
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });
