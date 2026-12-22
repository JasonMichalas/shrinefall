// Stone path lights. The shadow, picture on the paper and metal chassis
// are independent batches. All use the same bases in the collision map.
const lampBatches=new Map()
function lamp(x,z,k=1){
  const node=group(gates,x,land(x,z),z)
  node.scale.setScalar(k);node.updateMatrix()
  const key=floor(x/22)+12*floor(z/20)
  if(!lampBatches.has(key))lampBatches.set(key,[])
  lampBatches.get(key).push(node.matrix.clone())
  return node
}
const lightClock={value:0},callingEmber={value:new T.Vector4(0,0,9,0)}
function ricePaper(){
 // The same feather crest will reappear in the wings of the spirit.
 const art=document.createElement('canvas')
 art.width=384;art.height=512
 const pen=art.getContext('2d')
 const wash=pen.createRadialGradient(192,257,16,192,257,288)
 wash.addColorStop(0,'#fff3c9');wash.addColorStop(.64,'#ffd891');wash.addColorStop(.9,'#eb7027');wash.addColorStop(1,'#763020')
 pen.fillStyle=wash;pen.fillRect(0,0,384,512)
 for(let i=0;i<512;i+=5){pen.fillStyle='rgba(129,68,31,.18)';pen.fillRect(0,i,384,1)}
 pen.lineWidth=7;pen.strokeStyle='#632e14'
 pen.strokeRect(17,21,350,470)
 pen.lineWidth=3;pen.strokeRect(27,31,330,450)
 for(let i=0;i<4;i++){
   pen.fillStyle='#974322'
   pen.beginPath();pen.arc(192,249,125+i*10,.073+i%2*.143,Math.PI-.051);pen.stroke()
   pen.beginPath();pen.arc(192,249,125+i*10,Math.PI+.053,Math.PI*2-.073-i%2*.143);pen.stroke()
 }
 pen.translate(192,249)
 pen.fillStyle='#7d2013'
 for(let d of [-1,1]){
    pen.save();pen.scale(d,1)
    for(let i=0;i<5;i++){
      pen.beginPath();pen.moveTo(6,25+i*5)
      pen.quadraticCurveTo(32,-10+i*18,64+i*10,-86+i*24)
      pen.quadraticCurveTo(75+i*9,-3+17*i,6,42+i*3)
      pen.closePath();pen.fill()
    }
    for(let r of [0,1]){
      pen.beginPath();pen.moveTo(8,28);pen.quadraticCurveTo(73-33*r,63,59-38*r,97+13*r)
      pen.quadraticCurveTo(36-37*r,63,4,50);pen.fill()
    }
    pen.restore()
 }
 pen.beginPath();pen.moveTo(-1,51);pen.quadraticCurveTo(-31,-22,-9,-41);pen.quadraticCurveTo(2,-56,33,-29)
 pen.lineTo(9,-29);pen.quadraticCurveTo(1,-13,15,20);pen.fill()
 pen.fillStyle='#ffdb75';pen.beginPath();pen.arc(0,-38,3,0,TAU);pen.fill()
 pen.beginPath();pen.arc(1,-79,21,0,TAU);pen.fillStyle='#9f3014';pen.fill()
 for(let dir of [-1,1])for(let n=-4;n<5;n++){
    pen.save();pen.translate(n*36,191*dir);pen.rotate(.7854)
    pen.fillRect(-10,-10,20,20);pen.restore()
 }
 const tex=new T.CanvasTexture(art)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6
 const m=new T.MeshBasicMaterial({map:tex,color:0xfff6d2})
 m.onBeforeCompile=s=>{
   s.uniforms.sparkTime=lightClock;s.uniforms.callingEmber=callingEmber
   s.vertexShader='varying vec2 lanternBase;\n'+s.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     lanternBase=instanceMatrix[3].xz;
   `)
   s.fragmentShader='varying vec2 lanternBase;uniform float sparkTime;uniform vec4 callingEmber;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float f=5.28*sparkTime+lanternBase.x*2.39+lanternBase.y;
    float h=length(lanternBase-callingEmber.xy);
    float dipped=1.-smoothstep(.15,.83,h);
    float heat=max(0.,callingEmber.w);
    float awake=1.-smoothstep(0.,2.15,callingEmber.z);
    diffuseColor.rgb*=vec3(3.57,2.38,1.44)*(1.12+.053*sin(f)+.031*sin(1.47*f))*(1.-dipped*heat*.879);
    diffuseColor.rgb+=dipped*awake*vec3(1.,.452,.092)*.86;
   `)
 }
 return m
}
function paneGeometry(){
  const o=new T.Group()
  for(let i=0;i<4;i++){
    let a=PI*.5*i
    mesh(o,new T.PlaneGeometry(.271,.372),pale,.138*sin(a),.925,.138*cos(a)).rotation.y=a
  }
  return dyeParts(o)
}
// The projecting square cornice has a carved thumbnail and four raised
// corners. Use a single folded section for one course of the cap.
function buildLamp(fine){
  const o=new T.Group(),n=fine?12:8
  const night=mat(0x151d27),tile=mat(0x253243),highlight=mat(0xe4ac4f),base=mat(0x2d303a),accent=mat(0x8c3220)
  const {rod,tube}=fine?forged:distantForge
  function taper(m,y,r,Y,w,oct=false){
    const q=forged.rod(o,m,v(0,y,0),v(0,Y,0),r*(oct?1:1.414214),w*(oct?1:1.414214),oct?n:4)
    if(!oct)q.rotation.y=PI/4
  }
  for(const [m,y,r,Y,w] of [
    [night,-.046,.283,.053,.283],[base,.053,.283,.082,.256],
    [brass,.082,.246,.096,.246],[night,.096,.235,.164,.227],
    [tile,.164,.227,.211,.184],[highlight,.211,.193,.226,.194],
    [base,.226,.172,.31,.141],[night,.532,.108,.604,.159],
    [brass,.604,.159,.622,.19],[night,.622,.19,.691,.195],
    [brass,.691,.231,.713,.231],[tile,.713,.221,.749,.198],
    [brass,1.102,.184,1.127,.211],[night,1.127,.211,1.149,.292]
  ])taper(m,y,r,Y,w)
  taper(night,.266,.144,.592,.121,true)
  for(const y of [.302,.339,.534,.561])taper(brass,y,.144,y+.015,.144,true)
  if(fine)for(let i=0;i<n;i++){
     let a=TAU*(i+.5)/n
     const cut=mesh(o,new T.OctahedronGeometry(),i%2?brass:highlight,.129*sin(a),.443,.129*cos(a))
     cut.rotation.y=a;cut.scale.set(.026,.078,.008)
  }
  // Individually tapered roof ribs and fine gold line below the eaves.
  function cap(m,h,r,H,R,d1,d2){
    const q=[],ix=[],uv=[]
    for(let s=0;s<4;s++)for(let j=0;j<=n;j++){
      const a=s*PI*.5,t=j*2/n-1,rise=pow(abs(t),4.7),v=q.length/3
      for(let [radius,Y,M] of [[r,h,d1],[R,H,d2]]){
         let ridge=fine&&j%2?.003:0
         q.push(radius*(t*cos(a)+sin(a)),Y+M*rise+ridge,radius*(cos(a)-t*sin(a)));uv.push(j/n,radius)
      }
      if(j)ix.push(v-2,v,v-1,v-1,v,v+1)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(q,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(ix);g.computeVertexNormals();mesh(o,g,m)
  }
  cap(night,1.142,.244,1.127,.302,.038,.061)
  cap(brass,1.127,.302,1.151,.303,.061,.061)
  cap(tile,1.15,.303,1.194,.153,.061,.005)
  cap(tile,1.194,.153,1.331,.061,.005,.005)
  taper(brass,1.322,.068,1.371,.077,true);taper(night,1.371,.062,1.408,.044,true)
  taper(highlight,1.4,.039,1.452,.069,true);taper(brass,1.452,.069,1.548,.006,true)
  for(let x of sg)for(let z of sg){
    const a=.15*x,b=.15*z
    panel(o,night,a,.932,b,.038,.397,.038)
    if(fine){
      panel(o,brass,a*1.07,.931,b*1.07,.021,.386,.023)
      for(let y of [.767,1.083])panel(o,accent,a,y,b,.056,.031,.056)
    }
    const end=v(.312*x,1.221,.312*z)
    tube(o,brass,[v(.041*x,1.327,.041*z),v(.145*x,1.201,.145*z),v(.249*x,1.194,.249*z),end],.012,7)
    if(fine){
      rod(o,brass,end,v(end.x,1.086,end.z),.005,.005,5)
      rod(o,highlight,v(end.x,1.114,end.z),v(end.x,1.074,end.z),.013,.028,7)
      rod(o,accent,v(end.x,1.073,end.z),v(end.x,1.007,end.z),.012,.003,6)
    }
    const jewel=mesh(o,new T.OctahedronGeometry(),highlight,...end.toArray())
    jewel.scale.set(.022,.037,.022)
  }
  return dyeParts(o)
}
function setLanterns(){
  const paper=ricePaper(),stone=mat(0xffffff,.39,.538,{vertexColors:true,side:T.DoubleSide})
  buildLightField();chasingOnLamp(stone)
  const lamps=[[buildLamp(true),stone,1],[buildLamp(false),stone,3],[paneGeometry(),paper,0]]
  for(const batch of lampBatches.values())for(const [g,m,layer] of lamps){
    const o=new T.InstancedMesh(g,m,batch.length)
    o.layers.set(layer)
    batch.forEach((v,i)=>o.setMatrixAt(i,v))
    o.receiveShadow=m===stone;o.castShadow=m===stone&&layer===3
    o.computeBoundingSphere()
    if(m===paper)o.layers.enable(1)
    gates.add(o)
  }
  for(let f of markerLamps){
    const flame=glow(f,0xff6824,0,.957,0,2.545,.556)
    fires.push(flame)
  }
}
function beaconLight(t){
 lightClock.value=t
 for(let i=0;i<fires.length;i++){
    const p=fires[i].parent.position,q=callingEmber.value
    const wick=abs(p.x-q.x)+abs(p.z-q.y)<.2?1-.84*q.w:1
    fires[i].material.opacity=wick*(.476+.034*sin(t*3+i))
 }
}

// Spatial lookup for the path lights. Each cell stores the exact location
// and size of its closest lamp. Evaluate the lighting at the fragment, never
// from the cell center. The 42 lamps cost one read on the three receivers.
const wickGrid={value:null},wingLight={value:new T.Vector4(0,0,0,0)}
function buildLightField(){
 const w=256,h=320
 const data=new Uint16Array(w*h*4)
 const best=new Float32Array(w*h).fill(99)
 for(const lamp of markerLamps){
   const {x,y,z}=lamp.position,k=lamp.scale.x,u=floor((x+32)*4),b=floor((z+53)*4)
   const record=[x,y+.928*k,z,k].map(n=>T.DataUtils.toHalfFloat(n))
   for(let j=b-11;j<=b+11;j++)for(let i=u-11;i<=u+11;i++){
     if(j<0||i<0||i>=w||j>=h)continue
     const dist=((i+.5)*.25-32-x)**2+((j+.5)*.25-53-z)**2,id=j*w+i
     if(dist>=best[id])continue
     data.set(record,4*id);best[id]=dist
   }
 }
 const tex=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType)
 tex.needsUpdate=true
 wickGrid.value=tex
}
function lightFieldShader(s,pos){
 Object.assign(s.uniforms,{wickGrid,callingEmber,lightClock,wingLight})
 s.fragmentShader=`
 uniform sampler2D wickGrid;
 uniform vec4 callingEmber,wingLight;
 uniform float lightClock;
 vec3 lampWash(vec3 wp,vec3 norm,vec3 color,vec3 diffuse){
    vec2 uv=(wp.xz+vec2(32.,53.))/vec2(64.,80.);
    vec4 lamp=texture2D(wickGrid,uv);
    if(lamp.w>.01){
       vec3 ray=lamp.xyz-wp;
       float d2=dot(ray,ray);
       if(d2<5.64){
          vec2 offset=abs(ray.xz)/lamp.w;
          float span=max(offset.x,offset.y);
          float ground=ray.y/lamp.w;
          float footing=(1.-smoothstep(.243,.562,span))*smoothstep(.48,.91,ground);
          color*=1.-.84*footing;
          float heat=1.-.91*callingEmber.w*(1.-smoothstep(.24,.84,length(lamp.xz-callingEmber.xy)));
          float phase=5.28*lightClock+lamp.x*2.39+lamp.z;
          heat*=1.+.037*sin(phase)+.023*sin(phase*1.47);
          float light=max(0.,dot(norm,ray)*inversesqrt(d2+.023));
          float edge=1.-smoothstep(1.43,5.64,d2);
          // Lattice shadow from the corner posts and a soft occlusion
          // below the gallery of the lantern.
          float slat=.49+.51*smoothstep(.03,.286,abs(offset.x-offset.y));
          float ao=smoothstep(.255,.583,span);
          vec3 warmth=vec3(1.,.352,.097);
          vec3 glint=normalize(normalize(cameraPosition-wp)+normalize(ray));
          float spec=pow(max(0.,dot(norm,glint)),27.);
          color+=warmth*heat*edge*ao*slat*(diffuse*(2.344*light+.186)+.081*spec)/(.62+d2);
       }
    }
    if(wingLight.w>.001){
       vec3 r=wingLight.xyz-wp;
       float d=dot(r,r);
       color+=vec3(1.,.261,.045)*wingLight.w*diffuse*max(.032,dot(norm,r))*(1.-smoothstep(.8,8.2,d))/(.48+d);
    }
    return color;
 }
 `+s.fragmentShader
 if(pos==='W'){
   s.fragmentShader=s.fragmentShader.replace('c*=.34+.66*',`
      c=lampWash(W+vec3(wave.x,0.,wave.y)*2.65,normalize(vec3(wave.x*7.,1.,wave.y*7.)),c,vec3(.119,.147,.162));
      c*=.34+.66*`)
 }else s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight=lampWash(`+pos+`,inverseTransformDirection(normal,viewMatrix),outgoingLight,diffuseColor.rgb);
   #include <opaque_fragment>`)
}
function chasingOnLamp(stone){
 stone.onBeforeCompile=s=>{
   s.uniforms.chasePattern={value:rough}
   s.uniforms.callingEmber=callingEmber
   s.uniforms.lightClock=lightClock
   s.vertexShader='varying vec3 carvedLamp;varying vec2 wickLocation;\n'+s.vertexShader.replace('#include <project_vertex>',`
       carvedLamp=position;wickLocation=instanceMatrix[3].xz;
       #include <project_vertex>
   `)
   s.fragmentShader='varying vec3 carvedLamp;varying vec2 wickLocation;uniform sampler2D chasePattern;uniform vec4 callingEmber;uniform float lightClock;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 q=carvedLamp;
     vec2 local=vec2(q.x+q.z,q.y)+vec2(q.x-q.z,q.z)*.146;
     vec3 roughGold=texture2D(chasePattern,local*1.894).rgb;
     float bite=smoothstep(.421,.824,roughGold.g+roughGold.b*.24);
     float face=max(abs(q.x),abs(q.z));
     float top=smoothstep(1.147,1.158,q.y)*(1.-smoothstep(1.31,1.34,q.y));
     float ribs=abs(fract(min(abs(q.x),abs(q.z))/max(.017,face)*5.)-.5);
     float trace=(1.-smoothstep(.027,.09,ribs))*top;
     diffuseColor.rgb*=.72+.682*roughGold.r+.052*bite;
     diffuseColor.rgb+=trace*vec3(.071,.064,.043);
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(.489-.133*bite-.16*trace,.21,.56);
   `).replace('#include <opaque_fragment>',`
     float heat=1.-.94*callingEmber.w*(1.-smoothstep(.09,.61,length(wickLocation-callingEmber.xy)));
     float flicker=1.+.063*sin(lightClock*5.28+wickLocation.x*2.39+wickLocation.y);
     float ember=1.-smoothstep(.121,.367,abs(q.y-.931));
     outgoingLight+=heat*flicker*vec3(.197,.058,.012)*ember*(1.-smoothstep(1.11,1.21,q.y)*.86)*(.46+.76*bite);
     #include <opaque_fragment>
   `)
 }
}
