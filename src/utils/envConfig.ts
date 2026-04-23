import * as dotenv from 'dotenv';

dotenv.config();

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env variable: ${key}`);
  return value;
}

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  standardUser: requireEnv('SAUCE_STANDARD_USER'),
  password: requireEnv('SAUCE_PASSWORD'),
  lockedUser: requireEnv('SAUCE_LOCKED_USER'),
  performanceUser: requireEnv('SAUCE_PERFORMANCE_USER'),
};
