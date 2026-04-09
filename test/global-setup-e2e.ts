import { execSync } from 'node:child_process'
import { config } from 'dotenv'

export default async function globalSetup() {
  config({ path: '.env.test' })

  execSync('yarn prisma migrate reset --force', {
    stdio: 'inherit',
    env: {
      ...process.env,
      DATABASE_URL: process.env.DATABASE_URL,
    },
  })
}