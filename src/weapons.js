// A separate physical view rig keeps the katana, fingers and vambraces out of the near wall depth buffer.
const view=new T.Scene(),lens=new T.PerspectiveCamera(69,16/9,.018,8)
const hero=warrior(0),blade=hero.sword,grip=group(view),left=group(view),kickFoot=group(view)
scene.remove(hero.root,hero.trail)
grip.add(blade)
blade.scale.set(.707,.918,.934)
blade.position.x=.034
for(let o of blade.children)if(o.isSprite){o.material.opacity=.126;o.scale.multiplyScalar(.45)}
const baseSteel=mat(0xb7d2ef,.23,.47),blackHide=mat(0x152139,.65,.13),obi=mat(0x087d82,.66,.059),inkCloth=mat(0x172b3b,.93,.01),coolLight=lit(0x4ae8fa,2.1)
finishMaterial(blackHide,1);finishMaterial(obi,1);finishMaterial(inkCloth,1)
const silverEdge=lit(0x9fe5ee,1.235)
blade.traverse(o=>{
 if(o.material===steel)o.material=baseSteel
 if(o.material===hot)o.material=silverEdge
})
let wrap=group(grip)
// The exposed pommel is a closed braid over a full-length wooden core.
rod(wrap,inkCloth,v(-.302,0,0),v(-.018,0,0),.032,.029,20)
rod(wrap,brass,v(-.309,0,0),v(-.289,0,0),.035,.035,16)
rod(wrap,lacquer,v(-.315,0,0),v(-.309,0,0),.027,.031,16)
for(let i=0;i<24;i++){
 let x=-.009-i*.011,t=.7854*i
 for(let d of sg){
  const u=t+d*.7854
  rod(wrap,obi,v(x,.033*cos(t),.033*sin(t)),v(x-.011,.033*cos(u),.033*sin(u)),.0023,.0021,5)
 }
}
for(let j of sg){
  for(let i=0;i<5;i++){
    let a=PI*(i/5+.5)
    let o=ring(wrap,gilt,.092,.074*cos(a)*j,.074*sin(a)*j,.018,.0027);o.rotation.y=1.57
  }
  for(let i=0;i<13;i++){
    let x=.038-.024*i
    for(let d of sg)rod(wrap,i%5?obi:gilt,v(x+.013*d,.022,.024*j),v(x-.013*d,-.022,.024*j),.00228,.00222,6)
  }
}
for(let i=0;i<36;i++){
 const a=i/36*TAU
 rod(wrap,brass,v(.075,.104*cos(a),.104*sin(a)),v(.094,.104*cos(a),.104*sin(a)),.004,.003,6)
}
merge(wrap)
// Each finger joint uses one batch. The armor, braid and nail inlay
// move with their own phalanx rather than being painted on the sleeve.
const jointLeather=mat(0xffffff,.5,.317,{vertexColors:true})
finishMaterial(jointLeather,1)
function enamel(o){
 const shapes=[]
 for(const piece of [...o.children]){
  if(!piece.isMesh)continue
  piece.updateMatrix()
  let shape=piece.geometry.clone()
  if(!shape.index)shape.setIndex(Array.from({length:shape.attributes.position.count},(_,i)=>i))
  let f=piece.material.color,c=new Float32Array(shape.attributes.position.count*3)
  for(let i=0;i<c.length;i+=3){c[i]=f.r;c[i+1]=f.g;c[i+2]=f.b}
  shape.setAttribute('color',new T.BufferAttribute(c,3))
  shapes.push(shape.applyMatrix4(piece.matrix));o.remove(piece)
 }
 if(shapes.length)mesh(o,mergeGeometries(shapes),jointLeather)
}
function sealPlate(o,x,y,z,r){
 const mount=group(o,x,y,z)
 rod(mount,brass,v(0,0,-.006),v(0,0,.001),r,r*.964,8)
 rod(mount,lacquer,v(),v(0,0,.002),r*.884,r*.869,8)
 ring(mount,gilt,0,0,.003,r*.703,r*.033)
 for(let j=0;j<8;j++){
   let t=TAU*j/8
   let petal=mesh(mount,new T.OctahedronGeometry(1),j%2?obi:gilt,sin(t)*r*.49,cos(t)*r*.49,.004)
   petal.scale.set(.096*r,.215*r,.045*r);petal.rotation.z=-t
 }
 const eyelet=box(mount,coolLight,0,0,.006,r*.349,r*.349,.005,.002)
 eyelet.rotation.z=PI*.25
 merge(mount);return mount
}
function swordGlove(){
 const h=group(grip)
 // Knuckles sit just above the silk. Fold the last links toward the tang.
 ball(h,blackHide,-.063,-.017,.041,.092,.057,.051)
 const angles=[.113,.037,-.014,-.115]
 for(let j=0;j<4;j++){
   let x=.008-.039*j,w=[.0196,.0204,.0194,.0175][j],k=.003*sin(j)
   const start=v(x,-.004,.064),joint=v(x+.001,.05+k,.042),
         bend=v(x-.001,.051+k,-.014),tip=v(x-.004,.009,-.046)
   rod(h,inkCloth,start,joint,w*1.17,w,14)
   rod(h,blackHide,joint,bend,w,w*.96,14)
   rod(h,inkCloth,bend,tip,w*.99,w*.85,14)
   for(let pt of [joint,bend,tip])ball(h,blackHide,...pt.toArray(),w,w*1.081,w)
   box(h,indigo,x,.033+k,.063,w*1.766,.054,.019,.007).rotation.x=-.406
   box(h,indigo,x,.066+k,.014,w*1.79,.018,.052,.007).rotation.z=angles[j]
   box(h,j===0?obi:lacquer,x,.075+k,.014,w*1.55,.006,.029,.003).rotation.z=angles[j]
   for(let sign of sg){
     ball(h,gilt,x+.009*sign,.0563+k,.066,.0027,.0027,.003)
     tube(h,brass,[v(x+w*.836*sign,.013,.081),v(x+w*.862*sign,.043+k,.067),v(x+w*.737*sign,.061+k,.047),v(x+w*.739*sign,.069,.015)],.00169,7)
   }
   for(let r=0;r<3;r++)box(h,r===0?brass:inkCloth,x,.075+k,-.007+r*.005,w*1.724,.0038,.0021,.00072)
   box(h,gilt,x,.026+k,.078,w*.971,.005,.004,.001).rotation.x=-.352
 }
 // A separate crossing thumb and heel of the hand lock the hilt.
 tube(h,blackHide,[v(.001,-.017,.034),v(.018,-.049,.011),v(.003,-.046,-.034),v(-.048,-.018,-.051)],.0265)
 ball(h,blackHide,-.046,-.018,-.051,.028,.023,.023)
 box(h,indigo,-.002,-.059,-.022,.045,.02,.061,.008).rotation.x=-.15
 box(h,brass,-.004,-.068,-.018,.036,.004,.009,.002)
 const back=box(h,lacquer,-.075,-.014,.083,.119,.078,.018,.018)
 back.rotation.z=-.143
 for(let i=0;i<3;i++){
   let x=-.114+i*.038
   box(h,indigo,x,-.021,.096,.033,.072,.013,.006).rotation.y=(i-1)*.071
   for(let s of sg)ball(h,gilt,x,.001+s*.017,.102,.0037,.0037,.0037)
 }
 for(let s of sg){
   let a=tube(h,brass,[v(-.142,s*.026,.084),v(-.084,s*.031-.008,.105),v(-.018,s*.023-.013,.09)],.0024,9)
 }
 sealPlate(h,-.075,-.019,.105,.0301)
 merge(h)
}
swordGlove()
const pommel=sealPlate(grip,-.314,0,0,.0266)
pommel.rotation.y=-PI/2
const mudra=[],thumbJoint=group(left,.046,-.017,-.011)
function guidingHand(){
 // A compact flexor chain for each finger. Local +Y reaches forward and
 // negative Z curls into the palm. Distal joints close last.
 const palm=group(left)
 box(palm,inkCloth,0,.006,-.005,.142,.135,.071,.032)
 ball(palm,blackHide,0,-.03,-.015,.071,.075,.039)
 ball(palm,blackHide,.042,-.011,-.029,.038,.061,.031)
 for(let sign of sg){
   tube(palm,obi,[v(.064*sign,.057,.016),v(.065*sign,.009,.016),v(.052*sign,-.066,.015)],.0072,9)
   tube(palm,brass,[v(.069*sign,.049,.022),v(.062*sign,-.021,.027),v(.052*sign,-.06,.023)],.0021,9)
 }
 box(palm,indigo,0,.004,.032,.118,.123,.021,.015)
 for(let i=-1;i<2;i++){
   box(palm,lacquer,i*.037,.002,.048,.036,.102,.009,.005).rotation.y=i*.081
   for(let side of sg)ball(palm,gilt,.037*i,.042*side,.052,.0033,.0033,.0033)
 }
 sealPlate(palm,0,0,.057,.039)
 for(let j=0;j<4;j++){
   const x=(j-1.5)*.035,start=.063-.009*abs(j-1.8)
   let wrist=group(left,x,start,0),joint=wrist
   const pad=box(palm,indigo,x,start-.008,.021,.031,.034,.027,.009);pad.rotation.x=.233
   let digits=[]
   for(let n=0;n<3;n++){
     let l=[.061,.042,.034][n]*[.788,.953,1.067,.981][j],r=[.0176,.0166,.0145][n]*(j===0?.917:1)
     ball(joint,blackHide,0,.002,0,r*1.071,r*1.053,r)
     rod(joint,inkCloth,v(0,0,0),v(0,l,0),r,r*.92,12)
     if(n===2)ball(joint,blackHide,0,l,0,r*.926,r*1.14,r*.926)
     const plate=box(joint,n===2?lacquer:indigo,0,l*.513,r*.857,r*1.572,l*.689,r*.582,r*.362)
     for(let i of sg){
       rod(joint,brass,v(r*.717*i,l*.207,r*.995),v(r*.706*i,l*.821,r*1.016),.00121,.00092,6)
     }
     if(n!==2){
       rod(joint,blackHide,v(0,l*.787,0),v(0,l*.896,0),r*1.073,r*1.08,14)
       rod(joint,n===1?gilt:obi,v(0,l*.812,0),v(0,l*.896,0),r*1.112,r*1.105,14)
     }
     if(n===0){
       let diamond=box(joint,brass,0,l*.483,r*1.142,.011,.011,.003,.001)
       diamond.rotation.z=PI*.25
     }
     if(n===2)box(joint,obi,0,l*.385,r*1.119,r*1.291,.004,.003,.001)
     enamel(joint);digits.push(joint)
     if(n<2)joint=group(joint,0,l,0)
   }
   mudra.push(digits)
 }
 rod(thumbJoint,blackHide,v(),v(.055,.032,-.026),.027,.023,12)
 ball(thumbJoint,inkCloth,.055,.032,-.026,.024,.024,.024)
 rod(thumbJoint,blackHide,v(.055,.032,-.026),v(.053,.081,-.048),.023,.018,12)
 ball(thumbJoint,blackHide,.053,.081,-.048,.018,.021,.019)
 box(thumbJoint,indigo,.059,.053,-.017,.031,.047,.013,.006).rotation.x=-.476
 rod(thumbJoint,brass,v(.057,.048,-.033),v(.057,.052,-.035),.023,.023,14)
 enamel(thumbJoint);merge(palm)
}
guidingHand()
function formSeal(t,seal,cast,grasp,brace,follow){
 const breath=.019*sin(2.51*t)
 for(let j=0;j<4;j++){
   const [base,mid,end]=mudra[j]
   const pair=j>1
   let fold=pair?.084+breath:.856-.091*j
   fold=lerp(fold,.825+.047*j,grasp)
   fold=lerp(fold,.035+.087*(j%3),cast)
   fold=lerp(fold,.842+.041*(3-j),brace)
   if(seal)fold=lerp(fold,pair?.024:.968,seal)
   base.rotation.set(-fold*1.105+.074*cast,-.031*(j-1.5),-(j-1.5)*(.043+.235*cast+.082*follow)*(1-.68*grasp),'ZXY')
   mid.rotation.x=-fold*1.503-.021
   end.rotation.x=-fold*.935-.029-.05*follow
 }
 thumbJoint.rotation.set(-.164-.74*brace-.59*grasp,.196+.94*grasp+.431*seal-.231*cast,.442*grasp-.143*cast+.27*brace)
}


