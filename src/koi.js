// The cloud koi. The fish, its four small escorts and the little bronze
// messengers on the crossing are instances of the same hand-built form.
// Longitudinal stations run from the lips (-Z) to the tail (+Z).
function cloudCarp(small=false){
 const {ball,tube,rod,ring}=small?distantForge:forged
 const groupFish=group(),spine=[
   [-3.47,.062,.105,-.121],[-3.404,.338,.239,-.095],[-3.21,.566,.449,-.032],
   [-2.793,.797,.676,.015],[-2.23,.971,.865,.013],[-1.636,1.097,.986,.042],
   [-.95,1.131,1.072,.061],[0,1.091,1.105,.056],[.86,.977,1.062,.043],
   [1.681,.742,.901,.019],[2.43,.523,.703,-.052],[3.17,.348,.467,-.115],
   [3.77,.22,.276,-.131],[4.32,.161,.228,-.127],[4.61,.043,.144,-.091]
 ]
 function skin(z,a,off=0){
   let j=0
   while(j<spine.length-2&&z>spine[j+1][0])j++
   let b=spine[j],c=spine[j+1],f=sat((z-b[0])/(c[0]-b[0]))
   return v(sin(a)*(lerp(b[1],c[1],f)+off),cos(a)*(lerp(b[2],c[2],f)+off)+lerp(b[3],c[3],f),z)
 }
 const bronze=mat(0xc78232,.333,.69),gold=mat(0xffcd6f,.226,.59),ivory=mat(0xffdfae,.413,.303),
   redInk=mat(0xac2413,.37,.31),eyeStone=mat(0x051322,.139,.419),flare=lit(0xffb33e,2.4),lumen=lit(0xc2ffff,1.91)
 const porcelain=mat(0xffffff,.404,.239,{vertexColors:true,side:T.DoubleSide})
 const fringe=mat(0xffffff,.492,.195,{vertexColors:true,side:T.DoubleSide,emissive:0x321107,emissiveIntensity:.39})
 const ink=col(0x143554),milk=col(0xffecd4),russet=col(0xbf3116),copper=col(0xff841b)
 function dye(z,a){
   let s=sin(a),c=cos(a),n=sin(2.42*z+2.74*s)+.58*cos(4.5*s+1.6*z+.84)+.38*sin(7.46*z+5*c)
   let paint=milk.clone()
   if(c>-.54&&n>.163)paint.lerp(russet,ss(.063,.514,n))
   if(c>-.477&&n<-.522)paint.lerp(ink,ss(.46,.817,-n))
   if(z<-1.755){
     paint=milk.clone()
     const b=(z+2.507)**2*2.35+s*s*4.178
     if(c>0)paint.lerp(russet,1-ss(.834,1.08,b))
     if(abs(s)>.41)paint.lerp(copper,.24*ss(.12,.65,c))
   }
   return paint.multiplyScalar(.84+.104*cos(a*8+z*13)+.061*sin(31*a-6*z))
 }
 // Curved overlapping scales with a hammered lip, laid in staggered rows.
 function sheet(material){
   let P=[],C=[],UV=[],I=[]
   return {
     patch(n,m,fn){
       for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
         const [q,d]=fn(i/n,j/m)
         const a=P.length/3
         P.push(q.x,q.y,q.z);C.push(d.r,d.g,d.b);UV.push(i/n,j/m)
         if(i*j>0)I.push(a-n-2,a-n-1,a-1,a-1,a-n-1,a)
       }
     },
     finish(){
       let g=new T.BufferGeometry()
       for(let [key,data,len] of [['position',P,3],['color',C,3],['uv',UV,2]])g.setAttribute(key,new T.Float32BufferAttribute(data,len))
       g.setIndex(I);g.computeVertexNormals();mesh(groupFish,g,material)
     }
   }
 }
 const shell=sheet(porcelain)
 shell.patch(small?23:58,small?25:62,(u,w)=>{
   let a=u*TAU,z=lerp(-3.47,4.61,w)
   return [skin(z,a),dye(z,a).multiplyScalar(small||z< -1.68?1:.42)]
 })
 if(!small)for(let j=0;j<20;j++){
   let z=-1.873+j*.292,N=26-floor(max(j-9,0)*1.44)
   for(let k=0;k<N;k++){
     let a=TAU*(k+(j%2)*.5)/N
     let tint=dye(z+.23,a)
     shell.patch(6,5,(u,w)=>{
       let d=2*u-1,theta=a+d*PI/N*1.14
       let end=.339+.133*(1-d*d)
       const lifting=.018+.031*w+.023*(1-d*d)*sin(w*PI)
       const c=tint.clone().multiplyScalar((.54+.53*w)*(1-.24*d*d))
       if(w===1)c.lerp(copper,.361).lerp(milk,.19)
       return [skin(z+w*end,theta,lifting),c]
     })
   }
 }
 shell.finish()
 const sail=sheet(fringe)
 // A veil of silk between rays, with a second thread of gold at the hem.
 function fan(fn,n,ruby=true){
   sail.patch(small?n*2:n*5,small?6:12,(u,w)=>{
     let rib=pow(.5+.5*cos(u*n*TAU),4)
     let t=w*(.966+.034*rib)
     let c=(ruby?russet:ink).clone().lerp(ruby?copper:col(0x2a97ba),ss(.21,.851,t))
     c.lerp(milk,.67*rib+.24*ss(.83,.99,t))
     if(w===1)c.copy(milk)
     return [fn(u,t),c]
   })
   for(let i=0;i<=n;i+=small?6:2){
     const u=i/n
     tube(groupFish,i===0||i===n?gold:bronze,Array.from({length:6},(_,k)=>fn(u,k/5)),i===0||i===n?.024:.011,9)
   }
 }
 for(let side of sg){
   fan((u,t)=>v(side*(.89+(.446+.34*u)*sin(t*PI)+t*(2.84-1.42*u)),
     -.309+t*(.338+.318*sin(u*PI+t*3.1))+.33*t*t,
     -1.861+1.337*u+t*(1.546+1.1*u+1.051*sin(PI*u))),12)
   fan((u,t)=>v(side*(.52+t*(1.278-.755*u)), -.363-.42*t+.105*sin(t*4.98),1.571+.711*u+t*(1.448+.468*sin(u*PI))),6,false)
   fan((u,t)=>v(side*(.113+t*(1.43-1.25*u)+.2*sin(PI*t)), -.106+.128*cos(PI*u)+t*(.927-.368*u)*side,
     3.974+.405*u+t*(2.86-1.743*u+.421*sin(PI*u))),10)
   // Gill plates, orbital ring and a thin reflective line on the lower jaw.
   for(let n=0;n<3;n++)tube(groupFish,[gold,redInk,bronze][n],Array.from({length:9},(_,i)=>{
      let a=i/8
      return skin(-2.01+.344*sin(a*PI)-.116*n,side*(.376+a*1.763),.061-.007*n)
   }),n===1?.051:.029,17)
   let orb=skin(-2.85,side*1.081)
   const frame=group(groupFish,...orb.toArray())
   frame.rotation.y=side*2.121;frame.rotation.x=-.476
   ball(frame,redInk,0,0,0,.273,.242,.077)
   for(let [r,th,m] of [[.217,.033,gold],[.17,.024,eyeStone],[.149,.019,flare]])ring(frame,m,0,0,.067,r,th)
   ball(frame,bronze,0,0,.061,.137,.137,.114)
   ball(frame,eyeStone,0,0,.113,.108,.103,.109)
   ball(frame,lumen,-.046*side,.051,.208,.032,.032,.019)
   merge(frame)
   for(let i=0;i<8;i++){
     let pos=skin(-3.003+.081*i,side*(.865-.071*sin(i*PI/7)),.036)
     ball(groupFish,gold,...pos.toArray(),.039,.042,.049)
   }
   for(let j=0;j<2;j++){
     let curl=t=>v(side*(.317+t*(j?1.41:1.75)+.219*sin(t*6.28)),.057-.12*j+(j?.59:-.235)*t+.196*sin(t*5.41),-3.399-.39*sin(t*PI)+t*t*(j?1.02:2.55))
     tube(groupFish,j?gold:bronze,Array.from({length:9},(_,k)=>curl(k/8)),j?.023:.033,21)
     ball(groupFish,flare,...curl(1).toArray(),.047,.048,.066)
   }
   // A narrow crown rises just above the brow, framing the sunstone.
   for(let j=0;j<3;j++){
     let z=-2.251+.158*j
     const points=[skin(z,side*.329,.024),v(side*(.49+.117*j),1.073+.057*j,z+.164),v(side*(.622+.131*j),1.233-.108*j,z+.347),v(side*(.841+.15*j),1.404-.18*j,z+.614)]
     tube(groupFish,bronze,points,.048,10)
     rod(groupFish,gold,points[2],points[3],.109,.006,8)
   }
   for(let j=0;j<2;j++){
     let curve=[]
     for(let i=0;i<=19;i++){
       let z=-1.62+.311*i
       curve.push(skin(z,side*(1.49+.136*j+.079*sin(z*2.43)),.073))
     }
     tube(groupFish,j?bronze:gold,curve,j?.017:.023,39)
   }
 }
 fan((u,t)=>v(.078*sin(u*4.2)*t,skin(1.11+2.646*u,0).y+t*(1.47-.983*u),1.17+2.646*u+t*(.48+.358*sin(PI*u))),9,false)
 sail.finish()
 ball(groupFish,redInk,0,-.076,-3.406,.377,.183,.116)
 ball(groupFish,eyeStone,0,-.086,-3.456,.277,.064,.092)
 for(let sign of sg)tube(groupFish,bronze,Array.from({length:7},(_,i)=>v((i/6-.5)*.695,-.082+sign*.083*sin(i*PI/6),-3.529+.084*cos(PI*i/3))),.023,12)
 for(let i=0;i<3;i++){
    let z=-1.553+i*.125
    tube(groupFish,i===1?redInk:gold,Array.from({length:33},(_,k)=>skin(z,k*TAU/32,.096)),i===1?.079:.031,58)
 }
 ball(groupFish,gold,0,1.181,-1.426,.282,.112,.298)
 ball(groupFish,eyeStone,0,1.258,-1.426,.221,.095,.23)
 if(small)ball(groupFish,flare,0,1.328,-1.426,.168,.069,.168)
 else carpCompass(groupFish,gold,eyeStone,bronze,lumen)
 for(let i=0;i<12;i++){
   let a=TAU*i/12
   ball(groupFish,i%2?gold:ivory,.23*sin(a),1.229,-1.426+.23*cos(a),.038,.047,.046)
 }
 merge(groupFish)
 const mats=new Set()
 groupFish.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=false;o.receiveShadow=false
   if(mats.has(o.material))return
   mats.add(o.material)
   const bright=o.material.isMeshBasicMaterial
   o.material.customProgramCacheKey=()=>bright?'koi_lamp':'koi_scale'
   o.material.onBeforeCompile=s=>{
     if(!bright){
        s.uniforms.marbleKoi={value:stone}
        s.fragmentShader='varying vec3 koiRest; uniform sampler2D marbleKoi;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 etched=vec2(koiRest.x+.611*koiRest.y,koiRest.z+.617*koiRest.y);
 float scrape=texture2D(marbleKoi,etched*1.14).r;
 float rain=texture2D(marbleKoi,etched*3.86).r;
 float shine=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.06);
 diffuseColor.rgb*=.701+.891*scrape+rain*.438;
 diffuseColor.rgb+=shine*vec3(.058,.096,.139)*(.521+rain);
 `)
        s.vertexShader='varying vec3 koiRest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nkoiRest=position;')
     }
     s.uniforms.shoalTime=clock
     s.vertexShader='uniform float shoalTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float t=shoalTime*3.021;
     float f=position.z;
     float tail=smoothstep(-.2,6.83,f);
     float fin=smoothstep(1.084,3.456,abs(position.x));
     transformed.x+=1.397*tail*sin(t-f*.81);
     transformed.y+=.241*tail*cos(t*.728-f*.539)+fin*.574*sin(t*.812-position.z*.61);
     transformed.z+=fin*.074*cos(t*.812);
     `)
   }
 })
 groupFish.name='Kohaku'
 return groupFish
}


