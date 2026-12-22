// The Glass Sea. All walkable edges, projectile traces and AI use the same height and obstruction data.
const walls=[],floats=[],artifacts=[],perches=[],gardenCenter=-12,markerLamps=[], bellPillars=[];
function land(x,z) {
  if(z<=-30) return .22+2.64*sat((-z-30)/8)
  if(z< -26||z>=1.8)return .22
  if(abs(x)>=9.7)return .22
  if(abs(z+8)<2.06||abs(z+21.5)<1.76)return .122
  if(abs(x)<1.51&&z< -10)return .125
  return -.096
}

// Architectural clearance at head height. Model overhead pieces separately
// from the walkable map, so both feet and an elevated first-person eye fit.
const lintels=[]
function canopy(x,z,width,depth,base,radial=false){
 lintels.push({x,z,width,depth,base,radial})
}
function overhead(x,z,r=.205){
 let y=99
 for(let b of lintels){
   const dx=abs(x-b.x),dz=abs(z-b.z)
   if(dx>b.width+r||dz>b.depth+r)continue
   if(b.radial&&dx*dx+dz*dz>(b.width+r)**2)continue
   y=min(y,b.base)
 }
 return y
}
function roofClearance(x,z){
 return overhead(x,z)-1.91
}
// Use a horizontal capsule test when approaching the side of a beam in midair.
function playerContact(x,z,X,Z,height){
 if(height<=roofClearance(X,Z)+.012)return {x:X,z:Z}
 let Xok=height<=roofClearance(X,z)+.012,Zok=height<=roofClearance(x,Z)+.012
 if(Xok&&(!Zok||abs(X-x)>=abs(Z-z)))return {x:X,z}
 if(Zok)return {x,z:Z}
 return {x,z}
}
const vaultSteps=[]
function walkingHeight(x,z,feet){
 let h=land(x,z)
 for(let b of vaultSteps){
   if(feet<b.top+.017||abs(x-b.x)>b.r+.363||abs(z-b.z)>b.r+.363)continue
   if((x-b.x)**2+(z-b.z)**2<(b.r+.363)**2)h=max(h,b.top+.024)
 }
 return h
}

