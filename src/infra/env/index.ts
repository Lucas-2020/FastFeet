import 'dotenv/config';
import { z } from 'zod';

export const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().optional().default(3333),
    DATABASE_URL: z.string(),
    JWT_PRIVATE_KEY: z.string(),
    JWT_PUBLIC_KEY: z.string(),
    AWS_ACCESS_KEY_ID: z.string(),
    AWS_SECRET_ACCESS_KEY: z.string(),
    AWS_REGION: z.string(),
    AWS_S3_BUCKET: z.string(),
    REDIS_HOST: z.string().optional().default('127.0.0.1'),
    REDIS_PORT: z.coerce.number().optional().default(6379),
    REDIS_DB: z.coerce.number().optional().default(0)
})

export const env = envSchema.parse(process.env)

export type Env = z.infer<typeof envSchema>