// The two little fish hover over a matched pair of feather-shaped inlays.
// Everything here shares the loaded stone, brass, silk and light resources.
const koiPier=sg.map(side=>({x:side*3.614,z:-8,side}))
const shoal=(()=>{
 const carp=cloudCarp(),miniature=cloudCarp(true)
 const bearing=carp.getObjectByName("Bearing")
 const school=[],motes=new T.InstancedMesh(new T.OctahedronGeometry(1),lit(0xffffff),126)
 for(let i=0;i<126;i++)motes.setColorAt(i,col([0x83fffb,0xffcf63,0xff9442,0xffffbf][i%4]).multiplyScalar(1.48))
 motes.frustumCulled=false;motes.count=0;motes.layers.set(1);scene.add(motes)
 // Keep every scale in the eye. Use the existing small fish in the
 // surface, sharing the parent's scale, heading and fin animation.
 function glassFish(){
   const f=carp.clone()
   f.traverse(o=>o.layers.set(1))
   const shadow=miniature.clone()
   shadow.traverse(o=>o.layers.set(3))
   f.add(shadow)
   scene.add(f);return f
 }
 const sky=glassFish()
 const plume=group()
 for(let wharf of koiPier){
   const {x,z,side}=wharf
   let token=glassFish()
   token.scale.setScalar(.163)

   wharf.fish=token
   const c=side<0?0x65ebff:0xffae51
   const pool=new T.MeshBasicMaterial({color:c,map:haze,transparent:true,opacity:.573,blending:T.AdditiveBlending,depthWrite:false})
   let glass=mesh(scene,new T.PlaneGeometry(3.43,2.88),pool,x,.154,z)
   glass.rotation.x=-PI/2;glass.castShadow=false;glass.layers.set(1);wharf.water=glass
   for(let dir of sg){
     for(let j=0;j<3;j++){
       const points=[]
       for(let i=0;i<=12;i++){
         let f=i/12
         points.push(v(x+lerp(-1.28,1.28,f),.142+.003*j,z+dir*((.74-.145*j)*sin(PI*f)+.127*sin(PI*2*f))))
       }
       tube(plume,j===2?(side<0?hot:lantern):brass,points,j===0?.016:.011,24)
     }
     for(let j=0;j<7;j++){
       const a=j/6
       const bud=mesh(plume,new T.OctahedronGeometry(),j%2?gilt:brass,x+(a-.5)*1.674,.142,z+dir*(.91-.241*cos(TAU*a)))
       bud.scale.set(.078,.006,.136);bud.rotation.y=dir*(a-.5)*1.33
     }
   }
 }
 merge(plume)
 for(let o of plume.children){o.castShadow=false;o.layers.set(1)}
 for(let i=0;i<4;i++){let f=miniature.clone();f.visible=false;scene.add(f);school.push(f)}
 scene.remove(miniature)
 // A single, low brass compass indicates the proposed landing. It is
 // projected onto real ground and fades just before the impact.
 const trace=group()
 const tideLine=lit(0x9ffffe,1.42)
 for(let i=0;i<4;i++){
   let a=i*PI/2
   for(let j of sg){
     const peak=v(sin(a)*1.18,0,cos(a)*1.18)
     rod(trace,tideLine,peak,v(sin(a+j*.19)*1.54,0,cos(a+j*.19)*1.54),.036,.013,6)
   }
   const spike=mesh(trace,new T.OctahedronGeometry(),tideLine,.91*sin(a),.018,.91*cos(a))
   spike.rotation.y=a;spike.scale.set(.078,.017,.177)
 }
 merge(trace)
 for(let o of trace.children){o.castShadow=false;o.layers.set(1)}
 trace.visible=carp.visible=false
 return {carp,school,trace,sky,motes,tideLine,bearing,turns:new T.Object3D()}
})()

