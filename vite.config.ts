import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, createServer } from 'vite'
import react from '@vitejs/plugin-react'

function escapeHtml(s: string) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function markdownToText(md: string) {
  return String(md || '')
    .replace(/@\[youtube\]\([a-zA-Z0-9_-]{6,20}\)/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/(\*\*|__|\*|_|\~\~)/g, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^>\s+/gm, '')
    .replace(/^-{3,}$/gm, '')
    .replace(/\|/g, ' ')
    .replace(/\n+/g, ' ')
    .trim()
}

function extractYoutubeId(post: any) {
  if (!post) return null
  if (post.videoId) return post.videoId
  if (post.youtubeId) return post.youtubeId
  const m = String(post.content || '').match(/@\[youtube\]\(([a-zA-Z0-9_-]{6,20})\)/)
  return m ? m[1] : null
}

function getCategoryColor(cat: string) {
  if (cat === 'AI뉴스' || cat === 'AI인사이트' || cat === '실무자동화') {
    return 'dusk-badge-accent'
  }
  if (cat === '개발팁' || cat === 'GEO마케팅') {
    return 'dusk-badge-apricot'
  }
  return 'dusk-badge-muted'
}

const vercelCleanUrlsAndPrerenderPlugin = () => {
  let viteServer: any = null
  let isBuild = false
  return {
    name: 'vercel-clean-urls-and-prerender',
    configResolved(config: any) {
      isBuild = config.command === 'build' && !config.build?.ssr
    },
    configureServer(server: any) {
      viteServer = server
      server.middlewares.use((req: any, res: any, next: any) => {
        if (!req.url) return next()
        const [pathname, query] = req.url.split('?')
        const qs = query ? `?${query}` : ''
        if (pathname === '/news' || pathname === '/news/') {
          req.url = `/news.html${qs}`
        } else if (/^\/news\/(\d+)\/?$/.test(pathname)) {
          const m = pathname.match(/^\/news\/(\d+)\/?$/)
          const pid = m ? Number(m[1]) : 0
          try {
            const boardPath = path.join(process.cwd(), 'public', 'data', 'board.json')
            const posts = JSON.parse(fs.readFileSync(boardPath, 'utf8'))
            if (!Array.isArray(posts) || !posts.some((p: any) => Number(p.id) === pid)) {
              res.statusCode = 404
            }
          } catch {}
          req.url = `/news-detail.html${qs}`
        } else if (pathname === '/news-detail') {
          req.url = `/news-detail.html${qs}`
        } else if (pathname === '/admin') {
          req.url = `/admin.html${qs}`
        } else if (pathname === '/news-write' || pathname === '/write') {
          req.url = `/news-write.html${qs}`
        } else if (pathname === '/authors/admin-park' || pathname === '/authors/admin-park/') {
          req.url = `/authors/admin-park/index.html${qs}`
        } else if (pathname === '/authors/cojungsa' || pathname === '/authors/cojungsa/') {
          req.url = `/authors/cojungsa/index.html${qs}`
        } else if (pathname === '/about' || pathname === '/about/') {
          req.url = `/about.html${qs}`
        } else if (pathname === '/contact' || pathname === '/contact/') {
          req.url = `/contact.html${qs}`
        } else if (pathname === '/privacy' || pathname === '/privacy/') {
          req.url = `/privacy.html${qs}`
        }
        next()
      })
    },
    transformIndexHtml: {
      order: 'post' as const,
      async handler(html: string) {
        if (!viteServer || !html.includes('<div id="root"></div>')) return html
        try {
          const { render } = await viteServer.ssrLoadModule('/src/entry-server.tsx')
          const appHtml = render()
          return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
        } catch {
          return html
        }
      }
    },
    async closeBundle() {
      if (!isBuild) return
      const rootDir = process.cwd()
      const distDir = path.join(rootDir, 'dist')
      const indexHtmlPath = path.join(distDir, 'index.html')
      if (fs.existsSync(indexHtmlPath)) {
        const ssrServer = await createServer({
          configFile: false,
          plugins: [react()],
          server: { middlewareMode: true },
          appType: 'custom'
        })
        try {
          const { render } = await ssrServer.ssrLoadModule('/src/entry-server.tsx')
          const appHtml = render()
          let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8')
          indexHtml = indexHtml.replace(
            /<div id="root"><\/div>/,
            `<div id="root">${appHtml}</div>`
          )
          fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8')
        } finally {
          await ssrServer.close()
        }
      }

      const newsHtmlPath = path.join(distDir, 'news.html')
      const boardJsonPath = path.join(rootDir, 'public', 'data', 'board.json')
      if (fs.existsSync(newsHtmlPath) && fs.existsSync(boardJsonPath)) {
        const posts = JSON.parse(fs.readFileSync(boardJsonPath, 'utf8'))
        if (Array.isArray(posts) && posts.length > 0) {
          const listHtml = posts.map((p: any) => {
            const summary = (p.description && String(p.description).trim()) || markdownToText(p.content || '').slice(0, 120)
            const categoryColor = getCategoryColor(p.category)
            const videoId = extractYoutubeId(p)
            const thumbSrc = p.thumbnailUrl || (videoId ? `https://i.ytimg.com/vi/${videoId}/sddefault.jpg` : '')
            const thumbHtml = videoId
              ? `<div class="relative w-full sm:w-48 aspect-video sm:aspect-auto sm:h-28 shrink-0 rounded-lg overflow-hidden bg-black border border-border"><img src="${thumbSrc}" alt="${escapeHtml(p.title || '')}" width="320" height="180" class="w-full h-full object-cover" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${videoId}/hqdefault.jpg';"><span class="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white flex items-center gap-0.5"><span class="material-symbols-outlined text-[12px] text-red-500" aria-hidden="true">play_arrow</span>영상</span></div>`
              : ''
            return `<a href="/news/${p.id}" class="news-item flex flex-col sm:flex-row gap-4 p-lg rounded-xl cursor-pointer block no-underline">${thumbHtml}<div class="flex flex-col gap-2 flex-1 min-w-0"><div class="flex flex-wrap items-center gap-2.5"><span class="px-2.5 py-0.5 rounded-full font-label-sm text-[11px] font-bold ${categoryColor}">${escapeHtml(p.category || '')}</span><span class="text-muted font-label-sm text-xs">${escapeHtml(p.date || '')}</span><span class="text-muted font-label-sm text-xs">· 작성자 코중사</span></div><h2 class="font-heading-md text-lg font-bold text-on-surface mt-0.5">${escapeHtml(p.title || '')}</h2><p class="text-grey-600 font-body-md text-body-md line-clamp-2 leading-relaxed">${escapeHtml(summary)}</p></div></a>`
          }).join('')

          let newsHtml = fs.readFileSync(newsHtmlPath, 'utf8')
          newsHtml = newsHtml.replace(
            /<div id="news-list"[^>]*>[\s\S]*?<\/div>\s*<div id="pagination"/,
            `<div id="news-list" class="space-y-4" aria-live="polite">${listHtml}</div>\n      <div id="pagination"`
          )
          fs.writeFileSync(newsHtmlPath, newsHtml, 'utf8')
        }
      }
    }
  }
}

export default defineConfig({
  plugins: [react(), vercelCleanUrlsAndPrerenderPlugin()],
  build: {
    emptyOutDir: false
  }
})
