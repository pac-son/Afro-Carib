import { Pool } from '@neondatabase/serverless';

// The Pool allows us to reuse connections in our serverless environment
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});