function barrier(x,z,r,h=50,kind='solid'){
 const b={x,z,r,top:land(x,z)+h,kind}
 if(kind==='lamp'||kind==='rock')vaultSteps.push(b)
 walls.push(b)
}
function keep(x,z,r,bottom=0){
  let limit=29.1-r
  // Open areas resolve in one pass. Spend extra iterations only at a pinch
  // between two cylinders, such as a lantern tucked against a gate post.
  for(let n=0;n<18;n++){
    let corrected=false
    x=sat(x,-limit,limit)
    // The tablet lamps stand proud of the timber at the back of the hall.
    const back=-47.81+.346*(1-ss(5.84,6.53,abs(x)))
    z=sat(z,back+r,20.1-r)
    for(let b of walls){
      if(b.top<bottom-.018)continue
      let dx=x-b.x,dz=z-b.z,m=r+b.r
      if(abs(dx)>=m||abs(dz)>=m)continue
      let l=dx*dx+dz*dz
      if(l>=m*m-.0000007)continue
      corrected=true
      if(l<1e-8){x+=m;continue}
      const q=m/sqrt(l)-1;x+=dx*q;z+=dz*q
    }
    if(!corrected)break
  }
  return {x,z}
}
function straight(x,z,X,Z,margin=.07,base=1.09){
  let dx=X-x,dz=Z-z,l=dx*dx+dz*dz||1
  for(let b of walls){
    if(b.top<base)continue
    let u=sat(((b.x-x)*dx+(b.z-z)*dz)/l)
    if((x+u*dx-b.x)**2+(z+u*dz-b.z)**2 < (b.r+margin)**2)return false
  }
  return true
}
// The ridges follow each limb rather than projecting a rock map across
// the branches. Warp several tileable fields to fork the deep fissures.
function mapleBark(){
 let seed=1209
 const grid=Float32Array.from({length:65536},()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296))
 function cellNoise(x,y,m,n){
  x*=m;y*=n
  const i=floor(x),j=floor(y),u=x-i,w=y-j,ix=i&(m-1),jx=(i+1)&(m-1),a=(j&(n-1))<<8,b=((j+1)&(n-1))<<8
  const k=u*u*(3-2*u)
  return lerp(lerp(grid[a+ix],grid[a+jx],k),lerp(grid[b+ix],grid[b+jx],k),w*w*(3-2*w))
 }
 const w=512,h=1024,rgba=new Uint8ClampedArray(w*h*4),relief=new Uint8ClampedArray(w*h*4)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=i/w,y=j/h,p=4*(i+w*j)
   const big=cellNoise(x,y,8,4),drift=cellNoise(x,y,16,8),knob=cellNoise(x,y,64,32)
   const u=x+.048*(big-.5)+.0117*(drift-.5)+.0054*(knob-.5)+.0031*(cellNoise(x,y,128,64)-.5)
   const a=cellNoise(u,y,32,8),b=cellNoise(u,y,64,16),c=cellNoise(u,y,128,64),d=cellNoise(u,y,256,128)
   const split=1-ss(.011,.121,abs(a+.293*(b-.5)+.118*(c-.5)-.54))
   const crack=1-ss(.006,.091,abs(b+.201*(c-.5)-.41))
   const rime=ss(.631,.857,knob*.42+cellNoise(x,y,16,32)*.37+d*.21)
   const speck=grid[((i*977+j*301)&65535)]
   const cut=130+57*(a-.5)+47*(b-.5)+42*(c-.5)+36*(d-.5)+34*(speck-.5)-split*70-crack*37+18*drift
   const warm=86+41*(big-.5)+.677*(cut-130)
   rgba[p]=cut+22*(big-.5)+rime*19
   rgba[p+1]=warm+.046*cut+rime*44
   rgba[p+2]=warm*.66+knob*16+rime*35
   rgba[p+3]=255
   relief[p]=relief[p+1]=relief[p+2]=122+62*(a-.5)+28*(b-.5)+28*(c-.5)+19*(d-.5)-split*55-crack*29+18*rime
   relief[p+3]=255
 }
 function mapleMap(pixels,srgb){
   const t=new T.DataTexture(new Uint8Array(pixels.buffer),w,h)
   if(srgb)t.colorSpace=T.SRGBColorSpace
   t.anisotropy=4;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
   t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.needsUpdate=true
   return t
 }
 const bark=mat(0xc3b9b8,.891,.012,{map:mapleMap(rgba,true),bumpMap:mapleMap(relief,false),bumpScale:.032})
 bark.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     vec3 seam=texture2D(map,vMapUv*vec2(4.,2.74)).rgb;
     float trace=texture2D(map,vMapUv.yx*vec2(12.,17.)).r;
     diffuseColor.rgb*=clamp(.646+1.141*seam.r+.503*trace,.684,1.34);
   `)
 }
 return bark
}
// Transport one ring of vertices along the axis. Joined faces continue
// through the bends so the trunk has no black caps between the knots.
function mapleLimb(parent,path,radii,levels,sides,key){
 const spline=new T.CatmullRomCurve3(path),{normals,binormals}=spline.computeFrenetFrames(levels,false)
 const pts=spline.getSpacedPoints(levels),pos=[],index=[],uv=[],s=sides+1
 const len=spline.getLength(),mid=v(),base=key*.364413,scale=lerp(2.78,1.67,sat(radii[0]*2))
 for(let i=0;i<=levels;i++){
   const u=i/levels,q=u*(radii.length-1),z=min(floor(q),radii.length-2)
   let r=lerp(radii[z],radii[z+1],q-z)
   for(let j=0;j<=sides;j++){
     let a=TAU*j/sides
     const g=1+.101*sin(a*5+key+u*2.7)+.042*sin(7*a-u*5+key)+.032*sin(3*a+u*15.3)
     a+=.093*sin(u*3.1+key)+.097*u
     mid.copy(pts[i]).addScaledVector(normals[i],r*g*cos(a)).addScaledVector(binormals[i],r*g*sin(a))
     pos.push(mid.x,mid.y,mid.z)
     uv.push(base+j/sides*(radii[0]>.4?2:1),base+u*len/scale)
     if(i&&j){const k=i*s+j;index.push(k-s-1,k-s,k,k-s-1,k,k-1)}
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(index);geo.computeVertexNormals()
 let n=geo.attributes.normal,aux=v()
 for(let i=0;i<=levels;i++){
   const first=i*s,last=first+sides
   mid.fromBufferAttribute(n,first).add(aux.fromBufferAttribute(n,last)).normalize()
   n.setXYZ(first,mid.x,mid.y,mid.z);n.setXYZ(last,mid.x,mid.y,mid.z)
 }
 mesh(parent,geo,barkMat)
}

const inst=[],D=new T.Object3D(),unitStone=new T.BoxGeometry(),chip=new T.IcosahedronGeometry(1,0),barkMat=mapleBark(),wetTimber=mat(0x702519,.49,.21),creme=mat(0xc09261,.67,.23);
function scatter(geo,m,shadow=true,parent=scene){
 const data=[];inst.push(()=>{if(!data.length)return
 // Leave distant rock and branch clusters to frustum culling.
 const batches=new Map()
 for(const entry of data){
   const el=entry[0].elements
   let id=data.length>900?floor(el[12]/13)+32*floor(el[14]/13):0
   if(!batches.has(id))batches.set(id,[])
   batches.get(id).push(entry)
 }
 for(const nodes of batches.values()){
  const o=new T.InstancedMesh(geo,m,nodes.length)
  for(let [i,[matrix,c]] of nodes.entries()){o.setMatrixAt(i,matrix);if(c!=null)o.setColorAt(i,col(c))}
  if(m===maplePaint){canopyBatches.push(o);o.boundingSphere=null}
  o.castShadow=shadow;o.receiveShadow=true;parent.add(o);o.computeBoundingSphere()
  if(m===maplePaint)o.boundingSphere.radius+=1.24
  if(geo===leafBud&&!shadow||m===fernMat||m===petalMat||m===cracked)o.layers.set(1)
 }
 })
 return (x,y,z,sx,sy,sz,a=0,b=0,c=0,tint=null)=>{
   D.position.set(x,y,z);D.scale.set(sx,sy,sz);D.rotation.set(a,b,c);D.updateMatrix()
   data.push([D.matrix.clone(),tint])
 }
}
const stoneFloor=patioFinish()
const field=group(),tile=scatter(paverGeometry(),stoneFloor,false,field),wallBase=mat(0x2b2630,.83,.09),baseStone=scatter(unitStone,wallBase,false),gutter=scatter(unitStone,brass,false),beams=scatter(unitStone,wetTimber),caps=scatter(unitStone,brass),wood=scatter(unitStone,black),screens=scatter(unitStone,templeGold,false);
function course(x1,x2,z1,z2,y1,rows,cols){
 let dz=(z2-z1)/rows
 for(let k=0;k<rows;k++){
  let h=typeof y1==='number'?y1:y1(k),z=z1+(k+.5)*dz
  baseStone((x1+x2)/2,h-2.223,z,x2-x1,4,dz)
  let r=x1
  for(let j=0;j<cols;j++){
    const u=j===cols-1?x2:x1+((j+1+.21*(k%2?1:-1)+rand(-.16,.16))/cols)*(x2-x1)
    tile((r+u)/2,h-.131+rand(-.006,.006),z,u-r-.014,1,dz-.018,0,0,0,pick([0xffdfbe,0xe9effb,0xacc4d7,0xf5ebd6,0xc1ccdb,0xdedbd4,0xb7bdca]))
    r=u
  }
 }
}
course(-30,30,1.8,21,.22,20,38)
course(-30,30,-30,-26,.22,5,39)
course(-30,30,-38,-30,k=>.22+2.64*(15.5-k)/16,16,24)
course(-30,30,-51,-38,2.86,14,39)
for(let d of sg){
  course(d===1?9.7:-30,d===1?30:-9.7,-26,1.8,.22,27,13)
  gutter(d*2.83,.229,11,.027,.02,18.3)
  gutter(d*3.077,.229,11,.055,.021,18.3)
  gutter(d*9.748,.231,-12,.07,.022,27.7)
  for(let i=0;i<16;i++){
   gutter(d*3.42,.235+2.64*(i+.5)/16,-30.043-i*.5,.59,.038,.071)
  }
  for(let i=0;i<20;i++)gutter(d*2.95,.244,2.63+i*.91,.134,.023,.134,0,PI/4)
}
course(-9.7,9.7,-10.06,-5.94,.122,5,13)
course(-9.7,9.7,-23.26,-19.74,.122,4,14)
course(-1.51,1.51,-26,-23.26,.125,3,2)
course(-1.51,1.51,-19.74,-10.06,.125,12,2)
castInsignia(field)
inlaidRoute()
const distantStone=farStone()
const flankRocks=quarryShapes.map(g=>scatter(g,faceBasalt)),distantRocks=shapes.map(g=>scatter(g,distantStone)),smallRock=scatter(chip,crag,false),crystalRock=scatter(shapes[1],crystal,false)
function rock(x,z,r,h,solid=true){
 const y=land(x,z)
 const body=pick(flankRocks)
 body(x,y-.25,z,r,h,r*.91,rand(-.105,.105),rand(0,6.2),rand(-.136,.136))
 if(solid){
  // Use the apex of this exact deformed and rotated mesh for ledge contact.
  // D still contains the transform just submitted to the instance buffer.
  const verts=quarryShapes[flankRocks.indexOf(body)].attributes.position,q=v()
  let roof=-Infinity
  for(let j=0;j<verts.count;j++)roof=max(roof,q.fromBufferAttribute(verts,j).applyMatrix4(D.matrix).y)
  barrier(x,z,r*1.03,max(.28,roof-y),'rock')
 }
 for(let i=0;i<32;i++){
  const a=rand(0,TAU),w=rand(.042,.29)*min(r,1.68),D=rand(.71,1.37)*r,px=x+sin(a)*D,pz=z+cos(a)*D
  smallRock(px,land(px,pz)+.015,pz,w,w*rand(.36,1.05),w*rand(.51,1.17),rand(0,.26),a,rand(0,.37))
 }
}
for(let s of sg){
 for(let j=0;j<19;j++){let z=19.8-j*3.87,r=rand(1.7,3.8);rock(s*(29.5+rand(-.6,.91)),z,r,r*rand(.67,2.5))}
 for(let [x,z,r,h] of [[6.2,15,2.3,3.9],[8.35,12.25,1.48,2.3],[6.94,3.23,1.75,2.76],[8.55,1.2,1.04,1.58],[11.3,-1.7,1.65,3.55],[7.95,-15.58,2.15,3.68],[7.77,-17.84,1.137,2.45],[4.47,-13.1,.68,1.52],[13.74,-26.44,2.84,5.6],[5.69,-31.2,1.728,2.41],[8.34,-34.2,2.89,6.32],[19,4.1,2.54,4.68],[21.5,6.94,1.34,1.55],[21,-16.71,2.73,3.81],[19,-13.94,1.43,2.32],[18.6,-40.7,2.314,5.66],[15.48,-44.5,1.716,3.546]]){
  rock(s*x,z+rand(-.511,.591),r,h*rand(.83,1.27))
 }
 for(let j=0;j<12;j++)rock(s*(1.71+2.45*j),21.22,rand(1.35,2.11),rand(1.42,5.37))
 for(let j=0;j<9;j++)rock(s*(2.89+3.36*j),-51.2,rand(2,3.2),rand(3.21,7.53))
}
for(let j=0;j<180;j++){
 const a=TAU*j/180,d=rand(53,123),r=rand(3.68,13),h=rand(4,36)*(abs(sin(a))*.8+.37)
 pick(distantRocks)(sin(a)*d,-.73,-d*cos(a)-12,r,h,r*.61,.07,a,.11*sin(a*7))
}
for(let j=0;j<69;j++){
 const a=rand(0,TAU),d=rand(29,88),b=rand(.22,2.713)
 let o=mesh(scene,pick(shapes),j%9?crag:crystal,sin(a)*d,rand(9,39),-d*cos(a)-11)
 o.rotation.set(a,d,2*a);o.scale.set(b*.62,b,b*.81);o.castShadow=false;floats.push([o,o.position.y,a])
}
const embersLight=lit(0xffcd6f,2)
function pathLamp(x,z,k=1){
 const f=lamp(x,z,k);markerLamps.push(f);barrier(x,z,.281*k,1.52*k,'lamp')
 f.userData.base=land(x,z)
}
function passGate(x,z,size,angle=0){
 let o=gate(x,z,size,angle)
 perches.push({x,y:land(x,z)+3.24*size,z,size,angle})
 const gateBase=land(x,z)
 const clearance=(u,v,h)=>canopy(x,z,(angle?v:u)*size,(angle?u:v)*size,gateBase+h*size)
 clearance(2.84,.177,3.192)
 clearance(1.98,.079,2.749)
 clearance(3.43,.414,4.027)
 for(let s of sg)barrier(x+2*s*size*cos(angle),z-2*s*size*sin(angle),.316*size)
 return o
}
passGate(0,7.24,1.56)
passGate(0,-25.13,1.95)
passGate(0,-36.64,1.36)
for(let side of sg){
 passGate(side*13.97,-8,1.41,PI/2)
 passGate(side*14.64,-21.5,1.289,PI/2)
 for(let z of [16.12,12,8.48,4.15,1.06,-3.15,-7.95,-12,-16.28,-21.56,-26.77,-29.65,-33.5,-37.72,-43.1]){
   let x=z>1.8?3.84:z<=-26?4.611:z===-7.95||z===-21.56?7.53:3.376
   pathLamp(side*x,z,z>1.8?1.132:z< -30?1.31:.91)
 }
 for(let z of [8.52,-2,-12.1,-19.3,-28.63,-39.55])pathLamp(side*16.1,z,1.04)
}


setLanterns()
hangBells()
// Carpenters' hall. Pass between the supports to reach the bell.
function roof(x,h,z,w,d){
 let slateRoof=new T.BufferGeometry(),pts=[],uv=[],ix=[],N=24
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
   let a=i*2/N-1,b=j*2/N-1,t=max(abs(a),abs(b))
   pts.push(w*a,2.38*(1-t)**1.62+.81*(a*b)**4, d*b)
   uv.push(i/N,j/N)
   if(i*j>0){let l=j*(N+1)+i;ix.push(l,l-N-1,l-1,l-1,l-N-1,l-N-2)}
 }
 slateRoof.setIndex(ix);slateRoof.setAttribute('position',new T.Float32BufferAttribute(pts,3));slateRoof.setAttribute('uv',new T.Float32BufferAttribute(uv,2));slateRoof.computeVertexNormals()
 let m=mat(0x2c3546,.51,.36,{side:T.DoubleSide,map:sheetMap})
 mesh(scene,slateRoof,m,x,h,z)
 let beamsG=group(scene,x,h,z)
 for(let s of sg)for(let f of sg){
   const vec=(a,u,y=0)=>f<0?v(w*a,y+2.38*max(0,1-u)**1.62+.81*(a*u)**4,s*d*u):v(s*w*u,y+2.38*max(0,1-u)**1.62+.81*(a*u)**4,d*a)
   let len=f<0?w:d
   for(let j=-floor(len*3.1);j<=floor(len*3.1);j++){
     let a=j/(len*3.1),l=abs(a)
     if(l<.991)tube(beamsG,j%8===0?brass:slate,[vec(a,l),vec(a,.5+l*.5),vec(a,1)],.067,7)
     let end=vec(a,1.008)
     ball(beamsG,j%3===0?gilt:black,end.x,end.y-.043,end.z,.101,.103,.101)
     if(j%2===0){let u=vec(a,1,-.28);box(beamsG,red,u.x,u.y,u.z,.231,.346,.239,.01)}
   }
   for(let off of [-.045,-.141,-.528])tube(beamsG,off===-.141?brass:off===-.528?red:black,Array.from({length:17},(_,j)=>vec(j/8-1,1,off)),off===-.141?.056:.114,24)
 }
 for(let s of sg)for(let d1 of sg){
   let a=v(w*s,.806,d*d1)
   tube(beamsG,gilt,[v(0,2.44,0),v(w*s*.5,.85,d*d1*.5),a,v(w*s*1.07,1.455,d*d1*1.07)],.116,15)
   rod(beamsG,brass,a,a.clone().add(v(0,-1.47,0)),.028)
   ball(beamsG,lantern,a.x,-.74,a.z,.22,.33,.22)
   glow(beamsG,0xff9134,a.x,-.76,a.z,2.41,.7)
 }
 merge(beamsG)
}
const hall=group()
for(let x of [-7,-3.6,3.6,7])for(let z of [-38.6,-43.1,-47.6]){
  barrier(x,z,.414)
  let y=2.86
  rod(hall,red,v(x,y,z),v(x,y+5.23,z),.295,.249,18)
  for(let j=0;j<7;j++){
    let h=[.094,.254,.51,.697,4.259,4.488,4.671][j]
    rod(hall,j%2?brass:black,v(x,y+h-.119,z),v(x,y+h+.063,z),j<2?.408:.316,j<2?.405:.318,12)
  }
  for(let j=0;j<3;j++){
    beams(x,y+4.751+j*.183,z,.842+j*.574,.193,.571+j*.21)
    caps(x,y+4.631+j*.183,z,.881+j*.574,.055,.59+j*.21)
  }
}
for(let j of [-38.61,-43.1,-47.6]){
  beams(0,7.946,j,18,.563,.433);caps(0,7.767,j,18.05,.081,.472)
}
for(let x of [-7,7]){
 beams(x,8.05,-43.05,.613,.509,12.41)
}
for(let i=-8;i<=8;i++){
 const x=i*.99
 screens(x,5.174,-48.18,.941,4.13,.098)
 beams(x+.48,5.263,-48.01,.115,4.681,.28)
 for(let n=0;n<3;n++)wood(x-.249+n*.235,5.137,-48.049,.038,4.084,.092)
}
for(let j=0;j<10;j++)wood(0,3.32+j*.434,-47.947,17.4,.052,.098)
for(let x of [-7.8,-5.15,5.15,7.8]){
 canopy(x,-38.1,.351,.351,5.817,true)
 let f=group(hall,x,6.41,-38.1)
 rod(f,brass,v(0,0,0),v(0,1.5,0),.026)
 ball(f,ember,0,0,0,.313,.529,.313)
 for(let n of sg)rod(f,black,v(0,.448*n,0),v(0,.55*n,0),.215)
 for(let j=-3;j<=3;j++)ring(f,red,0,j*.108,0,.315*sqrt(1-j*j*.04),.009).rotation.x=PI/2
 glow(hall,0xff6929,x,6.4,-37.93,2.21,.56)
 merge(f)
}
merge(hall)
roof(0,8.331,-43,9.808,6.223)
canopy(0,-45.37,1.486,1.486,5.436,true)
canopy(0,-43,9.842,6.227,7.648)

// A hollow bronze bell, hung from its crown. The rim moves through
// the widest arc while the overhead mounting stays put.
const bell=group(scene,0,7.902,-45.37)
const bellMetal=mat(0x876142,.421,.671,{normalMap:rough,normalScale:new T.Vector2(.143,.143),side:T.DoubleSide})
const patina=mat(0x204345,.587,.656,{normalMap:rough,normalScale:new T.Vector2(.112,.112)})
function castBell(){
 const bellBody=group(bell,0,-.984,0)
 const profile=[[.07,.606],[.625,.574],[.748,.412],[.76,.281],[.766,.132],[.795,.071],[.867,-.786],[.942,-.956],[.979,-1.082],[1.046,-1.137],[1.045,-1.241],[.965,-1.266],[.863,-1.228],[.846,-1.115],[.793,-.959],[.717,-.786],[.665,.111],[.486,.31],[.072,.317]]
 mesh(bellBody,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),64),bellMetal)
 ball(bellBody,patina,0,.423,0,.715,.31,.715)
 for(let [h,r,w,m] of [[.556,.68,.038,gilt],[.436,.734,.019,brass],[.279,.768,.024,gilt],[.089,.789,.025,brass],[-.021,.803,.012,gilt],[-.645,.861,.031,patina],[-.719,.871,.013,gilt],[-.784,.88,.018,brass],[-.992,.96,.029,gilt],[-1.056,.986,.012,brass],[-1.166,1.043,.022,gilt],[-1.249,1,.022,gilt],[-1.236,.863,.015,brass]]){
   ring(bellBody,m,0,h,0,r,w).rotation.x=PI/2
 }
 rod(bellBody,brass,v(0,.945,0),v(0,-.567,0),.102,.067)
 ball(bellBody,patina,0,-.754,0,.202,.274,.202)
 ring(bellBody,gilt,0,-.832,0,.196,.018).rotation.x=PI/2
 for(let side of sg){
   ring(bellBody,gilt,.184*side,.755,0,.181,.036)
   ring(bellBody,brass,.184*side,.755,0,.127,.016)
 }
 for(let j=0;j<24;j++){
   let t=TAU*j/24,at=(a,y,r)=>v(r*sin(a),y,r*cos(a))
   const pos=(h,r)=>at(t,h,r)
   rod(bellBody,brass,pos(.064,.792),pos(-.622,.867),.016,.016,7)
   for(let k=0;k<3;k++){
     if(j%6===0)continue
     const f=t+PI/24,r=.834+.017*k
     let m=ball(bellBody,k===1?gilt:brass,...at(f,-.118-.174*k,r).toArray(),.051,.055,.051)
   }
   for(let q of sg)rod(bellBody,brass,pos(-.963,.939),at(t+q*PI/24,-.811,.899),.011,.012,6)
   ball(bellBody,gilt,...pos(.169,.774).toArray(),.026,.028,.026)
   if(j%6!==0)continue
   const boss=group(bellBody,...pos(-.348,.846).toArray());boss.rotation.y=t
   rod(boss,patina,v(0,0,-.044),v(0,0,.037),.253,.237,32)
   for(let r of [.225,.169,.069])ring(boss,gilt,0,0,.044,r,.009)
   for(let i=0;i<12;i++){
     let a=TAU*i/12
     let blade=mesh(boss,new T.OctahedronGeometry(),i%2?brass:gilt,.117*sin(a),.117*cos(a),.051)
     blade.scale.set(.028,.046,.017);blade.rotation.z=-a
   }
   ball(boss,gilt,0,0,.037,.061,.061,.047)
   merge(boss)
 }
 merge(bellBody)
 bell.traverse(o=>o.castShadow=false)
}
castBell()
for(let d of sg){
 for(let [x,z,k,l] of [[11.7,-35.2,2.72,5],[16,-47,2.35,4],[23.25,10,2.14,4],[24,-25,2.417,5],[24.23,-4.53,1.9,3],[28,-40,1.98,5]]){
    let t=shrine(d*x,z,k,l);t.position.y=land(x,z)-.06;t.rotation.y=.138*d
    barrier(d*x,z,k*1.69)
 }
 for(let j=0;j<9;j+=2){
  const a=PI*j/9+.104,z=-15-64*cos(a),x=d*58*sin(a)
  let t=shrine(x,z,rand(1.63,3.11),3+j%3);t.position.y=rand(-1.71,2)
 }
}
// A suspended bronze astrolabe on the horizon.
let outerArc=group(scene,0,7,-76)
for(let k=0;k<3;k++)ring(outerArc,k===2?brass:slate,0,0,0,32+1.6*k,k===2?.073:.46)
for(let i=0;i<195;i++){
 const a=TAU*i/195
 box(outerArc,i%3?brass:lantern,33*sin(a),33*cos(a),0,.213,i%3?1.694:2.79,.188,.011).rotation.z=-a
}
merge(outerArc)
const leafBud=tuftGeometry()
const lilyStalk=scatter(new T.CylinderGeometry(.63,1,1,5),mat(0x647135,.9,.03),false)
const leavesMat=mat(0xfffaf0,.91,.01,{side:T.DoubleSide}),shrubs=scatter(leafBud,reedShader(mat(0xffffff,.873,.042)),false)

// The red canopy and scattered ground leaves move in the same gusts as
// the airborne leaves. A passing blade throws nearby leaves off wet stone.
// Preserve the last four gusts. A second strike can lift loose leaves
// mid-flight without snapping every other leaf back to the paving.
const winds=Array.from({length:4},()=>new T.Vector4(0,0,9,0))
const directions=winds.map(()=>new T.Vector2(0,-1)),windPulse={value:winds[0]}
function leafGust(energy=1){
 for(let i=3;i>0;i--){winds[i].copy(winds[i-1]);directions[i].copy(directions[i-1])}
 winds[0].set(p.x,p.z,0,energy)
 directions[0].set(sin(p.yaw),-cos(p.yaw))
}
const maplePaint=leavesMat.clone()
maplePaint.onBeforeCompile=shader=>{
 shader.uniforms.windTime=clock
 shader.uniforms.strikeWind={value:winds}
 shader.uniforms.windDir={value:directions}
 shader.vertexShader=`
   uniform float windTime;
   uniform vec4 strikeWind[4];
   uniform vec2 windDir[4];
   varying vec2 veinXY;
   varying float emberSide;
   mat2 twistLeaf(float a){
     float c=cos(a),s=sin(a);
     return mat2(c,s,-s,c);
   }
 `+shader.vertexShader.replace('#include <project_vertex>',`
   vec3 locus=instanceMatrix[3].xyz;
   vec3 local=mat3(instanceMatrix)*transformed;
   veinXY=transformed.xy;
   float root=locus.z< -30.? .22+2.64*clamp((-locus.z-30.)/8.,0.,1.):.22;
   float h=locus.y-root;
   vec3 push=vec3(0.);
   float roll=0.,yaw=0.;
   float r=fract(locus.x*109.31-locus.z*83.24);
   if(h>1.){
    float w=windTime*1.14+locus.x*.63+locus.z*.416;
    float fan=sin(w)*.084+sin(w*.472+windTime*.33)*.036;
    float gust=sin(w*1.44+windTime*3.1+locus.x*1.47+locus.y*1.71);
    float taper=smoothstep(.72,4.7,h);
    push=taper*fan*vec3(1.,.44,.22);
    roll=taper*(.296*gust+.092*sin(w+r*3.));
    yaw=taper*(.143*gust+fan);
   }else{
    for(int i=0;i<4;i++){
     vec4 wave=strikeWind[i];
     if(wave.z>=1.12)continue;
     vec2 delta=locus.xz-wave.xy;
     float gap=length(delta);
     if(gap>3.9)continue;
     float t=clamp((wave.z-gap*.034)*(1.12+.32*r),0.,1.);
     float lift=sin(t*3.14159265)*(1.-smoothstep(.72,3.8,gap))*wave.w;
     lift*=.42+.58*smoothstep(-.8,.7,dot(delta,windDir[i]));
     push.y+=lift*(.395+.636*r);
     push.xz+=lift*(.178*delta+.381*windDir[i]+.16*vec2(sin(t*4.+r),cos(t*6.+r)));
     roll+=lift*(2.33+sin(t*6.28+r)*1.246);
     yaw+=lift*(.78+cos(t*5.7+r*6.)*1.48);
    }
    push.y=1.48*(1.-exp(-push.y*.858));
   }
   // Rotate an already scaled vertex about its own centre. Local shape
   // coordinates are unit sized and must never be added as world metres.
   local.xy=twistLeaf(roll)*local.xy;
   local.xz=twistLeaf(yaw)*local.xz;
   emberSide=.94+.091*sin(roll*1.6)+.102*r;
   vec4 planted=vec4(locus+local+push,1.);
   vec4 mvPosition=modelViewMatrix*planted;
   gl_Position=projectionMatrix*mvPosition;
 `)
 shader.fragmentShader='varying vec2 veinXY; varying float emberSide;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 xy=vec2(abs(veinXY.x),veinXY.y);
   float aa=clamp(length(fwidth(veinXY))*.47,.005,.14);
   float width=min(xy.x,min(abs(xy.y-1.42*xy.x+.061),min(abs(xy.y-.411*xy.x+.067),abs(xy.y+.187*xy.x+.089))));
   float vein=1.-smoothstep(.002,.011+aa,width);
   float closeLeaf=1.-smoothstep(.018,.062,aa);
   float fade=smoothstep(.03,.604,length(xy));
   diffuseColor.rgb*=emberSide*(.73+.239*veinXY.y+.152*smoothstep(-.103,.054,veinXY.x)+.211*fade);
   diffuseColor.rgb+=vec3(.09,.021,.001)*closeLeaf*fade;
   diffuseColor.rgb+=closeLeaf*vein*vec3(.18,.048,.007);
 `)
}

