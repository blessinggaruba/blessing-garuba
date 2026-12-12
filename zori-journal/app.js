const PX={"lead": 9849641, "inline": 38487457, "money": 17691084, "online": 7857532, "ops": 8476593, "growth": 29681464};
const PORTFOLIO='https://blessing-garuba.vercel.app/';
const SECTIONS={'Stories':'People running Nigeria’s small businesses, in their own words.','Money':'Make the numbers work harder.','Growth':'For the next chapter of your business.','Operations':'Stock, staff and the daily routine.','Selling online':'Turning followers into customers.'};
const slugOf=s=>s.toLowerCase().replace(/\s+/g,'-');
const secBySlug=Object.fromEntries(Object.keys(SECTIONS).map(s=>[slugOf(s),s]));
const A=Object.fromEntries(ARTICLES.map(a=>[a.slug,a]));
const inSec=(a,s)=>a.sec===s||(a.also||[]).includes(s);
const TODAY=new Date();TODAY.setHours(12,0,0,0);
const dayOf=n=>{const d=new Date(TODAY);d.setDate(d.getDate()-n);return d};
ARTICLES.forEach(a=>a.date=dayOf(a.ago));
const fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
document.getElementById('today').textContent=TODAY.toLocaleDateString('en-GB',{weekday:'long'})+', '+TODAY.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const link=a=>`#/a/${a.slug}`;
const img=(a,eager)=>a.img?`<div class="photo"><img src="https://images.pexels.com/photos/${PX[a.img]}/pexels-photo-${PX[a.img]}.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="${esc(a.alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} width="1344" height="896"></div>`:'';
const byline=a=>`<div class="meta">By ${a.by}<i>·</i>${fmt(a.date)}<i>·</i>${a.min} min read</div>`;
const NOTE='This is a concept: that part of the site isn’t built.';

/* ---------- nav ---------- */
document.getElementById('nav').innerHTML=[...Object.keys(SECTIONS).map(s=>`<a href="#/s/${slugOf(s)}" data-nav="${slugOf(s)}">${s}</a>`),`<a href="#newsletter" data-scroll="newsletter">Newsletter</a>`].join('');

/* ---------- shared pieces ---------- */
const item=(a,{thumb=true}={})=>`<a class="item story${a.img&&thumb?'':' noimg'}" href="${link(a)}">${a.img&&thumb?img(a):''}<div><div class="kick">${a.sec}</div><h3>${a.h}</h3><p>${a.s}</p><div class="meta">${a.by} · ${fmt(a.date)} · ${a.min} min</div></div></a>`;
const rows=(sec)=>{const list=ARTICLES.filter(a=>a.sec===sec&&!a.img).slice(0,3);return `<section class="rows wrap" aria-labelledby="${slugOf(sec)}-h"><div class="sh"><h2 id="${slugOf(sec)}-h">${sec}</h2><p>${SECTIONS[sec]}</p><a class="arrow" href="#/s/${slugOf(sec)}">View all ↗</a></div><div class="grid3">${list.map(a=>`<a class="story" href="${link(a)}"><h3>${a.h}</h3><div class="meta">${a.min} min read</div></a>`).join('')}</div></section>`};

