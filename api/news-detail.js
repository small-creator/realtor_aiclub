import fs from 'fs';
import path from 'path';

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCategoryColor(category) {
  switch (category) {
    case '실무자동화':
      return 'dusk-badge-accent';
    case 'AI인사이트':
    case 'GEO마케팅':
      return 'dusk-badge-apricot';
    default:
      return 'dusk-badge-muted';
  }
}

function extractYoutubeId(post) {
  if (!post) return '';
  if (post.videoId && /^[a-zA-Z0-9_-]{11}$/.test(String(post.videoId).trim())) {
    return String(post.videoId).trim();
  }
  const src = String(post.content || '');
  const patterns = [
    /@\[youtube\]\(([a-zA-Z0-9_-]{11})\)/,
    /img\.youtube\.com\/vi\/([a-zA-Z0-9_-]{11})/,
    /i\.ytimg\.com\/vi\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/(?:watch\?v=|shorts\/|embed\/)([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/
  ];
  for (const re of patterns) {
    const m = src.match(re);
    if (m && m[1]) return m[1];
  }
  return '';
}

function markdownToText(src) {
  if (!src) return '';
  return src
    .replace(/```[\s\S]*?```/g, '')
    .replace(/@\[youtube\]\([^)]+\)/g, '')
    .replace(/\[!\[[^\]]*\]\([^)]+\)\]\([^)]+\)/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/~~(.+?)~~/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^[-*]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/^>\s+/gm, '')
    .replace(/^-{3,}$/gm, '')
    .replace(/\n+/g, ' ')
    .trim();
}

function buildMetaDescription(post) {
  if (!post) return '';
  if (post.description && String(post.description).trim()) {
    return String(post.description).trim();
  }
  const lines = String(post.content || '').split('\n');
  for (const rawLine of lines) {
    const s = rawLine.trim();
    if (!s || s.includes('핵심 요약') || s.includes('TL;DR') || s.startsWith('#') || s.startsWith('@[youtube]')) {
      continue;
    }
    const cleaned = markdownToText(s.replace(/^>?\s*[-*]\s*/, ''));
    if (cleaned.length >= 40) {
      if (cleaned.length <= 120) return cleaned;
      const cut = cleaned.slice(0, 118).replace(/[,·\s]+[^\s,·]*$/, '');
      return cut.endsWith('다.') ? cut : `${cut}.`;
    }
  }
  const fallback = markdownToText(String(post.content || '').replace(/\[핵심 요약\s*\(TL;DR\)\]/gi, '')).slice(0, 118);
  return fallback;
}

