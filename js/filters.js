// Tag dropdown filter (multi-select, a car/engine must have ALL selected tags). Used by the Cars and Engines tabs.
CX.filters = { cars:new Set(), engines:new Set() };
CX.hasTags = (type, tags) => [...CX.filters[type]].every(t => (tags||[]).includes(t));
CX.tagMenu = (type, all) => { const el=document.getElementById(type==='cars'?'tagbar':'tagbar-engines'); if(!el) return; const S=CX.filters[type];
  el.innerHTML = `<summary>🏷 Tags${S.size?' ('+S.size+')':''} ▾</summary><div class="dd-panel"><div class="chips">${all.map(t=>`<button class="chip ${S.has(t)?'on':''}" style="--c:${CX.data.tags[t]||'#8d939e'}" data-act="tagf" data-type="${type}" data-id="${CX.esc(t)}">${CX.esc(t)}</button>`).join('')}</div>${S.size?`<p><button data-act="tagclear" data-id="${type}">Clear tags</button></p>`:''}</div>`; };