/* ---------- pages ---------- */
function home(){
 const lead=A.tailor, cards=['pricing','instagram','stock-count','second-shop'].map(k=>A[k]);
 const most=['tailor','pricing','cash-or-transfer','stock-count','instagram'].map(k=>A[k]);
 return `
<section class="lead wrap" aria-labelledby="lead-h">
  <div class="txt">
    <div class="pill"><i></i>Stories / The lead</div>
    <a class="story" href="${link(lead)}"><h1 id="lead-h">${lead.h}</h1></a>
    <p class="stand">${lead.s}</p>
    ${byline(lead)}
    <a class="arrow" href="${link(lead)}">Read the story ↗</a>
  </div>
  <a href="${link(lead)}" aria-hidden="true" tabindex="-1">${img(lead,true)}</a>
</section>
<section class="more wrap" aria-labelledby="more-h">
  <div class="sh"><h2 id="more-h">More from the Journal</h2><a class="arrow" href="#/all">All stories ↗</a></div>
  <div class="grid4">${cards.map(c=>`<a class="card story" href="${link(c)}">${img(c)}<div><div class="kick">${c.sec}</div><h3>${c.h}</h3><p>${c.s}</p><div class="meta">${c.by} · ${c.min} min</div></div></a>`).join('')}</div>
</section>
${rows('Money')}
${rows('Growth')}
<section class="most wrap" aria-labelledby="most-h">
  <div class="intro"><div class="kick">The short list</div><h2 id="most-h">Most read</h2><p>The stories business owners are spending time with this week.</p></div>
  <ol>${most.map(a=>`<li><a href="${link(a)}"><span>${a.h}</span></a></li>`).join('')}</ol>
</section>
<section class="wrap" aria-labelledby="az-h"><div class="about-zori">
  <span class="mark" aria-hidden="true">Z</span>
  <div><h2 id="az-h">From the makers of Zori</h2><p>Zori is the business hub that helps Nigerian businesses manage orders, inventory, customers and deliveries in one place. The Journal shares what we learn from the people who use it.</p></div>
  <a class="btn" href="${PORTFOLIO}#zori" target="_blank" rel="noopener">See how Zori works ↗</a>
</div></section>`}

function article(a){
 let body=a.body==='TAILOR'?TAILOR:a.body;
 const rel=[...ARTICLES.filter(x=>x!==a&&inSec(x,a.sec)),...ARTICLES.filter(x=>x!==a&&!inSec(x,a.sec))].slice(0,3);
 return `<article>
  <header class="ahead">
    <div class="pill"><i></i><a href="#/s/${slugOf(a.sec)}">${a.sec}</a>${a.slug==='tailor'?' / The lead':''}</div>
    <h1>${a.h}</h1>
    <p class="stand">${a.stand||a.s}</p>
    ${byline(a)}
    <div class="share"><button type="button" data-share>Share</button><button type="button" data-copy>Copy link</button><button type="button" data-save aria-pressed="false"><span>Save</span></button></div>
  </header>
  ${a.img?`<figure class="hero wrap">${img(a,true)}<figcaption>${a.cap}</figcaption></figure>`:'<div class="wrap"><hr class="divider"></div>'}
  <div class="body">${body}
    <p class="author">${AUTHORS[a.by]}</p>
  </div>
  <section class="related wrap" aria-labelledby="rel-h">
    <div class="sh"><h2 id="rel-h">Related reads</h2></div>
    <div class="grid3">${rel.map(r=>`<a class="story" href="${link(r)}"><div class="kick">${r.sec}</div><h3 style="margin-top:8px">${r.h}</h3><div class="meta">${r.min} min read</div></a>`).join('')}</div>
  </section>
</article>`}

function listPage(title,desc,list,kicker){
 return `<section class="pagehead wrap"><div class="kick">${kicker}</div><h1>${title}</h1><p>${desc}</p></section>
 <section class="list wrap" aria-label="${esc(title)}">${list.map(a=>item(a)).join('')}</section>`}

function searchPage(q){
 return `<section class="pagehead wrap"><div class="kick">Search</div><h1>Search the Journal</h1>
  <form class="sform" id="sform" role="search"><label for="q" class="sr">Search stories</label><input id="q" type="search" placeholder="Try “pricing”, “stock” or “Instagram”" value="${esc(q)}" autocomplete="off"><button type="submit">Search</button></form></section>
  <section class="list wrap" id="results" aria-live="polite"></section>`}