function tideFrame(t){
 splashCrown()
 const {carp,school,trace,sky,motes,turns,tideLine,bearing}=shoal,r=p.ride
 let particles=0
 const chip=(x,y,z,s,a)=>{
   turns.position.set(x,y,z);turns.rotation.set(.44*sin(3*a),a*2,.34*cos(3*a))
   turns.scale.set(s*.688,s*1.73,s*.688);turns.updateMatrix()
   motes.setMatrixAt(particles++,turns.matrix)
 }
 for(let q of koiPier){
   const u=t*1.514+q.side*.782,dist=distTo(q),lit=ss(.59,1.71,dist)
   let vis=lit*(p.ride?0:p.tideCD?(.23+.77*(1-ss(.21,1.31,p.tideCD))):1)
   for(let e of mobs)if(e.hp)vis*=.216+.784*ss(.646,2.52,distTo(e,q))
   q.fish.visible=vis>.026
   if(q.fish.visible){
     q.fish.position.set(q.x+.059*sin(u),.749+.085*sin(u*1.341),q.z+.108*cos(u*1.137))
     q.fish.scale.setScalar(.141*vis);q.fish.rotation.set(.193+.122*sin(u),q.side*1.192+.267*sin(u*.679),.087*cos(u))
   }
   q.water.material.opacity=(p.tideCD?.179:.414)+.08*cos(u)
   if(dist>29||vis<.121)continue
   for(let i=0;i<18;i++){
     let f=(i*.382966+t*.363)%1,a=3.331*i+f*2.744
     chip(q.x+cos(a)*.59,.18+f*1.49,q.z+.321*sin(a),.016*sin(f*PI)*vis,a)
   }
 }
 const lift=r?ss(.11,1.72,r.age):0
 // Long orbit high beyond the northern maple trees.
 const angle=(t+2.931)*.193
 sky.position.set(13.18*sin(angle),14.6+1.12*cos(angle*2.36),-14.9+6.78*cos(angle))
 sky.rotation.set(.108*cos(angle*2.36),-atan2(13.18*cos(angle),6.78*sin(angle)),.126*cos(angle*2.3),'YXZ')
 sky.scale.setScalar(.843*(1-lift));sky.visible=lift<.988
 carp.visible=!!r;trace.visible=false
 for(let f of school)f.visible=false
 if(r){
   let falling=!!r.drop,vault=falling?ss(.0,.44,r.drop.age):0
   let w=ss(.069,1.28,r.age)*(1-vault)
   const scale=1.18*w,course=r.heading,drift=r.roll
   const anchor=r.aim||r.drop?.dest
   bearing.rotation.y=anchor?-turn(course,aimTo(p,anchor)):0
   bearing.children[0].material.color.set(anchor?.target?0xffa53e:0x65feff).multiplyScalar(1.422)
   carp.visible=scale>.002
   const x=r.drop?r.drop.x:p.x,y=r.drop?r.drop.y:p.y,z=r.drop?r.drop.z:p.z
   carp.position.set(x+sin(course)*vault*6.28,y-1.171*scale+vault*.284,z-cos(course)*vault*6.28)
   carp.scale.setScalar(max(.001,scale));carp.rotation.set(.054*sin(t*1.837)-.089*lift+.296*vault,-course,drift,'YXZ')
   for(let i=0;i<school.length;i++){
     let side=i%2?1:-1,f=school[i],a=t*(1.042+.073*i)+i*2.63,far=i>1
     let emerge=ss(1.03+.13*i,2.38+.086*i,r.age)*(1-vault)
     if(emerge<.018)continue
     f.visible=true
     let dx=side*((far?7.46:4.832)+.583*cos(a)),dz=(far?8.23:5.72)+.904*sin(a)
     f.position.set(x+dx*cos(course)+dz*sin(course),y-1.24-.566*i+.648*sin(a*1.883)+vault*3.85,z+dx*sin(course)-dz*cos(course))
     // Swing clear of the north eaves at the outer edge of a bank.
     const eave=ss(3.21,8.48,abs(f.position.x))
     f.position.z+=max(0,-27.866-f.position.z)*eave
     f.rotation.set(.244*cos(a*1.834),-course+side*.151+.157*sin(a),.217*sin(a*2.06)-drift*.75,'YXZ')
     f.scale.setScalar(emerge*(far?.229:.311))
   }
   if(!falling&&r.aim){
     const spot=r.aim
     trace.position.set(spot.x,max(.064,spot.y+.081),spot.z)
     trace.visible=true;trace.rotation.y=t*.393;trace.scale.setScalar(1+.055*sin(t*3))
     tideLine.color.set(spot.target?0xffbe56:0x79ffff).multiplyScalar(1.702)
   }
   for(let j=0;j<78;j++){
     let f=(j*.618033989+t*(.57+.081*(j%3)))%1,a=j*2.401+t*.62
     let dx=(j%2?1:-1)*(2.21+.708*cos(a)+f*.857),dz=(.48-f)*12
     if(r.age<1.53||falling){
       dx=(2.72-.93*f)*cos(a);dz=(2.72-.93*f)*sin(a)
     }
     chip(p.x+dx*cos(course)+sin(course)*dz,p.y+.314+(r.age<1.53||falling?(.5-f)*7.42:1.482*sin(a)),p.z+dx*sin(course)-dz*cos(course),.031*sin(f*PI),a)
   }
 }
 motes.count=particles
 if(particles)motes.instanceMatrix.needsUpdate=true
}

