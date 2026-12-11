// BRANDS: color, plus any of these (all optional):
//   icon:'img/zuki-icon.png'   small mark used on tabs, cards and headers. Without it a badge is generated: the brand colour + its first two letters (override the letters with initials:'ZK').
//   logo:'img/zuki-logo.png'   large logo at the top of the brand profile. Without it the icon is used.
//   short:'One line.'          shown under brand headings.      long:'Full description.\n\nBlank line = new paragraph.'   shown in the brand profile ("About →").
//   founded:'1969', country:'Japan'.   `desc` still works as a fallback for short and long.
Object.assign(CX.data.brands, {
  Toyota:{color:'#c8102e'}, Honda:{color:'#d4001a'},

  Hayai:{color:'#7a1f2b', founded:'1969', country:'Japan', short:'A JDM supercars', long:'It\'s name came from...'}, 
  Machi:{color:'#5b6770', founded:'1993', country:'Japan', short:'JDM Kei Vehicles', long:'Machi was actually a japanese term for "town" which fits the name for making Kei Vehicles and is the second company in Automation. In hindsight, I wanted a japanese name company, as Citrous is more of supercars or very fast/sweet cars.'}, 
  Vortox:{color:'#1d4f91', founded:'1980', country:'Japan', short:'A JDM Cars', long:'Vortox its name came from a game called "Vortex" which is a competing to roblox. It is also used for JDM but not for Kei vehicles.'}, 
  Citrous:{logo:'logos/citrous.png', color:'#2a7fd6', founded:'1973', country:'USA', short:'Year-Long Super', long:'Citrous name came from a combination of Nitrous as for fast and speed, and Citrus of orange or sweet design. It is one of the first quote-on-quote company in Automation, and was the only thing I thought of at that time when I first got the game.\n\nThe corporation exists in Battle for the Hill! Joining around 12/10/2026, pretty cool to have it be simulated while also be a company in automation.', links:"https://battleforthehill.com/parties/1/corporations/1181"}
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