function renderMarkdown(src) {
  if (!src) return '';
  const cleanedSrc = String(src).replace(/^\s*#\s+[^\n]+\n+/, '');
  const lines = cleanedSrc.split('\n');
  let html = '';
  let inCode = false, codeLines = [];
  let listType = '', listItems = [];
  let tableRows = [];

  function flushList() {
    if (!listItems.length) return '';
    const tag = listType === 'ol' ? 'ol' : 'ul';
    const cls = listType === 'ol' ? 'list-decimal' : 'list-disc';
    const r = `<${tag} class="${cls} list-inside my-2 pl-4 space-y-1">${listItems.map(i => `<li>${i}</li>`).join('')}</${tag}>`;
    listItems = []; listType = '';
    return r;
  }

  function flushTable() {
    if (!tableRows.length) return '';
    let tHtml = '<div class="overflow-x-auto my-4"><table class="w-full text-left border-collapse border border-gray-800 text-sm">';
    tableRows.forEach((row, idx) => {
      const cells = row.split('|').slice(1, -1).map(c => c.trim());
      if (idx === 0) {
        tHtml += '<thead class="bg-gray-900 border-b border-gray-800 text-cyan-400"><tr>' + cells.map(c => `<th class="p-3 border-r border-gray-800 font-semibold">${inline(c)}</th>`).join('') + '</tr></thead><tbody>';
      } else if (row.includes('---')) {
        return;
      } else {
        tHtml += '<tr class="border-b border-gray-800/60 hover:bg-gray-800/30">' + cells.map(c => `<td class="p-3 border-r border-gray-800/60 text-gray-300">${inline(c)}</td>`).join('') + '</tr>';
      }
    });
    tHtml += '</tbody></table></div>';
    tableRows = [];
    return tHtml;
  }

  function inline(text) {
    return text.split('`').map((p, i) => {
      if (i % 2 === 1) return `<code class="bg-gray-800 px-1 rounded text-sm font-mono text-cyan-400">${escapeHtml(p)}</code>`;
      let s = escapeHtml(p);
      s = s.replace(/\[!\[([^\]]*)\]\((https?:\/\/[^)]+)\)\]\((https?:\/\/[^)]+)\)/g, '<a href="$3" target="_blank" rel="noopener noreferrer" class="block my-3"><img src="$2" alt="$1" loading="lazy" class="rounded-lg max-w-full h-auto"></a>');
      s = s.replace(/!\[([^\]]*)\]\((https?:\/\/[^)]+|\/[^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" class="my-4 rounded-xl border border-border max-w-full h-auto">');
      s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*(.+?)\*/g, '<em>$1</em>');
      s = s.replace(/~~(.+?)~~/g, '<del>$1</del>');
      s = s.replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, '<a href="$2" class="text-primary underline font-medium">$1</a>');
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+|mailto:[^)]+)\)/g, '<a href="$2" class="text-primary underline" target="_blank" rel="noopener noreferrer">$1</a>');
      return s;
    }).join('');
  }

  for (const line of lines) {
    if (line.startsWith('```')) {
      if (inCode) {
        html += flushList() + flushTable() + `<pre class="bg-gray-900 border border-gray-800 rounded-lg p-4 overflow-x-auto my-3"><code class="text-sm font-mono text-gray-300">${escapeHtml(codeLines.join('\n'))}</code></pre>`;
        inCode = false; codeLines = [];
      } else {
        html += flushList() + flushTable(); inCode = true;
      }
      continue;
    }
    if (inCode) { codeLines.push(line); continue; }

    const ytm = line.trim().match(/^@\[youtube\]\(([a-zA-Z0-9_-]{11})\)$/);
    if (ytm) {
      html += flushList() + flushTable();
      const vid = ytm[1];
      html += `<div class="my-6 overflow-hidden rounded-xl border border-gray-800 bg-black aspect-video"><iframe class="w-full h-full" src="https://www.youtube.com/embed/${vid}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>`;
      continue;
    }

    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      html += flushList();
      tableRows.push(line.trim());
      continue;
    } else if (tableRows.length > 0) {
      html += flushTable();
    }

    const hm = line.match(/^(#{1,6})\s+(.*)/);
    if (hm) {
      html += flushList() + flushTable();
      const level = Math.max(2, hm[1].length);
      const sz = ['text-2xl', 'text-xl', 'text-lg', 'text-base', 'text-sm', 'text-xs'][level - 1];
      html += `<h${level} class="${sz} font-bold my-3 text-cyan-400">${inline(hm[2])}</h${level}>`;
      continue;
    }
    if (/^-{3,}$/.test(line.trim())) { html += flushList() + flushTable() + '<hr class="my-4 border-gray-800">'; continue; }
    if (line.startsWith('> ')) { html += flushList() + flushTable() + `<blockquote class="border-l-4 border-cyan-500 pl-4 my-2 text-gray-400 italic">${inline(line.slice(2))}</blockquote>`; continue; }

    const ulm = line.match(/^[-*]\s+(.*)/);
    if (ulm) { if (listType && listType !== 'ul') html += flushList(); listType = 'ul'; listItems.push(inline(ulm[1])); continue; }
    const olm = line.match(/^\d+\.\s+(.*)/);
    if (olm) { if (listType && listType !== 'ol') html += flushList(); listType = 'ol'; listItems.push(inline(olm[1])); continue; }

    html += flushList() + flushTable();
    if (line.trim() === '') { html += '<br>'; continue; }
    html += `<p class="my-1 leading-relaxed">${inline(line)}</p>`;
  }
  html += flushList() + flushTable();
  if (inCode) html += `<pre class="bg-gray-900 border border-gray-800 rounded-lg p-4 overflow-x-auto my-3"><code class="text-sm font-mono text-gray-300">${escapeHtml(codeLines.join('\n'))}</code></pre>`;
  return html;
}