// Preflight a set of open columns in the actual level. Never drop through a
// lintel, the canopy of a maple, a tower, a shrine or the lip of a rock.
// The second half of a dive is vertical, inside one certified column.
let tideColumns
function openSky(x,z){
 if(abs(x)>16.3||z>10.9||z< -32.4||z< -28.42&&abs(x)>5.27)return false
 if(overhead(x,z,1.173)<88)return false
 for(let b of walls){
   const r=b.r+(b.kind==='rock'?.996:b.kind==='lamp'?.863:1.021)
   if((x-b.x)**2+(z-b.z)**2<r*r)return false
 }
 for(let q of crownClearance){
   if((x-q.x)**2+(z-q.z)**2<q.r*q.r)return false
 }
 return true
}
function tideLandings(){
 if(!tideColumns){
   tideColumns=[]
   for(let j=-54;j<=18;j++)for(let i=-27;i<=27;i++){
     let x=i*.6,z=j*.6
     if(openSky(x,z))tideColumns.push({x,z,y:land(x,z)})
   }
 }
 return tideColumns
}
function nearPier(){
 if(p.ride||!p.ground||p.pull||p.dash||p.attack?.kind===17)return
 return koiPier.find(q=>distTo(q)<2.767&&abs(p.y-land(q.x,q.z))<.368&&straight(p.x,p.z,q.x,q.z,.058,p.y+.95))
}
const koiStart=Math.asin(-3.6/14.8)
function koiPoint(a,side){
 return {x:side*5.28*cos(a),z:-11.6-14.8*sin(a),y:16.5+1.3*sin(2*a+.94),
         heading:atan2(-side*.644*sin(a),cos(a))}
}
function callCarp(q){
 if(!q||p.ride||!p.ground)return
 if(p.tideCD>0&&!winTime){notice('Kohaku returns in '+Math.ceil(p.tideCD)+'s',.78);return}
 const start=koiPoint(koiStart,q.side)
 tideLandings()
 const r={age:0,a:koiStart,x:p.x,y:p.y,z:p.z,side:q.side,heading:start.heading,roll:0,
          speed:1,bank:0,delta:turn(p.yaw,start.heading),tilt:-.287-p.pitch,measure:0,wind:0}
 p.ride=r
 releaseStance()
 Object.assign(p,{pull:null,attack:null,queue:null,drawing:false,hold:false,wave:false,vx:0,vy:0,vz:0,ground:false,dash:0,slide:0,spring:0,grace:0,jumpBuffer:0,weight:0,parry:0,moving:0,guide:0,immune:.844})
 autoFocus=false;foe=null;gesture.length=0
 leafGust(1.218)
 for(let s of sg)ripple(q.x,.107-8+2.31*s,1.31)
 splinter(q.x,.218,q.z,0x94ecff,47,1.687)
 gust(441,2054,.31,1.61,.189,.286)
 for(let [i,h] of [220,329.63,493.88,659.26,987.77].entries())tone('sine',h*.976,h,.086,1.96,.144*i,.044)
 notice('Kohaku   ·   The cloud koi',1.72)
}
// Choose a narrow cone first. A clear landing offset to the near side of a
// swordsman is preferable to a point inside their armor or behind cover.
function fromSky(drop=false){
 const sx=sin(p.yaw),sz=-cos(p.yaw),ideal=sat((p.y+.6)/Math.tan(max(.104,-p.pitch)),3.9,10.48)
 const u=drop?p.x:p.x+sx*ideal,v=drop?p.z:p.z+sz*ideal
 let closest,minimum=Infinity,score=Infinity,enemy
 if(!drop){
   for(let e of mobs){
     if(!e.hp)continue
     const d=distTo(e),aim=abs(angleTo(e))
     if(d>11.88||aim>.847&&d>2.047)continue
     const rating=aim*.946+.027*abs(d-ideal)+.025*d
     if(rating<score){score=rating;enemy=e}
   }
 }
 let direct=null,best=Infinity
 for(let entry of tideLandings()){
   const x=entry.x,z=entry.z
   if((x-p.x)**2+(z-p.z)**2>141)continue
   const gap=(x-u)**2+(z-v)**2
   if(gap<minimum){closest=entry;minimum=gap}
   if(!enemy)continue
   const dx=enemy.x-x,dz=enemy.z-z,ds=dx*dx+dz*dz
   if(ds>13.82||ds<1.53)continue
   const cost=(dx-sx*1.961)**2+(dz-sz*1.961)**2
   if(cost>=best||!straight(x,z,enemy.x,enemy.z,.044,min(entry.y,enemy.y)+1.045))continue
   direct=entry;best=cost
 }
 return direct?{...direct,target:enemy}:closest
}
function leaveCarp(strike){
 const r=p.ride
 if(!r||r.drop||r.age<1.964)return
 const dest=fromSky(!strike)
 if(!dest)return
 r.drop={x:p.x,y:p.y,z:p.z,dest,age:0,length:1.036+distTo(dest)*.0223,strike,tilt:p.pitch}
 r.aim=null
 p.hold=p.drawing=false;gesture.length=0
 if(strike){
   notice('Starfall',.62)
   tone('sine',794,179,.16,1.2)
 }
 gust(2048,423,.312,1.036,0,.181)
}
function finishCarp(f){
 const {dest,strike}=f
 p.ride=null;camBase=dest.y
 Object.assign(p,{x:dest.x,z:dest.z,y:dest.y,ground:true,vx:0,vy:0,vz:0,run:0,weight:0,jumps:0,grace:.086,
    dip:strike?.684:.344,immune:.41,bounced:false,stepAt:1,slideLatch:true,comboT:0,jumpBuffer:0,tideCD:winTime?0:strike?17:5})
 if(dest.y<.03){ripple(p.x,p.z,2.38);gust(1167,327,.416,.61,.112,.096)}
 if(strike){
   p.starAt=sim;p.starX=p.x;p.starY=p.y;p.starZ=p.z
   resolveStrike({kind:15,index:0,damage:106,range:4.418,cone:PI})
   waveBurst(p.x,p.y+.174,p.z,3.54,0x93faff)
   splinter(p.x,p.y+.168,p.z,0xffcf6c,64,1.734)
   drum(57,.75);drum(123,.414,.129)
   tone('sine',277,138,.166,.81,.024)
   shake=max(shake,.182);flicker=.089
 }else{
   p.attack=null
   splinter(p.x,p.y+.051,p.z,0x9feafa,11,.66)
   drum(141,.22)
 }
}
function flyCarp(dt){
 const r=p.ride
 const before=r.age
 r.age+=dt
 p.swayX*=exp(-11*dt);p.swayY*=exp(-11*dt);p.dip*=exp(-12*dt)
 p.guard=damp(p.guard,0,22,dt);p.duck=damp(p.duck,0,17,dt)
 p.slidePose=damp(p.slidePose,0,24,dt);p.dashPulse=damp(p.dashPulse,0,29,dt)
 p.immune=.246
 if(r.drop){
   const f=r.drop,h=f.dest
   f.age+=dt
   const stage=sat(f.age/f.length),move=ss(.0,.54,stage),down=ss(.38,1.047,stage)
   p.x=lerp(f.x,h.x,move);p.z=lerp(f.z,h.z,move)
   p.y=lerp(f.y,h.y,down)+.86*sin(PI*stage)
   let steep=lerp(f.tilt,-.894,ss(.012,.417,stage))
   p.pitch=lerp(steep,-.116,ss(.648,1.029,stage))
   if(f.strike&&h.target&&h.target.hp){
     const left=turn(p.yaw,aimTo(h,h.target))
     const offset=sat(left,-1.114,1.114)*ss(.156,.413,stage)*(1-ss(.852,1.,stage))
     p.yaw+=offset*(1-exp(-4.785*dt))
   }
   p.weight=-sin(PI*ss(.247,1.21,stage))
   p.run=damp(p.run,.104,6,dt)
   if(f.strike){
     // The strike is resolved on contact with ground. The wrist still needs a timed pass through the cut.
     if(!p.attack)p.attack={kind:15,name:'Starfall',age:0,duration:.694,times:[.611],damage:106,range:4.42,cone:PI,index:0,dir:1}
     p.attack.duration=.694;p.attack.age=.694*stage*.611
     if(!f.sound&&stage>.728){f.sound=true;swish({id:0},{type:15,strong:true})}
   }
   if(stage>=1)finishCarp(f)
   return
 }
 const push=(+keys.has('KeyW'))-(+keys.has('KeyS'))+p.padY
 const mag=ss(.831,2.316,r.age)
 r.speed=damp(r.speed,sat(1+.561*push,.396,1.615),3.676,dt)
 r.a+=.364*mag*r.speed*dt
 const spot=koiPoint(r.a,r.side)
 const bank=(+keys.has('KeyD'))-(+keys.has('KeyA'))+p.padX
 r.bank=damp(r.bank,mag*sat(bank,-1,1)*2.831,2.964,dt)
 spot.x+=r.bank*cos(spot.heading);spot.z+=r.bank*sin(spot.heading)
 const delta=turn(r.heading,spot.heading)
 r.heading=spot.heading
 r.roll=damp(r.roll,delta/dt*.229-.043*r.bank,4.2,dt)
 const ease=ss(.531,2.219,r.age)
 // The launch passes between the two low-reaching maple crowns.
 const clear=ss(1.42,2.447,r.age)
 p.x=lerp(lerp(r.x,r.side*2.589,ss(.0,.72,r.age)),spot.x,clear)
 p.z=lerp(lerp(r.z,-8,ss(.0,.72,r.age)),spot.z,clear)
 p.y=lerp(r.y,spot.y,ease)+.126*sin(sim*1.71)*ease
 p.yaw+=delta+(ss(.011,1.837,r.age)-ss(.011,1.837,before))*r.delta
 p.pitch=sat(p.pitch+(ss(.0,1.611,r.age)-ss(.0,1.611,before))*r.tilt,-1.34,1.34)
 p.run=damp(p.run,.185*r.speed,4,dt);p.moving=0;p.weight=sin(PI*ease)*.734
 p.lateral=damp(p.lateral,r.roll,5.83,dt)
 if(r.age>=1.964){
   if(sim>=r.measure){r.aim=fromSky();r.measure=sim+.083}
   r.wind-=dt
   if(r.wind<=0){
     r.wind=1.914
     gust(311+82*r.speed,519,.105*r.speed,2.713,.25*sin(r.a),.647)
   }
 }
}