function vambrace(s){
 const a=group(view)
 rod(a,inkCloth,v(0,0,0),v(0,-.904,0),.064,.171,16)
 for(let n=0;n<14;n++){
  let r=.078+n*.0046,y=-.038-n*.036
  rod(a,n<3?obi:indigo,v(0,y+.024,0),v(0,y-.021,0),r-.005,r,14)
  rod(a,n===1?coolLight:n%3?brass:blackHide,v(0,y-.015,0),v(0,y-.024,0),r+.002,r+.004,14)
 }
 for(let d of sg)for(let i=0;i<5;i++){
  let y=-.148-i*.05
  box(a,lacquer,.012*d,y,d*(.092+.007*i),.128,.057,.017,.009).rotation.z=.117
  for(let j of sg)ball(a,gilt,.043*j,y,d*(.104+.007*i),.006,.006,.005)
  box(a,i%2?obi:brass,0,y+.02,d*(.103+.007*i),.074,.006,.008,.002)
 }
 for(let i=0;i<12;i++){
   let angle=i*TAU/12
   for(let j=0;j<2;j++){
    let u=angle-.232+j*.465
    rod(a,i%3?obi:brass,v(.072*cos(angle),-.032,.072*sin(angle)),v(.087*cos(u),-.118,.087*sin(u)),.0025,.0023,6)
   }
   ball(a,gilt,.082*cos(angle),-.068,.082*sin(angle),.0032,.0032,.0032)
 }
 merge(a);return a
}
const bracers=[vambrace(-1),vambrace(1)]
// The forward kick presents the laced instep and twin toe plates to the player.
function strideBoot(){
 const sole=box(kickFoot,lacquer,0,.019,-.064,.179,.376,.064,.03)
 box(kickFoot,brass,0,.024,-.042,.174,.365,.039,.017)
 box(kickFoot,blackHide,0,-.001,.009,.166,.28,.141,.04)
 ball(kickFoot,inkCloth,.032,.144,-.011,.052,.064,.066)
 ball(kickFoot,blackHide,-.048,.144,-.011,.034,.058,.063)
 box(kickFoot,indigo,0,.078,.051,.157,.088,.058,.019).rotation.x=-.154
 for(let side of sg){
  tube(kickFoot,brass,[v(.082*side,-.11,.056),v(.079*side,.027,.077),v(.071*side,.117,.066)],.0046,9)
  for(let i=0;i<5;i++){
   let x=side*.051,y=.09-i*.033
   ball(kickFoot,gilt,x,y,.083,.009,.009,.009)
   rod(kickFoot,obi,v(x,y,.089),v(-x,y-.031,.088),.006,.006,8)
  }
 }
 sealPlate(kickFoot,0,-.096,.089,.039)
 let ankle=v(0,-.116,.038),knee=v(.043,-.66,.301)
 rod(kickFoot,inkCloth,ankle,knee,.081,.133)
 for(let j=0;j<7;j++){
   let a=ankle.clone().lerp(knee,j*.102),b=ankle.clone().lerp(knee,j*.102+.11),r=.088+j*.004
   rod(kickFoot,j<2?obi:indigo,a,b,r,r+.005)
   rod(kickFoot,brass,a,a.clone().lerp(b,.123),r+.004,r+.006)
   if(j>1)for(let side of sg)ball(kickFoot,gilt,a.x+.041*side,a.y+.011,a.z+r-.007,.006,.006,.006)
 }
 merge(kickFoot)
}
strideBoot()

