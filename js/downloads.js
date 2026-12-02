// Download zip for a car. A "Download zip" button appears (in the technical sheet and on the featured car) when a zip exists.
//  1) Explicit:   download:'path/to/file.zip'  on a car, or on a config (a config without its own falls back to the car's).
//  2) Automatic:  the folder is checked for these names (first one found wins; config-specific first, then the default config):
//       models/<id>/<id>-<config>.zip   models/<id>/<config>.zip   downloads/<id>-<config>.zip     (config = label in lowercase-with-dashes)
//       models/<id>/<id>.zip            downloads/<id>.zip
// Works when opened straight from disk too (files are probed with a <script> tag, since file:// blocks fetch). A missing file shows one harmless 404 line in the browser console.
CX.slug = s => String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
CX.dl = { cache:{}, token:0,
  names(v){ const id=v.id, cs=v.idx?CX.slug(v.label):'', out=[];
    if(cs) out.push(`models/${id}/${id}-${cs}.zip`,`models/${id}/${cs}.zip`,`downloads/${id}-${cs}.zip`);
    out.push(`models/${id}/${id}.zip`,`downloads/${id}.zip`); return out; },
  probe(url){ if(url in CX.dl.cache) return Promise.resolve(CX.dl.cache[url]);
    return new Promise(res => { const l=document.createElement('link'), done=ok=>{ l.remove(); res(CX.dl.cache[url]=ok); };   // a hidden stylesheet link fires load/error without needing fetch()
      l.rel='stylesheet'; l.media='not all'; l.onload=()=>done(true); l.onerror=()=>done(false); l.href=url+'?probe'; document.head.appendChild(l); }); },
  async find(v){ if(v.download) return v.download;
    for(const n of CX.dl.names(v)) if(await CX.dl.probe(n)) return n; return null; },
  show(btn, url, v){ if(!btn) return; if(!url){ btn.hidden=true; return; }
    btn.href=url; btn.setAttribute('download', url.split('/').pop()); btn.title='Download '+v.name+' (.zip)'; btn.hidden=false; },
  async update(v){ const t=++CX.dl.token, btn=document.getElementById('dl-btn'); if(btn) btn.hidden=true;
    const url=await CX.dl.find(v); if(t===CX.dl.token) CX.dl.show(btn,url,v); },
  async hero(v){ const url=await CX.dl.find(v), b=document.getElementById('hdl'); if(b && b.dataset.key===v.key) CX.dl.show(b,url,v); }
};
