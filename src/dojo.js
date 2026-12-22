// Both the study pad and a live cut are interpreted by readStroke.
// Only this training history persists. It never gives a combat bonus.
const formGuide=(()=>{
 const menu=$('manual'),pad=$('pad'),c=pad.getContext('2d'),out=$('result')
 const storeKey='halflight.shrinefall.forms.1'
 const tabs=[...menu.querySelectorAll('nav button')]
 const trace=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i*TAU/n))
 const forms=[
  [12,'Triangle','Cut three times before your rival recovers.',[[0,-.8],[.87,.69],[-.87,.69],[0,-.8]]],
  [5,'Circle','Cut through a crowd, even behind you.',trace(64,a=>[.776*sin(a),-.776*cos(a)])],
  [13,'Square','Break a raised guard with one heavy blow.',[[-.67,-.67],[.67,-.67],[.67,.67],[-.67,.67],[-.67,-.67]]],
  [14,'Half moon','Rise into the air and carry a rival with you.',trace(36,a=>[.35-.832*sin(a*.5),-.832*cos(a*.5)])],
  [8,'Zigzag','Lunge across a gap with a thrust.',[[-.7,-.66],[.7,-.66],[-.7,.66],[.7,.66]]],
  [25,'Infinity','Catch incoming stars with either sweep.',trace(96,a=>[1.23*sin(a),.606*sin(2*a)])]
 ]
 const stamps=[],mastered=new Set()
 try{
   const ids=JSON.parse(localStorage.getItem(storeKey)||'[]')
   for(const [k] of forms)if(ids.includes(k))mastered.add(k)
 }catch{}
 let page='forms',choice=0,pen=null,line=[],doneAt=-5e3,epoch=0,lastPaint=-1,frame=0,lastW=0,lastH=0
 const brief='Trace the '+(touch?'shape with one finger.':'shape in one continuous stroke.')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function reset(){
   line=[];pen=null;doneAt=-5e3;epoch=performance.now()
   out.textContent=brief;out.className=''
 }
 function remember(){
   $('learned').textContent=mastered.size+' / '+forms.length+' mastered'
   stamps.forEach((b,i)=>b.classList.toggle('done',mastered.has(forms[i][0])))
 }
 function choose(i){
   reset()
   choice=i
   let [k,shape,hint]=forms[i],[name,,beats,power]=styles[k]
   $('technique').textContent=name
   $('powerStats').textContent=shape+'    ·    '+(beats.length===1?'':beats.length+' × ')+power+' damage'
   $('effect').textContent=hint
   stamps.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
 }
 for(let [k,shape,hint,points] of forms){
   const b=document.createElement('button')
   b.title=shape+' · '+styles[k][0];b.setAttribute('aria-label',b.title)
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
   svg.setAttribute('viewBox','-1.42 -1.05 2.84 2.1');svg.setAttribute('aria-hidden','true')
   const glyph=document.createElementNS(svg.namespaceURI,'polyline')
   for(let [key,value] of Object.entries({points:points.map(p=>p.join(',')).join(' '),fill:'none',stroke:'currentColor','stroke-width':.114,'stroke-linecap':'round','stroke-linejoin':'round'}))glyph.setAttribute(key,value)
   svg.appendChild(glyph);b.appendChild(svg);$('stamps').appendChild(b)
   let i=stamps.length;b.onclick=()=>choose(i);stamps.push(b)
 }
 function showPage(id){
   page=id;reset()
   for(let tab of tabs){
    let name=tab.getAttribute('aria-controls')
    $(name).hidden=id!==name
    tab.setAttribute('aria-pressed',String(id===name))
   }
   menu.scrollTop=0
   cancelAnimationFrame(frame)
   if(!menu.hidden&&page==='forms')frame=requestAnimationFrame(paintPad)
 }
 function closeGuide(){
   cancelAnimationFrame(frame);reset();menu.hidden=true
 }
 function toggle(){
   if(!menu.hidden){closeGuide();return}
   menu.hidden=false;showPage(page)
 }
 for(let b of tabs)b.onclick=()=>showPage(b.getAttribute('aria-controls'))
 choose(0);remember();showPage('forms')
 function point(e){
   const r=pad.getBoundingClientRect()
   const x=e.clientX-r.left,y=e.clientY-r.top,last=line.at(-1)
   if(!last||hypot(last[0]-x,last[1]-y)>=.89)line.push([x,y])
   if(line.length>700)line=line.filter((_,i)=>!(i%2))
 }
 pad.onpointerdown=e=>{
   if(e.button!==0||pen!==null)return
   pad.setPointerCapture(e.pointerId);e.preventDefault()
   line=[];pen=e.pointerId;point(e);out.className='';out.textContent='Release to test your stroke'
 }
 pad.onpointermove=e=>{if(pen===e.pointerId)point(e)}
 pad.onlostpointercapture=pad.onpointercancel=e=>{if(pen===e.pointerId)reset()}
 pad.onpointerup=e=>{
   if(pen!==e.pointerId)return
   point(e);pen=null;doneAt=performance.now()
   let k=readStroke(line,26)
   out.className='miss'
   if(k===forms[choice][0]){
     mastered.add(k);remember()
     try{localStorage.setItem(storeKey,JSON.stringify([...mastered]))}catch{}
     out.className='good'
     out.textContent='✓  '+styles[k][0]+(mastered.size===forms.length?'   ·   All six mastered':'   ·   Stroke mastered')
   }else{
     out.textContent='You drew '+styles[k][0]+'   ·   Try again'
   }
 }
 function paintPad(t){
   if(menu.hidden||page!=='forms'||$('home').hidden)return
   frame=requestAnimationFrame(paintPad)
   if(pen===null&&t-lastPaint<24)return
   lastPaint=t
   const w=pad.clientWidth,h=pad.clientHeight,scale=min(devicePixelRatio||1,2)
   if(w<1||h<1)return
   if(pad.width!==Math.round(w*scale)||pad.height!==Math.round(h*scale)){
     if(lastW&&lastH)line=line.map(([x,y])=>[x*w/lastW,y*h/lastH])
     pad.width=Math.round(w*scale);pad.height=Math.round(h*scale)
     lastW=w;lastH=h
   }
   const x=w*.5,y=h*.5,r=min(w*.339,h*.483)
   c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,w,h)
   c.save();c.translate(x,y)
   c.lineWidth=1;c.strokeStyle='#dac58724'
   for(let rr of [.92,1.02]){
     c.beginPath();c.arc(0,0,rr*r,0,TAU);c.stroke()
   }
   c.fillStyle='#ffdc9580'
   for(let i=0;i<60;i++){
     c.rotate(PI/30)
     let big=i%5===4
     c.fillRect(-.54,.932*r,1.08,(big?.073:.021)*r)
   }
   c.strokeStyle='#dcc28870';c.beginPath()
   for(let u of sg)for(let v of sg){
     c.moveTo(u*(x-9),v*(y-29));c.lineTo(u*(x-9),v*(y-9));c.lineTo(u*(x-29),v*(y-9))
   }
   c.stroke()
   const points=forms[choice][3],guide=points.map(([a,b])=>[a*r,b*r])
   const age=t-doneAt,help=pen===null&&(line.length===0||age>1180)
   c.lineWidth=max(1.7,r*.018);c.lineJoin='round';c.lineCap='round'
   c.strokeStyle=help?'#f4d293a4':'#f4d29367'
   c.setLineDash([4,7]);c.beginPath();for(let point of guide)c.lineTo(...point);c.stroke()
   c.setLineDash([])
   c.fillStyle='#ffdc95';c.beginPath();c.arc(...guide[0],max(3.7,r*.032),0,TAU);c.fill()
   if(help){
     const u=reduced.matches?1:sat(((t-epoch)%2640-230)/1890)
     const n=(guide.length-1)*u,i=min(guide.length-2,floor(n)),a=guide[i],b=guide[i+1]
     const head=[lerp(a[0],b[0],n-i),lerp(a[1],b[1],n-i)]
     c.shadowColor='#ffc775';c.shadowBlur=10;c.strokeStyle='#ffdb96'
     c.beginPath()
     for(let q=0;q<=i;q++)c.lineTo(...guide[q])
     c.lineTo(...head);c.stroke()
     c.fillStyle='#fff7d3';c.beginPath();c.arc(...head,max(3.4,r*.028),0,TAU);c.fill()
   }
   c.restore()
   if(line.length>0&&(pen!==null||age<1180)){
      c.globalAlpha=pen!==null?1:1-ss(812,1180,age)
      brushCut(c,line,0,0,pen===null&&out.className==='miss');c.globalAlpha=1
   }
 }
 return {toggle,closeGuide}
})()

function brushCut(c,line,x,y,miss=false){
 const tip=line.at(-1)
 c.save();c.translate(x,y)
 c.lineJoin=c.lineCap='round'
 c.beginPath()
 for(let p of line)c.lineTo(...p)
 c.strokeStyle='#091728ac';c.lineWidth=4.8;c.stroke()
 c.strokeStyle=miss?'#ffbf90':'#9dfff1';c.lineWidth=2.33
 c.shadowColor=miss?'#ff5533':'#46fdf3';c.shadowBlur=6;c.stroke()
 c.fillStyle='#ffffe4';c.beginPath();c.arc(...tip,3.8,0,TAU);c.fill()
 c.restore()
}
