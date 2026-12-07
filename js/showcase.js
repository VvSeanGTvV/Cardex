// Noria-style catalogue for the Cars tab: brand tabs + featured car (top), then the collection grouped by brand (bottom).
CX.brand = null; CX.heroId = null;            // selected brand tab (null = all) and the featured car, both remembered
try { CX.brand = localStorage.getItem('cardex.brand') || null; CX.heroId = localStorage.getItem('cardex.hero') || null; } catch(e){}
CX.save = (k,v) => { try { v==null ? localStorage.removeItem(k) : localStorage.setItem(k,v); } catch(e){} };
CX.brandList = () => [...new Set(CX.data.cars.map(c => c.brand || 'Other'))];
// Optional brand info in data/brands-tags.js: Citrous:{color, logo, desc:'…', founded:'2012', country:'USA'}
CX.brandInfo = b => CX.data.brands[b] || {};
CX.brandMeta = b => [CX.brandInfo(b).founded && 'Est. ' + CX.brandInfo(b).founded, CX.brandInfo(b).country].filter(Boolean).join(' · ');
CX.show = {
  pool(){ return CX.brand && CX.brandList().includes(CX.brand) ? CX.data.cars.filter(c => (c.brand||'Other') === CX.brand) : CX.data.cars; },
  heroCar(){ const p = CX.show.pool(); return p.find(c => c.id === CX.heroId) || p[0]; },
  pick(id){ CX.heroId = id; CX.save('cardex.hero', id); CX.show.render(); CX.cars.render(); document.getElementById('showcase').scrollIntoView({behavior:'smooth'}); },
  setBrand(b){ CX.brand = b; CX.save('cardex.brand', b); CX.show.render(); CX.cars.render(); },
  render(){ CX.show.tabs(); CX.show.hero(); },
  tabs(){ const all = CX.brandList();
    document.getElementById('brand-tabs').innerHTML = `<button class="btab ${!CX.brand?'on':''}" data-act="brand" data-id="*">All brands <i>${CX.data.cars.length}</i></button>` +
      all.map(b => `<button class="btab ${CX.brand===b?'on':''}" data-act="brand" data-id="${CX.esc(b)}"><img src="${CX.icon(b)}" alt="">${CX.esc(b)} <i>${CX.data.cars.filter(c=>(c.brand||'Other')===b).length}</i></button>`).join('');
    document.getElementById('brand-ref').textContent = all.length + ' brand' + (all.length===1?'':'s') + ' · ' + CX.data.cars.length + ' cars'; },
  hero(){ const el = document.getElementById('hero'), c = CX.show.heroCar();
    if(!c){ el.innerHTML = '<div class="empty">No cars yet. Add some in data/cars.js.</div>'; return; }
    const L = CX.configs(c), v = CX.view(c, CX.sel[c.id]||0), base = v.idx ? CX.view(c,0) : null, on = CX.cmp.cars.includes(v.key);
    const pr = CX.carSpecs.find(d => d.label==='Price'), price = pr.get(v), eng = CX.units(v).map(u => (u.n>1?u.n+'× ':'')+u.e.name).join(' + ');
    const kpis = CX.carSpecs.filter(d => ['Power','Torque','Transmission','Top speed','Weight', 'Units', 'Country'].includes(d.label));
    const act = `<div class="spec kact"><button class="pri" data-act="car" data-id="${c.id}">Full Specification</button><button data-act="cmp" data-type="cars" data-id="${v.key}">${on?'✓ Comparing':'+ Compare'}</button><a class="btn" id="hdl" data-key="${v.key}" download hidden>⬇ Download zip</a></div><div class="spec kact"><p class="hfulldesc">Description: <br>${v.desc}</br></p></div>`;
    const grid = CX.specGrid(kpis, v, base); 
    el.innerHTML = `<div class="hhead"><div><div class="hmeta"><img class="blogo" src="${CX.icon(v.brand)}" alt=""><button class="blink" data-act="about" data-id="${CX.esc(v.brand)}" title="About ${CX.esc(v.brand)}">${CX.esc(v.brand)}</button><span class="sep">|</span><span>${CX.esc(v.year)}</span>${v.country?`<span class="sep">|</span><span>${CX.esc(v.country)}</span>`:''}</div>
        <h1>${CX.esc(v.name)}</h1>${CX.tags(v.tags)}${(v.desc||v.short)?`<p class="hdesc">${CX.esc(v.short)}</p>`:''}</div>
      ${typeof price==='number'?`<div class="hprice"><small>${CX.esc(v.year)} Catalog Price List</small><b>${CX.esc(CX.fmtVal(pr,price,v))}</b>${''}</div>`:`<div class="hprice"><small>Catalog Price List</small><b>Unknown</b></div>`}</div>
      
      <div class="stage">${CX.nav.arrows(c)}<div class="frame">${CX.gallery(v,'hmain')}<div class="cap"><span>${CX.esc(v.name)} — ${CX.esc(v.short||'')}</span><span class="mono">${CX.nav.pos(c)}${CX.esc(v.brand)} · ${CX.esc(v.year)}</span></div></div></div>${CX.statusBanner(v)}
      ${L.length>1?`<div class="cfgs"><small class="sub">Config</small><div class="chips">${L.map((g,i)=>`<button class="chip ${i===v.idx?'on':''}" style="--c:var(--ac)" data-act="hcfg" data-car="${c.id}" data-id="${i}">${CX.esc(CX.cfgLabel(g))}</button>`).join('')}</div></div>`:''}
      ${grid.slice(0,-6)+act+'</div>'}`; CX.dl.hero(v); },
  collection(list){ const box = document.getElementById('list-cars');
    document.getElementById('coll-title').textContent = CX.brand ? CX.brand + ' Collection' : 'Full Collection';
    document.getElementById('coll-desc').textContent = CX.brand ? (CX.brandText(CX.brand).short || CX.brandMeta(CX.brand) || '') : 'Every car, grouped by brand. Pick a brand tab above to focus on one.';
    const ab = document.getElementById('coll-about'); ab.hidden = !CX.brand; if(CX.brand){ ab.dataset.id = CX.brand; ab.textContent = 'About ' + CX.brand + ' →'; }
    if(!list.length){ box.innerHTML = '<div class="empty">No cars match. Clear the search or tag filter.</div>'; return; }
    const groups = (CX.brand ? [CX.brand] : CX.brandList()).map(b => [b, list.filter(c => (c.brand||'Other')===b)]).filter(g => g[1].length);
    box.innerHTML = groups.map(([b,cs]) => `<div class="bgroup">${CX.brand?'':`<div class="bhead"><img src="${CX.icon(b)}" alt=""><div><h3>${CX.esc(b)}</h3><span class="sub">${[CX.brandMeta(b), cs.length+' car'+(cs.length===1?'':'s')].filter(Boolean).join(' · ')}</span></div>${CX.brandText(b).short?`<p>${CX.esc(CX.brandText(b).short)}</p>`:''}<button class="blink" data-act="about" data-id="${CX.esc(b)}">About →</button></div>`}<div class="grid">${cs.map(CX.cars.card).join('')}</div></div>`).join(''); }
};
