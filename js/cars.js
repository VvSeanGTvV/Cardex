// Car module. Spec defs drive the detail view AND comparison. better: 'high' | 'low' | omit
// POWERTRAIN: `engine` is one id, or an ARRAY for hybrids / multi-motor cars: engine:['v6id','motorF','motorF'] (repeat an id for identical units),
// or objects with a role: engine:[{id:'v6id',role:'Engine'},{id:'motor',role:'Front axle',n:2}]. Power/torque default to the SUM of all units; set specs.power/torque for the real system output.
CX.units = c => { const raw=Array.isArray(c.engine)?c.engine:(c.engine?[c.engine]:[]), out=[];
  raw.forEach(x=>{ const u=typeof x==='string'?{id:x}:x, e=CX.find('engines',u.id); if(!e) return; const hit=out.find(o=>o.e===e&&o.role===u.role); hit?hit.n+=(u.n||1):out.push({e,role:u.role,n:u.n||1}); });
  return out; };
CX.eng = c => CX.units(c)[0]?.e;
CX.sum = (c,k) => CX.units(c).reduce((a,u)=>a+(u.e.specs[k]??0)*u.n,0) || undefined;
// TAGS: a config's `tags` replaces the base tags, or use +Tag / -Tag to add/remove: tags:['-RWD','+AWD']
CX.mergeTags = (base=[],t) => !t ? base : t.some(x=>/^[+-]/.test(x)) ? [...base.filter(b=>!t.includes('-'+b)), ...t.filter(x=>x[0]!=='-').map(x=>x.replace(/^\+/,'')).filter(x=>!base.includes(x))] : t;
// VARIANTS: a car is its base values, plus optional `configs:[{label, ...overrides}]` (Prototype, Remaster, Track…).
// A config may override: name, images, thumb, engine, transmission, year, country, short, desc and any specs value. Anything left out is inherited from the base.
// (Older `engines:[{label,engine,...}]` lists still work: the first entry is the default.)
CX.configs = c => c.configs ? [{label:c.baseLabel||'Stock'}, ...c.configs] : c.engines || [{}];
CX.sel = {};   // chosen config per car (remembered across reloads)
try { CX.sel = JSON.parse(localStorage.getItem('cardex.sel')||'{}'); } catch(e){}
CX.setSel = (id,i) => { CX.sel[id]=i; try { localStorage.setItem('cardex.sel',JSON.stringify(CX.sel)); } catch(e){} };
CX.cfgLabel = g => g.label || CX.find('engines',[].concat(g.engine)[0]?.id??[].concat(g.engine)[0])?.name || 'Base';
CX.allTags = c => [...new Set(CX.configs(c).flatMap((g,i)=>CX.view(c,i).tags||[]))];
// Config values that are empty ('' / null / missing) fall back to the default config, so a config only changes what it actually fills in.
CX.clean = o => Object.fromEntries(Object.entries(o||{}).filter(([,v]) => v!=null && !(typeof v==='string' && !v.trim())));
CX.view = (c, i=0) => { const L=CX.configs(c), g=L[i]||L[0], k=L[i]?i:0, {label,name,images,thumb,specs,engine,tags,...rest}=g, noEng=engine==null||engine===''||(Array.isArray(engine)&&!engine.length);
  const o = {...c, ...CX.clean(rest), key:c.id+'#'+k, idx:k, label:CX.cfgLabel(g), base:c.name, engine:noEng?c.engine:engine, tags:CX.mergeTags(c.tags,tags), specs:{...c.specs,...CX.clean(specs)},
    images:(images&&images.length)?images:c.images, thumb:thumb||((images&&images.length)?undefined:c.thumb),
    name:String(name??'').trim() || (L.length>1 && !(c.configs&&k===0) ? c.name+' · '+CX.cfgLabel(g) : c.name)};
  const st = CX.statuses && CX.statuses[o.status]; if(st && !o.tags.includes(st.tag)) o.tags = [...o.tags, st.tag];   // status shows as a filterable tag
  return o; };  // config `name` wins; else "Car · Label"; the base keeps the car name

