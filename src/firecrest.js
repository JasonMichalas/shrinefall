// Firecrest lives inside the path lights. Its shape folds into the emblem
// drawn on each paper pane. All three phases use the same articulated model.
function makeFirecrest(){
 const body=group(view),head=group(body,0,.053,-.073),tail=group(body,0,-.004,.065),wings=[]
 const gold=mat(0xffaf3e,.278,.519,{emissive:0x691b03,side:T.DoubleSide})
 const plum=mat(0x58162d,.471,.263,{emissive:0x390913,side:T.DoubleSide})
 const fire=mat(0xed3719,.33,.32,{emissive:0x871401,side:T.DoubleSide})
 const ivory=mat(0xffddaa,.41,.31,{emissive:0xb64808,side:T.DoubleSide})
 const midnight=mat(0x140d26,.18,.19)
 const light=lit(0xffda73,2.38),eyeLight=lit(0xadffff,1.91)
 const iris=mat(0x288c88,.151,.327,{emissive:0x0a4c50})
 const goldInk=mat(0xdd7e21,.327,.411,{emissive:0x581402,side:T.DoubleSide})
 const feathers=new Map()
 const round=new T.SphereGeometry(1,24,16)
 function enamel(parent,m,x,y,z,w,h,d){
    const part=mesh(parent,round,m,x,y,z)
    part.scale.set(w,h,d)
    return part
 }
 function vane(m){
    if(feathers.has(m))return feathers.get(m)
    const coat=m.clone()
    coat.onBeforeCompile=s=>{
       s.vertexShader='varying vec2 engraving;\n'+s.vertexShader.replace('#include <project_vertex>',`
         engraving=uv;
         #include <project_vertex>
       `)
       s.fragmentShader='varying vec2 engraving;\n'+s.fragmentShader.replace('#include <color_fragment>',`
         #include <color_fragment>
         float u=engraving.x,b=abs(engraving.y*2.-1.);
         float row=21.*(u-.113*b*b+.021*sin(u*13.+b*1.7));
         float grain=cos(row*6.2831853)*(1.-smoothstep(.127,.441,fwidth(row)));
         float trim=smoothstep(.854,.959,b);
         diffuseColor.rgb*=.79+.29*u+.133*grain;
         diffuseColor.rgb+=vec3(.195,.072,.012)*trim;
         diffuseColor.rgb+=vec3(.091,.027,.002)*(1.-smoothstep(0.,.157,b));
       `)
    }
    feathers.set(m,coat)
    return coat
 }
 // Curve each vane around a gilded quill. Tips sweep back and round over
 // the shaft with an embossed center line to catch the overhead light.
 function plume(parent,m,x,y,z,X,Y,Z,r,arch,sweep,detail=1){
    const l=hypot(X,Z)||1
    const point=(t,b)=>{
       const q=sin(PI*t),a=q**.746*(1.17-.432*t)
       const h=b*r*a
       return v(x+X*t+h*Z/l,y+Y*t+arch*q+(1-abs(b))*.33*r*a,z+Z*t+sweep*q-h*X/l)
    }
    chasedSheet(parent,vane(m),10,2,(a,b)=>[point(a,b*2-1)])
    if(detail){
       const pts=[.025,.253,.57,.833,.96].map(t=>point(t,0))
       tube(parent,detail===2?light:gold,pts,detail===2?.0011:.00086,7)
       chasedSheet(parent,detail===2?ivory:gold,4,2,(a,b)=>{
         const pt=point(.724+.276*a,2*b-1);pt.y+=.00049
         return [pt]
       })
    }
 }
 enamel(body,plum,0,.002,0,.052,.059,.104).rotation.x=.211
 enamel(body,fire,0,.006,-.025,.05,.058,.081).rotation.x=.346
 enamel(body,ivory,0,-.006,-.063,.041,.046,.054).rotation.x=.354
 enamel(body,gold,0,.034,-.062,.048,.036,.051).rotation.x=.304
 // Four overlapping courses of pearly pinfeathers, laid on the
 // ellipsoid of the breast. The dark lower edge reads even in sunlight.
 for(let row=0;row<4;row++)for(let n=-2;n<=2;n++){
   const lon=(n+.24*(row%2-.5))*.562
   const lat=.883-.483*row
   function point(u,w,lift){
     const theta=lon+(w-.5)*.753*(1.09-.451*u)
     const angle=lat-u*.768+.228*(w*2-1)**2*u
     const along=sin(angle)*(.046+lift),off=-cos(angle)*cos(theta)*(.054+lift)
     return v(sin(theta)*cos(angle)*(.041+lift),
       -.006+cos(.354)*along-sin(.354)*off,-.063+sin(.354)*along+cos(.354)*off)
   }
   const extra=(3-row)*.00089
   chasedSheet(body,ivory,4,6,(u,w)=>[point(u,w,.0024+.0014*u+extra)])
   chasedSheet(body,row===1?fire:goldInk,1,6,(u,w)=>[point(.892+.108*u,w,.0041+extra)])
 }
 // A half collar closes the gap between the beak and the thorax.
 tube(body,goldInk,Array.from({length:11},(_,i)=>{
   const a=(i/10-.5)*3.087
   return v(.047*sin(a),.024+.016*abs(sin(a)),-.062-.054*cos(a))
 }),.0032,13)
 enamel(body,iris,0,.026,-.118,.0067,.0093,.004)
 head.scale.setScalar(1.088)
 enamel(head,fire,0,0,0,.044,.042,.053)
 enamel(head,ivory,0,-.015,-.024,.034,.024,.035)
 rod(head,gold,v(0,.002,-.04),v(0,-.005,-.087),.019,.001,8)
 rod(head,plum,v(0,-.009,-.047),v(0,-.006,-.086),.009,.0009,7)
 for(let s of sg){
   enamel(head,plum,s*.032,.004,-.024,.011,.021,.027).rotation.x=-.481
   enamel(head,gold,s*.036,.006,-.031,.01,.015,.017)
   enamel(head,iris,s*.039,.006,-.033,.009,.013,.014)
   enamel(head,midnight,s*.041,.006,-.034,.008,.01,.01)
   enamel(head,eyeLight,s*.048,.01,-.036,.0021,.0032,.0033)
   tube(head,gold,[v(s*.018,.011,-.049),v(s*.039,.022,-.025),v(s*.044,.027,-.006),v(s*.049,.032,.018)],.0037,7)
   for(let j=0;j<3;j++){
     plume(head,j===0?ivory:j===1?fire:plum,s*(.009+.009*j),.031-.009*j,-.015,s*(.011+.012*j),.057-.024*j,.144-.014*j,.014,.003,-.021,1)
     plume(body,j%2?plum:fire,s*.026,-.002-j*.01,-.043,.032*s,-.044,.088-.003*j,.013,.009,-.017,0)
   }
   for(let j=0;j<3;j++){
     const x=s*(.008+j*.007)
     plume(tail,[fire,plum,fire][j],x,.013-j*.004,0,s*(.029+j*.038),-.063-.006*j,.327-.065*j,.019,.045+.006*j,.011,j===0?2:1)
   }
   tube(body,gold,[v(.022*s,-.03,.012),v(.026*s,-.056,.04),v(.022*s,-.081,-.001)],.0052,6)
   for(let j of [-1,0,1])tube(body,gold,[v(.022*s,-.077,.003),v(.022*s+j*.009,-.081,-.013),v(.022*s+j*.013,-.089,-.026)],.0024,4)
   const shoulder=group(body,s*.031,.018,-.042),wrist=group(shoulder,.102*s,.005,-.03)
   wings.push({s,shoulder,wrist})
   enamel(shoulder,plum,s*.055,.002,.006,.066,.021,.047).rotation.y=s*.218
   for(let j=0;j<4;j++){
     const x=.018+.024*j
     const pts=Array.from({length:11},(_,n)=>{
       const a=.27+n*.281,r=sqrt(1-((x-.055)/.066)**2)
       return v(s*x,.002+cos(a)*(.001+.021*r),.006-(x-.055)*.216-sin(a)*(.002+.047*r))
     })
     tube(shoulder,goldInk,pts,.00156,9)
   }
   for(let j=0;j<5;j++){
     const x=.018+.0195*j,y=.003-.003*j
     plume(shoulder,j%2?plum:fire,s*x,y,.002,s*.032,-.044,.084-.004*j,.016,-.007,-.009,1)
     plume(shoulder,j%2?fire:gold,s*x,y+.013,-.012,s*.017,-.036,.068-.003*j,.014,-.011,-.014,0)
   }
   for(let j=0;j<3;j++){
     const x=.036+.027*j
     enamel(shoulder,goldInk,x*s,-.013,-.016,.009,.009,.009)
     enamel(shoulder,iris,x*s,-.018,-.019,.005,.005,.005)
   }
   for(let j=0;j<6;j++){
     const a=j/5
     plume(shoulder,j%2?plum:fire,s*.014*a,.011,.01,s*(.029+.097*a),-.023,.152-.047*a,.021,.013,-.018,1)
     plume(shoulder,j%2?fire:gold,s*.031*a,.017,-.021*a,s*(.019+.077*a),-.004,.103-.047*a,.016,.012,-.015,0)
   }
   for(let j=0;j<8;j++){
     const a=j/7
     plume(wrist,j%2?plum:fire,-s*.01,-.014*a,.068*a-.013,s*(.217-.174*pow(a,1.46)),.075-.127*a,.055+.158*sin(1.42*a),.023,.005+.023*a,-.024,j%3===0?2:1)
     plume(wrist,j%2?fire:gold,-s*.026,.002-.005*a,-.003+.066*a,s*(.166-.123*a),.055-.073*a,.04+.076*a,.018,.02,-.029,0)
     plume(wrist,j%2?ivory:fire,-s*.039,.015,.031*a,s*(.121-.099*a),.032-.041*a,.012+.08*a,.015,.011,-.015,0)
   }
   tube(shoulder,gold,[v(0,.026,-.014),v(.049*s,.021,-.039),v(.11*s,.019,-.046)],.0042,8)
   tube(wrist,gold,[v(-.009*s,.014,-.02),v(.079*s,.033,-.027),v(.137*s,.043,-.004)],.0032,8)
   merge(shoulder);merge(wrist)
 }
 plume(head,fire,0,.039,-.013,0,.064,.148,.014,.012,-.023,2)
 plume(tail,gold,0,.017,0,0,-.038,.226,.025,.048,.003,2)
 for(let g of [body,head,tail])merge(g)
 const bloom=glow(body,0xff621d,0,0,.039,.434,.414)
 body.traverse(o=>{o.castShadow=o.receiveShadow=false})
 body.visible=false
 return {body,head,tail,wings,bloom}
}
const firecrest=makeFirecrest(),phoenix={pos:v(),velocity:v(),wake:[]}
const flareRibbon=(()=>{
 const pos=new T.BufferAttribute(new Float32Array(2*36*3*3),3).setUsage(T.DynamicDrawUsage)
 const rgb=new T.BufferAttribute(new Float32Array(pos.array.length),3)
 const g=new T.BufferGeometry(),idx=[]
 for(let j=0;j<3;j++)for(let i=0;i<36;i++){
    const n=(j*36+i)*2
    const c=col(j===1?0xffab37:0xff4711).multiplyScalar(pow(1-i/35,1.61)*(j===1?3.13:2.08))
    for(let b=0;b<2;b++)rgb.setXYZ(n+b,c.r,c.g,c.b)
    if(i>0)idx.push(n-2,n-1,n,n-1,n+1,n)
 }
 g.setAttribute('position',pos);g.setAttribute('color',rgb);g.setIndex(idx)
 const ribbon=mesh(scene,g,new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,vertexColors:true,blending:T.AdditiveBlending}))
 ribbon.castShadow=ribbon.receiveShadow=ribbon.visible=ribbon.frustumCulled=false
 return ribbon
})()
function resetFirecrest(){
 Object.assign(phoenix,{stage:'off',at:-10,last:-45,lamp:null,target:null,limit:0})
 phoenix.wake.length=0
 callingEmber.value.set(0,0,9,0)
 flareRibbon.visible=firecrest.body.visible=false
}
function nearLantern(){
 if(p.ride||p.snare||phoenix.stage!=='off'||hypot(p.x,p.z+45.37)<4)return null
 let found=null,best=2.24
 for(const f of markerLamps){
    const {x,y,z}=f.position,dx=p.x-x,dz=p.z-z
    if(abs(dx)>best||abs(dz)>best||abs(y-p.y)>1.24)continue
    const d=hypot(dx,dz)
    if(d>=best||d<.44||abs(angleTo(f.position))>1.17)continue
    const m=(f.scale.x*.281+.126)/d
    if(!straight(p.x,p.z,x+dx*m,z+dz*m,.031,min(p.y,y)+.91))continue
    best=d;found=f
 }
 return found
}
function wakeBird(f){
 if(phoenix.stage!=='off')return
 Object.assign(phoenix,{stage:'rise',lamp:f,at:sim})
 const {x,y,z}=f.position
 callingEmber.value.set(x,z,0,0)
 waveBurst(x,y+.93*f.scale.x,z,.94,0xffc33e)
 splinter(x,y+1.16*f.scale.x,z,0xff931c,19,.49)
 for(let [a,b,t] of [[782,1397,0],[1318,1567,.136],[1760,1318,.276],[1567,1975,.438]]){
   tone('sine',a,b,.057,.168,t,.021);tone('triangle',a*.5,b*.5,.032,.212,t+.031,.021)
 }
 gust(412,1996,.186,.524,-.223)
 notice('Firecrest awakens',.87)
}
function endBird(hit=null){
 const {x,y,z}=phoenix.pos
 phoenix.stage='cool';phoenix.target=null
 splinter(x,y,z,0xff6321,hit?43:23,hit?1.19:.76)
 waveBurst(x,y,z,hit?2.36:.78,0xff7727)
 drum(hit?77:126,hit?.542:.256)
 gust(1393,239,.27,.39)
 tone('sine',806,306,.05,.39)
 if(!hit)return
 damageEnemy(hit,68,24,4.27)
 for(const e of mobs){
    if(e!==hit&&e.hp&&distTo(e,phoenix.pos)<2.36&&abs(y-e.y-e.air-1.11)<1.44&&straight(x,z,e.x,e.z,.037,min(y,e.y+1.08)))damageEnemy(e,29,24,2.5)
 }
}
function blockedBird(x,y,z){
 const c=keep(x,z,.075,y-.071)
 return abs(c.x-x)+abs(c.z-z)>.002||y-.071<land(x,z)||y+.082>overhead(x,z,.074)
}
function launchBird(){
 const q=phoenix
 let e=selectTarget(.491,23)
 if(e&&abs(atan2(e.y+e.air+1.23-p.y-1.681+.681*p.duck,max(.2,distTo(e)))-p.pitch)>.65)e=null
 q.stage='flight';q.target=e;q.last=sim;q.limit=1.745;q.wake.length=0
 const pitch=p.pitch,yaw=p.yaw,cp=cos(pitch),sp=sin(pitch)
 const dir=v(sin(yaw)*cp,sp,-cos(yaw)*cp),side=v(cos(yaw),0,sin(yaw))
 const rise=side.clone().cross(dir)
 q.velocity.copy(dir).multiplyScalar(15.91)
 const k=v(p.x,p.y+1.681-.681*p.duck-.143*p.dip,p.z)
 const offset=dir.multiplyScalar(.827).addScaledVector(side,-.146).addScaledVector(rise,.118)
 // Trace the space between the eye and the opening palm, even if the
 // camera was pushed flush against a wall during the casting animation.
 q.pos.copy(k)
 for(let i=1;i<=9;i++){
   const h=k.clone().addScaledVector(offset,i/9)
   if(blockedBird(h.x,h.y,h.z)){endBird();return}
   q.pos.copy(h)
 }
 splinter(q.pos.x,q.pos.y,q.pos.z,0xff9618,8,.35)
 gust(279,2764,.274,.463,-.333)
 tone('triangle',532,1386,.064,.27)
 tone('sine',1064,2772,.043,.271)
}
function birdTick(dt){
 const q=phoenix
 if(q.stage==='off')return
 const age=sim-q.at
 callingEmber.value.z=age
 callingEmber.value.w=ss(.07,.513,age)*(1-ss(9.37,11,sim-q.last)*(q.stage==='cool'?1:0))
 if(q.stage==='cool'){
   if(sim-q.last>=11)resetFirecrest()
   return
 }
 if(q.stage==='rise'&&age>=.867){
   q.stage='ready';p.castCD=0
   tone('sine',1568,1175,.039,.337,.019,.047)
   notice(touch?'Tap Send   ·   Firecrest':'X   ·   Send Firecrest',1.64)
 }
 if(q.stage!=='flight')return
 q.limit-=dt
 const e=q.target,a=q.pos,t=sim-q.last
 const goal=e?.hp?v(e.x,e.y+e.air+1.23,e.z):null
 if(goal){
    const along=goal.sub(a),d=along.length()
    const bank=sat((d-1.4)/6)*sin(PI*sat(t/.411))
    along.y+=1.38*bank
    const off=.071*bank
    along.x+=along.z*off
    along.z-=along.x*off
    q.velocity.lerp(along.normalize().multiplyScalar(15.91),ss(.143,0,t)*.437+1-exp(-19*dt))
    q.velocity.setLength(15.91)
 }
 q.wake.unshift(a.clone())
 if(q.wake.length>35)q.wake.pop()
 a.addScaledVector(q.velocity,dt)
 if(blockedBird(a.x,a.y,a.z)||q.limit<=0){endBird();return}
 for(let rival of mobs)if(rival.hp&&distTo(rival,a)<.61*rival.size&&abs(a.y-rival.y-rival.air-1.121)<1.008*rival.size){
    if(straight(a.x,a.z,rival.x,rival.z,.028,min(a.y,rival.y+1.18))){endBird(rival);return}
 }
 if(q.wake.length%4===0||t>.28&&floor(120*t)%4===1)splinter(a.x,a.y,a.z,0xff941e,1,.428)
}
function fireTrail(t){
 const q=phoenix,pos=flareRibbon.geometry.attributes.position
 const side=q.velocity.clone().cross(axis).normalize()
 for(let j=0;j<3;j++)for(let i=0;i<36;i++){
   const p=i?q.wake[min(i,q.wake.length)-1]||q.pos:q.pos
   const root=1-i/36,b=root*(j===1?.036:.019),a=t*18-i*.242+j*TAU/3,r=root*.126*ss(.02,.146,t-q.last)*ss(0,7,i)
   // Collapse all samples beyond the oldest position to the same point.
   // That avoids spare triangles flashing around the palm on release.
   const n=(j*36+i)*2,d=i>=q.wake.length?0:sin(a)*r,h=i>=q.wake.length?0:cos(a)*r
   for(let w of sg){
     const w2=w*b*ss(0,3,i)*(1-ss(q.wake.length-3,q.wake.length,i)),x=d+.62*w2
     pos.setXYZ(n+(w+1)/2,p.x+x*side.x,p.y+h+w2,p.z+x*side.z)
   }
 }
 pos.needsUpdate=true
}
function birdFrame(t){
 const q=phoenix,{body,head,tail,wings,bloom}=firecrest
 const flight=q.stage==='flight'
 wingLight.value.w=0
 flareRibbon.visible=flight
 body.visible=flight||!p.ride&&(q.stage==='rise'||q.stage==='ready')
 if(!body.visible)return
 const rise=q.stage==='rise',world=flight||rise
 if(body.parent!==(world?scene:view))(world?scene:view).add(body)
 const age=t-q.at
 const f=p.attack?.bird?ss(.023,.186,p.attack.age):0
 const fold=rise?ss(.529,.873,age):flight?0:1-f
 const flap=t*24.13+sin(7.7*t)*.4
 const beat=sin(flap)*(.724-.638*fold)
 head.rotation.y=-.091+.181*sin(t*4.85)+.295*fold
 head.rotation.x=.18+.115*sin(3.1*t)
 tail.rotation.set(.086+.161*cos(flap)*(.93-.57*fold),.159*sin(t*5.33),.176*sin(7*t))
 for(let {s,shoulder,wrist} of wings){
    shoulder.rotation.set(.112+.117*cos(flap),-s*(.138+.913*fold),s*(.264+.189*fold+beat),'YZX')
    wrist.rotation.set(.071,-s*(.055+.421*fold),s*(.413*sin(flap-.95)*(1-fold)-.137-.47*fold),'YZX')
 }
 bloom.material.opacity=.133+.051*sin(9*t)+(1-fold)*.228
 if(flight){
    const d=q.velocity
    body.scale.setScalar(lerp(.649,1.97,ss(0,.25,t-q.last)))
    body.position.copy(q.pos)
    body.rotation.set(atan2(d.y,hypot(d.x,d.z)),-atan2(d.x,-d.z),.395*sin(16*(t-q.last)),'YXZ')
    wingLight.value.set(q.pos.x,q.pos.y,q.pos.z,1.583)
    fireTrail(t)
    return
 }
 const palm=left.localToWorld(v(.019,.192,-.043))
 palm.y+=.075+.005*sin(4*t);palm.z-=.046;palm.x-=.047
 palm.x=lerp(palm.x,-.146,f);palm.y=lerp(palm.y,.118,f);palm.z=lerp(palm.z,-.827,f)
 const settle=ss(.46,.867,age),yaw=lerp(-1.83,-2.023,settle)+.102*sin(3*t)
 const yawLocal=lerp(yaw,0,f)
 const rot=new T.Quaternion().setFromEuler(new T.Euler(.086+.063*sin(t*2.7),yawLocal,.061*sin(3*t),'YXZ'))
 const scale=.591+.054*f
 if(!rise){
    body.position.copy(palm);body.quaternion.copy(rot);body.scale.setScalar(scale)
    return
 }
 eye.updateMatrixWorld()
 const lensScale=Math.tan(eye.fov*PI/360)/Math.tan(lens.fov*PI/360)
 palm.x*=lensScale;palm.y*=lensScale;palm.applyMatrix4(eye.matrixWorld)
 const k=q.lamp.scale.x,b=q.lamp.position
 const span=ss(.057,.867,age)
 const start=v(b.x,b.y+1.174*k,b.z)
 const a=atan2(p.x-b.x,p.z-b.z),swirl=.291*sin(PI*span)
 body.position.copy(start).lerp(palm,span)
 body.position.x+=cos(a)*swirl
 body.position.z-=sin(a)*swirl
 body.position.y+=sin(PI*span)*.211+.29*k*ss(0,.222,age)*(1-span)
 // Keep the crest in shot for a close inspection of a lantern.
 const local=body.position.clone().applyMatrix4(eye.matrixWorldInverse)
 if(local.z<-.28){
   local.y-=max(0,local.y+.533*local.z*Math.tan(eye.fov*PI/360))*ss(0,.28,span)*(1-ss(.67,1,span))
   body.position.copy(local.applyMatrix4(eye.matrixWorld))
 }
 wingLight.value.set(body.position.x,body.position.y,body.position.z,1.512*sin(PI*span))
 body.quaternion.setFromEuler(new T.Euler(.614*(1-span),a+PI,.416*sin(span*TAU),'YXZ')).slerp(rot.premultiply(eye.quaternion),ss(.384,1,span))
 body.scale.setScalar(.016+ss(0,.247,age)*lerp(1.15,scale*lensScale,ss(.293,1,span)))
}