// The lead leg shares the dark cloth and hexagonal gold pins of Kael's greaves.
// It only enters the view during a slide or when pushing off a solid surface.
const skate=group(view)
function greave(){
 const edge=box(skate,lacquer,0,.026,-.112,.16,.343,.049,.022)
 edge.rotation.x=-.11
 ball(skate,blackHide,-.019,.133,-.047,.062,.1,.081)
 ball(skate,blackHide,.047,.128,-.048,.043,.088,.082)
 for(let s of sg){
  tube(skate,gilt,[v(.079*s,.115,.014),v(.058*s,.171,.025),v(.014*s,.177,.024)],.004,6)
  tube(skate,obi,[v(.071*s,.096,.019),v(.046*s,.133,.035),v(.014*s,.139,.039)],.006,6)
 }
 box(skate,blackHide,0,.021,-.012,.165,.213,.144,.036).rotation.x=-.4
 box(skate,gilt,0,.132,.037,.026,.027,.008,.003).rotation.z=.785
 for(let side of sg){
  box(skate,obi,side*.061,.104,.026,.008,.158,.036,.006).rotation.x=.17
  for(let i=0;i<5;i++){
   let x=side*.051,y=.136-i*.026,z=.029+i*.007
   ball(skate,brass,x,y,z,.009,.009,.006)
   rod(skate,inkCloth,v(x,y,z),v(-x,y-.024,z+.009),.004,.003,6)
  }
 }
 const ankle=v(0,-.074,.042),knee=v(.046,-.104,.608)
 rod(skate,inkCloth,ankle,knee,.078,.113,16)
 for(let i=0;i<9;i++){
   let start=ankle.clone().lerp(knee,i*.106),end=ankle.clone().lerp(knee,(i+1)*.106)
   let r=.084+i*.004
   rod(skate,i<2?obi:indigo,start,end,r,r+.006,14)
   rod(skate,i%3?brass:lacquer,start,start.clone().lerp(end,.083),r+.004,r+.008,14)
   if(i<2)continue
   box(skate,lacquer,start.x,start.y+r,start.z,.139,.029,.054,.007).rotation.x=-.02
   for(let side of sg)ball(skate,gilt,start.x+.054*side,start.y+r+.015,start.z,.006,.003,.006)
 }
 ball(skate,indigo,knee.x,knee.y,knee.z,.122,.127,.131)
 ball(skate,lacquer,knee.x,knee.y+.05,knee.z,.113,.11,.136)
 const trim=ring(skate,brass,knee.x,knee.y+.142,knee.z,.066,.005)
 trim.rotation.x=PI/2
 box(skate,obi,knee.x,knee.y+.156,knee.z,.039,.013,.039,.004).rotation.y=.785
 merge(skate);skate.visible=false
}
greave()
function slideBoot(p,leg,spring){
 const power=max(leg,spring)
 skate.visible=power>.021
 if(!skate.visible)return
 let s=spring>leg?p.springSide:1
 skate.position.set(s*(.139+.054*spring),-1.11+leg*.445+spring*.489,-.86-.199*power)
 skate.rotation.set(-.37+.27*power,.168*s,-s*(.33+.028*power))
}