const SERIES_GROUPS = [
  [6, 34],
  [22, 23, 28, 3],
  [17, 19, 20],
  [9, 10, 12, 29],
  [2, 30, 32],
  [15, 24, 25],
  [11, 27, 31, 14],
  [4, 5],
  [7, 8, 21],
  [16, 26, 33]
];

function buildRelatedPostsHtml(post, allPosts) {
  if (!post || !Array.isArray(allPosts) || allPosts.length <= 1) return '';
  const picked = [];
  const seen = new Set([Number(post.id)]);

  const group = SERIES_GROUPS.find(g => g.includes(Number(post.id)));
  if (group) {
    group.forEach(sid => {
      if (!seen.has(sid)) {
        const found = allPosts.find(p => Number(p.id) === sid);
        if (found) {
          seen.add(sid);
          picked.push({ item: found, isSeries: true });
        }
      }
    });
  }

  allPosts.forEach(p => {
    const pid = Number(p.id);
    if (!seen.has(pid) && p.category === post.category && picked.length < 4) {
      seen.add(pid);
      picked.push({ item: p, isSeries: false });
    }
  });

  allPosts.forEach(p => {
    const pid = Number(p.id);
    if (!seen.has(pid) && picked.length < 4) {
      seen.add(pid);
      picked.push({ item: p, isSeries: false });
    }
  });

  if (!picked.length) return '';

  const cardsHtml = picked.slice(0, 4).map(({ item, isSeries }) => {
    const catColor = getCategoryColor(item.category);
    const badgeLabel = isSeries ? '시리즈 연결 글' : escapeHtml(item.category || '');
    const badgeClass = isSeries ? 'dusk-badge-apricot' : catColor;
    return `
      <a href="/news/${item.id}" class="news-item p-4 rounded-xl block no-underline">
        <div class="flex items-center gap-2 mb-2">
          <span class="px-2 py-0.5 rounded-full font-label-sm text-[11px] font-bold ${badgeClass}">${badgeLabel}</span>
          <span class="text-muted font-label-sm text-xs">${escapeHtml(item.date || '')}</span>
        </div>
        <h3 class="font-heading-md text-sm md:text-base font-bold text-on-surface line-clamp-2 leading-snug">${escapeHtml(item.title || '')}</h3>
      </a>
    `;
  }).join('');

  return `
    <section class="mt-10 pt-8 border-t border-border" aria-label="관련 게시글">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-heading-lg text-lg font-bold text-on-surface">관련 아티클 &amp; 시리즈 더보기</h2>
        <a href="/news" class="text-xs font-medium text-primary hover:underline">전체 목록 보기 →</a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${cardsHtml}
      </div>
    </section>
  `;
}