function runSearch(q){
 const r=document.getElementById('results');if(!r)return;q=q.trim().toLowerCase();
 if(!q){r.innerHTML=`<p class="empty">Type a word to find stories. Or browse <a href="#/all">all stories</a>.</p>`;return}
 const hits=ARTICLES.filter(a=>(a.h+' '+a.s+' '+a.sec+' '+a.by+' '+(a.body==='TAILOR'?TAILOR:a.body)).toLowerCase().includes(q));
 r.innerHTML=hits.length?`<p class="count">${hits.length} ${hits.length===1?'story':'stories'} for “${esc(q)}”</p>`+hits.map(a=>item(a)).join(''):`<p class="empty">No stories match “${esc(q)}”. Try another word, or browse <a href="#/all">all stories</a>.</p>`;
}

const PAGES={
 about:{t:'About the Journal',k:'About',html:`<p class="first">Zori Journal is a publication for the people who run Nigeria’s small shops, boutiques, food businesses and online stores. We publish stories about real problems, from pricing to hiring, and the practical habits that solve them.</p>
 <p>We write for owners who read on their phones between customers. That means short sections, real naira figures and advice you can try this week.</p>
 <h2>Who publishes it</h2><p>Zori Journal is published by Zori, the business hub that helps Nigerian businesses manage orders, inventory, customers and deliveries in one place. The Journal is editorially independent: stories are about the people, not the product.</p>
 <h2>A concept project</h2><p>Zori Journal is a concept designed and built by Blessing Garuba as part of her portfolio. The people, businesses and stories are fictional, and photos are from Pexels.</p>
 <p><a class="arrow" href="${PORTFOLIO}" target="_blank" rel="noopener">See the portfolio ↗</a></p>`},
 write:{t:'Write for us',k:'Contributors',html:`<p class="first">We’re always looking for stories from Nigerian small businesses, and for writers who know them well.</p>
 <h2>What we publish</h2><ul><li>Profiles of owners and how they solved a real problem.</li><li>Practical guides on money, stock, staff, growth and selling online.</li><li>Pieces with real numbers: prices, margins, costs and results.</li></ul>
 <h2>How to pitch</h2><p>Send us a short pitch: the story in two or three sentences, who you’d speak to and why it matters now.</p>
 <form class="pitch" id="pitch" novalidate>
  <label>Your name<input name="name" required autocomplete="name"></label>
  <label>Email<input name="email" type="email" required autocomplete="email"></label>
  <label>Your pitch<textarea name="pitch" rows="5" required></textarea></label>
  <button type="submit">Send pitch</button>
 </form>`},
 privacy:{t:'Privacy',k:'Legal',html:`<p class="first">Zori Journal is a concept site. It does not collect, store or send any personal information.</p>
 <h2>Forms</h2><p>The newsletter sign-up and the pitch form only show a confirmation on your screen. Nothing you type is sent anywhere or saved.</p>
 <h2>Cookies and tracking</h2><p>This site uses no cookies, analytics or advertising trackers. Fonts load from Google Fonts.</p>
 <h2>Questions</h2><p>This is a portfolio project by Blessing Garuba. <a href="${PORTFOLIO}" target="_blank" rel="noopener">Visit the portfolio</a> to get in touch.</p>`}
};
const staticPage=p=>`<section class="pagehead narrow"><div class="kick">${p.k}</div><h1>${p.t}</h1></section><div class="body page">${p.html}</div>`;
const notFound=()=>`<section class="pagehead narrow"><div class="kick">Not found</div><h1>We couldn’t find that page</h1><p><a class="arrow" href="#/">Back to the Journal ↗</a></p></section>`;