const palmLight=new T.PointLight(0x58ddff,.48,1.66)
view.add(new T.HemisphereLight(0xd2edff,0xbf6848,1.76),palmLight)
for(let [x,y,z,c,k] of [[-1,2,-2,0xfb953b,4.7],[1,1,1,0xaccaff,1.97],[-1,1,1,0xfef1dd,1.45]]){
 let l=new T.DirectionalLight(c,k);l.position.set(x,y,z);view.add(l)
}
const downArm=v(0,-1,0),sideAxis=v(1,0,0),attackBlade=v(),lastTip=v(),tipRay=v(),guardRay=v()
// Wrist paths in lens space. The second triple is the blade's slope
// relative to the lens and its axial roll. Each contact key is placed
// on the simulation's actual hit time, including rapid multi-hit cuts.
const stanceTable={
 idle:   [.304,-.193,-.516, .082, .369,-.947],
 highR:  [.427, .042,-.497, .568, .698,-.731],
 highL:  [-.074,.039,-.603,-1.28, .729,-1.24],
 edgeR:  [.395,-.093,-.551, .946, .007,-.514],
 edgeL:  [-.089,-.11,-.592,-1.293, .091,-1.567],
 lowR:   [.408,-.277,-.536, .853,-.115,-1.29],
 lowL:   [-.094,-.252,-.589,-1.13,-.253,-1.79],
 flare:  [.279, .012,-.683, -.778,1.315,-.584],
 sky:    [.207, .093,-.538,-.167,1.328,-.523],
 ground: [.144,-.294,-.66, -.479,-.652,-1.25],
 coil:   [.284,-.18,-.446,-.195, .116,-1.553],
 thrust: [.113,-.098,-.788,-.202, .095,-1.608],
 rake:   [.168,-.075,-.704,-.241, .103,-1.222],
 back:   [.107,-.108,-.706,-.091, .218,-.865],
 split:  [.149,-.038,-.672,-.214, .059,-.921],
 lift:   [.104,-.172,-.638,-.119, .276,-1.137],
 point:  [.137,-.132,-.663,-.183, .175,-1.42],
 pinch:  [.291,-.117,-.667,-.942, .613,-.842],
 block:  [.229,-.118,-.528,-2.16, .816,-1.162],
}
const swordForms={
  1:[['highR','rake','lowL']],
  2:[['sky','split','ground']],
  3:[['lowR','lift','highL']],
  4:[['edgeL','back','edgeR']],
  5:[['edgeR','rake','edgeL'],['lowL','back','highR']],
  6:[['coil','thrust','pinch']],
  8:[['coil','thrust','point']],
  9:[['lowL','lift','sky'],['highR','split','ground']],
 10:[['sky','split','ground'],['lowR','lift','highL']],
 11:[['coil','thrust','coil'],['coil','rake','edgeL']],
 12:[['highR','rake','lowL'],['lowL','back','highR'],['sky','split','ground']],
 13:[['highL','split','lowR']],
 14:[['lowL','lift','highR']],
 15:[['highR','split','ground']],
 17:[['edgeR','rake','edgeL'],['lowL','back','highR'],['highR','rake','lowL'],['sky','split','ground']],
 20:[['block','back','highR']],
 21:[['highR','rake','lowL'],['lowL','split','highR']],
 23:[['lowR','lift','flare']],
 25:[['highR','rake','lowL'],['lowL','lift','highR']]
}
function swordTrack(a){
 let keys=[],forms=swordForms[a.kind]
 if(!forms)return []
 function add(u,name){keys.push([u,stanceTable[name]])}
 add(0,'idle')
 for(let j=0;j<forms.length;j++){
  const [chamber,through,finish]=forms[j],t=a.times[j]
  if(!Number.isFinite(t))return []
  let prev=a.times[j-1]??0,next=a.times[j+1]??1
  const nextChamber=forms[j+1]?.[0]
  const lead=j?.351:a.kind===11?.619:a.kind===20?.584:.491
  const exit=nextChamber===undefined?.467:finish===nextChamber?.482:.351
  if(j===0||chamber!==forms[j-1][2])add(t-min((t-prev)*lead,.122/a.duration),chamber)
  add(t,through)
  add(t+min((next-t)*exit,.127/a.duration),finish)
 }
 add(1,'idle')
 return keys
}
function wristCurve(a,f){
 if(!a)return null
 const q=a.route??=swordTrack(a)
 if(!q.length)return null
 let j=0
 while(j<q.length-2&&f>q[j+1][0])j++
 const start=q[j],end=q[j+1],before=q[j-1],after=q[j+2]
 const dt=end[0]-start[0],x=sat((f-start[0])/dt),s=x*x*(3-2*x)
 // Limited Hermite tangents keep the hilt accelerating through a cut,
 // without overshooting a turn at the shoulder.
 const tangent=(a,b)=>a*b<=0?0:2*a*b/(a+b)
 return start[1].map((v,i)=>{
   const w=end[1][i],d=(w-v)/dt
   const l=before?tangent((v-before[1][i])/(start[0]-before[0]),d):0
   const r=after?tangent(d,(after[1][i]-w)/(after[0]-end[0])):0
   return lerp(v,w,s)+dt*x*(1-x)*((1-x)*l-x*r)
 })
}
function stanceInfluence(f){return ss(0,.141,f)*(1-ss(.784,1,f))}
function releaseStance(){
 const a=p.attack
 if(!a)return
 const f=sat(a.age/a.duration),w=wristCurve(a,f)
 if(w){p.residual=w;p.residualAt=sim;p.residualAmount=stanceInfluence(f)}
}
function weaponFrame(p,t){
 const a=p.attack,f=a?sat(a.age/a.duration):0,slow=p.guard,sprint=p.run,n=p.stride,k=a?.kind
 let w=wristCurve(a,f),cut=w?stanceInfluence(f):0
 if(!w&&p.residual&&t-p.residualAt<.123){
   w=p.residual;cut=(1-ss(0,.123,t-p.residualAt))*p.residualAmount
 }
 let boot=k===16?sin(PI*ss(0,.911,f)):0
 let spell=k===18?ss(.02,.349,f)*(1-ss(.45,1,f)):0
 let pull=p.pull?ss(0,.098,p.pull.age)*(1-ss(.71,.996,p.pull.age/p.pull.duration)):0
 const ride=p.ride?ss(0,.842,p.ride.age)*(p.ride.drop?1-ss(0,.484,p.ride.drop.age):1):0
 const cast=max(spell,pull)
 const accent=1-max(slow,boot,cast,cut)
 const hop=sin(PI*sat(p.spring/.362))*(p.springSide===0?0:1)
 const slide=p.slidePose*accent,braced=hop*accent,shifted=p.lateral*accent
 const launch=p.weight*accent,blink=p.dashPulse*accent
 const drop=p.dip*.053+sprint*.043+boot*.109+cast*.047-.017*launch
 slideBoot(p,p.slidePose*(1-boot),hop*(1-boot))
 // A parried blade recoils independently of the camera.
 const shock=sin(PI*sat(p.clash/.192))*(p.trueClash?1:.59)
 const bob=p.moving*.017
 const base=v(.304+.041*sprint+.024*sin(n)*p.moving-p.swayX*.081,-.193+.006*sin(2.44*t)+bob*cos(2*n)-drop+p.swayY*.055,-.516+.022*cos(n)*sprint)
 base.x+=.062*ride
 base.y-=.087*ride
 base.x+=.058*slide-.043*shifted-.022*braced
 base.y+=.078*slide+.023*braced-.049*blink
 base.z+=-.043*slide+.041*blink+.032*launch
 let dx=.082+.092*sin(n)*sprint-.214*slide-.16*shifted-.113*braced
 let dy=.369-.202*sprint+.029*cos(n)*p.moving-.212*slide+.083*launch+.132*blink
 let roll=-.947-.327*slide+.219*shifted+.161*launch
 if(w){
   // Fade only the locomotion offsets. This preserves first/last key velocity.
   const idle=stanceTable.idle,scale=!a||!swordForms[k]?cut:1
   base.lerp(v(...idle.slice(0,3)),cut)
   base.x+=scale*(w[0]-idle[0]);base.y+=scale*(w[1]-idle[1]);base.z+=scale*(w[2]-idle[2])
   dx=lerp(dx,idle[3],cut)+(w[3]-idle[3])*scale
   dy=lerp(dy,idle[4],cut)+(w[4]-idle[4])*scale
   roll=lerp(roll,idle[5],cut)+(w[5]-idle[5])*scale
 }
 const guardPose=stanceTable.block
 const brace=max(slow,shock*.69)*(1-cut)
 base.lerp(v(guardPose[0]+.043*shock,guardPose[1]-.026*shock,guardPose[2]+.06*shock),brace)
 dx=lerp(dx,guardPose[3]+.28*shock,brace)
 dy=lerp(dy,guardPose[4]+.45*shock,brace)
 roll=lerp(roll,guardPose[5]+.34*shock,brace)
 const guide=p.guide*(1-cut)
 dx=lerp(dx,p.guideX*.797-.147,guide);dy=lerp(dy,.251-p.guideY*.787,guide)
 base.x+=guide*p.guideX*.062;base.y-=guide*p.guideY*.055
 grip.position.copy(base)
 attackBlade.set(dx,dy,-1).normalize()
 grip.quaternion.setFromUnitVectors(sideAxis,attackBlade);grip.rotateX(roll)
 // Reach, catch, form a seal, release. The free hand withdraws from the path
 // of a cut and folds into a closed guard below the blade.
 const gather=max(0,cut,blink*.692,sprint*.632)*(1-cast)
 const l=left.position.set(-.315-.019*sin(n)*p.moving+p.swayX*.046,-.205+.021*sin(n)*p.moving-.024*p.dip-.103*boot,-.481-.047*cos(n)*sprint)
 l.x-=.056*ride;l.y-=.046*ride
 l.x+=.054*shifted+.032*launch-.087*slide-.035*blink-.079*gather
 l.y+=.044*launch-.057*braced+.041*slide+.04*blink-.061*gather
 l.z+=.021*blink-.022*launch-.03*slide+.021*gather
 l.lerp(v(-.244,-.208,-.595),brace)
 l.lerp(v(-.236,-.116,-.654),cast)
 l.lerp(v(-.227,-.174,-.532),guide)
 left.rotation.set(-.531+.081*cos(n)*p.moving-.36*cast+.155*brace,-.287-.137*brace+.165*cast,-.269-.059*sin(t*2)-.586*cast+.126*sprint-.308*slide-.199*shifted-.211*braced+.23*brace)
 formSeal(t,guide,spell+pull*.24,gather,brace,pull)
 fangArm(t,k,f)
 palmLight.position.copy(l).add(v(.016,.16,-.094));const ember=phoenix.stage==='ready'&&!p.ride
 palmLight.color.set(ember?0xff932d:0x58ddff)
 palmLight.intensity=ember?.021+.187*cast:.097+.852*cast+.181*brace+.176*guide
 for(let j=0;j<2;j++){
   let b=bracers[j],s=sg[j]
   b.position.copy(j?grip.localToWorld(v(-.062,-.037,.044)):left.localToWorld(v(.0,-.061,.002)))
   const elbow=v((.359+.042*brace)*s,-.471,-.026)
   let toward=elbow.sub(b.position)
   b.scale.y=.886+.201*sat((toward.length()-.407)*1.872)
   b.quaternion.setFromUnitVectors(downArm,toward.normalize())
 }
 kickFoot.visible=boot>.013
 kickFoot.position.set(.17-.18*boot,-.723+.631*boot,-.411-.523*boot)
 kickFoot.rotation.set(-.53+.66*boot,.157,.27)
 grip.localToWorld(tipRay.set(1.34,.154,.0));grip.localToWorld(guardRay.set(.094,0,0))
 wake(t,a);temper(t);polishSteel(t,a);arcFrame(t);paintCurrents(t)
 lens.aspect=eye.aspect;lens.fov=max(68,2*Math.atan(.662/eye.aspect)*180/PI)+p.run*3;lens.updateProjectionMatrix()
}


