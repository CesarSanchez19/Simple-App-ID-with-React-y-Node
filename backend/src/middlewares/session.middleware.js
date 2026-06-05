import session from 'express-session'
import { Redis } from '@upstash/redis'
import RedisStore from 'connect-redis'
import dotenv from 'dotenv'

dotenv.config()

let store = undefined;

if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
  
  store = new RedisStore({
    client: redis,
    prefix: "session:",
  });
}

const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';

export const sessionMiddleware = session({
  store: store,
  secret: process.env.SESSION_SECRET || 'orion_fallback_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: isProduction,
    httpOnly: true,
    sameSite: isProduction ? 'lax' : 'lax',
    maxAge: 1000 * 60 * 60 * 24
  }
})