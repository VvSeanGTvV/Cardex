// BUILD STATUS: lets people see a car is still being made.  On a car (or on one config) add:
//   status:'wip'                         → "Under construction"   (also: 'planned', 'testing', 'hold'; anything else = finished)
//   progress:60                          → 60% complete (optional)
//   stages:[{label:'Body',done:true},{label:'Interior',done:true},{label:'Engine'},{label:'Tuning'}]   → build checklist; % is worked out from it if you leave progress out
//   note:'Waiting on the engine tune'    → short message (optional)     eta:'Early 2027'  → expected release (optional)
// Everything except status is optional. Remove the status line (or set status:'' on a config) when the car is done.
CX.statuses = {
  wip:     { label:'Work In Progress', color:'#e8a317' },
  planned: { label:'Planned',            color:'#7d8aa0' },
  testing: { label:'Testing',            color:'#4a90d9' },
  hold:    { label:'On hold',            color:'#c5604a' }
};
Object.entries(CX.statuses).forEach(([k,s]) => { s.tag = s.label; CX.data.tags[s.label] = CX.data.tags[s.label] || s.color; });   // each status is also a filterable tag
CX.stat = v => { const s = CX.statuses[v.status]; if(!s) return null;
  const st = (v.stages||[]).map(x => typeof x==='string' ? {label:x} : x);
  const pct = v.progress!=null && v.progress!=='' ? Math.max(0,Math.min(100,Math.round(+v.progress))) : st.length ? Math.round(100*st.filter(x=>x.done).length/st.length) : null;
  return { ...s, key:v.status, pct, stages:st, note:v.note, eta:v.eta }; };
CX.statusBadge = v => { const s = CX.stat(v); return s ? `<span class="wipc" style="--s:${s.color}">${CX.esc(s.label)}</span>${s.pct!=null?`<span class="wipbar" style="--s:${s.color}"><i style="width:${s.pct}%"></i></span>`:''}` : ''; };
CX.statusBanner = v => { const s = CX.stat(v); if(!s) return '';
  const bits = [s.pct!=null && `<b>${s.pct}%</b> complete`, s.eta && `ETA ${CX.esc(s.eta)}`].filter(Boolean).join(' · ');
  return `<div class="wipb" style="--s:${s.color}"><div class="wbody"><div class="wt"><b>${CX.esc(s.label)}</b>${bits?`<span>${bits}</span>`:''}</div>
    ${s.pct!=null?`<div class="wbar"><i style="width:${s.pct}%"></i></div>`:''}
    ${s.note?`<p class="wnote">${CX.esc(s.note)}</p>`:''}
    ${s.stages.length?`<div class="wst">${s.stages.map(x=>`<span class="${x.done?'d':''}">${x.done?'✓':'○'} ${CX.esc(x.label)}</span>`).join('')}</div>`:''}
    ${!s.pct&&s.pct!==0&&!s.note&&!s.stages.length?`<p class="wnote">This car is still being made, so some details may be missing or change.</p>`:''}</div></div>`; };
