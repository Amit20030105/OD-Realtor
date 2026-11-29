import { createClient } from 'redis';
import { Request, Response, NextFunction } from 'express';

const redisClient: any = { isReady: false };

export const cache = (ttlSeconds: number) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!redisClient.isReady) return next();
    
    // Create deterministic cache key from query params
    const keys = Object.keys(req.query).sort();
    const queryStr = keys.map(k => `${k}=${req.query[k]}`).join('&');
    const cacheKey = `cache:${req.path}?${queryStr}`;

    try {
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        res.setHeader('X-Cache', 'HIT');
        res.setHeader('Cache-Control', `public, s-maxage=${ttlSeconds}`);
        return res.json(JSON.parse(cached));
      }
      
      const originalJson = res.json.bind(res);
      res.json = (body: any) => {
        redisClient.setEx(cacheKey, ttlSeconds, JSON.stringify(body)).catch(console.error);
        res.setHeader('X-Cache', 'MISS');
        res.setHeader('Cache-Control', `public, s-maxage=${ttlSeconds}`);
        return originalJson(body);
      };
      
      next();
    } catch (err) {
      next();
    }
  };
};

export const bump = async (entity: string) => {
  if (!redisClient.isReady) return;
  try {
    const keys = await redisClient.keys(`cache:/api/${entity}*`);
    if (keys.length > 0) {
      await redisClient.del(keys);
    }
  } catch (err) {
    console.error('Cache bump failed', err);
  }
};
