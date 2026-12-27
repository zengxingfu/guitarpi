import { cp, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const dist = join(root, 'dist')
const docs = join(root, 'docs')

if (!existsSync(dist)) {
  throw new Error('dist/ 不存在，请先运行 npm run docs:build')
}

await rm(docs, { recursive: true, force: true })
await cp(dist, docs, { recursive: true })
await writeFile(join(docs, '.nojekyll'), '')
await writeFile(join(docs, 'CNAME'), 'guitarpi.cn\n')

console.log('已把 dist/ 发布到 docs/，推送到 GitHub master 后由 GitHub Pages 自动部署。')