// Chrysanthemum guard seen from the pommel.
const tsuba=group(grip)
rod(tsuba,lacquer,v(.053,0,0),v(.071,0,0),.093,.096,36)
for(let r of [.045,.094,.1])ring(tsuba,gilt,.055,0,0,r,.0021).rotation.y=PI/2
for(let j=0;j<20;j++){
 let a=j*PI/10
 let petal=mesh(tsuba,new T.OctahedronGeometry(1),j%5?brass:coolLight,.05,.069*sin(a),.069*cos(a))
 petal.scale.set(.002,.006,.02);petal.rotation.x=-a
 ball(tsuba,gilt,.046,.106*sin(a),.106*cos(a),.004,.003,.003)
}
merge(tsuba)

// Ribbon is sampled in camera space, with a lifetime in seconds independent of refresh rate.
const bladeWake=hero.trail,bladeSamples=[]
view.add(bladeWake)
function wake(t,a){
 if(!a||a.kind===18||a.kind===16||t<(bladeSamples[0]?.t??0)){
   bladeSamples.length=0;bladeWake.visible=false;return
 }
 if(bladeSamples[0]?.stroke!==a)bladeSamples.length=0
 let q=bladeSamples[0]
 if(!q||q.t<t)bladeSamples.unshift({t,stroke:a,b:guardRay.clone().lerp(tipRay,.28),tip:tipRay.clone()})
 while(bladeSamples.length>2&&t-bladeSamples.at(-2).t>.094)bladeSamples.pop()
 let p=bladeWake.geometry.attributes.position
 let span=0,j=0
 for(let i=0;i<16;i++){
   let age=t-i*.0061
   while(j<bladeSamples.length-1&&bladeSamples[j+1].t>age)j++
   let a=bladeSamples[j],b=bladeSamples[j+1]||a
   let ratio=sat((a.t-age)/(a.t-b.t||1))
   let A=a.b.clone().lerp(b.b,ratio),B=a.tip.clone().lerp(b.tip,ratio)
   p.setXYZ(i*2,A.x,A.y,A.z);p.setXYZ(i*2+1,B.x,B.y,B.z)
   span=max(span,tipRay.distanceTo(B))
 }
 p.needsUpdate=true
 bladeWake.material.opacity=ss(.094,.66,span)*(a.kind===17?.461:a.kind===20?.527:a.kind===21?.402:a.kind===25?.414:.283)
 bladeWake.visible=bladeWake.material.opacity>.006
}




