// pages/api/proxy.ts
import type { NextApiRequest, NextApiResponse } from 'next'
import httpProxy from 'http-proxy'

const proxy = httpProxy.createProxyServer()

export const config = {
  api: {
    bodyParser: false,
  },
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return new Promise<void>((resolve, reject) => {
    // 获取原始 IP（Next.js 放在 x-forwarded-for 头中）
    const forwarded = req.headers['X-Forwarded-For']
    const ip = typeof forwarded === 'string' ? forwarded.split(',')[0] : req.socket.remoteAddress

    // 设置头部，把原始 IP 传给后端
    req.headers['X-Forwarded-For'] = ip || ''

    proxy.web(req, res, {
      target: process.env.HOST,
      changeOrigin: true,
    }, (err) => {
      reject(err)
    })

    proxy.once('proxyRes', () => {
      resolve()
    })
  })
}
