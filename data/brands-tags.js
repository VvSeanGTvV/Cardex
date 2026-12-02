// BRANDS: add `logo: "img/toyota.png"` for a real logo. Without it a coloured badge is generated.
Object.assign(CX.data.brands, {
  Toyota:{color:'#c8102e'}, Nissan:{color:'#7a1f2b'}, Honda:{color:'#d4001a'},
  Machi:{color:'#5b6770', founded:'1993', country:'Japan'}, Vortox:{color:'#1d4f91', founded:'1980', country:'Japan'}, Citrous:{color:'#2a7fd6', founded:'1973', country:'USA'}
});
// TAGS: name → colour. Unlisted tags fall back to grey.
Object.assign(CX.data.tags, {
  Kei:'#d24d5a', JDM:'#ff5c6c', Sports:'#f2b134', Supercar:'#ff7a3d', Hypercar:'#ff231b', Hatchback:'#4cc38a',
  Roadster:'#b58cff', Muscle:'#e0584d', Coupe:'#cd9844', 

  Electric:'#5CA904',
  Inline4:'#4cc38a', Inline6:'#4cc3e6', 
  V6:'#ff7a3d', V8:'#e0584d', V10:'#972727', V12:'#ff8e8e',
  B6:'#a1481e', 
  NA:'#9bd35c', Twincharger:'#e6914c', Turbo:'#4cc3e6',
  AWD:'#7aa2ff', RWD:'#f58fc2', FWD:'#6fd0c0',
  German:'#8ab4ff', American:'#ff8a65',

  "Racing Development Xtreme (RDX)":'#4cc3e6', "Racing Development Xtreme Japan (RDXJ)":'#e64c4c',
  WIP:'#9f4d00', Concept:'#94f8ff', Track:'#b30000', LMH:'#ff0000', Rally:'#997379'
});
