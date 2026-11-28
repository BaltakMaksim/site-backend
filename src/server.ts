import { existsSync } from 'node:fs'
import cors from '@fastify/cors'
import Fastify from 'fastify'
import { contentRoutes } from './routes/content.js'
import { healthRoutes } from './routes/health.js'

// .env не обязателен: без него используются значения по умолчанию.
if (existsSync('.env')) {
  process.loadEnvFile('.env')
}

const port = Number(process.env.PORT ?? 3002)
const host = process.env.HOST ?? '127.0.0.1'

const app = Fastify({ logger: true })

await app.register(cors, {
  // На время разработки фронт живёт на другом порту, поэтому разрешаем любой origin.
  origin: process.env.NODE_ENV === 'production' ? false : true,
  credentials: true,
})

await app.register(healthRoutes, { prefix: '/api' })
await app.register(contentRoutes, { prefix: '/api' })

try {
  await app.listen({ port, host })
} catch (error) {
  app.log.error(error)
  process.exit(1)
}
