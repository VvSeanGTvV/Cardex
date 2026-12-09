// Core namespace + shared helpers. Every other file hangs off window.CX.
window.CX = { data:{cars:[],engines:[],brands:{},tags:{}}, cmp:{cars:[],engines:[]} };
CX.esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
CX.find = (type, id) => CX.data[type].find(x => x.id === id);
// Auto-generated placeholder image (used whenever you leave images empty)
CX.ph = (label, seed=0) => { const h=(seed*47+200)%360;
  return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},45%,28%)"/><stop offset="1" stop-color="hsl(${h+40},40%,12%)"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/><text x="160" y="105" fill="#fff9" font-size="22" font-family="sans-serif" text-anchor="middle">${CX.esc(label)}</text></svg>`);};
CX.imgs = item => { const l = (item.images||[]).filter(Boolean);
  return l.length ? l : [0,1,2].map(i => CX.ph(item.name + ' #' + (i+1), item.name.length + i)); };
CX.thumb = item => item.thumb || CX.imgs(item)[0];
// ICON = small mark (tabs, cards, headers). Defaults to a coloured badge with the brand's first two letters.  LOGO = large wordmark (brand profile), defaults to the icon.
CX.badge = brand => { const b = CX.data.brands[brand] || {};
  return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="${b.color||'#888'}"/><text x="20" y="26" font-size="17" font-weight="700" fill="#fff" font-family="sans-serif" text-anchor="middle">${CX.esc((b.initials||brand.slice(0,2)))}</text></svg>`); };
CX.icon = brand => (CX.data.brands[brand] || {}).icon || CX.badge(brand);
CX.logo = brand => (CX.data.brands[brand] || {}).logo || CX.icon(brand);
CX.tag = t => `<span class="tag" style="--c:${CX.data.tags[t]||'#8d939e'}">${CX.esc(t)}</span>`;
CX.tags = list => `<div class="tags">${(list||[]).map(CX.tag).join('')}</div>`;
CX.match = (item, q, extra=[]) => !q || [item.name, item.brand, item.maker, item.short, ...(item.tags||[]), ...extra].join(' ').toLowerCase().includes(q.toLowerCase());
CX.modal = (html, title) => { const mt=document.getElementById('m-title'); if(mt) mt.textContent = title || 'Technical sheet'; const d=document.getElementById('dl-btn'); if(d) d.hidden=true; document.body.classList.add('modal-open'); CX.dl && CX.dl.token++; CX.modalCar = null; const mn=document.getElementById('m-nav'); if(mn) mn.hidden=true; document.getElementById('mbody').innerHTML = html; document.getElementById('modal').hidden = false; };
CX.close = () => { document.getElementById('modal').hidden = true; document.body.classList.remove('modal-open'); };
CX.gallery = (item, id='gmain') => { const l = CX.imgs(item);
  return `<div class="gimg"><img class="main-img" id="${id}" src="${l[0]}">${CX.modelLogo(item)}</div><div class="thumbs">${l.map((s,i)=>`<img src="${s}" class="${i?'':'on'}" data-act="gal" data-t="${id}" data-src="${s}">`).join('')}</div>`; };
// Flags: look up a country name in CX.data.countries (data/countries.js) → image URL, or null if unknown.
CX.flagBase = 'https://flagcdn.com/w320/{c}.png';   // offline? download flags into a flags/ folder and use 'flags/{c}.svg'
CX.flag = name => { const k=String(name??'').trim().toLowerCase(), m=CX.data.countries||{};
  const hit=Object.keys(m).find(n=>n.toLowerCase()===k), v=hit?m[hit]:(/^[a-z]{2}$/.test(k)?k:null);
  return !v ? null : /[\/.]/.test(v) ? v : CX.flagBase.replace('{c}',v.toLowerCase()); };
// Spec tiles. Empty values are skipped. When `base` is given (a non-default config), changed values show a +/- badge (numbers) or "Base: x" (text).
CX.fmtWatts = w => { const a=Math.abs(w), f=(x,u)=>(+x.toFixed(2)).toLocaleString()+' '+u; return a>=1e6?f(w/1e6,'MW'):a>=1e3?f(w/1e3,'kW'):f(w,'W'); };   // auto W / kW / MW
CX.fmtUSD = v => '$' + v.toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(v)?0:2, maximumFractionDigits:2});   // 224084 → $224,084
CX.fmtValue = v => v.toLocaleString('en-US'); 
CX.fmtVal = (d,v,item) => (d.fmt && typeof v==='number') ? d.fmt(v,item) : v;
CX.showDelta = (d,x,item) => d.fmtDelta ? d.fmtDelta(x,item) : d.fmt ? (x>0?'+':'−')+d.fmt(Math.abs(x),item) : CX.fmtDelta(x);
CX.fmtDelta = d => (d>0?'+':'−')+Math.abs(+d.toFixed(2)).toLocaleString();
CX.specGrid = (defs, item, base) => `<div class="specs">${defs.map(d => { const v = d.get(item); if(v==null||v===''||(typeof v==='number'&&isNaN(v))) return '';
  let chg=''; if(base){ const b=d.get(base);
    if(typeof v==='number'&&typeof b==='number'&&!d.nodelta){ const x=v-b; if(x) chg=`<em class="dl ${!d.better?'neu':((x>0)===(d.better==='high')?'good':'bad')}">${CX.showDelta(d,x,item)}</em>`; }
    else if(String(v)!==String(b??'')&&isNaN(Number(b))) chg=`<em class="dl neu">Stock: ${CX.esc(b??'—')}</em>`; }
  const val=`<small>${d.label}</small><b>${CX.esc(CX.fmtVal(d,v,item))}${d.unit&&!(d.fmt&&typeof v==='number')?' <small style="display:inline">'+d.unit+'</small>':''}</b>${chg}`;
  const ico=d.icon?d.icon(item):'';
  if(!d.flag) return `<div class="spec${ico?' hasico':''}">${val}${ico?`<span class="ico">${ico}</span>`:''}</div>`;
  const f=CX.flag(v);
  return f ? `<div class="spec hasflag"><img class="fbg" src="${f}" alt="" onerror="this.parentNode.classList.replace('hasflag','noflag');this.remove()">${val}</div>`
           : `<div class="spec noflag">${val}</div>`; }).join('')}</div>`;

// A photo that can't be loaded (missing file, car still being made) falls back to a placeholder instead of a broken-image icon.
document.addEventListener('error', e => { const t = e.target;
  if(t && t.tagName==='IMG' && !t.src.startsWith('data:') && t.matches('.th,.main-img,.thumbs img,.eng-mini img,.cmp-head img')) t.src = CX.ph('No photo yet', 7); }, true);

// FLAG BADGE: the country's flag as a small image; unknown countries (or a flag that fails to load) get a neutral default flag.
CX.flagPH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16"><defs><pattern id="p" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#e6e9ee"/><rect width="3" height="6" fill="#d3d8e0"/></pattern></defs><rect width="24" height="16" fill="url(#p)"/><path d="M9 12.5V3.5M9 3.5h7l-1.6 2.2L16 7.9H9" fill="none" stroke="#8a93a3" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>');
CX.flagBadge = country => { const f = CX.flag(country), name = String(country ?? '').trim(), known = f && name && !/^\?+$/.test(name);
  return `<img class="flg" src="${known ? f : CX.flagPH}" alt="" title="${CX.esc(known ? name : 'Country unknown')}" onerror="this.onerror=null;this.src=CX.flagPH">`; };

// MODEL LOGO: a car's own badge (e.g. a "Carrera GT" logo). Hidden unless the car (or a config) sets logo:'path/to/logo.png'.
// Optional logoBg:'light' | 'dark' puts a soft panel behind it so a dark/white logo stays readable on any photo.
CX.modelLogo = item => item && item.logo ? `<img class="mlogo${item.logoBg ? ' bg-'+item.logoBg : ''}" src="${CX.esc(item.logo)}" alt="${CX.esc(item.name||'')} logo" onerror="this.remove()">` : '';
CX.modelTinyLogo = item => item && item.logo ? `<<img class="tlogo${item.logoBg ? ' bg-'+item.logoBg : ''}" src="${CX.esc(item.logo)}" alt="${CX.esc(item.name||'')} logo" onerror="this.remove()">` : '';