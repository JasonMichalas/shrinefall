// Petal Vault. A maple in binding cords is a springboard. The arc of the
// boot, rising petals and a warm helix on the blade all follow game time.
function seedPetals(parent,n){
 const dye=new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:true})
 const spray=new T.InstancedMesh(mapleGeo,dye,n)
 spray.frustumCulled=false;spray.visible=false;spray.castShadow=spray.receiveShadow=false
 spray.instanceMatrix.setUsage(T.DynamicDrawUsage)
 for(let i=0;i<n;i++)spray.setColorAt(i,col(0xff7722))
 parent.add(spray)
 return spray
}
function goldStream(parent,n){
 const pts=new T.BufferAttribute(new Float32Array((n+1)*6),3).setUsage(T.DynamicDrawUsage)
 const g=new T.BufferGeometry(),indices=[]
 for(let i=0;i<n;i++)indices.push(2*i,2*i+1,2*i+2,2*i+2,2*i+1,2*i+3)
 g.setIndex(indices);g.setAttribute('position',pts)
 const m=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.71,color:0xff9f22,depthWrite:false,blending:T.AdditiveBlending})
 const o=mesh(parent,g,m)
 o.visible=o.frustumCulled=o.castShadow=o.receiveShadow=false
 o.renderOrder=12
 return {o,n,pts}
}
const mapleArt={
 at:-9,gone:-9,blossom:false,launched:v(),burst:v(),origin:v(),distance:[],
 flight:seedPetals(scene,84),steel:seedPetals(view,17),fall:seedPetals(scene,191),
 threads:[goldStream(view,42),goldStream(view,42)],
 waves:[goldStream(scene,110),goldStream(scene,110),goldStream(scene,110)]
}
function colorPetals(white){
 const palette=white?[0xffe6d3,0xff796d,0xffbdd5,0xffdf8a,0xffc7bc]:[0xff520c,0xdc1a08,0xff9827,0xe9310e,0xffda73]
 for(let batch of [mapleArt.flight,mapleArt.steel,mapleArt.fall]){
    for(let i=0;i<batch.count;i++){
       const dye=col(palette[i%palette.length]).multiplyScalar(i%7===1?2.135:.83+.396*sin(4.21*i))
       batch.setColorAt(i,dye)
    }
    batch.instanceColor.needsUpdate=true
 }
 for(let [i,band] of [...mapleArt.threads,...mapleArt.waves].entries()){
   band.o.material.color.set(i%2?0xffbe53:white?0xff8eaf:0xff4b12)
 }
}
function canVault(){
 if(p.ride||p.bounced||p.pull||p.drawing||p.hold||p.snare||p.endurance<13||p.wave||p.attack?.kind===17||p.groveCD)return false
 return true
}
function mapleEdge(){
 if(!p.ground||!canVault())return null
 for(const b of treeShrines){
   const d=distTo(b)
   if(d<b.r+1.123&&p.y<land(b.x,b.z)+1.4)return b
 }
 return null
}
function beginPetals(trunk,w){
 const fx=mapleArt
 fx.at=sim;fx.gone=-10;fx.blossom=trunk.x< -10
 fx.origin.set(p.x-w.x*.361,p.y+.131,p.z-w.z*.361)
 fx.launched.set(w.x,0,w.z)
 colorPetals(fx.blossom)
 p.ground=false;p.grace=0;p.jumps=1;p.vy=7.962;p.petals=true;p.groveCD=4.75
 p.immune=max(p.immune,.248)
 gust(637,4361,.284,.461,p.springSide*.42)
 tone('sine',371,988,.066,.318,0,.027)
 tone('triangle',593,1318,.043,.436,.089,.061)
 tone('sine',1318,1567,.041,.309,.259,.041)
 notice('Petal vault',.442)
}
function fallOfPetals(){
 const fx=mapleArt
 fx.gone=sim;fx.burst.set(p.x,max(.014,p.y+.06),p.z)
 const r=4.662
 // Sample collision only at the instant of impact. Clamp the painted
 // crescent to posts and boulders. Damage uses the actual combat trace.
 for(let i=0;i<110;i++){
   const a=i/110*TAU,x=sin(a),z=cos(a)
   let reach=r
   for(const b of walls){
     if(b.top<fx.burst.y+.21)continue
     const dx=b.x-p.x,dz=b.z-p.z,along=dx*x+dz*z
     if(along<=0||along>reach+b.r)continue
     const cross=dx*z-dz*x,delta=b.r*b.r-cross*cross
     if(delta>=0)reach=min(reach,max(.062,along-sqrt(delta)))
   }
   fx.distance[i]=reach
 }
 if(p.y<0)ripple(p.x,p.z,1.81)
 leafGust(1.44)
 drum(59,.599);gust(1161,121,.373,.459,.199)
 tone('sine',1175,415,.058,.347,.019)
 tone('triangle',164,49,.105,.484,.038)
 resolveStrike({kind:15,index:0,damage:101,range:r,cone:PI,bloom:true})
}
const stemPose=new T.Object3D()
function leafPose(batch,j,x,y,z,w,theta,a,roll){
 stemPose.position.set(x,y,z)
 stemPose.scale.setScalar(w)
 stemPose.rotation.set(theta,a,roll)
 stemPose.updateMatrix()
 batch.setMatrixAt(j,stemPose.matrix)
}
function petalBlade(t,age){
 const {threads,steel}=mapleArt
 const d=tipRay.clone().sub(guardRay),toward=d.clone().normalize()
 const side=toward.clone().cross(v(0,0,1))
 if(side.lengthSq()<.0001)side.set(1,0,0)
 side.normalize()
 const up=toward.clone().cross(side)
 const intensity=ss(0,.153,age)*(1-.59*p.guard)
 const phase=age*9.671
 function point(u,r,a){
   const k=sin(PI*u)
   const q=guardRay.clone().addScaledVector(d,u)
   q.y+=.037*k
   q.addScaledVector(side,r*cos(a))
   q.addScaledVector(up,r*sin(a))
   return q
 }
 for(let i=0;i<threads.length;i++){
   const band=threads[i]
   band.o.visible=true;band.o.material.opacity=.718*intensity
   for(let j=0;j<=band.n;j++){
      const u=j/band.n,angle=12.4*u-phase+i*PI
      const w=.064*intensity*sin(PI*u)
      for(let f of [0,1]){
        const q=point(u,.006+w*(f?1.073:.987),angle+.168*f)
        band.pts.setXYZ(2*j+f,q.x,q.y,q.z)
      }
   }
   band.pts.needsUpdate=true
 }
 for(let j=0;j<steel.count;j++){
   const u=(j*.61803399+t*.593)%1,a=phase+u*7.75+j*1.72,k=sin(u*PI)
   const q=point(u,.052+.054*k,a)
   leafPose(steel,j,q.x,q.y,q.z,.049*k*intensity,a*.927,a*.682,phase+j)
 }
 steel.instanceMatrix.needsUpdate=true
}
function paintPetals(t){
 const fx=mapleArt,age=t-fx.at,after=t-fx.gone
 fx.steel.visible=!!(p.petals&&!p.ride)
 if(fx.steel.visible)petalBlade(t,age)
 else for(const q of fx.threads)q.o.visible=false
 fx.flight.visible=age>=0&&age<1.014
 if(fx.flight.visible){
   for(let j=0;j<fx.flight.count;j++){
     const a=j*2.399+age*(2.95+.42*cos(j)),k=sat(age*(1+.35*sin(j)**2))
     const r=.137+(1.33+.882*sin(3.43*j))*k
     const q=fx.origin
     leafPose(fx.flight,j,q.x+r*sin(a)+k*fx.launched.x*1.17,
       q.y+k*(3.74+1.811*cos(11.624*j))-k*k*3.097,q.z+r*cos(a)+k*fx.launched.z*1.17,
       (.084+.043*sin(j))*sin(PI*sqrt(k)),a*2.173,age*9.133+j,a)
   }
   fx.flight.instanceMatrix.needsUpdate=true
 }
 fx.fall.visible=after>=0&&after<1.139
 for(const band of fx.waves)band.o.visible=fx.fall.visible&&after<.649
 if(!fx.fall.visible)return
 const q=fx.burst
 for(let j=0;j<fx.fall.count;j++){
   const level=sin(j*3.16221),v=sat(after*(.88+.264*cos(j*2.73)**2))
   const a=j*2.399+sin(v*PI)*.74,r=fx.distance[floor((a%TAU)*110/TAU)]*(.89+.152*level)*(1-(1-v)**3)
   const y=q.y+.02+v*(5.32+2.626*cos(1.273*j))*(1-v)
   leafPose(fx.fall,j,q.x+r*sin(a),y,q.z+r*cos(a),(.114+.056*level)*sin(PI*sqrt(v)),j+v*9.5,2*a+v*5.31,a)
 }
 fx.fall.instanceMatrix.needsUpdate=true
 if(after>.649)return
 for(let [j,band] of fx.waves.entries()){
   const u=sat((after-.036*j)*2.28)
   const weight=sin(PI*u)
   band.o.material.opacity=weight*(.651-j*.093)
   for(let n=0;n<=band.n;n++){
     const a=TAU*n/band.n,t=sin(a*8-u*5+j*.7)
     const r=fx.distance[n%110]*(.97-.087*j+.02*t)*(1-(1-u)**3)
     const y=q.y+.05+(.316+j*.313+t*.141)*weight
     for(let i of [0,1]){
       const h=i*weight*(.094+.061*t)
       band.pts.setXYZ(2*n+i,q.x+(r+h)*sin(a),y+h,q.z+(r+h)*cos(a))
     }
   }
   band.pts.needsUpdate=true
 }
}
