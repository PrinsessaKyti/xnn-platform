// Database connection and utilities
import { Pool, PoolClient, QueryResult } from 'pg';

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'xnn_platform',
  user: process.env.DB_USER || 'xnn_user',
  password: process.env.DB_PASSWORD || '',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  max: 20, // Maximum pool size
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
};

// Create connection pool
const pool = new Pool(dbConfig);

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected database pool error:', err);
});

// Query helper with type safety
export async function query<T = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> {
  const start = Date.now();
  try {
    const result = await pool.query<T>(text, params);
    const duration = Date.now() - start;
    
    // Log slow queries in development
    if (process.env.NODE_ENV === 'development' && duration > 100) {
      console.log('Slow query:', { text: text.substring(0, 100), duration, rows: result.rowCount });
    }
    
    return result;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Transaction helper
export async function withTransaction<T>(
  callback: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

// Get a client from the pool
export async function getClient(): Promise<PoolClient> {
  return await pool.connect();
}

// Close pool (for graceful shutdown)
export async function closePool(): Promise<void> {
  await pool.end();
}

// Health check
export async function healthCheck(): Promise<boolean> {
  try {
    await pool.query('SELECT 1');
    return true;
  } catch {
    return false;
  }
}

// Build dynamic query with filters
interface QueryBuilderOptions {
  table: string;
  columns?: string[];
  where?: Record<string, any>;
  orderBy?: string;
  orderDirection?: 'ASC' | 'DESC';
  limit?: number;
  offset?: number;
}

export function buildQuery(options: QueryBuilderOptions): { text: string; params: any[] } {
  const { table, columns = ['*'], where = {}, orderBy, orderDirection = 'DESC', limit, offset } = options;
  
  let text = `SELECT ${columns.join(', ')} FROM ${table}`;
  const params: any[] = [];
  const whereConditions: string[] = [];
  
  // Build WHERE clause
  Object.entries(where).forEach(([key, value], index) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        whereConditions.push(`${key} = ANY($${index + 1})`);
        params.push(value);
      } else {
        whereConditions.push(`${key} = $${index + 1}`);
        params.push(value);
      }
    }
  });
  
  if (whereConditions.length > 0) {
    text += ` WHERE ${whereConditions.join(' AND ')}`;
  }
  
  // Add ORDER BY
  if (orderBy) {
    text += ` ORDER BY ${orderBy} ${orderDirection}`;
  }
  
  // Add LIMIT and OFFSET
  if (limit) {
    params.push(limit);
    text += ` LIMIT $${params.length}`;
  }
  
  if (offset) {
    params.push(offset);
    text += ` OFFSET $${params.length}`;
  }
  
  return { text, params };
}

// Pagination helper
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export function getPagination(params: PaginationParams): { limit: number; offset: number } {
  const limit = Math.min(Math.max(params.limit || 20, 1), 100); // Max 100 items per page
  const offset = ((params.page || 1) - 1) * limit;
  return { limit, offset };
}

// Search query builder
export function buildSearchQuery(
  table: string,
  searchTerm: string,
  searchColumns: string[],
  additionalFilters: Record<string, any> = {}
): { text: string; params: any[] } {
  const params: any[] = [searchTerm];
  
  const searchConditions = searchColumns.map((col, i) => 
    `to_tsvector('english', ${col}) @@ plainto_tsquery('english', $1)`
  );
  
  let text = `SELECT * FROM ${table} WHERE (${searchConditions.join(' OR ')})`;
  
  // Add additional filters
  Object.entries(additionalFilters).forEach(([key, value], index) => {
    if (value !== undefined && value !== null) {
      params.push(value);
      text += ` AND ${key} = $${params.length}`;
    }
  });
  
  text += ` ORDER BY ts_rank(to_tsvector('english', ${searchColumns[0]}), plainto_tsquery('english', $1)) DESC`;
  
  return { text, params };
}

export default pool;