// A narrow sheet of rippling flame starts on the actual curved edge. The
// pommel never leaves the glove. No screen flashes or full-frame blur.
const blazeEdge=(()=>{
 const pos=[],uv=[],ix=[]
 for(let j=0;j<=60;j++){
   let f=j/60,h=.133*f*f
   for(let i=0;i<=1;i++){
     pos.push(.14+f*1.57,h-.037,0);uv.push(f,i)
   }
   if(j===0)continue
   let k=j*2
   ix.push(k-2,k-1,k,k,k-1,k+1)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(ix)
 const shader=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
   uniforms:{clock:{value:0},heat:{value:0}},
   vertexShader:`
    varying vec2 st;
    uniform float clock,heat;
    void main(){
      st=uv;
      vec3 p=position;
      float q=uv.x*24.+clock*23.;
      float amp=.12+.048*sin(q)+.025*sin(2.12*q+clock*5.)+.024*sin(q*3.39);
      p.y-=(uv.y-.18)*amp*heat*(.44+.56*sin(3.14*uv.x));
      p.z+=uv.y*.048*sin(q*.44);
      p.x-=uv.y*.117*heat;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`
    varying vec2 st;
    uniform float clock,heat;
    void main(){
      float f=pow(1.-st.y,1.51);
      vec3 tint=mix(vec3(1.,.092,.006),vec3(1.,.823,.326),f*f);
      float wave=sin(st.x*30.+clock*17.);
      gl_FragColor=vec4(tint,heat*f*(.893+.094*wave));
    }`
 })
 let o=mesh(blade,geo,shader)
 o.frustumCulled=false;o.castShadow=false
 return {o,shader,halo:glow(grip,0xff6019,.106,0,.028,.893,.73)}
})()
function temper(t){
 let f=p.flame?sat(p.dashPulse*1.36):0
 blazeEdge.o.visible=blazeEdge.halo.visible=f>.017
 blazeEdge.shader.uniforms.heat.value=f
 blazeEdge.shader.uniforms.clock.value=t
 blazeEdge.halo.material.opacity=f*.534
 baseSteel.emissive.setRGB(1.41*f,.139*f,.0082*f)
}


// Flat steel catches a moving band of light. Draw the temper with an
// analytic curve in the blade's own coordinates, so it remains fixed to
// the metal seen at close range. The return wave marks the parry window.
const pulseMetal={value:0},sheenTime={value:0},tipSpark=glow(blade,0x68ecff,.27,.005,.033,.28,.66)
const bladeTrim=group(blade)
for(const side of sg){
 const level=.0216*side
 for(let j=0;j<5;j++){
   let x=.389+j*.092,y=.133*((x-.14)/1.57)**2+.013
   let lozenge=box(bladeTrim,j===0?coolLight:gilt,x,y,level,.014,.014,.0021,.00052)
   lozenge.rotation.z=.7854
   for(let a of sg)rod(bladeTrim,brass,v(x+a*.008,y,level),v(x+a*.028,y,level),.0014,.00068,5)
 }
}
merge(bladeTrim)
baseSteel.onBeforeCompile=s=>{
 s.uniforms.charged=pulseMetal;s.uniforms.steelTime=sheenTime
 s.vertexShader='varying vec3 alongBlade;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   alongBlade=position;
 `)
 s.fragmentShader='varying vec3 alongBlade; uniform float charged; uniform float steelTime;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float reach=alongBlade.x;
   float local=(reach-.14)/1.57;
   float edge=alongBlade.y-.133*local*local;
   float wave=.002*sin(reach*42.)+.00134*sin(reach*73.);
   float tide=smoothstep(-.02,-.014,edge+wave);
   float polish=dot(normalize(vViewPosition),vec3(.521,.439,.739));
   float seam=smoothstep(.002,.0031,abs(edge+.016+wave));
   diffuseColor.rgb*=mix(vec3(.82,.94,1.08),vec3(.37,.547,.72),tide);
   diffuseColor.rgb*=.934+.047*cos(edge*838.+wave*80.);
   diffuseColor.rgb+=vec3(.22,.42,.55)*(1.-seam);
   float band=reach-(.922+.566*sin(steelTime*.734)+.46*polish);
   float glint=exp(-92.*band*band);
 `).replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=(.56*glint+.066)*vec3(.76,.831,.97);
   totalEmissiveRadiance+=charged*vec3(.092,1.77,1.8)*(.471+.321*sin(reach*9.-steelTime*26.));
 `)
}
function polishSteel(t,a){
 const age=t-p.returnAt,parried=canReturnCut()
 let energy=parried?(1-ss(.67,.914,age))*(.844+.146*sin(age*12)):0
 if(a?.kind===20)energy=max(energy,1-ss(.23,.506,a.age))
 if(age<.156&&age>=0)energy=max(energy,sin(PI*age/.156))
 if(a?.kind===21||a?.kind===23||a?.kind===25)energy=max(energy,.881*sin(PI*sat(a.age/a.duration)))
 if(p.ride?.drop?.strike)energy=max(energy,ss(.016,.874,p.ride.drop.age/p.ride.drop.length))
 energy=max(energy,1-ss(.061,.477,t-p.starAt))
 pulseMetal.value=energy
 sheenTime.value=t
 tipSpark.visible=energy>.01
 if(tipSpark.visible){
  let x=.197+1.553*ss(0,.42,age)
  tipSpark.position.set(x,.133*((x-.14)/1.57)**2,.007)
  tipSpark.material.opacity=energy*.71
 }
}

