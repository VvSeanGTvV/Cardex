// Engine layout icons (inline SVG, uses currentColor). Add a new layout type by adding a branch in CX.layoutKind + CX.layoutIcon.
CX.layoutKind = l => { const s=String(l??'').toLowerCase().trim(); if(!s) return null;
  if(/rotary|wankel|^r\b/.test(s)) return 'r'; if(/flat|boxer|boxter|opposed|^h\b/.test(s)) return 'f';
  if(/electric|motor|^e\b/.test(s)) return 'e'; if(/^w(\d+)?([- ]|$)/.test(s)) return 'w'; if(/^v/.test(s)) return 'v';
  if(/^(i\b|in|st|l\b)/.test(s)) return 'i'; return null; };
CX.layoutIcon = (layout, cyl, vangle) => { const k=CX.layoutKind(layout), n=Math.max(1,Math.round(+cyl||4));
  const st='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const bank=(a,x,y)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-4.5" y="-26" width="9" height="21" rx="2"/></g>`;
  const hub=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="#000" fill-opacity=".55"/><text x="${x}" y="${y+3}" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" stroke="none" font-family="sans-serif">${cyl||''}</text>`;
  let b='';
  if(k==='i'){ const m=Math.min(n,12), w=56/m; for(let i=0;i<m;i++) b+=`<rect x="${4+w*i+1}" y="5" width="${w-2}" height="20" rx="2"/>`; b+=`<path d="M4 32h56"/>`; }
  else if(k==='v'){ const a=(vangle||60)/2; b=bank(-a,32,34)+bank(a,32,34)+hub(32,34); }
  else if(k==='f'){ b=bank(-90,32,20)+bank(90,32,20)+hub(32,20); }
  else if(k==='w'){ b=bank(-38,32,35)+bank(0,32,35)+bank(38,32,35)+hub(32,35); }
  else if(k==='r'){ const m=Math.min(n,3), cw=60/m, R=Math.min(cw/2-7,11), s=R*Math.sqrt(3);
    for(let i=0;i<m;i++){ const cx=2+cw*(i+.5), P=[0,1,2].map(j=>[cx+R*Math.cos(-Math.PI/2+j*2*Math.PI/3),20+R*Math.sin(-Math.PI/2+j*2*Math.PI/3)].map(v=>v.toFixed(1)));
      b+=`<ellipse cx="${cx}" cy="20" rx="${cw/2-2}" ry="15"/><path d="M${P[0]} A${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${P[1]} A${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${P[2]} A${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${P[0]}Z"/>`; } }
  else if(k==='e'){ b=`<circle cx="32" cy="20" r="15"/><path d="M34 9l-8 13h6l-2 10 8-14h-6z" fill="currentColor" stroke="none"/>`; }
  else b=`<text x="32" y="28" text-anchor="middle" font-size="22" fill="currentColor" stroke="none" font-family="sans-serif">?</text>`;
  return `<svg class="lay-svg" viewBox="0 0 64 40" ${st} role="img" aria-label="${CX.esc(layout||'unknown layout')}">${b}</svg>`; };

// ENGINE KIND: electric motors are detected from fuelType:'Electric' (or kind:'electric'). Everything else is a combustion engine.
CX.engKind = e => /electric|^ev$|motor/i.test(e.fuelType||e.kind||'') || String(e.specs?.layout||'').toLowerCase()==='electric' ? 'ev' : 'ice';
CX.isEV = e => CX.engKind(e)==='ev';
CX.engIcon = e => CX.isEV(e) ? CX.layoutIcon('Electric') : CX.layoutIcon(e.specs.layout, e.specs.cyl, e.specs.vangle);

