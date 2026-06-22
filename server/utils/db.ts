import { promises as fs } from 'node:fs'
import { dirname, join } from 'node:path'

const DATA_DIR = join(process.cwd(), 'server', 'data')

async function ensureDir(filePath: string) {
  await fs.mkdir(dirname(filePath), { recursive: true })
}

export async function readJson<T>(file: string, fallback: T): Promise<T> {
  const path = join(DATA_DIR, file)
  try {
    const text = await fs.readFile(path, 'utf-8')
    return JSON.parse(text) as T
  } catch (err: any) {
    if (err?.code === 'ENOENT') return fallback
    throw err
  }
}

export async function writeJson<T>(file: string, data: T): Promise<void> {
  const path = join(DATA_DIR, file)
  await ensureDir(path)
  await fs.writeFile(path, JSON.stringify(data, null, 2), 'utf-8')
}
