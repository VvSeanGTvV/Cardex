// Engine module. Specs are grouped into collapsible sections (add a spec or a group here).
// Specs are filtered by kind: kind:'ice' = combustion only, kind:'ev' = electric motor only, no kind = both.
CX.engSpecs = [
 {label:'Displacement',unit:'L',get:e=>e.specs.disp,group:'Build',kind:'ice'},
 {label:'Fuel Type',get:e=>e.fuelType,group:'Fuel',kind:'ice',icon:e=>CX.fuelIcon(e.fuelType)},
 {label:'Fuel Delivery',get:e=>e.fuelDelivery,group:'Fuel',kind:'ice'},
 {label:'Cylinders',get:e=>e.specs.cyl,group:'Build',kind:'ice'},
 {label:'Layout',get:e=>e.specs.layout,group:'Build',kind:'ice',icon:e=>CX.layoutIcon(e.specs.layout,e.specs.cyl,e.specs.vangle)},
 {label:'Aspiration',get:e=>e.specs.asp,group:'Build',kind:'ice',icon:e=>CX.aspIcon(e.specs.asp)},
 {label:'Type',get:e=>e.specs.motor||e.fuelType,group:'Motor',kind:'ev',icon:e=>CX.layoutIcon('Electric')},   // specs.motor e.g. 'Permanent magnet', 'Induction', 'Axial flux'
 {label:'Watts',get:e=>e.specs.watts,group:'Motor',kind:'ev',fmt:v=>CX.fmtWatts(v)},   // auto W / kW / MW
 {label:'Power',unit:'hp',get:e=>e.specs.power,group:'Output',better:'high'},
 {label:'Torque',unit:'Nm',get:e=>e.specs.torque,group:'Output',better:'high'},
 {label:'Redline',unit:'rpm',get:e=>e.specs.redline,group:'Output',kind:'ice',better:'high'},
 {label:'Max RPM',unit:'rpm',get:e=>e.specs.rpm,group:'Output',kind:'ev',better:'high'}
];
CX.engApplies = (d,e) => !d.kind || d.kind===CX.engKind(e);
CX.engDefs = e => CX.engSpecs.filter(d=>CX.engApplies(d,e));
CX.engines = {
  usedIn:e=>CX.data.cars.filter(c=>CX.configs(c).some((g,i)=>CX.units(CX.view(c,i)).some(u=>u.e.id===e.id))),
  usedConfigs:e=>CX.data.cars.flatMap(c=>CX.configs(c).map((g,i)=>({c,g,i,v:CX.view(c,i)})).filter(x=>CX.units(x.v).some(u=>u.e.id===e.id))),
  card(e){ const on=CX.cmp.engines.includes(e.id);
    return `<article class="card" data-act="eng" data-id="${e.id}"><div class="ph"><img class="th" src="${CX.thumb(e)}"><span class="lay">${CX.engIcon(e)}</span></div>
    <div class="in"><h3>${CX.esc(e.name)}</h3><div class="sub">${CX.esc(e.maker)} · ${CX.isEV(e)?'⚡ Electric motor':'Engine'} · used in ${CX.engines.usedIn(e).length} car(s)</div>${CX.tags(e.tags)}<p>${CX.esc(e.short)}</p>
    <div class="acts"><button data-act="cmp" data-type="engines" data-id="${e.id}">${on?'✓ Comparing':'+ Compare'}</button></div></div></article>`; },
  render(){ const q=document.getElementById('q-engines').value;
    CX.tagMenu('engines',[...new Set(CX.data.engines.flatMap(e=>e.tags||[]))]);
    document.getElementById('list-engines').innerHTML = CX.data.engines.filter(e=>CX.hasTags('engines',e.tags)&&CX.match(e,q,[e.specs.layout,e.specs.asp,e.fuelType,e.specs.motor])).map(CX.engines.card).join('')||'<div class="empty">No engines match.</div>'; },
  open(id){ CX.reopen=()=>CX.engines.open(id); const e=CX.find('engines',id), D=CX.engDefs(e), groups=[...new Set(D.map(s=>s.group))].filter(g=>D.some(s=>s.group===g&&s.get(e)!=null&&s.get(e)!==''));
    CX.modal(`<div class="det"><div>${CX.gallery(e)}</div><div><h2>${CX.esc(e.name)}</h2><div class="sub">${CX.esc(e.maker)}</div>${CX.tags(e.tags)}<p>${CX.esc(e.desc)}</p>
      ${groups.map((g,i)=>`<details ${i?'':'open'}><summary>${g}</summary>${CX.specGrid(D.filter(s=>s.group===g),e)}</details>`).join('')}
      <details><summary>Used in</summary>${CX.engines.usedConfigs(e).map(({c,g,i,v})=>`<div class="eng-mini" data-act="car" data-id="${c.id}" data-idx="${i}" style="margin:6px 0"><img src="${CX.thumb(CX.view(c,i))}"><div><b>${CX.esc(c.brand+' '+c.name)}</b><div class="sub">${CX.configs(c).length>1?CX.esc(CX.cfgLabel(g))+' · ':''}${CX.esc(v.transmission??'')}</div></div></div>`).join('')||'<p class="sub">No cars yet.</p>'}</details>
      <p><button data-act="cmp" data-type="engines" data-id="${e.id}">${CX.cmp.engines.includes(e.id)?'✓ Comparing':'+ Compare'}</button></p></div></div>`); }
};