// One world-space afterimage per successful counter. The bright curved
// edge and its reflection cross where the opponent actually took the hit.
const riposteArc=(()=>{
 const o=group(),halves=[]
 for(let side of sg){
  const root=group(o),pos=[],uv=[],tri=[]
  for(let i=0;i<56;i++){
    const u=i/55,a=(2*u-1)*1.023
    for(let j=0;j<=1;j++){
      const r=1.697-j*(.006+.156*sin(PI*u))
      pos.push(r*sin(a),r*cos(a)-1.598,-.422*(1.-cos(a)))
      uv.push(u,j)
    }
    const n=i*2
    if(i>0)tri.push(n-2,n-1,n,n-1,n,n+1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tri)
  const paint=new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
   uniforms:{beat:{value:0}},
   vertexShader:`
    varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,
   fragmentShader:`
    varying vec2 st;uniform float beat;
    void main(){
      float a=sin(3.14159265*st.x);
      float drawn=1.-smoothstep(beat*4.6-.15,beat*4.6+.19,st.x);
      float fade=1.-smoothstep(.172,1.,beat);
      vec3 color=mix(vec3(.97,1.,1.),vec3(.02,.746,1.),smoothstep(.0,.32,st.y));
      gl_FragColor=vec4(color,drawn*fade*pow(1.-st.y,1.76)*sqrt(max(0.,a)));
    }`
  })
  let arc=mesh(root,geo,paint)
  arc.castShadow=false;arc.receiveShadow=false
  halves.push({side,paint,root})
 }
 o.visible=false
 return {o,halves}
})()
function reflectCut(e){
 const a=aimTo(p,e)
 p.lastReturn=sim
 riposteArc.o.position.set(e.x-.447*sin(a),e.y+1.277+e.air,e.z+.447*cos(a))
 riposteArc.o.rotation.y=-a
 splinter(e.x,e.y+1.34,e.z,0x85eefe,19,.78)
 gust(2130,341,.367,.237,.571,.024)
 tone('sine',826,415,.076,.187)
}
function arcFrame(t){
 const age=t-p.lastReturn,{o,halves}=riposteArc
 o.visible=age>=0&&age<.438
 if(!o.visible)return
 for(let {side,paint,root} of halves){
   const f=(age-(side<0?.069:0))/.36
   root.visible=f>0&&f<1
   if(!root.visible)continue
   paint.uniforms.beat.value=f
   root.rotation.z=side*(.56+.06*f)
   root.scale.setScalar(.864+.571*(1-(1-f)**2))
   root.position.y=f*.164
 }
}


// The two currents are physically separate strokes. They remember the
// point and direction of each cut even when the player turns or steps away.
const currentWakes=[0,1].map(side=>{
 const pos=[],uv=[],tri=[]
 // One lobe per beat, wide at the middle, paring away into filaments.
 for(let i=0;i<=96;i++){
   const u=i/96,dir=side?-1:1,a=u*PI,s=sin(a)
   const x=dir*1.436*s,y=.493*sin(a*2)
   const dx=dir*1.436*cos(a),dy=.986*cos(a*2),m=hypot(dx,dy)
   for(let j=0;j<=1;j++){
     let k=(j-.39)*(.093+.257*s)
     pos.push(x-k*dy/m,y+k*dx/m,-.31+.616*s+.138*dir*cos(a))
     uv.push(u,j)
   }
   const n=i*2
   if(i)tri.push(n-2,n-1,n,n-1,n,n+1)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tri)
 const paint=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  uniforms:{phase:{value:0},tint:{value:side?v(1,.423,.064):v(.034,.88,1)}},
  vertexShader:`
    varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
    varying vec2 st;uniform vec3 tint;uniform float phase;
    void main(){
      float t=st.x,y=st.y;
      float lead=phase*5.25;
      float tip=1.-smoothstep(lead-.07,lead+.054,t);
      float tail=1.-smoothstep(.48,1.,phase-.04*t);
      float falloff=smoothstep(.0,.14,min(t,1.-t));
      float size=sin(t*3.14159265);
      float edge=y-.3-.081*sin(8.*t+phase*6.)*size;
      float rib=1.-smoothstep(.005,.046,abs(edge));
      float silk=1.-smoothstep(.0,.029,abs(edge-.208-.095*cos(t*17.+phase*6.)));
      float thread=1.-smoothstep(.0,.012,abs(y-.78-.127*sin(t*12.-phase*7.)));
      float sheen=pow(max(0.,1.-abs(edge)*2.87),2.);
      float spark=1.-smoothstep(.006,.061,abs(t-lead+.06));
      vec3 rgb=tint*(sheen*.81+.72*silk+.56*thread)+vec3(.94,1.,1.)*(rib*.79+spark*sheen*1.22);
      gl_FragColor=vec4(rgb,tip*tail*falloff);
    }`
 })
 const o=mesh(scene,geo,paint)
 o.castShadow=o.receiveShadow=o.visible=false
 return {o,paint,at:-10,span:side?.617:.919}
})
function currentStroke(second){
 const q=currentWakes[second]
 q.at=sim
 const reach=second?2.217:2.41
 q.o.position.set(p.x+sin(p.yaw)*reach,p.y+1.292-.27*p.duck,p.z-cos(p.yaw)*reach)
 q.o.rotation.set(0,-p.yaw,.176,'YXZ')
 tone('sine',second?658:439,second?822:555,.055,.26)
 gust(1817,324,.277,.147,second?-.61:.61)
}
function paintCurrents(t){
 for(const {o,paint,at,span} of currentWakes){
   const f=(t-at)/span
   o.visible=f>=0&&f<1
   if(!o.visible)continue
   paint.uniforms.phase.value=f
   o.scale.setScalar(.916+.131*ss(.02,1,f));o.rotation.z=.23-.153*f
 }
}
