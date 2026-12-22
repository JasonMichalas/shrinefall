// Understory of the sixteen gate maples. Model the flower in sections,
// from the tip of a recurved petal to the stamens above it. Each patch
// has one instanced draw with no image planes, cutout textures or sorting.
const treeShrines=[],stemBrush={value:new T.Vector4(0,0,0,0)}
function groveWorkshop(){
 const verts=[],colors=[],uv=[],faces=[]
 function dot3(pos,tint,flex=0,wear=0){
   const id=verts.length/3
   verts.push(pos.x,pos.y,pos.z);colors.push(tint.r,tint.g,tint.b);uv.push(flex,wear)
   return id
 }
 function sheet(n,m,sampler){
   const base=verts.length/3
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
     sampler(i/n,j/m)
     const k=base+i*(m+1)+j
     if(i&&j)faces.push(k-m-2,k-1,k,k-m-2,k,k-m-1)
   }
 }
 function thread(stations,n,k,width,tint,stiffness=0,wear=0){
   const centers=Array.from({length:n+1},(_,i)=>stations(i/n))
   for(let i=0;i<=n;i++){
     const a=i/n,center=centers[i],tangent=centers[min(i+1,n)].clone().sub(centers[max(0,i-1)]).normalize()
     const right=v().crossVectors(tangent,abs(tangent.y)>.89?v(0,0,1):axis).normalize()
     // Use parallel transport around the tight curves of a filament.
     if(i){right.copy(last).addScaledVector(tangent,-last.dot(tangent)).normalize()}
     var last=right.clone()
     const up=v().crossVectors(tangent,right).normalize()
     const r=typeof width==='function'?width(a):width
     for(let j=0;j<k;j++){
       const t=TAU*j/k
       const q=center.clone().addScaledVector(right,cos(t)*r).addScaledVector(up,sin(t)*r)
       const h=dot3(q,typeof tint==='function'?tint(a,t):tint,stiffness,wear)
       if(i){
         const nxt=h+(j===k-1?1-k:1)
         faces.push(h-k,nxt-k,h,h,nxt-k,nxt)
       }
     }
   }
 }
 function pebble(x,y,z,w,h,d,m,flex=0,wear=0){
   const a=verts.length/3
   for(let i=0;i<5;i++){
     const t=i*TAU/5
     dot3(v(x+w*cos(t),y,z+d*sin(t)),m,flex,wear)
   }
   const top=dot3(v(x,y+h,z),m.clone().multiplyScalar(1.34),flex,wear)
   const bot=dot3(v(x,y-h,z),m.clone().multiplyScalar(.48),flex,wear)
   for(let i=0;i<5;i++){
     const c=a+i,b=a+(i+1)%5
     faces.push(c,top,b,c,b,bot)
   }
 }
 function bake(){
   const geo=new T.BufferGeometry()
   for(let [key,buffer,stride] of [['position',verts,3],['color',colors,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(buffer,stride))
   geo.setIndex(faces);geo.computeVertexNormals()
   geo.computeBoundingSphere()
   return geo
 }
 return {dot3,sheet,thread,pebble,bake}
}
function tuftGeometry(){
 const {dot3,sheet,bake}=groveWorkshop()
 for(let n=0;n<4;n++)sheet(3,1,(a,b)=>{
    const s=2*b-1,h=1.913-.238*n,f=(1+.3*n)*a*a*3.33,theta=n*2.399
    const l=s*(.87-.83*a),x=l*cos(theta)-f*sin(theta),z=l*sin(theta)+f*cos(theta)
    dot3(v(x,h*a-1,z),col(0xffffff).multiplyScalar((.37+1.327*a)*(1-.246*b)),.681)
 })
 return bake()
}
function rosetteGeometry(){
 const {dot3,sheet,bake}=groveWorkshop()
 sheet(5,2,(a,b)=>{
    const l=2*b-1,k=sin(PI*a)*.156+.017*(1-a)
    dot3(v(l*k,.952*a+.155*sin(a*PI)-.021*abs(l),.673*a*a+.072*(1-l*l)*sin(PI*a)),col(0xfffcec).multiplyScalar((.251+.976*a)*(1-.274*l)),.984)
 })
 return bake()
}
function groundBloom(white,fine=true){
 const {dot3,sheet,thread,pebble,bake}=groveWorkshop()
 const wine=col(white?0xb53343:0x9f0012),lip=col(white?0xffefe0:0xff361b),sun=col(white?0xffb378:0xff8935)
 const stem=col(0x729125),vein=col(0xf8de77)
 const root=t=>v(.017*sin(4*t),.55*t-.008,.11*t*t-.036*t)
 thread(root,fine?6:2,fine?5:3,t=>.0095-.004*t,t=>stem.clone().multiplyScalar(.381+t),1)
 // A whorl of five distinct flowers. The outer petals roll back and
 // the transparent gaps between them leave room for the gold filaments.
 for(let j=0;j<5;j++){
    const a=2.399*j,h=.052+.044*cos(j*2.675),reach=.077+.021*sin(j*2.19)
    const bloom=root(1).add(v(reach*cos(a),h,reach*sin(a)))
    thread(t=>root(1).lerp(bloom,t),1,4,.0042,stem,1)
    for(let i=0;i<5;i++){
       const theta=(i+.13)*TAU/5+a
       const radial=v(cos(theta),0,sin(theta)),across=v(-sin(theta),0,cos(theta))
       const alt=.785+.166*cos(theta*3)
       sheet(fine?6:3,fine?2:1,(u,w)=>{
          const s=2*w-1
          const t=sin(PI*u)
          const axisX=.134*alt*(.79*u+.53*sin(u*PI*.91))
          const axisY=.061*sin(4.62*u)+.033*u+.023*cos(theta-a)*u
          const width=(.003+(fine?.013:.017)*t+.0013*sin(u*9))*s
          const q=bloom.clone().addScaledVector(radial,axisX-width*u*.61).addScaledVector(across,width+.017*u*u)
          q.y+=axisY+.006*(1-s*s)*t+width*u
          const ink=wine.clone().lerp(lip,ss(0,.62,u)).lerp(sun,ss(.728,1,u)*.73)
          dot3(q,ink.multiplyScalar((1.29-abs(s)*.31)*(.81+.29*sin(theta))),1,.059)
       })
       if(i>=3||!fine)continue
       const reach=.091+.046*sin(theta*.84)
       const at=t=>{
          const p=bloom.clone().addScaledVector(radial,reach*t*t).addScaledVector(across,.021*t)
          p.y+=.171*t-.084*t*t+.029*sin(theta-a)*t
          return p
       }
       thread(at,4,3,.00163,t=>lip.clone().lerp(vein,t*t),1)
       const tip=at(1)
       pebble(tip.x,tip.y,tip.z,.007,.0048,.004,vein,1)
    }
    pebble(bloom.x,bloom.y,bloom.z,.016,.018,.016,sun,1)
 }
 for(let i=0;i<(fine?10:5);i++){
    const a=i*2.399,u=.152+.145*(.5+.5*cos(a*7))
    sheet(fine?5:3,fine?2:1,(t,b)=>{
       const r=t*(.188+.109*sin(a*3.21)),s=b*2-1,w=s*(.008*(1-t)+.014*sin(PI*t))
       const pos=v(cos(a)*r-sin(a)*w,sin(t*2.469)*u-.011*abs(s),sin(a)*r+cos(a)*w)
       dot3(pos,col(0x143126).lerp(col(0x9bb346),t*.794).multiplyScalar(.711+.23*b),.853)
    })
 }
 return bake()
}
function brackenMesh(fine=true){
 const {dot3,sheet,bake}=groveWorkshop()
 for(let n=0;n<(fine?5:4);n++){
   const a=n*2.399,r=.251+.145*sin(5.52*a+.31),size=.28+.167*cos(a*8.6),green=col(n%2?0x799733:0x487336)
   const axis=v(sin(a),0,cos(a)),ortho=v(-cos(a),0,sin(a))
   const path=t=>axis.clone().multiplyScalar(r*t).add(v(0,size*(1.843*t-1.153*t*t),0))
   sheet(fine?6:3,1,(t,b)=>dot3(path(t).addScaledVector(ortho,(b-.5)*(.012-.007*t)),green,.932))
   for(let j=1;j<=7;j++)for(let side of sg){
     const u=.13+.107*j+(side===1?.021:0)
     const l=.11*pow(1-u,.619)+.01
     sheet(fine?2:1,fine?2:1,(t,b)=>{
       const w=(fine?.039:.032)*(b-.5)*(fine?sin((.159+t*.841)*PI):1.-.6*t)
       const p=path(u).addScaledVector(axis,l*t*.695+w).addScaledVector(ortho,side*(l*t-.5*w))
       p.y+=.021*t+.009*(1-abs(b*2-1))
       const color=green.clone().lerp(col(0xc9d674),.31*t+.117*u).multiplyScalar(.416+.41*u+.25*b)
       dot3(p,color,.937)
     })
   }
 }
 return bake()
}
function reedShader(m){
 m.vertexColors=true;m.side=T.DoubleSide
 m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{strideMark:stemBrush,reedClock:clock,reedWind:windPulse})
   s.vertexShader=`
    varying vec3 reedPoint;
    uniform vec4 strideMark,reedWind;
    uniform float reedClock;
   `+s.vertexShader.replace('#include <project_vertex>',`
     vec3 k=(instanceMatrix*vec4(transformed,1.)).xyz;
     vec3 base=instanceMatrix[3].xyz;
     float height=clamp((k.y-base.y)*2.1,0.,1.22);
     float flex=uv.x*height*height;
     vec2 offset=base.xz-strideMark.xy;
     vec2 seat=base.xz-reedWind.xy;
     float speed=sin(reedClock*2.1+base.x*2.17+base.z*3.035);
     float brush=(1.-smoothstep(.085,1.,dot(offset,offset)))*strideMark.w;
     float beat=sin(clamp(reedWind.z*8.99,0.,3.141593))*reedWind.w*(1.-smoothstep(.06,3.8,dot(seat,seat)));
     vec2 sway=vec2(.014*speed+.008*sin(reedClock*3.1+base.z),.012*speed);
     k.xz+=flex*(sway+offset*.249*brush+seat*.151*beat);
     k.y-=flex*(brush+beat)*.047;
     vec4 mvPosition=modelViewMatrix*vec4(k,1.);
     gl_Position=projectionMatrix*mvPosition;
     reedPoint=k;
   `)
   s.fragmentShader='varying vec3 reedPoint;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      float rim=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=diffuseColor.rgb*(.063+pow(rim,2.)*.18);
      #include <opaque_fragment>
   `)
   lightFieldShader(s,'reedPoint')
 }
 return m
}
function mossCollar(fine=true){
 const {dot3,sheet,pebble,bake}=groveWorkshop()
 const dark=col(0x17221c),green=col(0x465128)
 sheet(fine?76:31,fine?7:4,(t,s)=>{
    const a=TAU*t,r=(.18+.876*s)*(1+.173*cos(a*5.)+.123*sin(7*a)+.074*sin(a*17.))
    const y=.271*pow(1-s,2.)+.057*sin(PI*s)*(.56+.49*sin(a*9.)+.188*sin(a*24.+s*9))-.056*pow(s,9)
    const c=dark.clone().lerp(green,ss(.31,.77,s)).multiplyScalar(.631+.199*cos(a*8.4+s*9.34))
    dot3(v(r*cos(a),y,r*sin(a)),c,0,1)
 })
 if(fine)for(let n=0;n<109;n++){
   const a=n*2.399,r=.606+.431*sin(3.9*n)**2,w=.017+.031*cos(6.676*n)**2
   const x=cos(a)*r,z=sin(a)*r
   pebble(x,.008+.028*(1-r),z,w,w*.678,.81*w,col(n%3?0x4e6135:0x302a2a),0,1)
   const t=n*3.272
   for(let j=0;j<4;j++){
     const angle=t+j*1.873
     const root=v(x+.033*sin(angle),.004,z+.033*cos(angle))
     const tip=root.clone().add(v(.049*sin(angle),.056+.067*sin(3*t+j)**2,.049*cos(angle)))
     const green=col(j%3?0x4c792b:0x949432)
     sheet(2,1,(u,b)=>{
       const pt=root.clone().lerp(tip,u*u)
       pt.y+=.037*sin(u*PI)
       const h=(b-.5)*(.022-.019*u)
       pt.x+=h*cos(angle);pt.z-=h*sin(angle)
       dot3(pt,green.clone().multiplyScalar(.164+.73*u))
     })
   }
 }
 return bake()
}
// Binding cord, short accordion folds of paper, stamped ornament and
// individual tassel strands. The colors echo the plunge that they grant.
function treeCord(fine=true){
 const {dot3,sheet,thread,pebble,bake}=groveWorkshop()
 const hemp=col(0xc09149),cord=col(0x5c2614),gilt=col(0xffc15e),silk=col(0xede2c6),scarlet=col(0xc83616)
 const belt=(u,r=0,h=0)=>{
    const a=u*TAU,k=.405+.012*cos(5*a)+.016*sin(3*a)+r,y=.81+.089*cos(a*4)+h
    return v(.043+sin(a)*k,y,-.178+cos(a)*k)
 }
 for(let j=0;j<(fine?3:1);j++){
    const angle=t=>TAU*(t*21+j/3)
    thread(t=>fine?belt(t,.019*cos(angle(t)),.019*sin(angle(t))):belt(t),fine?168:53,5,fine?.0187:.037,(t,w)=>hemp.clone().lerp(gilt,.21*j+.13*sin(w)))
 }
 if(fine)for(let s of sg)thread(t=>belt(t,.012,s*.042),92,4,.0068,scarlet)
 for(let n=0;n<8;n++){
    const u=n/8,phase=TAU*u,tangent=v(cos(phase),0,-sin(phase)),forward=v(sin(phase),0,cos(phase))
    const q=belt(u,.037)
    if(fine)for(let j of [-1,0,1]){
      const root=q.clone().addScaledVector(tangent,j*.014)
      thread(t=>root.clone().addScaledVector(axis,.059*cos(TAU*t)).addScaledVector(forward,.021*sin(TAU*t)-.018),10,4,.008,j?cord:gilt)
    }
    if(n%2===1){
       for(let j=0;j<5;j++){
          const base=q.clone().addScaledVector(axis,-.042-.048*j).addScaledVector(forward,.032*j).addScaledVector(tangent,j%2?.017:-.017)
          sheet(1,1,(t,b)=>{
             const p=base.clone().addScaledVector(axis,-t*.058).addScaledVector(forward,t*.033).addScaledVector(tangent,(b-.5)*.056+t*.034*(j%2?-1:1))
             dot3(p,silk.clone().multiplyScalar(j%2?.66:.97))
          })
       }
    }else{
       const end=q.clone().addScaledVector(forward,.037).addScaledVector(axis,-.119)
       thread(t=>q.clone().lerp(end,t),3,5,.012,cord)
       pebble(...end.toArray(),.036,.05,.036,gilt)
       for(let j of fine?[-4,-3,-2,-1,0,1,2,3,4]:[0]){
          thread(t=>end.clone().addScaledVector(axis,-.038-.184*t).addScaledVector(forward,.081*t).addScaledVector(tangent,j*(.003+.006*t)),2,3,t=>fine?.005-.002*t:.019+.012*t,!fine||j%3?scarlet:gilt)
       }
    }
 }
 return bake()
}
const plantLayers=[]
function plantFrame(){
 // Only change tessellation beyond sword range. Keep a hysteresis band
 // and the same anchors, tint, scale and pose on either side of the swap.
 for(let state of plantLayers){
   const {high,low,markers,visibleFrom}=state
   let dirty=!state.primed
   for(const anchor of markers){
      const on=(p.x-anchor.x)**2+(p.z-anchor.z)**2<(anchor.near?visibleFrom+2:visibleFrom)**2
      if(on!==anchor.near){anchor.near=on;dirty=true}
   }
   if(!dirty)continue
   state.primed=true
   high.count=low.count=0
   for(let {matrix,near} of markers){
      const m=near?high:low
      m.setMatrixAt(m.count++,matrix)
   }
   for(let m of [low,high]){
      m.visible=!!m.count
      if(m.visible){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();m.boundingSphere.radius+=.364}
   }
 }
}
function plantBatch(geo,farGeo,m,anchors,mirrored=false){
 const high=new T.InstancedMesh(geo,m,anchors.length),low=new T.InstancedMesh(farGeo,m,anchors.length)
 for(const o of [high,low]){
    o.receiveShadow=true;o.layers.set(1)
    o.count=0;o.visible=false
    scene.add(o)
 }
 if(mirrored){
    const bounce=new T.InstancedMesh(farGeo,m,anchors.length)
    bounce.layers.set(3)
    anchors.forEach((g,i)=>bounce.setMatrixAt(i,g));bounce.computeBoundingSphere()
    scene.add(bounce)
 }
 const markers=anchors.map(g=>({x:g.elements[12],z:g.elements[14],matrix:g,near:false}))
 plantLayers.push({high,low,markers,visibleFrom:mirrored?13:10,primed:false})
}
function dressGrove(){
 const fittings=mat(0xffffff,.627,.17,{vertexColors:true,side:T.DoubleSide})
 fittings.onBeforeCompile=s=>{
    s.uniforms.naturalMap={value:stone};s.uniforms.lichen={value:fractureField}
    s.vertexShader='varying vec3 cordPoint;varying float naturalDye;\n'+s.vertexShader.replace('#include <project_vertex>',`
      cordPoint=(instanceMatrix*vec4(transformed,1.)).xyz;
      naturalDye=uv.y;
      #include <project_vertex>
    `)
    s.fragmentShader='uniform sampler2D naturalMap,lichen;varying vec3 cordPoint;varying float naturalDye;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 fleck=texture2D(naturalMap,(cordPoint.xz+cordPoint.y*.78)*2.52).rgb;
      vec4 field=texture2D(lichen,cordPoint.xz*1.021+fleck.r*.122);
      vec3 earth=texture2D(naturalMap,cordPoint.zx*.827).rgb;
      float moss=smoothstep(.183,.57,earth.r*1.638+field.g*.61+fleck.g);
      float crumb=.023+.181*field.r+fleck.r*2.52;
      vec3 dirt=vec3(.147,.084,.032)*(.21+earth.g);
      diffuseColor.rgb=mix(diffuseColor.rgb*(.823+.684*fleck.r),mix(dirt,diffuseColor.rgb,moss)*crumb,naturalDye);
      diffuseColor.rgb+=naturalDye*vec3(.038,.041,.002)*smoothstep(.643,.89,field.b);
    `)
    lightFieldShader(s,'cordPoint')
 }
 const bases=[]
 const sprouts=reedShader(mat(0xffffff,.694,.023)),banks=new Map()
 const studies=[groundBloom(false),groundBloom(true),brackenMesh()]
 const reduced=[groundBloom(false,false),groundBloom(true,false),brackenMesh(false)]
 let state=6120677
 const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 function grow(j,x,y,z,w,rot){
   const id=j*1000+floor((x+38)/18)+8*floor((z+53)/18)
   if(!banks.has(id))banks.set(id,{j,nodes:[]})
   const size=w*(.926+.174*r())
   D.scale.set(size,w,size);D.position.set(x,y,z);D.rotation.set(.138*(r()-.5),rot,.179*(r()-.5))
   D.updateMatrix();banks.get(id).nodes.push(D.matrix.clone())
 }
 for(let [i,b] of treeShrines.entries()){
    const k=b.r/.517
    D.position.set(b.x,land(b.x,b.z),b.z)
    D.scale.setScalar(k);D.rotation.set(0,0,0);D.updateMatrix()
    bases.push(D.matrix.clone())
 }
 plantBatch(treeCord(),treeCord(false),fittings,bases,true)
 plantBatch(mossCollar(),mossCollar(false),fittings,bases,true)
 for(let b of walls){
   if(b.kind!=='maple'&&b.kind!=='rock')continue
   if(abs(b.x)>24.99||b.z>20||b.z< -46)continue
   const tree=b.kind==='maple'
   const n=tree?14:7
   for(let j=0;j<n;j++){
     const theta=j*2.399+b.z+(r()-.5)*.229
     const rad=b.r+(tree?.424:.192)+.443*r()
     const x=b.x+rad*cos(theta),z=b.z+rad*sin(theta)
     const y=land(x,z)
     if(abs(x)<3.54||z>19.71||z< -46||z< -29.8&&z> -38||y<0&&abs(x)<6.8)continue
     if(walls.some(o=>o!==b&&(x-o.x)**2+(z-o.z)**2<(o.r+.139)**2))continue
     if(j%2===0&&tree||j===3&&!tree){
        let key=x< -10?1:0
        grow(key,x,y,z,.621+.532*r(),theta)
        if(j%4===0)grow(key,x+.155*sin(theta),y,z-.155*cos(theta),.538+.236*r(),theta+1.566)
     }else grow(2,x,y,z,.73+r()*.58,theta)
   }
 }
 for(const {j,nodes} of banks.values()){
    plantBatch(studies[j],reduced[j],sprouts,nodes)
 }
}

