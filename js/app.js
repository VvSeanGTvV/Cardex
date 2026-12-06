// App wiring: tabs, search, fullscreen, one delegated click handler.
const $ = s => document.querySelector(s);
['cars','engines'].forEach(t => { const r = CX[t].render; CX[t].render = function(){ r.apply(this, arguments); $('#n-'+t).textContent = document.querySelectorAll('#list-'+t+' .card').length + ' of ' + (t==='cars' ? CX.show.pool().length : CX.data[t].length) + ' shown'; }; });
CX.tab = n => { document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id===n)); document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===n));  window.scrollTo(0,0); };
CX.refresh = () => { CX.show.render(); CX.cars.render(); CX.engines.render(); $('#cnt').textContent = CX.cmp.cars.length + CX.cmp.engines.length; $('#compare').innerHTML = CX.compare.render();
  document.querySelectorAll('#mbody [data-act=cmp]').forEach(b => b.textContent = CX.cmp[b.dataset.type].includes(b.dataset.id) ? '✓ Comparing' : '+ Compare'); };
const acts = {
  car:(id,el)=>{ if(el.dataset.idx!=null) CX.setSel(id,+el.dataset.idx); CX.cars.open(id); },
  cfg:(id,el)=>{ CX.setSel(el.dataset.car,+id); CX.cars.open(el.dataset.car); CX.show.render(); CX.cars.render(); }, eng:id=>CX.engines.open(id), close:()=>CX.close(),
  cmp:(id,el)=>CX.compare.toggle(el.dataset.type,id), tagf:(id,el)=>{ const S=CX.filters[el.dataset.type]; S.has(id)?S.delete(id):S.add(id); CX[el.dataset.type].render(); },
  tagclear:id=>{ CX.filters[id].clear(); CX[id].render(); },
  gal:(id,el)=>{ document.getElementById(el.dataset.t||'gmain').src=el.dataset.src; el.parentNode.querySelectorAll('img').forEach(i=>i.classList.toggle('on',i===el)); },
  pick:id=>CX.show.pick(id), about:id=>CX.brands.open(id),
  bcar:id=>{ const c=CX.find('cars',id); CX.close(); if(CX.brand && CX.brand!==(c.brand||'Other')){ CX.brand=c.brand||'Other'; CX.save('cardex.brand',CX.brand); } CX.show.pick(id); },
  bcoll:id=>{ CX.close(); CX.show.setBrand(id); document.getElementById('collection').scrollIntoView({behavior:'smooth'}); }, prev:id=>CX.nav.go(id,-1), next:id=>CX.nav.go(id,1), mprev:()=>CX.nav.modalGo(-1), mnext:()=>CX.nav.modalGo(1), brand:id=>CX.show.setBrand(id==='*'?null:id),
  hcfg:(id,el)=>{ CX.setSel(el.dataset.car,+id); CX.show.render(); CX.cars.render(); },
  ctype:id=>{CX.compare.type=id;CX.refresh();}, cclear:()=>{CX.cmp[CX.compare.type]=[];CX.refresh();}
};
document.addEventListener('click', e => {
  document.querySelectorAll('.dd[open]').forEach(d => { if(!d.contains(e.target)) d.open=false; });
  if(e.target.id==='modal') return CX.close();
  const el = e.target.closest('button[data-act],img[data-act]') || e.target.closest('[data-act]');
  if(el) acts[el.dataset.act]?.(el.dataset.id, el);
});
document.addEventListener('change', e => { if(e.target.id==='diffonly'){ CX.compare.diffOnly=e.target.checked; $('#compare').innerHTML=CX.compare.render(); } });
document.addEventListener('keydown', e => e.key==='Escape' && CX.close());
$('#tabs').addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if(t) CX.tab(t.dataset.tab); });
$('#q-cars').addEventListener('input', CX.cars.render); $('#q-engines').addEventListener('input', CX.engines.render);
$('#fs').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
CX.refresh();


// Light / dark mode: follows the system until you pick one, then remembers it.
CX.setTheme = (t, save) => { document.documentElement.dataset.theme = t; $('#theme').textContent = t==='dark' ? '☀ Light' : '☾ Dark';
  document.querySelector('meta[name=theme-color]').content = t==='dark' ? '#0e1115' : '#164E54'; if(save) try { localStorage.setItem('cardex.theme', t); } catch(e){} };
CX.setTheme(document.documentElement.dataset.theme || 'light');
$('#theme').onclick = () => CX.setTheme(document.documentElement.dataset.theme==='dark' ? 'light' : 'dark', true);
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => { if(!localStorage.getItem('cardex.theme')) CX.setTheme(e.matches ? 'dark' : 'light'); }); } catch(e){}