const reflectedMaple=new T.Shape()
reflectedMaple.moveTo(0,-.394)
for(const [x,y] of [[-.524,-.197],[-.317,.017],[-.488,.291],[-.152,.208],[0,.695],[.18,.207],[.547,.23],[.327,-.02],[.473,-.227]])reflectedMaple.lineTo(x,y)
const rippleLeaf=new T.ShapeGeometry(reflectedMaple),canopyBatches=[]


const mapleShape=new T.Shape()
mapleShape.moveTo(-.044,-.481)
for(let q of [[-.152,-.199],[-.493,-.212],[-.334,-.057],[-.612,.133],[-.248,.123],[-.339,.465],[-.099,.279],[0,.695],[.153,.204],[.393,.381],[.238,.131],[.61,.14],[.373,-.104],[.491,-.242],[.11,-.185],[.04,-.487]])mapleShape.lineTo(...q)
// Bend the blade across its midrib. Ground leaves keep a slight rise
// at the tips where the water line meets their stems.
function curlMaple(geo){
 const p=geo.attributes.position
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i)
   p.setZ(i,.174*x*x+.123*y*y-.024*y+.046*x)
 }
 geo.computeVertexNormals()
 return geo
}
// Branch sprays are a single instanced mesh of eight folded, overlapping
// maple leaves. They cast patterned shade on the paths and the pool.
function mapleSpray(){
 const pieces=[]
 for(let i=0;i<8;i++){
   let a=i*2.39996323+.1,geo=rippleLeaf.clone()
   let p=geo.attributes.position,colors=[]
   let r=i===7?.13:.586+.166*cos(2.84*i)
   const size=.866+.19*sin(i*1.77)
   for(let j=0;j<p.count;j++){
     let x=p.getX(j),y=p.getY(j)
     const dy=.372*y*y+.781*x*x+.24*sin(i)*x
     p.setXYZ(j,x*size,y*size,.131+dy)
     const weight=.78+.133*sin(i*5.13)+.18*y
     colors.push(weight,weight*(1.062+.211*sin(i)),weight)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   geo.rotateX(-1.36+.368*sin(i*7.714));geo.rotateY(-a)
   geo.translate(r*sin(a),.33*sin(i*4.156),-r*cos(a))
   geo.computeVertexNormals();pieces.push(geo)
 }
 return mergeGeometries(pieces)
}
const sprayMat=leavesMat.clone();sprayMat.vertexColors=true
const frond=scatter(mapleSpray(),sprayMat)


const mapleGeo=curlMaple(new T.ShapeGeometry(mapleShape)),leaf=scatter(mapleGeo,maplePaint,false),copse=group()
const inkReds=[0xa21c11,0xfe4712,0xdf1806,0xb40b07,0xff7c14,0xcf300d],plumReds=[0xe86970,0xffb899,0xd5474b,0xff997b,0xed6655],seaGreen=[0x243b2c,0x563e1b,0x6a7622,0x255748,0x314d37]
const crownClearance=[]
function maple(x,z,k=1,plumTree=false){
 let y=land(x,z),g=group(copse,x,y,z),hand=x<0?-1:1,colors=plumTree?plumReds:inkReds
 g.scale.setScalar(k);barrier(x,z,k*.517,50,'maple');treeShrines.push(walls.at(-1))
 const path=[v(0,-.344,0),v(.06,.68,-.197),v(-.211*hand,1.53,.031),v(.075,2.361,.07),v(.16,3.19,.25),v(.46,4.177,.513)]
 mapleLimb(g,path,[.531,.32,.282,.204,.123,.009],23,23,z)
 for(let n=0;n<9;n++){
   let a=n*2.39+z,w=rand(1.14,2.893)*(1-.038*n),h=rand(2.87,3.565)+n*.242
   let c=v(cos(a)*w,h,sin(a)*w),r=c.clone().multiplyScalar(.69);r.y=h-.66
   let b=path[2+floor(n/3)]
   let spur=b.clone().lerp(r,.417)
   spur.y-=.162;spur.x+=.145*sin(a);spur.z-=.118*cos(a)
   mapleLimb(g,[b,spur,r,c,c.clone().multiplyScalar(1.068)],[.174,.116,.075,.039,.001],10,10,a)
   for(let q=0;q<5;q++){
     let vec=v(sin(a+q)*1.17,.212*sin(q),cos(a+q)*1.17)
     const stem=c.clone().lerp(r,.34)
     const tip=c.clone().add(vec)
     const knot=stem.clone().lerp(tip,.568)
     knot.x+=.122*sin(n+q*2.7);knot.y+=.113*cos(a+q)
     rod(g,barkMat,stem,knot,.031,.023,5)
     rod(g,barkMat,knot,tip,.023,.004,5)
     const bud=knot.clone().lerp(tip,.62);bud.y+=.137;bud.z+=.267*sin(n+q)
     rod(g,barkMat,knot,bud,.014,.003,4)
   }
   const heel=v(.014,.381,-.067),root=v(.61*cos(a),.084+.044*sin(a*6.2),.61*sin(a))
   const fork=v(.232*cos(a),.245,.232*sin(a)-.107)
   let reach=1.071+.149*sin(3.2*a)
   mapleLimb(g,[heel,fork,root,v(reach*cos(a),-.142,reach*sin(a))],[.181,.163,.114,.019],7,9,a+5.23)
   let X=x+c.x*k,Y=y+c.y*k,Z=z+c.z*k
   crownClearance.push({x:X,z:Z,r:1.817*k+.41})
   for(let j=0;j<10;j++){
    let dx=rand(-1.11,1.11),dz=rand(-1.02,1.02)
    frond(X+k*dx,Y+k*rand(-.234,.324),Z+k*dz,k*rand(.26,.677),k*rand(.11,.33),k*rand(.32,.68),.2*dz,a+.11*j,.18*dx,pick(colors))
   }
   for(let j=0;j<166;j++){
    let size=rand(.169,.382)*k,off=rand(0,TAU),dist=rand(.16,1.776)*k
    leaf(X+sin(off)*dist,Y+rand(-.523,.53)*k,Z+cos(off)*dist,size,size,size,rand(-1.87,.27),off,rand(-2,2),pick(colors))
   }
 }
 merge(g)
 for(let j=0;j<236;j++){
   let a=rand(0,6.28),w=rand(.66,6.02),s=rand(.043,.142),xx=x+sin(a)*w,zz=z+cos(a)*w
   leaf(xx,max(.012,land(xx,zz)+.014)+rand(.001,.008),zz,s,s,s,-1.54,rand(-.057,.057),a,pick(colors))
 }
}
for(let [x,z,k] of [[-5.49,10.32,1.551],[5.49,7.176,1.27],[-7.67,-4.01,1.441],[9.677,-11.33,1.47],[-11.228,-18.485,1.193],[6.006,-19.36,1.14],[-9.5,-25.5,1.912],[9.611,-28.413,1.344],[-19.235,-4.584,1.47],[20.54,-8.234,1.421],[-14.43,6.78,1.31],[12.1,14.321,1.666],[15.09,-36.57,1.65],[-12.52,-41.41,1.53],[-4.5,18.912,1.16],[7.571,19.254,1.09]])maple(x,z,k,x< -10)
for(let b of walls){
 if(b.r<.37||b.z< -30&&abs(b.x)<8)continue
 for(let j=0;j<71;j++){
  let a=rand(0,TAU),l=b.r+rand(-.182,.79),x=b.x+l*cos(a),z=b.z+l*sin(a),y=land(x,z),h=rand(.049,.416)
  const lean=rand(-.395,.395),turn=rand(-.64,.64),color=pick(seaGreen)
  if(j%3===0&&abs(x)<26&&abs(x)>3.96&&z<19.92&&z> -45.8){
     const u=min(.277,h)
     shrubs(x,y+u*.36,z,.014,u*.491,.02,lean,a,turn,color)
  }
 }
}
for(let i=0;i<260;i++){
 let t=rand(0,TAU),a=rand(1.124,8.36),w=rand(.038,.133)
 leaf(cos(t)*a,max(.015,land(cos(t)*a,10+sin(t)*a)+.022),10+sin(t)*a,w,w,w,-1.546,.033,t,pick(inkReds))
}

// Slender fern crowns and mountain lilies sprout in cracks at the foot of the wet stone.
const fernMat=reedShader(mat(0xffffff,.82,.046,{side:T.DoubleSide})),petalMat=mat(0xffdbca,.49,.032,{side:T.DoubleSide})
function spearLeaf(){
 let geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute([
  0,0,0, -.18,.31,.05, .18,.31,.05, 0,.39,.117,
  -.128,.681,.191, .128,.681,.191, 0,.72,.272, 0,.892,.546
 ],3))
 geom.setIndex([0,2,3,3,1,0,3,2,5,5,6,3,3,6,4,4,1,3,4,6,7,7,6,5])
 geom.computeVertexNormals()
 return geom
}
const reed=spearLeaf(),fernTip=scatter(rosetteGeometry(),fernMat,false),corolla=scatter(reed,petalMat,false)
const cracked=mat(0x100e13,.8,.01,{transparent:true,opacity:.754,depthWrite:false,map:haze})
const contact=scatter(new T.PlaneGeometry(1,1),cracked,false)
const evergreen=[0x49531d,0x93a936,0x1b5b39,0x6a8923,0x50934f,0x26452f,0xabaab0]
for(let b of walls){
 if(abs(b.x)>27||b.z>20||b.z< -46||b.r>=3.12)continue
 let y=land(b.x,b.z)
 if(y>=0&&b.z>=-30)contact(b.x,y+.016,b.z,b.r*5.5,5.16*b.r,1,-PI/2)
 if(b.r<.52||b.z< -31&&abs(b.x)<10)continue
 for(let j=0;j<16;j++){
   let a=rand(0,TAU),w=b.r+rand(.03,.604),x=b.x+cos(a)*w,z=b.z+sin(a)*w,h=land(x,z)
   if(h<0||abs(x)<3.15||z< -29.8&&z> -38)continue
   let length=rand(.17,.61)
   for(let k=0;k<8;k++){
     let H=length*rand(.55,1.24)
     fernTip(x,h-.014,z,H*rand(.32,.68),H,H,rand(-.54,.59),a+k*2.39,rand(-.57,.47),pick(evergreen))
   }
   if(j%4===0){
    let high=.08+length,palette=rand()>.214?[0xff5019,0xee1010,0xff842b]:[0xffded8,0xffe6c6,0xff9cae]
    lilyStalk(x,h+high*.5,z,.006,high,.006,0,a,0)
    const ry=h+high
    for(let k=0;k<8;k++)corolla(x,ry,z,.137,.072,.126,.213,a+k*.785,.16,pick(palette))
    corolla(x,ry+.029,z,.057,.056,.049,.12,-a,.4,0xffd534)
    corolla(x,ry+.017,z,.077,.076,.061,.17,a,-.53,0xffce42)
   }
 }
}
// A suspended curtain at either side of the great bell, each with a hammered eclipse crest.
for(let side of sg){
 let banner=group(scene,side*5.32,7.68,-45.45)
 rod(banner,brass,v(-1.27,0,0),v(1.27,0,0),.052)
 const silkDye=mat(0x801415,.62,.08,{side:T.DoubleSide})
 finishMaterial(silkDye,1)
 for(let i=0;i<2;i++){
  const sign=i===0?-1:1
  let l=new T.PlaneGeometry(.917,3.83,20,20),P=l.attributes.position
  for(let j=0;j<P.count;j++){
   let a=P.getX(j),b=P.getY(j)
   P.setZ(j,.04*sin((a+.15)*14)+.016*cos(b*2.6-a*7))
   P.setY(j,b+max(0,-b-1.42)*.62*abs(a)*2)
  }
  l.computeVertexNormals()
  mesh(banner,l,silkDye,sign*.473,-1.92,0)
  rod(banner,gilt,v(sign*.881,-.037,.068),v(sign*.881,-3.52,.066),.019)
  for(let j=0;j<4;j++)ball(banner,gilt,sign*(.134+.213*j),-.16,.061,.031,.031,.025)
 }
 for(let r of [.49,.577])ring(banner,brass,0,-1.281,.081,r,.022)
 for(let n=0;n<16;n++){
  let a=n*PI/8
  let o=mesh(banner,new T.OctahedronGeometry(1),gilt,.71*cos(a),-1.281+.71*sin(a),.101)
  o.scale.set(n%4?.086:.174,.034,.023);o.rotation.z=a
 }
 for(let s of sg)box(banner,gilt,0,-1.281,.078,.073,.761,.02).rotation.z=s*.745
 for(let j=0;j<5;j++)box(banner,brass,0,-2.16-j*.246,.077,.11-j*.012,.11-j*.012,.032).rotation.z=.785
 merge(banner)
}