// The compass mounted on the brow is an actual bearing indicator. When a
// rival is in reach its point runs gold and follows the proposed landing.
function carpCompass(parent,giltEdge,obsidian,metal,azure){
 const y=1.307,z=-1.426
 const casing=group(parent,0,y,z)
 rod(casing,obsidian,v(0,-.099,0),v(0,.026,0),.288,.265,40)
 rod(casing,metal,v(0,-.029,0),v(0,-.008,0),.284,.284,40)
 for(let r of [.251,.189,.151]) ring(casing,giltEdge,0,.027,0,r,.005).rotation.x=PI*.5
 for(let i=0;i<32;i++){
   let a=i*TAU/32
   const enamel=mesh(casing,new T.OctahedronGeometry(),i%4?giltEdge:azure)
   enamel.position.set(.224*sin(a),.028,.224*cos(a))
   enamel.scale.set(i%4?.005:.012,.004,i%4?.011:.031)
   enamel.rotation.y=a
   if(i%4===0){
     let leaf=mesh(casing,new T.OctahedronGeometry(),metal)
     leaf.position.set(.101*sin(a),.028,.101*cos(a));leaf.rotation.y=a;leaf.scale.set(.026,.006,.062)
   }
 }
 merge(casing)
 let arrow=group(casing)
 arrow.name='Bearing'
 const gem=lit(0x71fdff,2)
 let point=mesh(arrow,new T.OctahedronGeometry(),gem,0,.048,-.124)
 point.scale.set(.031,.01,.111)
 let tail=mesh(arrow,new T.OctahedronGeometry(),giltEdge,0,.048,.095)
 tail.scale.set(.018,.012,.075)
 ball(arrow,giltEdge,0,.048,0,.054,.024,.054)
 ball(arrow,gem,0,.068,0,.038,.019,.038)
 for(let side of sg){
   // The silk bridle follows the body and disappears under the rider.
   let spline=[v(.267*side,1.18,z),v(.699*side,1.128,-.932),v(.873*side,1.151,-.527),v(1.05*side,1.318,-.116),v(1.123*side,1.483,.231)]
   tube(parent,metal,spline,.033,17)
   let later=spline.map(q=>q.clone().add(v(0,.02,0)))
   tube(parent,giltEdge,later,.016,17)
   for(let j=0;j<5;j++){
     let a=.39+j*.187
     let clasp=skinClasp(a,side)
     ball(parent,giltEdge,...clasp,.042,.049,.043)
   }
 }
 function skinClasp(a,side){return [1.124*side*sin(a),1.171*cos(a)+.082,-1.426]}
}