function buildAuthorBioHtml() {
  return `
    <section class="mt-10 pt-8 border-t border-border" aria-label="작성자 소개">
      <div class="p-5 rounded-xl bg-surface-elevated border border-border">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
          <div class="flex items-center gap-3.5">
            <a href="/authors/admin-park" class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 font-heading-md text-sm font-bold text-primary no-underline" style="background: rgba(154, 168, 255, 0.14); border: 1px solid rgba(154, 168, 255, 0.32);">코중사</a>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <a href="/authors/admin-park" class="font-heading-md text-base font-bold text-on-surface hover:text-primary no-underline">코중사</a>
                <span class="px-2 py-0.5 rounded-full font-label-sm text-[11px] font-bold dusk-badge-accent">현업 6년차 공인중개사</span>
              </div>
              <p class="text-xs text-muted mt-0.5">코중사 유튜브 채널 · 중개사 AI 클럽 커뮤니티 · 중개업 자동화 온라인 강의 운영</p>
            </div>
          </div>
          <a href="/authors/admin-park" class="text-xs font-bold text-primary hover:underline shrink-0">운영자 소개 및 전체 글 보기 →</a>
        </div>
        <p class="text-sm text-grey-600 leading-relaxed mb-3">
          현업 6년차 공인중개사로서 '코중사' 유튜브 채널과 '중개사 AI 클럽' 커뮤니티, 중개업 자동화 관련 온라인 강의를 운영하며 현업 중개사를 위한 AI·바이브 코딩 실무 가이드를 집필하고 있습니다.
        </p>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <a href="https://www.youtube.com/channel/UCk6gvijn5opo3eFTrAyG9bA" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-surface border border-border text-on-surface hover:text-primary no-underline">유튜브 채널</a>
          <a href="https://blog.naver.com/masuguri" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-surface border border-border text-on-surface hover:text-primary no-underline">네이버 블로그</a>
          <a href="https://www.threads.com/@coding_x_realtor" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-surface border border-border text-on-surface hover:text-primary no-underline">스레드</a>
          <a href="https://cafe.naver.com/airealtor" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-surface border border-border text-on-surface hover:text-primary no-underline">중개사 AI 클럽 카페</a>
          <a href="https://open.kakao.com/o/gNO9I4Jh" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-surface border border-border text-on-surface hover:text-primary no-underline">중개업 자동화 단톡방</a>
          <a href="https://cojungsa.liveklass.com/classes/317917?utm_source=club&amp;utm_medium=referral" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-surface border border-border text-on-surface hover:text-primary no-underline">중개업 자동화 강의</a>
        </div>
      </div>
    </section>
  `;
}

function buildCourseCtaHtml(postId) {
  const loc = 'news_post_' + postId;
  const url = 'https://cojungsa.liveklass.com/classes/317917?utm_source=club&utm_medium=referral&utm_content=' + loc;
  return `
    <div class="dusk-cta-card">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-2">
          <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold dusk-badge-accent">중개사 AI 클럽 정규과정 VOD</span>
          <h3 class="font-heading-lg text-xl font-medium text-on-surface">코딩을 몰라도 나만의 중개 자동화 시스템을 직접 구축하세요</h3>
          <p class="font-body-md text-sm text-grey-600 leading-relaxed">영상에서 소개한 실무 자동화 원리를 내 중개사무소 환경에 맞게 직접 구현하고, 수강 후 중개사 AI 클럽 정예 크루로 합류하실 수 있습니다.</p>
        </div>
        <a href="${url}" target="_blank" rel="noopener noreferrer" onclick="trackNewsCourseClick('${loc}', '${url}')" class="dusk-btn-primary shrink-0">
          <span>정규과정 VOD 수강 신청하기</span>
          <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
        </a>
      </div>
    </div>
  `;
}