/* ---------- router ---------- */
const main=document.getElementById('main'),mbar=document.getElementById('mbar'),prog=document.getElementById('progress'),toastEl=document.getElementById('toast');
let isArticle=false;
function route(){
 const h=location.hash.replace(/^#/,'')||'/';
 if(!h.startsWith('/'))return;
 const [path,qs]=h.split('?');const parts=path.split('/').filter(Boolean);
 let html,title='Zori Journal — Stories and know-how from Nigeria’s small businesses',nav='';
 isArticle=false;
 if(!parts.length){html=home()}
 else if(parts[0]==='a'&&A[parts[1]]){const a=A[parts[1]];html=article(a);title=a.h+' — Zori Journal';nav=slugOf(a.sec);isArticle=true}
 else if(parts[0]==='s'&&secBySlug[parts[1]]){const s=secBySlug[parts[1]];html=listPage(s,SECTIONS[s],ARTICLES.filter(a=>inSec(a,s)),'Section');title=s+' — Zori Journal';nav=parts[1]}
 else if(parts[0]==='all'){html=listPage('All stories','Every story in the Journal, newest first.',ARTICLES,'The archive');title='All stories — Zori Journal'}
 else if(parts[0]==='search'){html=searchPage(new URLSearchParams(qs||'').get('q')||'');title='Search — Zori Journal'}
 else if(PAGES[parts[0]]){html=staticPage(PAGES[parts[0]]);title=PAGES[parts[0]].t+' — Zori Journal'}
 else {html=notFound();title='Not found — Zori Journal'}
 main.innerHTML=html;document.title=title;mbar.hidden=!isArticle;
 document.querySelectorAll('#nav a[data-nav]').forEach(n=>{const on=n.dataset.nav===nav;n.classList.toggle('on',on);on?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current')});
 window.scrollTo(0,0);onScroll();
 if(parts[0]==='search'){const q=document.getElementById('q');runSearch(q.value);document.getElementById('sform').addEventListener('submit',e=>{e.preventDefault();history.replaceState(null,'','#/search?q='+encodeURIComponent(q.value));runSearch(q.value)});q.addEventListener('input',()=>runSearch(q.value));if(!q.value)q.focus()}
 const pitch=document.getElementById('pitch');if(pitch)pitch.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(pitch);if(!f.get('name')||!/^\S+@\S+\.\S+$/.test(f.get('email'))||!f.get('pitch')){toast('Fill in your name, a valid email and your pitch');return}pitch.outerHTML='<p class="ok2">Thanks, your pitch looks great. This is a concept site, so it wasn’t sent anywhere.</p>'});
 const h1=main.querySelector('h1');if(h1&&parts.length){h1.setAttribute('tabindex','-1');h1.focus({preventScroll:true})}
}
const site=document.getElementById('site');
function onScroll(){site.classList.toggle('scrolled',scrollY>40);if(!isArticle){prog.style.width=0;return}const b=main.querySelector('.body').getBoundingClientRect(),t=Math.min(1,Math.max(0,-b.top/(b.height-innerHeight)));prog.style.width=(t*100)+'%'}
addEventListener('hashchange',route);
addEventListener('scroll',onScroll,{passive:true});

let tt;function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('on'),2600)}
function copy(){(navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.reject()).then(()=>toast('Link copied')).catch(()=>toast('Copy the link from your address bar'))}
document.addEventListener('click',e=>{
 const sc=e.target.closest('[data-scroll]');if(sc){e.preventDefault();document.getElementById(sc.dataset.scroll).scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>{const em=document.getElementById('email');if(em)em.focus({preventScroll:true})},500);return}
 if(e.target.closest('[data-soon]')){e.preventDefault();toast(NOTE);return}
 if(e.target.closest('[data-save]')){const on=document.querySelector('[data-save]').getAttribute('aria-pressed')!=='true';document.querySelectorAll('[data-save]').forEach(b=>{b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Saved':'Save'});toast(on?'Saved to your reading list':'Removed from your reading list');return}
 if(e.target.closest('[data-share]')){navigator.share?navigator.share({title:document.title,url:location.href}).catch(()=>{}):copy();return}
 if(e.target.closest('[data-copy]'))copy();
});
document.getElementById('newsform').addEventListener('submit',e=>{e.preventDefault();const i=document.getElementById('email');if(!/^\S+@\S+\.\S+$/.test(i.value)){toast('Enter a valid email address');i.focus();return}document.getElementById('newsbox').innerHTML='<p class="ok">You’re in. Your first Friday Ledger arrives this week.</p>'});
document.getElementById('sbtn').addEventListener('click',()=>{location.hash='#/search'});
route();
