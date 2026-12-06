// Compare module: ≠ marks rows that differ, teal = best value, small number = difference vs first item.
CX.compare = { type:'cars', diffOnly:false,
  toggle(type,id){ const l=CX.cmp[type], i=l.indexOf(id); if(i<0){ if(l.length>=4) return alert('Compare up to 4 items.'); l.push(id);} else l.splice(i,1); CX.refresh(); },
  render(){ const HEAD='<div class="phead"><div><span class="eyebrow">Comparison</span><h2>Technical comparator</h2></div><p class="note">Rows marked ≠ differ · teal = best value</p></div>'; const t=CX.compare.type, items=CX.cmp[t].map(id=>CX.item(t,id)), defs=t==='cars'?CX.carSpecs:CX.engSpecs.filter(d=>items.some(e=>CX.engApplies(d,e))).map(d=>({...d,get:e=>CX.engApplies(d,e)?d.get(e):null}));
    const rows=[...(t==='cars'?[{label:'Engine',get:c=>CX.units(c).map(u=>(u.n>1?u.n+'× ':'')+u.e.name).join(' + ')||'—'}]:[]),...defs,{label:'Status',get:c=>{const s=CX.stat(c);return s?s.label+(s.pct!=null?' ('+s.pct+'%)':''):null;}},{label:'Tags',get:i=>(i.tags||[]).join(', ')}];
    const sw=`<div class="sw"><button class="${t==='cars'?'on':''}" data-act="ctype" data-id="cars">Cars (${CX.cmp.cars.length})</button><button class="${t==='engines'?'on':''}" data-act="ctype" data-id="engines">Engines (${CX.cmp.engines.length})</button>
      <label><input type="checkbox" id="diffonly" ${CX.compare.diffOnly?'checked':''}> Show differences only</label><button data-act="cclear">Clear</button></div>`;
    if(items.length<2) return HEAD+sw+`<div class="empty">Pick at least two ${t} with “+ Compare” to see how they differ.</div>`;
    const body=rows.map(r=>{ const vals=items.map(r.get); if(vals.every(v=>v==null||v===''||v==='—')) return ''; const diff=new Set(vals.map(String)).size>1; if(CX.compare.diffOnly&&!diff) return '';
      const nums=vals.every(v=>typeof v==='number'), best=nums&&r.better&&diff?(r.better==='high'?Math.max(...vals):Math.min(...vals)):null;
      return `<tr class="${diff?'diff':''}"><td class="k">${r.label}${r.unit&&!r.fmt?' ('+r.unit+')':''}</td>${vals.map((v,i)=>{ const d=nums&&diff&&i&&!r.nodelta?v-vals[0]:null;
        return `<td class="${v===best?'best':''}">${v==null||v===''?'—':CX.esc(CX.fmtVal(r,v,items[i]))}${d!=null?`<span class="delta">${(r.fmt||r.fmtDelta)?CX.showDelta(r,d,items[i]):(d>0?'+':'')+(+d.toFixed(2))}</span>`:''}</td>`;}).join('')}</tr>`;}).join('');
    return HEAD+sw+`<div class="wrap"><table class="tbl"><thead><tr><th></th>${items.map(i=>`<th class="cmp-head"><img src="${CX.thumb(i)}">${CX.esc(i.name)}<br><button data-act="cmp" data-type="${t}" data-id="${i.key||i.id}">Remove</button></th>`).join('')}</tr></thead><tbody>${body||'<tr><td colspan="9" class="empty">No differences.</td></tr>'}</tbody></table></div>`; }
};
