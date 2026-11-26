import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool, type PoolConfig } from 'pg';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

function parseNeonPoolConfig(rawUrl: string): PoolConfig {
  const parsed = new URL(rawUrl);
  const sslMode = parsed.searchParams.get('sslmode');
  const requiresSsl = sslMode !== 'disable';

  return {
    host: parsed.hostname,
    port: parsed.port ? Number(parsed.port) : 5432,
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database: parsed.pathname.replace(/^\//, ''),
    ssl: requiresSsl ? { rejectUnauthorized: true } : false,
    max: 10,
    connectionTimeoutMillis: 15000,
    idleTimeoutMillis: 30000,
  };
}

export function isDatabaseConfigured(): boolean {
  const raw = process.env.DATABASE_URL?.trim();
  return Boolean(raw && raw !== 'MY_NEON_DATABASE_URL' && raw.startsWith('postgres'));
}

export function getDb(): NodePgDatabase<typeof schema> | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!global._postgresPool) {
    const poolConfig = parseNeonPoolConfig(process.env.DATABASE_URL!.trim());
    global._postgresPool = new Pool(poolConfig);

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle PostgreSQL pool client:', err);
    });
  }

  return drizzle(global._postgresPool, { schema });
}
