let _config = null;

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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

function trackNewsCourseClick(contentLocation, url) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'click_course', {
      event_category: 'outbound',
      event_label: contentLocation,
      utm_content: contentLocation,
      link_url: url
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'ViewContent', {
      content_name: '중개사AI클럽 정규과정 VOD',
      content_category: 'course',
      content_ids: ['317917'],
      content_type: 'product',
      utm_content: contentLocation
    });
  }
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

async function loadConfig() {
  if (_config) return _config;
  let api = {}, file = {};
  try { const r = await fetch('/api/config'); if (r.ok) api = await r.json(); } catch (e) {}
  try { const r = await fetch('/config/git_config.json'); if (r.ok) file = await r.json(); } catch (e) {}
  const apiTok = String(api.github_token || '').trim();
  const fileTok = String(file.github_token || '').trim();
  _config = {
    github_token: (apiTok && apiTok !== 'YOUR_GITHUB_TOKEN') ? apiTok : fileTok,
    github_owner: api.github_owner || file.github_owner || '',
    github_repo: api.github_repo || file.github_repo || '',
    data_file_path: file.data_file_path || 'public/data/board.json',
    admin_password: api.admin_password || file.admin_password || 'admin1234'
  };
  return _config;
}

function isAdmin() {
  return sessionStorage.getItem('isAdmin') === 'true';
}

function requireAdmin() {
  if (!isAdmin()) window.location.href = '/admin';
}

async function _getFileData() {
  const cfg = await loadConfig();
  const tok = String(cfg.github_token || '').replace(/\s+/g, '');
  if (!tok || tok === 'YOUR_GITHUB_TOKEN' || !cfg.github_owner || !cfg.github_repo) return null;
  const filePath = cfg.data_file_path || 'public/data/board.json';
  const url = `https://api.github.com/repos/${cfg.github_owner}/${cfg.github_repo}/contents/${filePath}`;
  const headers = { 'Accept': 'application/vnd.github+json', 'Authorization': 'token ' + tok };
  try {
    const r = await fetch(url, { headers });
    if (!r.ok) return null;
    return r.json();
  } catch (e) { return null; }
}

const DEFAULT_POSTS = [
  {
    "id": 2,
    "category": "GEO마케팅",
    "videoId": "i23LAIhm2Fs",
    "title": "공인중개사 GEO 마케팅: 챗GPT 부동산 추천 선점법",
    "date": "2026-08-08",
    "author": "코중사",
    "description": "검색 이용자의 절반 이상이 챗GPT·제미나이 등 AI 검색을 활용하는 시대에, 구글 비즈니스 프로필 등록과 리뷰 관리로 우리 부동산을 AI 추천 후보에 올리는 GEO 전략을 안내합니다.",
    "content": "구글 비즈니스 프로필 등록과 리뷰 관리로 AI 추천 후보군을 선점하는 실전 전략입니다."
  },
  {
    "id": 1,
    "category": "AI뉴스",
    "title": "중개사 AI 클럽 게시판 오픈: 중개업 자동화 가이드",
    "date": "2026-07-08",
    "author": "코중사",
    "description": "중개사 AI 클럽 공식 게시판에서 현업 공인중개사의 실무 시간을 아껴주는 최신 AI 뉴스, 바이브 코딩 자동화 프로그램 개발 팁, GEO 마케팅 가이드를 확인하실 수 있습니다.",
    "content": "## 중개사 AI 클럽 게시판 오픈\n\n중개업 자동화를 위한 최신 **AI 뉴스**와 **개발 팁**을 이곳에서 확인하실 수 있습니다."
  }
];

async function getPosts() {
  if (isAdmin()) {
    try {
      const meta = await _getFileData();
      if (meta && meta.content) {
        const raw = atob(meta.content.replace(/\s/g, ''));
        const decoded = decodeURIComponent(raw.split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
        return JSON.parse(decoded);
      }
    } catch (e) {}
  }

  try {
    const r = await fetch('/data/board.json?v=' + Date.now());
    if (r.ok) {
      const ct = r.headers.get('content-type') || '';
      if (ct.includes('json')) {
        const list = await r.json();
        if (Array.isArray(list) && list.length > 0) return list;
      }
    }
  } catch (e) {}

  return DEFAULT_POSTS;
}

async function savePosts(posts) {
  const cfg = await loadConfig();
  const tok = String(cfg.github_token || '').replace(/\s+/g, '');
  if (!tok || tok === 'YOUR_GITHUB_TOKEN') throw new Error('GitHub 토큰이 설정되지 않았습니다.');
  const url = `https://api.github.com/repos/${cfg.github_owner}/${cfg.github_repo}/contents/${cfg.data_file_path || 'public/data/board.json'}`;
  const headers = { 'Accept': 'application/vnd.github+json', 'Authorization': 'token ' + tok, 'Content-Type': 'application/json' };
  const meta = await _getFileData();
  const content = btoa(unescape(encodeURIComponent(JSON.stringify(posts, null, 2))));
  const body = { message: 'update: board.json', content };
  if (meta && meta.sha) body.sha = meta.sha;
  const r = await fetch(url, { method: 'PUT', headers, body: JSON.stringify(body) });
  if (!r.ok) {
    const err = await r.json().catch(() => ({}));
    throw new Error(err.message || 'GitHub 저장 실패');
  }
  return true;
}

async function savePost(post) {
  const posts = await getPosts();
  const idx = posts.findIndex(p => p.id === post.id);
  if (idx >= 0) {
    posts[idx] = post;
  } else {
    post.id = posts.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0) + 1;
    posts.unshift(post);
  }
  return savePosts(posts);
}

async function deletePost(id) {
  const posts = await getPosts();
  return savePosts(posts.filter(p => p.id !== Number(id)));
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
  return markdownToText(String(post.content || '').replace(/\[핵심 요약\s*\(TL;DR\)\]/gi, '')).slice(0, 118);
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