dressGrove()
for(let bake of inst)bake()
const driftLeaf=new T.InstancedMesh(mapleGeo,leavesMat,324),swarm=[]
for(let i=0;i<driftLeaf.count;i++){swarm.push([rand(-26,26),rand(-45,20),rand(0,12),rand(.047,.149)]);driftLeaf.setColorAt(i,col(pick(inkReds)))}
driftLeaf.layers.set(1);driftLeaf.frustumCulled=false;scene.add(driftLeaf)
// The architecture is stationary. Only ornaments tracked by weather or combat
// and the sky continue to calculate their local transforms on each frame.
const dynamicGarden=new Set([sky,sun,outerArc,bell,...floats.map(q=>q[0])])
scene.traverse(o=>{
 if(o!==scene&&!dynamicGarden.has(o)){
   o.updateMatrix()
   o.matrixAutoUpdate=false
 }
})
function weather(t){
 windChimes(t);plantFrame()
 stemBrush.value.set(p.x,p.z,p.y,(1-ss(.21,1.44,p.y-land(p.x,p.z)))*(.526+.474*p.moving))
 for(let i=0;i<swarm.length;i++){
  let [x,z,off,s]=swarm[i],k=t*(.66+.079*(i%9))+off
  D.position.set(x+sin(k*.54)*1.6,max(0,land(x,z))+8.5-k%9,z+1.63*cos(k*.651))
  D.rotation.set(k*2,k*1.45,k*.27);D.scale.setScalar(s);D.updateMatrix();driftLeaf.setMatrixAt(i,D.matrix)
 }
 driftLeaf.instanceMatrix.needsUpdate=true
 for(let [o,y,a] of floats){o.position.y=y+.21*sin(a+.37*t);o.rotation.y=a+.032*t}
 beaconLight(t)
 outerArc.rotation.z=.157+.006*t
 clock.value=t;for(let s of spots)s.z=min(30,s.z+.0)
}

