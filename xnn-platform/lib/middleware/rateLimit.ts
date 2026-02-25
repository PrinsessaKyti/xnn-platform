// Rate limiting middleware
import { NextRequest, NextResponse } from 'next/server';
import { getRateLimitCount, incrementRateLimit } from '@/lib/db/redis';

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  keyPrefix?: string;
}

// Default rate limits
const DEFAULT_LIMITS: Record<string, RateLimitConfig> = {
  // General API requests
  api: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 100,
    keyPrefix: 'ratelimit:api',
  },
  // Authentication endpoints
  auth: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5,
    keyPrefix: 'ratelimit:auth',
  },
  // Article creation
  article: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 10,
    keyPrefix: 'ratelimit:article',
  },
  // Comments
  comment: {
    windowMs: 5 * 60 * 1000, // 5 minutes
    maxRequests: 10,
    keyPrefix: 'ratelimit:comment',
  },
  // Search
  search: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 30,
    keyPrefix: 'ratelimit:search',
  },
};

// Get client IP
function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  const realIp = req.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIp) {
    return realIp;
  }
  
  return 'unknown';
}

// Rate limit middleware factory
export function rateLimit(type: keyof typeof DEFAULT_LIMITS = 'api') {
  const config = DEFAULT_LIMITS[type];
  
  return async (req: NextRequest): Promise<NextResponse | null> => {
    const clientIp = getClientIp(req);
    const key = `${config.keyPrefix}:${clientIp}`;
    
    // Get current count
    const currentCount = await getRateLimitCount(key);
    
    // Check if limit exceeded
    if (currentCount >= config.maxRequests) {
      const retryAfter = Math.ceil(config.windowMs / 1000);
      
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'Too many requests. Please try again later.',
          },
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': config.maxRequests.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': retryAfter.toString(),
            'Retry-After': retryAfter.toString(),
          },
        }
      );
    }
    
    // Increment counter
    await incrementRateLimit(key, Math.ceil(config.windowMs / 1000));
    
    // Add rate limit headers to response
    const remaining = Math.max(0, config.maxRequests - currentCount - 1);
    
    // Store remaining count in request for later use
    req.headers.set('x-ratelimit-remaining', remaining.toString());
    
    return null;
  };
}

// Strict rate limit for sensitive operations
export function strictRateLimit(maxRequests: number = 3, windowMinutes: number = 15) {
  return async (req: NextRequest): Promise<NextResponse | null> => {
    const clientIp = getClientIp(req);
    const path = req.nextUrl.pathname;
    const key = `ratelimit:strict:${path}:${clientIp}`;
    
    const windowSeconds = windowMinutes * 60;
    const currentCount = await getRateLimitCount(key);
    
    if (currentCount >= maxRequests) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: `Too many attempts. Please try again in ${windowMinutes} minutes.`,
          },
        },
        { status: 429 }
      );
    }
    
    await incrementRateLimit(key, windowSeconds);
    
    return null;
  };
}

// Burst rate limit for high-traffic endpoints
export function burstRateLimit(maxRequests: number = 10, windowSeconds: number = 1) {
  return async (req: NextRequest): Promise<NextResponse | null> => {
    const clientIp = getClientIp(req);
    const key = `ratelimit:burst:${clientIp}`;
    
    const currentCount = await getRateLimitCount(key);
    
    if (currentCount >= maxRequests) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'Request rate too high. Please slow down.',
          },
        },
        { status: 429 }
      );
    }
    
    await incrementRateLimit(key, windowSeconds);
    
    return null;
  };
}