export default async function handler(req, res) {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com; font-src 'self' data: https://cdn.jsdelivr.net https://fonts.gstatic.com; img-src 'self' data: blob: https://i.ytimg.com https://img.youtube.com https://www.facebook.com https://www.google-analytics.com https://www.googletagmanager.com https://*.googleusercontent.com; media-src 'self' data: blob: https://d8j0ntlcm91z4.cloudfront.net; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://stats.g.doubleclick.net https://www.facebook.com https://connect.facebook.net https://api.github.com https://d8j0ntlcm91z4.cloudfront.net; object-src 'none'; base-uri 'self'; frame-ancestors 'self';");

  let postId = null;
  if (req.query && req.query.id) {
    postId = Number(req.query.id);
  } else {
    const parts = (req.url || '').split('?')[0].split('/');
    const lastPart = parts.pop();
    if (lastPart && !isNaN(Number(lastPart))) {
      postId = Number(lastPart);
    }
  }

  let posts = [];
  try {
    const p1 = path.join(process.cwd(), 'public', 'data', 'board.json');
    const p2 = path.join(process.cwd(), 'data', 'board.json');
    let raw = '';
    if (fs.existsSync(p1)) raw = fs.readFileSync(p1, 'utf8');
    else if (fs.existsSync(p2)) raw = fs.readFileSync(p2, 'utf8');

    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) posts = parsed;
    }
  } catch (e) {}

  if (!posts.length) {
    posts = [
      {
        id: 1,
        category: "AI뉴스",
        title: "중개사 AI 클럽 첫 게시판 개설!",
        date: "2026-07-08",
        content: "## 중개사 AI 클럽 게시판 오픈\n\n중개업 자동화를 위한 최신 **AI 뉴스**와 **개발 팁**을 이곳에서 확인하실 수 있습니다."
      }
    ];
  }

  const post = posts.find(p => Number(p.id) === postId);

  let html = '';
  try {
    const t1 = path.join(process.cwd(), 'public', 'news-detail.html');
    const t2 = path.join(process.cwd(), 'news-detail.html');
    if (fs.existsSync(t1)) html = fs.readFileSync(t1, 'utf8');
    else if (fs.existsSync(t2)) html = fs.readFileSync(t2, 'utf8');
  } catch (e) {}

  if (!html) {
    return res.status(500).send('Template error');
  }

  if (!post) {
    res.setHeader("Cache-Control", "no-store");
    const notFoundHead = `
<title>404 - 게시글을 찾을 수 없습니다 | 중개사 AI 클럽</title>
<meta name="robots" content="noindex, nofollow">
`;
    html = html.replace(/<title>.*?<\/title>/i, notFoundHead);
    html = html.replace(
      /<article id="post-container"[^>]*>[\s\S]*?<\/article>/i,
      `<article id="post-container" class="detail-card rounded-2xl p-lg md:p-xl"><div class="py-xl text-center text-muted font-body-md text-body-md"><h1 class="text-xl font-bold text-on-surface mb-3">404 — 게시글을 찾을 수 없습니다</h1><p class="mb-6">요청하신 게시글이 존재하지 않거나 삭제되었습니다.</p><a href="/news" class="dusk-btn-primary">전체 목록으로 돌아가기</a></div></article>`
    );
    return res.status(404).send(html);
  }

  const title = `${post.title} | 중개사 AI 클럽`;
  const summary = buildMetaDescription(post);
  const canonicalUrl = `https://realtor-aiclub-rosy.vercel.app/news/${post.id}`;
  const videoId = extractYoutubeId(post);
  const thumbUrl = post.thumbnailUrl
    ? post.thumbnailUrl
    : (videoId ? `https://i.ytimg.com/vi/${videoId}/sddefault.jpg` : 'https://realtor-aiclub-rosy.vercel.app/og-image.png');
  const thumbWidth = String(post.thumbnailWidth || (videoId ? 640 : 1200));
  const thumbHeight = String(post.thumbnailHeight || (videoId ? 480 : 630));
  const isoDate = /^\d{4}-\d{2}-\d{2}$/.test(String(post.date || '').trim())
    ? `${String(post.date).trim()}T09:00:00+09:00`
    : (post.date || new Date().toISOString());
  const rawModified = String(post.dateModified || post.updatedAt || '').trim();
  const isoModifiedDate = /^\d{4}-\d{2}-\d{2}$/.test(rawModified)
    ? `${rawModified}T09:00:00+09:00`
    : (rawModified || isoDate);

  const blogPosting = {
    "@type": "BlogPosting",
    "headline": post.title,
    "datePublished": isoDate,
    "dateModified": isoModifiedDate,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "author": {
      "@type": "Person",
      "@id": "https://realtor-aiclub-rosy.vercel.app/authors/admin-park#person",
      "name": "코중사",
      "jobTitle": "현업 6년차 공인중개사 · 중개사 AI 클럽 운영자",
      "url": "https://realtor-aiclub-rosy.vercel.app/authors/admin-park",
      "sameAs": [
        "https://www.youtube.com/channel/UCk6gvijn5opo3eFTrAyG9bA",
        "https://cafe.naver.com/airealtor",
        "https://cojungsa.liveklass.com/classes/317917",
        "https://blog.naver.com/masuguri",
        "https://www.threads.com/@coding_x_realtor",
        "https://open.kakao.com/o/gNO9I4Jh"
      ]
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://realtor-aiclub-rosy.vercel.app/#organization",
      "name": "중개사 AI 클럽",
      "url": "https://realtor-aiclub-rosy.vercel.app",
      "logo": {
        "@type": "ImageObject",
        "url": "https://realtor-aiclub-rosy.vercel.app/logo.png",
        "width": 512,
        "height": 512
      },
      "sameAs": [
        "https://www.youtube.com/channel/UCk6gvijn5opo3eFTrAyG9bA",
        "https://cafe.naver.com/airealtor",
        "https://cojungsa.liveklass.com/classes/317917",
        "https://blog.naver.com/masuguri",
        "https://www.threads.com/@coding_x_realtor",
        "https://open.kakao.com/o/gNO9I4Jh"
      ]
    },
    "description": summary,
    "articleBody": markdownToText(post.content || '')
  };
  if (thumbUrl) {
    blogPosting.image = thumbUrl;
  }

  const breadcrumbList = {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "홈",
        "item": "https://realtor-aiclub-rosy.vercel.app/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "AI 뉴스 & 팁",
        "item": "https://realtor-aiclub-rosy.vercel.app/news"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": canonicalUrl
      }
    ]
  };

  const graph = [blogPosting, breadcrumbList];
  if (videoId) {
    graph.push({
      "@type": "VideoObject",
      "name": post.title,
      "description": summary,
      "thumbnailUrl": thumbUrl,
      "uploadDate": isoDate,
      "embedUrl": `https://www.youtube.com/embed/${videoId}`,
      "contentUrl": `https://www.youtube.com/watch?v=${videoId}`
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph
  };

  const ogImageTag = `<meta property="og:image" content="${thumbUrl}">\n<meta property="og:image:width" content="${thumbWidth}">\n<meta property="og:image:height" content="${thumbHeight}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="${thumbUrl}">`;

  const metaHead = `
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(summary)}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:title" content="${escapeHtml(post.title)}">
<meta property="og:description" content="${escapeHtml(summary)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${canonicalUrl}">
${ogImageTag}
<script id="jsonld-schema" type="application/ld+json">${JSON.stringify(schema)}</script>
`;

  html = html.replace(/<title>.*?<\/title>/i, metaHead);

  const categoryColor = getCategoryColor(post.category);
  const modifiedDateLabel = String(post.dateModified || post.updatedAt || post.date || '').trim();

  const postContainerHtml = `
    <div class="mb-6 flex flex-wrap items-center gap-3">
      <span class="px-2.5 py-0.5 rounded-full font-label-sm text-[11px] font-bold ${categoryColor}">${escapeHtml(post.category || '')}</span>
      <time datetime="${escapeHtml(post.date || '')}" class="text-muted font-label-sm text-xs">작성일: ${escapeHtml(post.date || '')}</time>
      ${modifiedDateLabel ? `<span class="text-grey-700 text-xs">·</span><time datetime="${escapeHtml(modifiedDateLabel)}" class="text-primary font-label-sm text-xs font-medium">최종 수정일: ${escapeHtml(modifiedDateLabel)}</time>` : ''}
      <span class="text-grey-700 text-xs">·</span>
      <a href="/authors/admin-park" class="text-xs font-medium text-on-surface hover:text-primary no-underline">작성자: <strong>코중사</strong> (현업 6년차 공인중개사)</a>
    </div>
    <h1 class="font-display-hero text-2xl md:text-3xl text-on-surface mb-6 leading-snug font-bold">${escapeHtml(post.title || '')}</h1>
    <hr class="border-border mb-8">
    <div class="prose-content font-body-lg text-body-lg text-on-surface leading-relaxed">${renderMarkdown(post.content || '')}</div>
    ${buildAuthorBioHtml()}
    ${buildRelatedPostsHtml(post, posts)}
    ${buildCourseCtaHtml(post.id)}
  `;

  html = html.replace(
    /<article id="post-container"[^>]*>[\s\S]*?<\/article>/i,
    `<article id="post-container" class="detail-card rounded-2xl p-lg md:p-xl">${postContainerHtml}</article>`
  );

  return res.status(200).send(html);
}
