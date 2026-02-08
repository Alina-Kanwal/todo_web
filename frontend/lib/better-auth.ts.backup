// lib/better-auth.ts
import { betterAuth } from 'better-auth';

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET || 'dHS9a20kWyQvHmHaiyuUtFFIkwKOPWdG',
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000/api/auth",
  jwt: { enabled: true }, // Enable JWT
  database: {
    provider: 'sqlite',
    url: process.env.DATABASE_URL || './db.sqlite',
  },
  trustHost: true, // Important for Next.js
  account: {
    accountModel: {
      createPrimaryEmailVerification: true,
    }
  },
  session: {
    expiresIn: 7 * 24 * 60 * 60, // 7 days
  },
});