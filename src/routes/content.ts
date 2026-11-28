import type { FastifyPluginAsync } from 'fastify'
import { readContent } from '../lib/contentStore.js'

export const contentRoutes: FastifyPluginAsync = async (app) => {
  app.get('/content', async (_request, reply) => {
    try {
      return await readContent()
    } catch (error) {
      app.log.error(error, 'Не удалось прочитать content.json')
      return reply.code(500).send({ error: 'Данные прочитать не удалось' })
    }
  })
}
