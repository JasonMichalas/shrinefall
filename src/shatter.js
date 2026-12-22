function blockSound17(delay,dx,index){const f=380+(index*553)%1150;gust(1944,488,.115,.096,sat(dx*.304,-.71,.71),.003,delay,1.34);tone("sine",f*1.03,f,.048,.119,delay,.002);tone("sine",f*1.3,f*1.26,.019,.083,delay+.226,.002)}

// Lacquer fragments in world coordinates. Seeded separately, so a change to the
// number of pieces cannot affect a rival's attack, damage or navigation.
const shatter17=(()=>{
 const geometry=new RoundedBoxGeometry(1,1,1,1,.065)
 const tile=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.37,metalness:.37}),220)
 const drop=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:haze,color:0x130b21,transparent:true,opacity:.91,depthWrite:false}),220)
 const band=new T.InstancedMesh(new RoundedBoxGeometry(1.015,.095,1.015,1,.034),new T.MeshStandardMaterial({color:0xffc25a,emissive:0x5c3007,metalness:.54,roughness:.24}),220)
 for(const o of [tile,drop,band]){o.frustumCulled=false;o.count=0;scene.add(o)}
 tile.setColorAt(0,col(0xeeeef1))
 const marker=new T.Object3D(),q=new T.Quaternion(),a=new T.Quaternion(),b=new T.Quaternion(),yaxis=v(0,1,0),rollAxis=v()
 let bits=[],n=116
 function rnd(){n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}
 function emit(e){
   const t=(window.filmClock??sim),lead=aimTo(p,e)
   const pigment=[0xe13621,0x6a58c3,0xe14279,0x086664][e.j]??0xbf2d14
   const world=e.role==='champion',pow=world?1.13:1
   const pieces=world?91:65
   for(let i=0;i<pieces;i++){
     let h=(i+rnd())/pieces
     let s=(.102+.103*rnd())*pow
     const angle=i*2.399963+rnd()*.56,d=rnd()*.33*(h>.46&&h<.81?1.27:.88)
     let x=e.x+cos(angle)*d,z=e.z+sin(angle)*d
     const y=e.y+.24+h*1.72*pow+.12*e.air
     let v0=(.42+rnd()*1.97)*pow
     const dx=cos(angle)*v0+.41*sin(lead),dz=sin(angle)*v0-.41*cos(lead)
     const delay=.247+.144*(1-h)+rnd()*.059,vy=1.09+1.69*rnd()
     const mark=rnd(),c=mark<.17?0xffcb70:mark<.26?0xffefe0:mark<.65?pigment:mark<.82?0x301b31:0x18263b
     let start=t+delay,d0=.06,gravity=10.6
     const surface=(x,z)=>max(.056,land(x,z))
     let floor0=e.y
     for(let j=0;j<3;j++){
       d0=(vy+sqrt(max(.15,vy*vy+2*gravity*(y-floor0-.5*s))))/gravity
       floor0=surface(x+dx*d0,z+dz*d0)
     }
     let v1=(gravity*d0-vy)*(.226+.191*rnd()),d1=2*v1/gravity,d2=.364*d1
     bits.push({x,y,z,dx,dz,vy,s,gravity,v1,d0,d1,d2,start,c,stripe:i%4===0,spin:(rnd()-.5)*16,axis:v(rnd()-.5,rnd()-.5,rnd()-.5).normalize(),yaw:rnd()*TAU,life:world?4.7:3.34+rnd()*.79})
     if(i%6===0&&typeof blockSound17==='function')blockSound17(delay+d0,dx,i)
   }
   console.log('BREAK',e.f.name,Math.round(t*60),pieces)
 }
 function render(){
   const t=(window.filmClock??sim)
   bits=bits.filter(f=>f.start+f.life>t)
   let k=0,j=0
   for(const f of bits){
     const u=t-f.start
     if(u<0||k>=220)continue
     const {d0,d1,d2,gravity:g}=f,w=max(0,u-d0),r=max(0,w-d1)
     const off=min(u,d0)+.46*min(d1,w)+.23*min(d2,r)
     let x=f.x+f.dx*off,z=f.z+f.dz*off
     let floor=max(.056,land(x,z))
     const h=u<d0?max(0,f.y+u*(f.vy-.5*g*u)-floor-.5*f.s):w<d1?w*(f.v1-.5*g*w):r<d2?r*(.364*f.v1-.5*g*r):0
     let s=f.s*ss(0,.087,u)*(1-ss(f.life-.54,f.life,u))
     a.setFromAxisAngle(f.axis,.4+f.spin*(min(u,d0)+.36*w))
     b.setFromAxisAngle(yaxis,f.yaw)
     q.copy(a).slerp(b,ss(d0-.026,d0+.161,u))
     rollAxis.set(-f.dz,0,f.dx).normalize()
     q.premultiply(a.setFromAxisAngle(rollAxis,3.8*h*ss(d0,d0+.03,u)))
     marker.position.set(x,floor+s*.507+h,z)
     marker.scale.setScalar(s)
     marker.quaternion.copy(q);marker.updateMatrix()
     tile.setMatrixAt(k,marker.matrix);tile.setColorAt(k,col(f.c))
     if(f.stripe)band.setMatrixAt(j++,marker.matrix)
     marker.rotation.set(-PI*.5,0,0);marker.position.y=floor+.006
     marker.scale.setScalar(s*3.1*(1-ss(.13,1.27,h)))
     marker.updateMatrix();drop.setMatrixAt(k++,marker.matrix)
   }
   tile.count=drop.count=k;band.count=j
   for(const o of [tile,drop,band]){o.visible=!!o.count||!window.ready;o.instanceMatrix.needsUpdate=true}
   tile.instanceColor.needsUpdate=true
 }
 return {emit,render,clear:()=>{bits=[]}}
})()

