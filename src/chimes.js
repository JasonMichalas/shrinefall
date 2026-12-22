// Tide bells. A four-strand rice-straw rope on the south gate, copied to
// every crossing. The cast bronze parts hang on their own small pivots.
const lintelMusic=[]
const ropeFiber=mat(0xffffff,.771,.133,{vertexColors:true})
const patinated=mat(0xffffff,.331,.592,{vertexColors:true,side:T.DoubleSide})
const folded=mat(0xffffff,.754,.139,{vertexColors:true,side:T.DoubleSide})
const brassNote=[659.255,783.991,987.767,880,587.329,1174.66,739.989]
let braidMesh
// Collapse the ornament into a colored stream. Changing the amount of
// ornamental detail costs no additional draws per color or inlay.
function dyeParts(obj){
 const parts=[]
 obj.traverse(o=>{
   if(!o.isMesh)return
   o.updateWorldMatrix(true,false)
   const g=o.geometry.clone()
   if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
   const n=g.attributes.position.count,c=new Float32Array(3*n)
   for(let j=0;j<n;j++)o.material.color.toArray(c,3*j)
   g.setAttribute('color',new T.BufferAttribute(c,3))
   g.applyMatrix4(o.matrixWorld)
   parts.push(g)
 })
 return mergeGeometries(parts)
}
const hangs=[.125,.291,.465,.642,.815]
const braidPath=(s,t)=>v(1.966*s*t,3.126+.018*t-.149*sin(PI*t),.021*cos(t*PI))
const inkCord=mat(0x401c1b),bronzeCord=mat(0xcd773b),strawTop=mat(0xffdf99),strawBase=mat(0x744224),verdigris=mat(0x123735)
function gateBraid(g){
 if(!braidMesh){
   const b=new T.Group()
   for(let s of sg){
     const path=(t,off)=>braidPath(s,t).add(v(0,.0265*sin(off+TAU*7.5*t),.0265*cos(off+TAU*7.5*t)))
     for(let j=0;j<4;j++){
       const off=TAU*j/4
       const pts=Array.from({length:89},(_,i)=>path(i/88,off))
       mesh(b,new T.TubeGeometry(new T.CatmullRomCurve3(pts),97,.0228,7,false),[strawTop,rope,strawBase,rope][j])
       const trace=pts.map((q,i)=>q.clone().sub(braidPath(s,i/88)).multiplyScalar(1.754).add(braidPath(s,i/88)))
       mesh(b,new T.TubeGeometry(new T.CatmullRomCurve3(trace),97,.0038,4,false),j===1?red:strawTop)
     }
     function buckle(t,w){
       const mid=braidPath(s,t)
       const along=braidPath(s,t+.01).sub(braidPath(s,t-.01)).normalize()
       for(let [a,c,r,m] of [[-1,1,.0538,inkCord],[-1,-.74,.0565,gilt],[.74,1,.0565,gilt],[-.42,.42,.056,red]]){
         rod(b,m,mid.clone().addScaledVector(along,w*a),mid.clone().addScaledVector(along,w*c),r,r,10)
       }
     }
     for(let t of hangs)buckle(t,t===hangs[2]?.051:.029)
     buckle(.913,.076)
     buckle(.054,.028)
     rod(b,gilt,v(s*1.873,3.126,0),v(s*1.878,3.24,0),.017)
   }
   rod(b,black,v(0,3.145,0),v(0,3.26,0),.055,.084)
   rod(b,brass,v(0,3.202,0),v(0,3.239,0),.073,.09)
   for(let s of sg){
      let t=.081*s
      rod(b,brass,v(t,3.124,-.03),v(t,3.124,.043),.029,.026,10)
   }
   // The hook goes through this raised eye in the front of the lintel.
   rod(b,black,v(0,3.192,-.084),v(0,3.192,.076),.088,.096,14)
   for(let s of sg){
     rod(b,brass,v(0,3.192,.067*s),v(0,3.192,.096*s),.096,.084,14)
     rod(b,verdigris,v(0,3.192,.096*s),v(0,3.192,.11*s),.078,.078,14)
     mesh(b,new T.TorusGeometry(.056,.008,6,24),strawTop,0,3.192,s*.113)
     box(b,gilt,0,3.192,s*.118,.054,.054,.021,.006).rotation.z=PI*.25
     box(b,red,0,3.192,s*.13,.029,.029,.008,.003).rotation.z=PI*.25
   }
   braidMesh=dyeParts(b)
 }
 const fixed=mesh(g,braidMesh,ropeFiber)
 fixed.castShadow=false;fixed.layers.set(1)
 if(!braidMesh.userData.echo){
   const b=new T.Group()
   for(let s of sg){
     const pts=Array.from({length:9},(_,j)=>braidPath(s,j/8))
     tube(b,rope,pts,.049,12)
     for(let t of hangs){
       const left=braidPath(s,t-.018),right=braidPath(s,t+.018)
       rod(b,red,left,right,.056,.056,7)
     }
   }
   rod(b,brass,v(0,3.102,0),v(0,3.218,0),.052,.07,10)
   braidMesh.userData.echo=dyeParts(b)
 }
 const mirror=mesh(g,braidMesh.userData.echo,ropeFiber)
 mirror.castShadow=false;mirror.layers.set(3)
 g.updateMatrix()
 lintelMusic.push({x:g.position.x,z:g.position.z,y:g.position.y,r:g.scale.x,a:g.rotation.y,transform:g.matrix.clone(),
   at:-9,thru:0,amp:0,note:brassNote[lintelMusic.length]})
}
// Each bell has a hollow inner lip, small bosses, two dark bands and
// alternating bronze and lacquered facets, with a separate hanging tongue.
function foundryBell(){
 const o=new T.Group()
 rod(o,inkCord,v(0,.012,0),v(0,-.077,0),.013,.009,9)
 mesh(o,new T.TorusGeometry(.023,.007,5,14),brass,0,-.046,0)
 const lip=[[.012,.067],[.031,.071],[.051,.095],[.057,.154],[.066,.186],[.077,.196],[.079,.209],[.066,.209],[.059,.192],[.042,.118],[.009,.095],[.012,.067]]
 const form=lip.map(([r,y])=>new T.Vector2(r,-y))
 mesh(o,new T.LatheGeometry(form,22),bronzeCord)
 for(let [y,r,w,m] of [[.084,.044,.005,gilt],[.101,.054,.0075,verdigris],[.112,.055,.003,gilt],[.167,.061,.006,verdigris],[.183,.067,.004,gilt],[.202,.078,.0048,gilt]]){
   mesh(o,new T.TorusGeometry(r,w,5,20),m,0,-y,0).rotation.x=PI*.5
 }
 for(let i=0;i<10;i++){
   const a=TAU*i/10
   const x=.056*cos(a),z=.056*sin(a)
   const o1=mesh(o,new T.OctahedronGeometry(),i%2?gilt:verdigris,x,-.138,z)
   o1.rotation.y=-a;o1.scale.set(.008,.023,.013)
   const o2=mesh(o,new T.OctahedronGeometry(),i%2?red:gilt,x*1.108,-.138,z*1.108)
   o2.rotation.y=-a;o2.scale.set(.005,.011,.007)
 }
 return dyeParts(o)
}
function striker(){
 const g=new T.Group()
 rod(g,red,v(),v(0,-.161,0),.005,.008,8)
 rod(g,gilt,v(0,-.121,0),v(0,-.149,0),.016,.016,8)
 const foot=mesh(g,new T.IcosahedronGeometry(.021,1),brass,0,-.158,0)
 foot.scale.y=1.316
 return dyeParts(g)
}
function prayerSlip(){
 const g=new T.Group()
 rod(g,inkCord,v(0,.008,0),v(0,-.082,0),.008,.005,7)
 rod(g,brass,v(-.042,-.067,0),v(.042,-.067,0),.008,.008,9)
 // Shide. Sharp folds rather than a continuous extruded strip.
 for(let i=0;i<3;i++){
   const bend=i%2?-1:1
   const p=group(g,i%2?.014:0,-.092-.051*i,i*.01)
   p.rotation.set(.185*bend,.09*bend,.446*bend)
   mesh(p,new T.BoxGeometry(.061,.079,.006),pale)
   for(let s of sg)mesh(p,new T.BoxGeometry(.004,.079,.007),brass,s*.025,0,0)
   if(i===2){
     const mark=mesh(p,new T.BoxGeometry(.03,.03,.008),red,0,-.01,0)
     mark.rotation.z=.785
     mesh(p,new T.BoxGeometry(.012,.012,.009),strawTop,0,-.01,0).rotation.z=.785
   }else{
     for(let j=0;j<3;j++)mesh(p,new T.BoxGeometry(j===0?.033:.019,.005,.0078),inkCord,.001,.012-.012*j,0)
   }
 }
 return dyeParts(g)
}
const chimeBeads=[],wishSlips=[]
let chimeBrass,chimeTongues,chimeNotes
function hangBells(){
 const record=(g,x,w,i)=>({g,base:new T.Matrix4().makeTranslation(x.x,x.y,x.z),w,i})
 for(const g of lintelMusic){
   chimeBeads.push(record(g,v(0,3.105,.015),1.22,0))
   for(let s of sg)for(let [i,t] of hangs.entries()){
     const x=braidPath(s,t)
     if(i===2)chimeBeads.push(record(g,x,.854,s))
     else wishSlips.push(record(g,x,i===1?.851:1,s*(i+1)))
   }
 }
 const batch=(geo,m,n)=>{
   const o=new T.InstancedMesh(geo,m,n)
   o.instanceMatrix.setUsage(T.DynamicDrawUsage)
   o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true
   gates.add(o);return o
 }
 chimeBrass=batch(foundryBell(),patinated,chimeBeads.length)
 chimeTongues=batch(striker(),patinated,chimeBeads.length)
 chimeNotes=batch(prayerSlip(),folded,wishSlips.length)
 for(let [i,s] of wishSlips.entries())chimeNotes.setColorAt(i,col(abs(s.i)===4?0xf35640:0xffffff))
}
const bellMount=new T.Matrix4(),bellSwing=new T.Matrix4(),pendulum=new T.Object3D()
function windChimes(t){
 function poseCharm(item,j,tag){
   const {g,base,w,i}=item
   const age=max(0,t-g.at-.055*abs(i))
   const burst=g.amp*exp(-2.154*age)
   const phase=2.416*t+.816*i+g.x+g.z
   const flex=sin(phase)+sin(.725*phase)*.416
   const pulse=sin((tag?13:10.4)*age)*burst*g.thru
   pendulum.rotation.set((tag?.108:.036)*flex-pulse*(tag?1.063:.422),tag?.28*sin(phase*.847)+.113*i:.061*sin(phase),.041*sin(phase*.471)+pulse*.089*i)
   pendulum.scale.setScalar(w);pendulum.updateMatrix()
   bellMount.multiplyMatrices(g.transform,base).multiply(pendulum.matrix)
   if(tag)chimeNotes.setMatrixAt(j,bellMount)
   else{
     chimeBrass.setMatrixAt(j,bellMount)
     bellSwing.makeRotationX(-.11*sin(phase)-.74*sin(15.91*age)*burst*g.thru).setPosition(0,-.086,0)
     chimeTongues.setMatrixAt(j,bellMount.multiply(bellSwing))
   }
 }
 for(let i=0;i<chimeBeads.length;i++)poseCharm(chimeBeads[i],i,false)
 for(let i=0;i<wishSlips.length;i++)poseCharm(wishSlips[i],i,true)
 for(let m of [chimeBrass,chimeTongues,chimeNotes])m.instanceMatrix.needsUpdate=true
}
// Air displaced by a fast passage strums the bells. Each arch plays its own
// note and only one strike is allowed per crossing, including during a grapple.
function hearBells(vx,vz){
 if(p.ride)return
 for(let g of lintelMusic){
   const dx=p.x-g.x,dz=p.z-g.z
   if(abs(dx)>4.4||abs(dz)>4.4||sim-g.at<1.484)continue
   const U=cos(g.a),V=sin(g.a),n=dx*V+dz*U
   const speed=vx*V+vz*U
   if(abs(n)>.603||abs(dx*U-dz*V)>1.77*g.r||abs(speed)<3.15||p.y>g.y+2.787*g.r||n*speed>0)continue
   g.thru=speed>0?1:-1;g.at=sim
   const amp=g.amp=sat(.197+.078*(abs(speed)-3.15),.14,1)
   const f=g.note
   tone('sine',f*1.003,f,amp*.159,1.67,.008)
   tone('sine',f*2.113,f*2.107,amp*.075,.737,.027)
   tone('sine',f*3.745,f*3.743,amp*.056,.266,.003)
   tone('sine',f*1.504,f*1.498,amp*.105,1.113,.09)
   gust(915,2488,.113*amp,.213,.346*g.thru,.016,.052)
 }
}

