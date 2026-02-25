// GET /api/health - Health check endpoint
import { NextResponse } from 'next/server';
import { healthCheck as dbHealthCheck } from '@/lib/db';
import { getRedisClient } from '@/lib/db/redis';

export async function GET() {
  try {
    // Check database
    const dbHealthy = await dbHealthCheck();
    
    // Check Redis
    let redisHealthy = false;
    try {
      const redis = await getRedisClient();
      await redis.ping();
      redisHealthy = true;
    } catch {
      redisHealthy = false;
    }
    
    const status = dbHealthy && redisHealthy ? 'healthy' : 'degraded';
    const statusCode = dbHealthy && redisHealthy ? 200 : 503;
    
    return NextResponse.json(
      {
        status,
        timestamp: new Date().toISOString(),
        services: {
          database: dbHealthy ? 'up' : 'down',
          redis: redisHealthy ? 'up' : 'down',
        },
      },
      { status: statusCode }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: 'Health check failed',
      },
      { status: 503 }
    );
  }
}
