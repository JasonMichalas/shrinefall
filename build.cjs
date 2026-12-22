// The browser and single-file builds use the same scene, combat code and assets.
const fs=require('node:fs')
const path=require('node:path')
const {buildSync}=require('esbuild')
const base=__dirname
const read=name=>fs.readFileSync(path.join(base,name))
const text=name=>read(name).toString('utf8').replace(/\r\n/g,'\n')
const offline=process.argv.includes('--offline')
const check=process.argv.includes('--check')
function emit(name,body){
  if(check){
    if(!read(name).equals(Buffer.from(body)))throw Error(name+' needs a rebuild')
  }else fs.writeFileSync(path.join(base,name),body)
  console.log(check?'Verified':'Built',name)
}
const modules=["world","stage","chimes","eaves","beacons","armor","roster","stroke","sound","stonework","grove","garden","koi","relics","weapons","vigil","duels","echo","fang","atelier","firecrest","bloom","battle","chart","dojo","client","shatter","kael","challengers"]
const source=modules.map(file=>text('src/'+file+'.js')).join('\n')
const code=buildSync({
  stdin:{contents:source,resolveDir:base},bundle:true,format:'iife',
  target:'es2020',minify:true,write:false,
  define:{OFFLINE_BUILD:String(offline)}
}).outputFiles[0].text
const images=['cloud.png','ice.png','matter.png','basalt.jpg','relief.jpg']
// Let the browser paint the woodcut before starting the renderer. The
// timer also permits an inactive tab to finish initialization.
let js=`(()=>{
 let begun=false,paint
 function boot(){
   if(begun)return
   begun=true
   if(paint){paint.disconnect()}
   ${code}
 }
 if(typeof PerformanceObserver!=='undefined'&&PerformanceObserver.supportedEntryTypes?.includes('paint')){
   paint=new PerformanceObserver(entries=>{
      if(entries.getEntriesByName('first-contentful-paint').length)boot()
   })
   paint.observe({type:'paint',buffered:true})
 }else requestAnimationFrame(()=>requestAnimationFrame(boot))
 setTimeout(boot,document.hidden?0:2800)
})();`
for(const file of images){
  const type=file.endsWith('.jpg')?'jpeg':'png'
  const asset='assets/'+file
  const url=offline?'data:image/'+type+';base64,'+read(asset).toString('base64'):asset
  js=js.replace('__asset_'+file,()=>url)
}
if(offline)js=js.replace('__battle_theme',()=>read('assets/boss.ogg').toString('base64'))
if(/__asset_|__battle_theme/.test(js))throw Error('Missing asset')
const html=text('src/index.html').replace('<!--license-->',()=>text('Three-LICENSE.txt'))
const slot='<script>/*JS*/</script>'
if(!html.includes(slot))throw Error('Missing script slot')
if(offline){
  emit('Play.html',html.replace(slot,()=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>'))
}else{
  const share = `<meta name="description" content="Ten samurai hunt you. The eleventh waits at the temple. Draw sword strokes with your mouse and ride a flying koi across the Glass Sea.">
<meta property="og:type" content="website">
<meta property="og:title" content="Shrinefall">
<meta property="og:description" content="Ten samurai hunt you. The eleventh waits at the temple. Play in your browser.">
<meta property="og:url" content="https://jasonmichalas.github.io/shrinefall/">
<meta property="og:image" content="https://jasonmichalas.github.io/shrinefall/cover.jpg">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="720">
<meta property="og:image:alt" content="Kael faces the first challenger beneath red maples in the temple courtyard.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://jasonmichalas.github.io/shrinefall/cover.jpg">`
  const preloads=share+'\n'+images.map(file=>'<link rel="preload" href="assets/'+file+'" as="image">').join('\n')
  emit('shrinefall.js',js)
  emit('index.html',html.replace('</head>',preloads+'\n</head>').replace(slot,'<script src="shrinefall.js" onerror="document.getElementById(\'load\').textContent=\'Game download interrupted. Reload to try again.\'"></script>'))
}
