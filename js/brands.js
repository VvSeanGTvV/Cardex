// Brand profile: opens from "About" links (collection header, brand groups, the brand name on the featured car).
// Brand fields live in data/brands-tags.js:  color, icon, logo, short, long, founded, country   (all optional)
CX.brandText = b => { const i = CX.brandInfo(b), long = Array.isArray(i.long) ? i.long.join('\n\n') : (i.long || i.desc || '');
  const short = i.short || i.desc || '';   // `desc` still works as a fallback for both
  return { short, long, more: !!long.trim() && long.trim() !== short.trim() }; };
CX.brands = {
  open(name){ CX.reopen = () => CX.brands.open(name);
    const i = CX.brandInfo(name), t = CX.brandText(name), cars = CX.data.cars.filter(c => (c.brand||'Other')===name);
    const yrs = cars.map(c => +c.year).filter(Boolean), lo = Math.min(...yrs), hi = Math.max(...yrs), span = yrs.length ? (lo===hi ? String(lo) : lo+'–'+hi) : '';
    const wip = cars.filter(c => CX.stat(c)).length, paras = t.more ? t.long.split(/\n{2,}/).map(p => p.trim()).filter(Boolean) : [];
    const defs = [{label:'Founded',get:()=>i.founded},{label:'Country',get:()=>i.country,flag:true},{label:'Cars',get:()=>cars.length},{label:'Model years',get:()=>span},{label:'In progress',get:()=>wip||null}];
    CX.modal(`<div class="bprof">
      <a ${i.links?`href="${i.links}"`:`class="disabled"`}><div class="bhero">${i.logo?`<div class="blogo-big"><img src="${CX.logo(name)}" alt="${CX.esc(name)} logo"></div>`:''}
        <div class="bid"><img class="bicon ${i.logo?'':'big'}" src="${CX.icon(name)}" alt=""><div><h2>${CX.esc(name)}</h2></a><div class="sub">${CX.esc(CX.brandMeta(name))}</div></div></div></div>
      ${t.short?`<p class="blead">${CX.esc(t.short)}</p>`:''}${paras.map(p => `<p class="bpara">${CX.esc(p)}</p>`).join('')}
      ${CX.specGrid(defs, i)}
      <h3 class="bh">Cars by ${CX.esc(name)}</h3>
      <div class="bcars">${cars.map(c => { const v = CX.view(c, CX.sel[c.id]||0), s = CX.stat(v);
        return `<div class="eng-mini" data-act="bcar" data-id="${c.id}"><img src="${CX.thumb(v)}" alt=""><div><b>${CX.esc(v.name)}</b><div class="sub">${CX.flagBadge(v.country)}${CX.esc(v.country && !/^\?+$/.test(String(v.country).trim()) ? v.country : 'Unknown')} · ${CX.esc(v.year)}${s?' · '+CX.esc(s.label):''}</div></div></div>`; }).join('')||'<p class="sub">No cars yet.</p>'}</div>
      <p><button class="pri" data-act="bcoll" data-id="${CX.esc(name)}">View ${CX.esc(name)} collection</button></p></div>`, 'Brand profile'); }
};
