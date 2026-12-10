const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'..');
const catalog = require(process.env.SITE_CATALOG || '../content/catalog.json');
const output = process.env.SITE_OUT || root;
catalog.journal.sort((a,b)=>b.date.localeCompare(a.date));
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = i => String(i+1).padStart(2,'0');
const header = fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<header>[\s\S]*?<\/header>/)[0].replace('aria-current="page" ','');
function page(section,title,body,scripts=''){
  const siteHeader = header.replace(`href="${section}.html"`,`aria-current="page" href="${section}.html"`);
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · 个人手记</title><link rel="stylesheet" href="css/tokens.css"><link rel="stylesheet" href="css/site.css"><link rel="stylesheet" href="css/library.css"></head>
<body class="library ${section}">${siteHeader}${body}<footer class="wrap"><span>FIELD NOTES</span><a href="index.html">返回首页 ↑</a></footer>${scripts}</body></html>\n`;
}
function links(p){
  return [p.demo && `<a href="${esc(p.demo)}">Live Demo ↗</a>`,p.source && `<a href="${esc(p.source)}">GitHub 源码 ↗</a>`].filter(Boolean).join('');
}
function save(file,html){fs.writeFileSync(path.join(output,file+'.html'),html);}
for(const [section,items] of Object.entries(catalog)){
  const journal = section === 'journal';
  const title = journal ? '日记与杂谈' : '个人项目大全';
  const label = journal ? 'THE READING ROOM' : 'PROJECT ARCHIVE';
  const name = journal ? '书架' : '项目目录';
  function cover(p,i){
    return `<div class="print" style="--cloth:${esc(p.color)};--foil:${esc(p.foil || '#F2E9D6')}">
    <small>${journal?'FIELD NOTES · ESSAYS':'FIELD NOTES · ARCHIVE'} <em>${num(i)}</em></small>
    <strong>${esc(p.title)}</strong><i>${esc(p.en)}</i>
    ${p.image ? `<img class="plate" src="${esc(p.image)}" alt="${esc(p.caption)}">` : `<div class="imprint" aria-hidden="true">${journal?'❧':'№ '+num(i)}</div>`}
    <span>${esc(journal?p.summary:p.tags.join(' / '))}</span></div>`;
  }
  const gallery = `<dialog aria-label="${name}画廊"><div class="dialog-head"><span>${label}</span><button id="close">关闭 ×</button></div><div class="stage">${items.map((p,i)=>`<div class="slide">${cover(p,i)}</div>`).join('')}</div><div class="sheet"><button class="handle" aria-expanded="false">内容提要 ↕</button><h2></h2><p></p><a class="action" href="${section}.html">打开详情 →</a></div><div class="controls"><button id="prev" aria-label="上一项">←</button><span id="position"></span><button id="next" aria-label="下一项">→</button></div></dialog>`;
  const list = `<main class="wrap collection"><div class="mast"><div><small>${label}</small><h1>${title}</h1></div><button class="action" id="open-gallery">打开画廊 ↗</button></div>
  ${journal?'':`<div class="shelf">${items.map((p,i)=>`<a href="${section}-${p.id}.html" style="--cloth:${esc(p.color)}"><i>${num(i)}</i><b>${esc(p.title)}</b></a>`).join('')}</div>`}
  <div class="ruler"><span>${journal?'[ 书架 ]':'全部项目'}</span><span>${items.length} ${journal?'篇 · 按日期倒序':'项收录'}</span></div>
  <div class="entries">${items.map((p,i)=>`<article class="entry"><a class="entry-main" href="${section}-${p.id}.html">${cover(p,i)}<div class="entry-copy"><small>${esc(journal?p.date:p.tags.join(' / '))}</small><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p></div></a><div class="external">${links(p)}</div></article>`).join('')}</div></main>${gallery}`;
  const data = items.map(p=>({title:p.title,summary:p.summary,href:`${section}-${p.id}.html`}));
  save(section,page(section,title,list,`<script type="application/json" id="gallery-data">${JSON.stringify(data).replace(/</g,'\\u003c')}</script><script src="js/motion.js"></script><script src="js/gallery.js"></script>`));
  for(const [i,p] of items.entries()){
    const body=`<main class="detail" style="--cloth:${esc(p.color)};--foil:${esc(p.foil || '#F2E9D6')}"><div class="manuscript"><div class="ruler"><a href="${section}.html">← 回到${name}</a><span>${num(i)} / ${num(items.length-1)}</span></div>
    <small>${esc(journal?p.date:p.tags.join(' / '))}</small><h1>${esc(p.title)}</h1>${p.html === undefined ? `<p class="deck">${esc(p.summary)}</p>` : ''}
    ${p.image?`<figure><img src="${esc(p.image)}" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)}</figcaption></figure>`:''}
    ${p.html === undefined ? p.sections.map(([h,b])=>`<section><h2>${esc(h)}</h2><p>${esc(b)}</p></section>`).join('') : `<section class="issue-body">${p.html}</section>`}
    <div class="external">${links(p)}${p.id==='field-notes'?'<a href="DESIGN.md">阅读设计规范 ↗</a>':''}</div></div></main>`;
    save(`${section}-${p.id}`,page(section,p.title,body));
  }
}