// TRANSMISSION ICONS (shifter-style, like BeamNG). Kind is detected from the text, e.g. '6-Speed Automated Sequential'.
CX.transKind = t => { const s=String(t??'').toLowerCase(); if(!s.trim()) return null;
  if(/dual|dct|dsg|pdk|double[- ]clutch/.test(s)) return 'dct'; if(/cvt|continuous/.test(s)) return 'cvt'; if(/sequential/.test(s)) return 'seq';
  if(/automated|\bamt\b|\basg\b|robot|semi[- ]auto|single[- ]clutch/.test(s)) return 'amt'; if(/manual|stick|h-pattern/.test(s)) return 'man';
  if(/auto/.test(s)) return 'auto'; if(/single|direct|1[- ]speed|reduction|\bev\b/.test(s)) return 'dir'; return null; };
CX.transIcon = t => { const k=CX.transKind(t); if(!k) return '';
  const st='fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"', tx=(x,y,c,sz=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" font-family="sans-serif" fill="currentColor" stroke="none">${c}</text>`;
  const b={ man:`<path d="M18 7v26M46 7v26M18 20h28"/><circle cx="18" cy="7" r="4" fill="currentColor"/>`,
    auto:tx(10,22,'P')+tx(24,22,'R')+tx(38,22,'N')+tx(52,22,'D')+`<path d="M45 29h14"/>`,
    seq:`<path d="M27 9h10M32 4v10M27 32h10"/><circle cx="32" cy="20" r="5" fill="currentColor"/><path d="M46 14l4-4 4 4M46 26l4 4 4-4"/>`,
    dct:`<circle cx="25" cy="20" r="12"/><circle cx="39" cy="20" r="12"/>`,
    amt:`<path d="M10 8v24M28 8v24M10 20h18"/>`+tx(49,29,'A',24),
    cvt:`<circle cx="14" cy="20" r="6"/><circle cx="46" cy="20" r="11"/><path d="M14 14L46 9M14 26L46 31"/>`,
    dir:`<path d="M8 20h44M42 11l10 9-10 9"/>` }[k];
  return `<svg class="lay-svg" viewBox="0 0 64 40" ${st} role="img" aria-label="${k}">${b}</svg>`; };

// FUEL ICONS for the engine's fuelType (pump = gasoline, pump+D = diesel, bottle = nitro, droplet = ethanol/other, flame = LPG/CNG, bolt = electric, H2).
CX.fuelKind = f => { const s=String(f??'').toLowerCase().trim(); if(!s) return null;
  if(/electric|^ev$/.test(s)) return 'ev'; if(/diesel/.test(s)) return 'diesel'; if(/nitro|n2o|methane/.test(s)) return 'nitro'; if(/hydrogen|^h2$/.test(s)) return 'h2';
  if(/lpg|cng|propane|natural gas|autogas|\bgas\b/.test(s)) return 'gas'; if(/e85|ethanol|methanol|alcohol|flex|bio/.test(s)) return 'eth';
  if(/gasoline|petrol|unleaded|octane|premium/.test(s)) return 'petrol'; return 'other'; };
CX.fuelIcon = f => { const k=CX.fuelKind(f); if(!k) return '';
  const st='fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"', tx=(x,y,c,sz=11)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" font-family="sans-serif" fill="currentColor" stroke="none">${c}</text>`;
  const pump=l=>`<path d="M14 35V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v27M10 35h26M34 14h5a4 4 0 0 1 4 4v11a3 3 0 0 0 6 0V16l-5-5"/>`+(l?tx(23,22,l,12):`<path d="M19 12h8v6h-8z"/>`);
  const drop=l=>`<path d="M32 4C32 4 19 18 19 27a13 13 0 0 0 26 0C45 18 32 4 32 4z"/>`+(l?tx(32,31,l,14):'');
  const b={ petrol:pump(''), diesel:pump('D'),
    nitro:`<path d="M28 5h8v7l7 8v16a2 2 0 0 1-2 2H23a2 2 0 0 1-2-2V20l7-8z"/>`+tx(32,32,'N',14),
    eth:drop('E'), other:drop(''),
    gas:`<path d="M32 3c2 9 11 11 11 22a11 11 0 0 1-22 0c0-7 4-9 6-15 3 2 4 5 5 7 1-4 0-9 0-14z"/>`,
    h2:`<circle cx="32" cy="20" r="15"/>`+tx(32,25,'H₂',14),
    ev:`<circle cx="32" cy="20" r="15"/><path d="M34 9l-8 13h6l-2 10 8-14h-6z" fill="currentColor" stroke="none"/>` }[k];
  return `<svg class="lay-svg" viewBox="0 0 64 40" ${st} role="img" aria-label="${k}">${b}</svg>`; };

// ASPIRATION ICONS (engine Aspiration stat): NA = open intake, Turbo = turbine, Super = belt-driven blower, Twin = two turbines, Twincharger = turbine + blower,
// Compound = small turbine feeding a big one in series, Sequential = small + big turbine on a manifold with a valve.
CX.aspKind = a => { const s=String(a??'').toLowerCase().trim(); if(!s) return null;
  if(/twin.?charg|turbo.*(super|blower)|(super|blower).*turbo/.test(s)) return 'tc';         // turbo + supercharger
  if(/compound|two.?stage|2.?stage|series|staged/.test(s)) return 'comp';                    // small turbo feeds a big turbo, in series
  if(/sequential|progressive/.test(s)) return 'seq';                                          // small turbo first, big turbo joins later
  if(/twin|bi.?turbo|quad|dual.?turbo|parallel|\b2x\b/.test(s)) return 'twin';
  if(/turbo/.test(s)) return 'turbo';
  if(/super|blower|roots|centrifugal|compressor/.test(s)) return 'super';
  if(/^n\.?a\.?$|natural|atmo|aspirated|none/.test(s)) return 'na'; return null; };
CX.aspIcon = a => { const k=CX.aspKind(a); if(!k) return '';
  const st='fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const rotor=(cx,cy,r,n=6)=>`<circle cx="${cx}" cy="${cy}" r="${r}"/>`+[...Array(n)].map((_,i)=>{ const t=i*2*Math.PI/n, f=(x,y)=>x.toFixed(1)+' '+y.toFixed(1);
    return `<path d="M${f(cx+Math.cos(t)*r*.22,cy+Math.sin(t)*r*.22)}L${f(cx+Math.cos(t+.7)*r*.88,cy+Math.sin(t+.7)*r*.88)}"/>`; }).join('');
  const out=(x,y)=>`<path d="M${x} ${y}h8M${x+5} ${y-4}l4 4-4 4"/>`;
  const blower=(x,y,w,h,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><circle cx="${x+w*.32}" cy="${y+h/2}" r="${r}"/><circle cx="${x+w*.68}" cy="${y+h/2}" r="${r}"/>`;
  const b={ na:`<path d="M16 9h32l-9 10H25z"/><path d="M25 19v14h14V19M25 29h14M32 2v7M28.5 6l3.5 3.5L35.5 6"/>`,
    turbo:rotor(25,20,13)+`<path d="M38 20h18M51 15l5 5-5 5"/>`,
    super:`<circle cx="6" cy="20" r="3.5"/><path d="M9.5 20H14"/>`+blower(14,9,32,22,5)+out(46,20),
    twin:rotor(15,20,10)+rotor(39,20,10)+`<path d="M25 20h4M49 20h10M54.5 16l4.5 4-4.5 4"/>`,
    comp:rotor(12,20,7,5)+`<path d="M19 20h7M23 16.5l3.5 3.5-3.5 3.5"/>`+rotor(41,20,12)+`<path d="M53 20h7M56.5 16.5l3.5 3.5-3.5 3.5"/>`,
    seq:rotor(14,10,7,5)+rotor(16,29,9)+`<path d="M21 10h19M25 29h15M30 24l3.5 10M40 10v19M40 19.5h18M54 15.5l4 4-4 4"/>`,
    tc:rotor(14,20,10)+`<path d="M24 20h5"/>`+blower(29,11,24,18,3.6)+`<path d="M53 20h6M56.5 16.5l3 3.5-3 3.5"/>` }[k];
  return `<svg class="lay-svg" viewBox="0 0 64 40" ${st} role="img" aria-label="${k}">${b}</svg>`; };
