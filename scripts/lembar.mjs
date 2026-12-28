import { readdirSync } from 'node:fs'
import sharp from 'sharp'
const files = readdirSync('public/foto').sort()
const W = 320, H = 220, K = 5
const layer = await Promise.all(files.map(async (f, i) => ({
  input: await sharp(`public/foto/${f}`).resize(W, H).composite([{ input: Buffer.from(`<svg width="${W}" height="24"><rect width="${W}" height="24" fill="#000"/><text x="6" y="17" fill="#fff" font-size="15" font-family="Arial">${f.replace('.webp', '')}</text></svg>`), gravity: 'south' }]).png().toBuffer(),
  left: (i % K) * W, top: Math.floor(i / K) * H,
})))
await sharp({ create: { width: W * K, height: Math.ceil(files.length / K) * H, channels: 3, background: '#000' } }).composite(layer).jpeg({ quality: 80 }).toFile(process.argv[2])