// A rising crown of curled blades. Their transparent tips follow the front
// of the splash while the centre of the screen stays open for the counter.
function starfallSpray(){
 const root=group(),parts=[]
 function lance(n,fire){
   let pos=[],uv=[],ix=[]
   for(let j=0;j<=15;j++){
     let a=j/15
     for(let s of sg){
       let u=a*(fire?.65:1.04)+.125*s*pow(sin(PI*a),.71)
       pos.push(u,sin(a*1.41),a*a*.29+.08*s*sin(a*PI))
       uv.push(.5+.5*s,a)
     }
     if(j){let i=j*2;ix.push(i-2,i-1,i,i,i-1,i+1)}
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix)
   const m=new T.ShaderMaterial({
     uniforms:{strength:{value:0},tint:{value:col(fire?0xff8338:0x42caff)}},
     vertexShader:`varying vec2 V;
       void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
     fragmentShader:`varying vec2 V;uniform float strength;uniform vec3 tint;
       void main(){
         float lip=1.-smoothstep(.0,.181,V.x);
         float a=sin(3.14159265*V.y);
         vec3 radiance=mix(tint,vec3(1.,.959,.806),lip)*1.78;
         gl_FragColor=vec4(radiance,strength*(.78*lip+.63*a*(1.-V.x)));
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`,
     side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending
   })
   let o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.layers.set(1);root.add(o)
   parts.push({o,fire,m})
 }
 lance(17,false);lance(13,true)
 root.visible=false
 const stamp=new T.Object3D()
 return ()=>{
    const a=sim-p.starAt
    root.visible=a>=0&&a<.794
    if(!root.visible)return
    root.position.set(p.starX,max(.038,p.starY+.09),p.starZ)
    for(let {o,m,fire} of parts){
      let t=ss(fire?.026:.0,fire?.793:.594,a)
      m.uniforms.strength.value=ss(0,.084,a)*(1-ss(.291,.978,t))
      for(let j=0;j<o.count;j++){
        let angle=j*TAU/o.count+(fire?.513:-.44)*(1-t)
        let h=(fire?1.77:1.23)*(.951+.357*sin(j*132.71))*sin(PI*t)**.537
        let r=(fire?1.31:1.011)+t*(fire?2.301:3.202)+.183*cos(j*47)
        stamp.position.set(r*sin(angle),.126*t,r*cos(angle))
        stamp.rotation.set(.161+t*.273,angle,(fire?-.179:.22)*t,'YXZ')
        stamp.scale.set(.621+.421*t,max(.001,h),1.043)
        stamp.updateMatrix();o.setMatrixAt(j,stamp.matrix)
      }
      o.instanceMatrix.needsUpdate=true
    }
 }
}
const splashCrown=starfallSpray()

