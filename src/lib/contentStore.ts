import { readFile } from 'node:fs/promises'
import path from 'node:path'

// Путь считается от папки запуска (backend), поэтому работает и в dev, и в dist.
const CONTENT_FILE = path.resolve(process.cwd(), 'data', 'content.json')

/** Читает контент визитки из JSON-файла. Замены БД пока нет намеренно. */
export async function readContent(): Promise<unknown> {
  const raw = await readFile(CONTENT_FILE, 'utf8')
  return JSON.parse(raw) as unknown
}
