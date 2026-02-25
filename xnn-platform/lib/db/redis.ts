// Redis client for caching and sessions
import { createClient, RedisClientType } from 'redis';

const redisConfig = {
  url: process.env.REDIS_URL || 'redis://localhost:6379',
  password: process.env.REDIS_PASSWORD || undefined,
};

let redisClient: RedisClientType | null = null;

export async function getRedisClient(): Promise<RedisClientType> {
  if (!redisClient) {
    redisClient = createClient({
      url: redisConfig.url,
      password: redisConfig.password,
    });
    
    redisClient.on('error', (err) => {
      console.error('Redis error:', err);
    });
    
    await redisClient.connect();
  }
  
  return redisClient;
}

// Cache helpers
export async function getCache<T>(key: string): Promise<T | null> {
  try {
    const client = await getRedisClient();
    const value = await client.get(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Redis get error:', error);
    return null;
  }
}

export async function setCache<T>(
  key: string,
  value: T,
  ttlSeconds: number = 3600
): Promise<void> {
  try {
    const client = await getRedisClient();
    await client.setEx(key, ttlSeconds, JSON.stringify(value));
  } catch (error) {
    console.error('Redis set error:', error);
  }
}

export async function deleteCache(key: string): Promise<void> {
  try {
    const client = await getRedisClient();
    await client.del(key);
  } catch (error) {
    console.error('Redis delete error:', error);
  }
}

export async function deleteCachePattern(pattern: string): Promise<void> {
  try {
    const client = await getRedisClient();
    const keys = await client.keys(pattern);
    if (keys.length > 0) {
      await client.del(keys);
    }
  } catch (error) {
    console.error('Redis delete pattern error:', error);
  }
}

// Session helpers
export async function storeSession(
  sessionId: string,
  data: Record<string, any>,
  ttlSeconds: number = 86400 // 24 hours
): Promise<void> {
  await setCache(`session:${sessionId}`, data, ttlSeconds);
}

export async function getSession<T>(sessionId: string): Promise<T | null> {
  return await getCache<T>(`session:${sessionId}`);
}

export async function deleteSession(sessionId: string): Promise<void> {
  await deleteCache(`session:${sessionId}`);
}

// Rate limiting helpers
export async function incrementRateLimit(
  key: string,
  windowSeconds: number
): Promise<number> {
  try {
    const client = await getRedisClient();
    const multi = client.multi();
    multi.incr(key);
    multi.expire(key, windowSeconds);
    const results = await multi.exec();
    return results?.[0] as number || 0;
  } catch (error) {
    console.error('Redis rate limit error:', error);
    return 0;
  }
}

export async function getRateLimitCount(key: string): Promise<number> {
  try {
    const client = await getRedisClient();
    const count = await client.get(key);
    return parseInt(count || '0', 10);
  } catch (error) {
    console.error('Redis get rate limit error:', error);
    return 0;
  }
}

// Article view counter
export async function incrementArticleViews(articleId: string): Promise<number> {
  try {
    const client = await getRedisClient();
    const key = `article:views:${articleId}`;
    const count = await client.incr(key);
    // Set expiry to persist to DB after 1 hour
    await client.expire(key, 3600);
    return count;
  } catch (error) {
    console.error('Redis increment views error:', error);
    return 0;
  }
}

export async function getArticleViews(articleId: string): Promise<number> {
  try {
    const client = await getRedisClient();
    const count = await client.get(`article:views:${articleId}`);
    return parseInt(count || '0', 10);
  } catch (error) {
    console.error('Redis get views error:', error);
    return 0;
  }
}

// Trending articles
export async function incrementArticleScore(articleId: string, score: number = 1): Promise<void> {
  try {
    const client = await getRedisClient();
    const now = Date.now();
    // Use sorted set with timestamp as score for time-based trending
    await client.zAdd('trending:articles', { score: now, value: articleId });
    await client.zIncrBy('article:scores', score, articleId);
  } catch (error) {
    console.error('Redis increment score error:', error);
  }
}

export async function getTrendingArticles(limit: number = 10): Promise<string[]> {
  try {
    const client = await getRedisClient();
    // Get articles from last 24 hours
    const dayAgo = Date.now() - 86400000;
    const articles = await client.zRangeByScore('trending:articles', dayAgo, '+inf', { limit: { offset: 0, count: limit } });
    return articles;
  } catch (error) {
    console.error('Redis get trending error:', error);
    return [];
  }
}

// Close Redis connection
export async function closeRedis(): Promise<void> {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
  }
}
