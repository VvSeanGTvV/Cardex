// Previous / next car. Order = the selected brand's cars, or every brand's cars in tab order when "All brands" is on. Wraps around.
// Arrows sit either side of the featured photo (and in the technical sheet); ← / → on the keyboard do the same (unless you're typing in a box).
CX.nav = {
  list(id){ const inBrand = CX.brand && CX.data.cars.some(c => c.id===id && (c.brand||'Other')===CX.brand);
    const brands = (CX.brand && (!id || inBrand)) ? [CX.brand] : CX.brandList();
    return brands.flatMap(b => CX.data.cars.filter(c => (c.brand||'Other')===b)); },
  step(id, d){ const L = CX.nav.list(id); if(L.length < 2) return null; const i = Math.max(0, L.findIndex(c => c.id===id)); return L[(i+d+L.length) % L.length]; },
  pos(c){ const L = CX.nav.list(c.id); return L.length < 2 ? '' : (L.findIndex(x => x.id===c.id)+1) + ' / ' + L.length + ' · '; },
  arrows(c){ if(CX.nav.list(c.id).length < 2) return '';   // ‹ ›  placed either side of the featured photo
    const btn = (dir, car) => `<button class="sidenav ${dir}" data-act="${dir}" data-id="${c.id}" aria-label="${dir==='prev'?'Previous':'Next'} car" title="${dir==='prev'?'Previous':'Next'}: ${CX.esc(car.name)} (${dir==='prev'?'←':'→'} key)"><svg viewBox="0 0 24 24"><path d="${dir==='prev'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg></button>`;
    return btn('prev', CX.nav.step(c.id,-1)) + btn('next', CX.nav.step(c.id,1)); },
  show(id){ CX.heroId = id; CX.save('cardex.hero', id); CX.show.render(); CX.cars.render(); },
  go(id, d){ const t = CX.nav.step(id,d); if(t) CX.nav.show(t.id); },
  modalUI(id){ CX.modalCar = id; const el = document.getElementById('m-nav'); if(!el) return; const L = CX.nav.list(id);
    el.hidden = L.length < 2; document.getElementById('m-pos').textContent = (L.findIndex(c => c.id===id)+1) + ' / ' + L.length; },
  modalGo(d){ if(!CX.modalCar) return; const t = CX.nav.step(CX.modalCar,d); if(!t) return; CX.nav.show(t.id); CX.cars.open(t.id); document.getElementById('mbody').scrollTop = 0; }
};
document.addEventListener('keydown', e => {
  if(e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !/^Arrow(Left|Right)$/.test(e.key) || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  const d = e.key==='ArrowLeft' ? -1 : 1;
  if(!document.getElementById('modal').hidden){ if(CX.modalCar){ e.preventDefault(); CX.nav.modalGo(d); } return; }
  if(document.getElementById('cars').classList.contains('on')){ const c = CX.show.heroCar(); if(c){ e.preventDefault(); CX.nav.go(c.id, d); } }
});