CX.item = (type,key) => { if(type!=='cars') return CX.find(type,key); const [id,i]=key.split('#'); return CX.view(CX.find('cars',id), +i||0); };
CX.carSpecs = [
 {label:'Year',get:c=>c.year,nodelta:true},
 {label:'Country',get:c=>c.country,flag:true},
 {label:'Power',unit:'hp',get:c=>c.specs.power ?? CX.sum(c,'power'),better:'high'},   // linked to engine
 {label:'Torque',unit:'Nm',get:c=>c.specs.torque ?? CX.sum(c,'torque'),better:'high'}, // linked to engine
 {label:'Transmission',get:c=>c.transmission,icon:c=>CX.transIcon(c.transmission)},
 {label:'Top speed',unit:'mph',get:c=>c.specs.top,better:'high'},
 {label:'Weight',unit:'kg',get:c=>c.specs.weight,better:'low'},
 {label:'Price',get:c=>c.specs.price,better:'low',fmt:CX.fmtUSD},   // formatted as $1,234
];
CX.cars = {
  card(c){ const n=CX.configs(c).length, v=CX.view(c, CX.sel[c.id]||0), on=CX.cmp.cars.includes(v.key), cur=CX.show.heroCar()?.id===c.id;
    return `<article class="card${cur?' cur':''}${CX.stat(v)?' wip':''}" data-act="pick" data-id="${c.id}"><div class="ph${v.logo?' hasml':''}"><img class="th" src="${CX.thumb(v)}"><img class="lg" src="${CX.icon(v.brand)}">${CX.statusBadge(v)}${CX.modelTinyLogo(v)}${n>1?`<span class="cfgb">⚙ ${CX.esc(CX.cfgLabel(CX.configs(c)[v.idx]))}</span>`:''}</div>
    <div class="in"><h3>${CX.esc(v.name)}</h3><div class="sub">${CX.esc(v.brand)} · ${CX.esc(v.year)}${n>1?' · '+n+' configs':''}</div>${CX.tags(v.tags)}<p>${CX.esc(v.short)}</p>
    <div class="acts"><button data-act="cmp" data-type="cars" data-id="${v.key}">${on?'✓ Comparing':'+ Compare'}</button><button data-act="car" data-id="${c.id}">Full Specification</button></div></div></article>`; },
  renderTags(){ CX.tagMenu('cars',[...new Set(CX.data.cars.flatMap(CX.allTags))]); },
  render(){ const q=document.getElementById('q-cars').value;
    const l=CX.data.cars.filter(c=>(!CX.brand||(c.brand||'Other')===CX.brand)&&CX.match(c,q,CX.configs(c).flatMap((g,i)=>CX.units(CX.view(c,i)).map(u=>u.e.name)))&&CX.hasTags('cars',CX.allTags(c)));
    CX.cars.renderTags(); CX.show.collection(l); },
  open(id){ CX.reopen=()=>CX.cars.open(id); const c=CX.find('cars',id), L=CX.configs(c), v=CX.view(c, CX.sel[id]||0), U=CX.units(v);
    CX.modal(`<div class="det"><div>${CX.gallery(v)}</div><div>
      <div class="head"><img src="${CX.icon(v.brand)}"><div><h2>${CX.esc(v.name)}</h2><span class="sub">${CX.esc(v.brand)} · ${CX.esc(v.year)}</span></div></div>
      ${CX.tags(v.tags)}${CX.statusBanner(v)}<p>${CX.esc(v.desc)}</p>
      ${L.length>1?`<div class="cfgs"><small class="sub">Config</small><div class="chips">${L.map((g,i)=>`<button class="chip ${i===v.idx?'on':''}" style="--c:var(--ac)" data-act="cfg" data-car="${id}" data-id="${i}">${CX.esc(CX.cfgLabel(g))}</button>`).join('')}</div></div>`:''}
      ${CX.specGrid(CX.carSpecs,v,v.idx?CX.view(c,0):null)}
      ${U.length>1?`<div class="sub" style="margin-top:8px">Powertrain · ${U.some(u=>CX.isEV(u.e))?(U.every(u=>CX.isEV(u.e))?'Electric · ':'Hybrid · '):''}${U.reduce((s,u)=>s+u.n,0)} units</div>`:'<div class="sub" style="margin-top:8px">Powertrain · Combustion</div>'}
      <div class="units">${U.map(u=>`<div class="eng-mini" data-act="eng" data-id="${u.e.id}"><img src="${CX.thumb(u.e)}"><div><b>${CX.isEV(u.e)?'⚡ ':''}${u.n>1?u.n+'× ':''}${CX.esc(u.e.name)}</b>${u.role?` <span class="sub">· ${CX.esc(u.role)}</span>`:''}<div class="sub">${CX.esc(u.e.short)}</div></div></div>`).join('')}</div>
      <p><button data-act="cmp" data-type="cars" data-id="${v.key}">${CX.cmp.cars.includes(v.key)?'✓ Comparing':'+ Compare'+(L.length>1?' this config':'')}</button></p></div></div>`); CX.dl.update(v); CX.nav.modalUI(id); }
};
