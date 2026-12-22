// Stonework of the Glass Sea. A joined, irregular fracture field drives the
// seams, exposed strata, oxidized deposits and porosity at three scales.
// Keep the layout seed independent of every decision about craftsmanship.
function seamTexture(){
 let state=10981
 const roll=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const size=512,ns=64,N=7,samples=Float32Array.from({length:ns*ns},roll)
 function noise(x,z,mask=63){
   let i=floor(x),j=floor(z),a=ss(0,1,x-i),b=ss(0,1,z-j)
   let r=(j&mask)<<6,t=((j+1)&mask)<<6
   return lerp(lerp(samples[r+(i&mask)],samples[r+((i+1)&mask)],a),lerp(samples[t+(i&mask)],samples[t+((i+1)&mask)],a),b)
 }
 let X=[],Y=[],tint=[]
 for(let i=0;i<N*N;i++){X.push(.13+roll()*.74);Y.push(.13+roll()*.74);tint.push(roll())}
 const buffer=new Uint8Array(4*size*size)
 for(let row=0,j=0;row<size;row++)for(let i=0;i<size;i++){
  const u=i/size,w=row/size
  let a=noise(u*64,w*64),b=noise(u*128,w*128),m=noise(64*w+12,u*64),s=roll()
  let x=u*N+.07852*a+.284*noise(u*16,w*16,15)+.033*b+.008*s
  let y=w*N+.061*m+.291*noise(w*16+3,u*16,15)+.031*a+.014*s
  let ix=floor(x),iy=floor(y),d1=8,d2=8,I=0
  for(let n=iy-1;n<=iy+1;n++)for(let p=ix-1;p<=ix+1;p++){
   let k=(p+N)%N+((n+N)%N)*N,dx=p+X[k]-x,dy=n+Y[k]-y,d=dx*dx+dy*dy
   if(d<d1){d2=d1;d1=d;I=k}else if(d<d2)d2=d
  }
  let clearance=sqrt(d2)-sqrt(d1)
  let fade=noise(u*16+14,w*16,15)
  buffer[j++]=255*(1-ss(.003,.051+.021*a,clearance))*ss(.19,.62,fade+.057*b)
  buffer[j++]=255*(.65*tint[I]+.24*fade+.11*a)
  buffer[j++]=255*(.46*fade+.247*a+.193*b+.10*s)
  buffer[j++]=255*ss(0,.188,clearance)
 }
 let t=new T.DataTexture(buffer,size,size)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true
 return t
}
const fractureField=seamTexture()

// Planes cut through an eroded column, with the most broken material near
// the foot. The cut at the crown doubles as the mantle target.
function faultBlock(i){
 const g=new T.IcosahedronGeometry(1,6),pos=g.attributes.position
 const cutters=[]
 for(let j=0;j<7;j++){
   let a=(j+.21*sin(j*91+i))*TAU/7
   cutters.push([cos(a),.145*sin(j*43-i),sin(a),.839+.073*sin(j*12.23+i*23)])
   cutters.push([cos(a+.46)*.85,.54+.32*sin(j*9-i),sin(a+.46)*.85,.98+.11*cos(i*7.9-j*7.2)])
 }
 cutters.push([.245*cos(i*3),1,.198*sin(i*3),.922+.128*sin(i*4.77)])
 for(let k=0;k<pos.count;k++){
  const x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k)
  let d=1.124+.069*cos(x*4+i)*sin(y*4.71+z*2.9)
  for(let [a,b,c,h] of cutters){
   const proj=x*a+y*b+z*c
   if(proj>.05)d=min(d,h/proj)
  }
  let layer=y*d+.146*x+.231*z
  d+=.023*sin(layer*24+i)+.017*cos(layer*52-x*3)+.018*sin(z*18+x*8-y*43)
  d-=.092*(1-ss(.013,.109,abs(layer-.19-.249*sin(4*i))))
  const lean=y*.166*cos(.4+i*3)
  pos.setXYZ(k,d*x+lean,d*y+.016*sin(x*12+i-z*7)+.006*cos(z*48+x*22),d*z+.083*y*sin(3*i))
 }
 g.computeVertexNormals()
 return g
}
const quarryShapes=Array.from({length:6},(_,i)=>faultBlock(i))
const faceBasalt=mat(0xffffff,.82,.055,{map:stone})
faceBasalt.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{joints:{value:fractureField},cleave:{value:rough}})
 s.vertexShader='varying vec3 faultPos;varying float footY;\n'+s.vertexShader.replace('#include <project_vertex>',`
 #include <project_vertex>
 faultPos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 footY=faultPos.y-instanceMatrix[3].y-.218;`)
 s.fragmentShader='varying vec3 faultPos;varying float footY;uniform sampler2D joints,cleave;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec3 pStone=faultPos;
 vec3 surface=normalize(cross(dFdx(pStone),dFdy(pStone)));
 vec3 weight=pow(abs(surface),vec3(3.));
 weight/=weight.x+weight.y+weight.z;
 pStone.y+=pStone.x*.126-.24*pStone.z;
 vec2 rX=pStone.zy*vec2(.31,.43)+.127,rY=pStone.xz*.338,rZ=pStone.xy*vec2(.349,.405);
 vec3 stoneDye=weight.x*texture2D(map,rX).rgb+weight.y*texture2D(map,rY).rgb+weight.z*texture2D(map,rZ).rgb;
 vec4 jointsDye=weight.x*texture2D(joints,rX*.56).rgba+weight.y*texture2D(joints,rY*.56).rgba+weight.z*texture2D(joints,rZ*.56).rgba;
 vec2 bandCoord=vec2(pStone.x+pStone.z*.72,pStone.y);
 vec4 veins=texture2D(joints,bandCoord*vec2(.038,.341)+stoneDye.r*.061);
 float slab=texture2D(map,bandCoord*vec2(.111,.53)+.07*stoneDye.r).g;
 float split=jointsDye.r*.673+veins.r*.536;
 float pyrite=smoothstep(.625,.85,jointsDye.g)*smoothstep(.567,.762,veins.b);
 float quartz=(1.-smoothstep(.0,.018,abs(slab-.229)))*smoothstep(.46,.79,jointsDye.b);
 float value=dot(stoneDye,vec3(.51,.32,.17));
 vec3 slate=mix(vec3(.344,.437,.542),vec3(.577,.462,.372),.88*smoothstep(.33,.733,veins.g));
 vec3 grain=slate*value*(.464+slab*1.52+.398*jointsDye.g+.324*jointsDye.a);
 grain=mix(grain,vec3(.193,.099,.025)*(.4+value*4.),pyrite);
 grain+=.144*quartz*vec3(1.,.925,.813);
 float rinse=max(1.-smoothstep(.0,.604,footY),1.-smoothstep(.04,.37,faultPos.y));
 float moss=clamp(rinse*.666+max(surface.y,0.)*.379+.17,0.,1.)*smoothstep(.38,.655,.48*jointsDye.b+.32*veins.b+.2*value);
 grain=mix(grain,vec3(.16,.255,.073)*(.04+slab*1.88+jointsDye.b*.23),moss);
 diffuseColor.rgb=max(vec3(.004),grain*(1.-min(.82,split))*(1.-.49*rinse));
 `).replace('#include <normal_fragment_maps>',`
 vec2 cutX=texture2D(cleave,rX).xy-.5,cutY=texture2D(cleave,rY).xy-.5,cutZ=texture2D(cleave,rZ).xy-.5;
 vec3 detail=weight.x*vec3(0.,cutX.y,cutX.x)+weight.y*vec3(cutY.x,0.,cutY.y)+weight.z*vec3(cutZ,0.);
 vec3 gn=surface-(detail-surface*dot(detail,surface))*1.28;
 vec3 dx=dFdx(faultPos),dy=dFdy(faultPos);
 vec3 ds=cross(dy,surface),dt=cross(surface,dx);
 float fissure=.0044*split-.0027*jointsDye.a;
 vec3 broken=gn+((dFdx(fissure)*ds+dFdy(fissure)*dt)/max(.000001,dot(dx,ds)));
 normal=normalize(mat3(viewMatrix)*broken);
 `).replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor-.416*rinse-.14*veins.b+.16*moss,.277,.94);
 `)
 duelingLight.bind(s,"faultPos",".54")
}


// Wet-cut paving. Separate vertical faces and top stones so the mapping
// remains true on the north stair. The water reflection falls away with height.
function patioFinish(){
 const m=mat(0xb1b1b8,.51,.144)
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{grainMap:{value:stone},weave:{value:rough},shineMap:{value:reflection.texture},mirrorEye:{value:proj},bruises:{value:fractureField}})
  s.vertexShader='varying vec3 patio;varying vec2 tileID;varying vec4 tileLocal;\n'+s.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  patio=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  tileID=fract(instanceMatrix[3].xz*vec2(.1977,.17651));
  tileLocal=vec4(position.xz,instanceMatrix[0].x,instanceMatrix[2].z);`)
  s.fragmentShader='varying vec3 patio;varying vec2 tileID;varying vec4 tileLocal;uniform sampler2D grainMap,weave,shineMap,bruises;uniform mat4 mirrorEye;\n'+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec3 slabPlane=normalize(cross(dFdx(patio),dFdy(patio)));
  vec2 bed=patio.xz;
  if(abs(slabPlane.y)<.51)bed=vec2(abs(slabPlane.x)>.57?patio.z:patio.x,patio.y);
  vec2 stoneUV=bed+tileID;
  vec3 mineral=texture2D(grainMap,stoneUV*.454).rgb;
  vec2 micro=texture2D(weave,stoneUV*.484).xy-.5;
  float salt=texture2D(grainMap,patio.xz*.099+.044*micro).r;
  vec4 wear=texture2D(bruises,stoneUV*.238+.017*micro);
  vec4 dust=texture2D(bruises,stoneUV*.773);
  float brittle=smoothstep(.33,.664,wear.b*.73+.27*tileID.y);
  vec2 tileEdge=(.5-abs(tileLocal.xy))*tileLocal.zw;
  float edge=min(tileEdge.x,tileEdge.y);
  float rim=1.-smoothstep(.002,.021+.038*dust.b,edge);
  float pits=(1.-smoothstep(.057,.12,mineral.r))*smoothstep(.35,.76,dust.g);
  float fault=(wear.r+.29*dust.r)*brittle*.816+pits*.4;
  float pool=smoothstep(.111,.32,salt+.037*micro.x+.059*wear.b);
  vec3 stoneColor=vec3(.166,.191,.227)*(.752+salt*1.52)+mineral*.617;
  stoneColor+=vec3(.146,.146,.11)*rim*smoothstep(.247,.64,dust.b);
  stoneColor+=vec3(.184,.106,.039)*smoothstep(.676,.839,dust.b)*brittle;
  diffuseColor.rgb*=stoneColor*(.926+.099*wear.g-.252*pool)*max(.28,1.-fault*.78);
  diffuseColor.rgb*=.656+.344*smoothstep(.002,.034,edge);
  float cutHeight=-.0025*fault-.0023*rim*(1.-dust.b);
  `).replace('#include <normal_fragment_maps>',`
  vec3 dx=dFdx(patio),dy=dFdy(patio);
  vec3 ds=cross(dy,slabPlane),dt=cross(slabPlane,dx);
  vec3 stoneSlope=(dFdx(cutHeight)*ds+dFdy(cutHeight)*dt)/max(.000001,dot(dx,ds));
  vec3 cutNormal=abs(slabPlane.y)>.51 ? vec3(micro.x,0.,micro.y) : (abs(slabPlane.z)>.57 ? vec3(micro,0.) : vec3(0.,micro.yx));
  normal=normalize(normal+mat3(viewMatrix)*(cutNormal*(.61-.37*pool)-stoneSlope));
  `).replace('#include <roughnessmap_fragment>',`
  #include <roughnessmap_fragment>
  roughnessFactor=clamp(.634+.15*dust.b-.424*pool+.18*rim,.233,.843);
  `).replace('#include <opaque_fragment>',`
  vec4 mx=mirrorEye*vec4(patio.x,0.,patio.z,1.);
  vec3 ref=texture2D(shineMap,clamp(mx.xy/mx.w*.5+.5+micro*.051,0.,1.)).rgb;
  float fresnel=pow(1.-abs(normalize(cameraPosition-patio).y),3.);
  float flatRock=smoothstep(.69,.994,slabPlane.y)*(1.-smoothstep(.29,1.08,patio.y));
  outgoingLight+=ref*(.023+.18*fresnel)*(.111+.883*pool)*flatRock;
  #include <opaque_fragment>`)
  duelingLight.bind(s,"patio",".699")
 }
 return m
}
function paverGeometry(){
 let pos=[],uv=[],faces=[]
 // A broad flat top and two rounded shoulder cuts. Keep the corner chips
 // asymmetrical. Splitting the top seam prevents a dome normal on the slab.
 const loop=[[-.90,-1],[-1,-.923],[-1,.967],[-.965,1],[.936,1],[1,.914],[1,-.939],[.971,-1]]
 for(let [r,y] of [[.5,-.13],[.5,.105],[.489,.122],[.478,.129],[.456,.13]]){
   for(let [x,z] of loop){
    let idx=pos.length/3
    if(idx>=8){
     let next=idx%8===7?idx-7:idx+1
     faces.push(idx-8,next-8,idx,idx,next-8,next)
    }
    pos.push(r*x,y,r*z);uv.push(r*x,r*z)
   }
 }
 for(let i=33;i<=38;i++)faces.push(32,i,i+1)
 let g=new T.BufferGeometry()
 g.setIndex(faces);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 return g
}


// Four independent carved insignia share one atlas, one lighting model
// and one draw. Canvas here is a UV layout for grooves on real metal.
function crestMetal(){
 const side=low?512:1024,C=document.createElement('canvas')
 C.width=C.height=side*2
 const b=C.getContext('2d',{alpha:false})
 const ink='#111629',bronze='#ad6934',foil='#efbf77',pale='#fff1bc'
 const disk=(r,c,x=0,y=0)=>{b.beginPath();b.arc(x,y,r,0,TAU);b.fillStyle=c;b.fill()}
 const stroke=(c,w)=>{b.lineWidth=w;b.strokeStyle=c;b.stroke()}
 const line=(r,c,w)=>{b.beginPath();b.arc(0,0,r,0,TAU);stroke(c,w)}
 const repeat=(N,paint)=>{
   b.save()
   for(let j=0;j<N;j++){paint(j);b.rotate(TAU/N)}
   b.restore()
 }
 function polygon(c,...points){
   b.beginPath()
   for(let i=0;i<points.length;i+=2)b.lineTo(points[i],points[i+1])
   b.closePath();b.fillStyle=c;b.fill()
 }
 const colors=['#153852','#116268','#391c40','#7c2021']
 for(let j=0;j<4;j++){
   b.save();b.translate((j%2+.5)*side,(floor(j/2)+.5)*side);b.scale(side/1024,side/1024)
   b.fillStyle=ink;b.fillRect(-512,-512,1024,1024)
   disk(486,'#4e2a21')
   disk(416,colors[j])
   for(let k=0;k<8;k++)line(401-26*k,'#152131',3)
   repeat(88,k=>{
    b.fillStyle=k%2?foil:bronze
    b.fillRect(-2,-473,4,k%2?10:17)
    b.fillRect(-2,-441,4,10)
   })
   repeat(11,()=>{
     b.save()
     b.rotate(PI/11)
     polygon(foil,-78,-441,0,-453,78,-441,0,-432)
     polygon(ink,-54,-441,0,-447,54,-441,0,-437)
     disk(5,foil,0,-442)
     b.restore()
   })
   for(const [r,w] of [[476,6],[468,2],[429,3],[418,7],[406,2],[192,5],[180,3]])line(r,foil,w)
   repeat(22,k=>{
     b.beginPath();b.moveTo(0,-201);b.bezierCurveTo(-26,-265,-58,-273,-36,-333)
     b.quadraticCurveTo(-4,-384,0,-400);b.quadraticCurveTo(4,-384,36,-333);b.bezierCurveTo(58,-273,26,-265,0,-201)
     b.fillStyle=k%2?ink:'#522d26';b.fill();stroke(k%2?bronze:foil,3.8)
     b.beginPath();b.moveTo(0,-228);b.bezierCurveTo(-67,-329,-11,-327,0,-386)
     b.bezierCurveTo(11,-327,67,-329,0,-228);stroke(bronze,3)
     if(k%2){
       disk(13,foil,0,-326);disk(9,colors[j],0,-326)
       polygon(foil,0,-307,-6,-282,0,-246,6,-282)
     }else{
       polygon(foil,0,-238,-17,-310,0,-367,17,-310)
       polygon(bronze,0,-238,-17,-310,0,-367)
     }
     b.rotate(PI/22)
     polygon(foil,0,-246,-9,-368,0,-398,9,-368)
     disk(6,pale,0,-221)
     b.rotate(-PI/22)
   })
   disk(172,ink);line(168,bronze,4)
   repeat(66,()=>disk(2.6,foil,0,-159))
   if(j===0){
     // The broken eclipse over the southern gate.
     disk(128,foil)
     disk(108,ink,18,-9)
     disk(82,colors[j],18,-9)
     b.save();b.translate(14,-12)
     repeat(8,i=>{let h=i%2?50:112;polygon(pale,0,-h,-15,-6,0,0,15,-6)})
     disk(28,bronze);disk(21,ink);disk(13,pale)
     b.restore()
   }else if(j===1){
     // Three currents entering the pool.
     repeat(3,()=>{
       b.beginPath();b.moveTo(0,0);b.bezierCurveTo(94,8,105,-128,0,-141)
       b.bezierCurveTo(96,-151,167,-62,118,28);b.quadraticCurveTo(89,101,0,0)
       b.fillStyle=foil;b.fill()
       disk(44,foil,24,-58);disk(25,colors[j],24,-58);disk(11,pale,27,-59)
     })
   }else if(j===2){
     // Snow flower with pierced leaves.
     repeat(6,()=>{
       b.beginPath();b.moveTo(0,-14);b.quadraticCurveTo(-66,-73,0,-144)
       b.quadraticCurveTo(66,-73,0,-14);b.fillStyle=foil;b.fill()
       polygon(ink,0,-42,-14,-77,0,-124,14,-77)
       disk(7,pale,0,-78);disk(8,bronze,49,-85)
     })
     disk(37,foil);disk(28,colors[j]);disk(16,pale)
   }else{
     // The eleven-fold crown under the bell.
     repeat(11,()=>{
       polygon(foil,0,-142,-21,-81,0,-45,21,-81)
       polygon(bronze,0,-142,-21,-81,0,-45)
       disk(7,ink,0,-86)
     })
     disk(54,bronze);disk(45,pale);disk(39,colors[j]);disk(25,foil)
   }
   b.restore()
 }
 // Gently brushed enamel, with enough wear to break up direct highlights.
 let state=511
 b.globalAlpha=.13
 for(let k=0;k<8200;k++){
   state=Math.imul(state,16807)>>>0
   let x=(state%65536)/65536*C.width,y=(state>>>16)/65536*C.height
   b.fillStyle=state%2?'#141629':'#ffce87'
   b.fillRect(x,y,1+state%14,1)
 }
 const enamel=new T.CanvasTexture(C)
 enamel.colorSpace=T.SRGBColorSpace;enamel.anisotropy=8
 const m=mat(0xffffff,.39,.5,{map:enamel,bumpMap:enamel,bumpScale:.00183})
 m.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 discP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ndiscP=(modelMatrix*vec4(position,1.)).xyz;')
   s.fragmentShader='varying vec3 discP;\n'+s.fragmentShader
   duelingLight.bind(s,"discP",".704")
   s.uniforms.scratch={value:stone}
   s.fragmentShader='uniform sampler2D scratch;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float wear=texture2D(scratch,vMapUv*5.7).g;
   diffuseColor.rgb*=.664+1.74*wear;
   `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(.565-.274*diffuseColor.r+.17*wear,.268,.654);
   `)
 }
 return m
}
const memorialInlay={last:-1}
function setPavingJewels(){
 let mask=0
 for(let e of mobs)if(e.memorial)mask|=1<<e.j
 if(mask===memorialInlay.last)return
 memorialInlay.last=mask
 const {gems,embers}=memorialInlay
 for(let [i,e] of mobs.entries()){
   let tone=col(roster[e.id][3])
   for(let j=0;j<4;j++){
     let k=i+11*j
     gems.setColorAt(k,e.memorial?tone.clone().multiplyScalar(2.51):col(0x161522))
     embers.setColorAt(k,e.memorial?tone:col(0))
   }
 }
 gems.instanceColor.needsUpdate=embers.instanceColor.needsUpdate=true
 embers.visible=!!mask
}
function castInsignia(field){
 const trim=group(field),lacquer=crestMetal()
 const lens=lit(0xffffff)
 lens.toneMapped=false
 lens.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 cabochon;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ncabochon=position;')
   s.fragmentShader='varying vec3 cabochon;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    float peak=smoothstep(.32,.954,cabochon.y);
    float facet=.692+.278*cos(atan(cabochon.z,cabochon.x)*8.);
    float glint=1.-smoothstep(.087,.276,length(cabochon.xz+vec2(.27,.29)));
    outgoingLight=outgoingLight*(.079+.32*peak+.25*facet*(1.-peak))+.58*glint+.008*facet;
    #include <opaque_fragment>`)
 }
 const gems=memorialInlay.gems=new T.InstancedMesh(ballGeo,lens,44)
 const embers=memorialInlay.embers=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:haze,transparent:true,opacity:.52,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}),44)
 const d=new T.Object3D()
 let l=0
 for(let [j,z] of [11.5,-8,-21.5,-41].entries()){
   const y=land(0,z),rad=z===-41?3.05:z>0?2.45:1.415
   const disc=new T.CircleGeometry(rad*.877,96),uv=disc.attributes.uv
   for(let i=0;i<uv.count;i++){
     uv.setXY(i,(.5+.938*(uv.getX(i)-.5)+j%2)*.5,(.5+.938*(uv.getY(i)-.5)+1-floor(j/2))*.5)
   }
   mesh(trim,disc,lacquer,0,y+.010,z).rotation.x=-PI/2
   for(let [r,wide] of [[1,.012],[.976,.006],[.881,.013],[.851,.006],[.752,.009],[.343,.009],[.278,.005]]){
     const hoop=mesh(trim,new T.TorusGeometry(rad*r,wide,5,96),r===1||r===.343?gilt:brass,0,y+.014,z)
     hoop.rotation.x=PI/2
   }
   for(let i=0;i<11;i++){
     const a=i*TAU/11,x=sin(a)*rad*.813,Z=z-cos(a)*rad*.813
     mesh(trim,new T.CylinderGeometry(rad*.041,rad*.05,.013,16),brass,x,y+.016,Z)
     ball(trim,gilt,x,y+.02,Z,.036*rad,.012,.036*rad)
     d.position.set(x,y+.028,Z);d.scale.set(.031*rad,.015,.031*rad);d.rotation.set(0,0,0)
     d.updateMatrix();gems.setMatrixAt(l,d.matrix)
     d.position.y+=.018;d.scale.setScalar(rad*.326);d.rotation.x=-PI/2;d.updateMatrix()
     embers.setMatrixAt(l++,d.matrix)
   }
   for(let k=0;k<88;k++){
     const a=k*TAU/88, r=rad*.928
     let o=mesh(trim,new T.OctahedronGeometry(1),k%4?brass:gilt,r*sin(a),y+.015,z-r*cos(a))
     o.scale.set(rad*(k%4?.013:.025),.006,rad*(k%4?.019:.036));o.rotation.y=-a
   }
 }
 merge(trim)
 for(let o of trim.children)o.castShadow=false
 gems.name='Eleven lights';embers.name='Enamel glow'
 field.add(gems,embers)
}


// Thread the stair with copper edges and compass stars. The land() function
// remains a ramp for the eye and collision, the sole settles on each tread.
function inlaidRoute(){
 const bronze=scatter(unitStone,brass,false,field),head=scatter(new T.SphereGeometry(1,9,5),gilt,false,field)
 const enamel=scatter(unitStone,mat(0x103036,.425,.322,{map:stone}),false,field)
 const point=scatter(new T.OctahedronGeometry(1),gilt,false,field)
 for(let s of sg){
  for(let i=0;i<16;i++){
   let z=-30-i*.5,h=.22+(i+.5)*.165
   if(i%4===0){
     bronze(s*1.697,h-.042,z-.005,2.799,.013,.028)
     bronze(s*1.697,h-.081,z-.005,2.799,.009,.027)
     point(s*.16,h-.06,z-.002,.109,.039,.023)
   }
   for(let x of [1.617,2.802]){
     bronze(s*x,h+.006,z-.26,.019,.01,.46)
     point(s*x,h+.014,z-.248,.044,.008,.085)
   }
   bronze(s*2.88,h+.006,z-.267,.01,.011,.451)
   for(let x of [1.617,2.853])head(s*x,h-.068,z-.009,.027,.027,.023)
   if(i%4===3){
     bronze(s*1.226,h+.006,z-.11,2.235,.009,.021)
     point(s*1.23,h+.012,z-.11,.113,.009,.051)
   }
   if(s===1&&i%4===0){
     point(0,h-.065,z-.006,.072,.054,.03)
     head(0,h-.065,z+.013,.028,.028,.026)
   }
  }
  for(const [a,b] of [[-19.74,-10.06],[-26,-23.26]]){
   const count=Math.round((b-a)/.812),step=(b-a)/count
   for(let i=0;i<count;i++){
    let z=a+step*(i+.5)
    enamel(s*1.333,.131,z,.153,.01,step-.013)
    for(let d of sg){
      bronze(s*1.333+.082*d,.136,z,.018,.012,step-.012)
      head(s*1.333,.143,z+d*step*.394,.018,.009,.018)
      point(s*1.333,.142,z+step*d*.16,.021,.005,.089)
    }
    point(s*1.333,.143,z,.053,.008,.072)
   }
  }
  for(let [x,z,r] of [[0,-8,2.06],[0,-21.5,1.76]]){
    for(let side of sg){
      let length=8.186,px=s*5.602
      bronze(px,.132,z+side*(r-.11),length,.018,.039)
      bronze(px,.131,z+side*(r-.193),length,.012,.014)
      for(let j=0;j<10;j++)point(s*(1.73+.846*j),.139,z+side*(r-.152),.092,.009,.055)
    }
  }
 }
}
function treadSurface(z){
 const h=(-30-z)*2
 if(h<-.25)return .22
 if(h>16.25)return 2.86
 let cut=Math.round(h)
 let here=max(0,cut-.5),next=min(16,cut+.5)
 return .22+.165*lerp(here,next,ss(-.202,.202,h-cut))
}
function placeFeet(e,f){
 if(f.y>.365||e.dead)return
 const angle=f.spin+PI/2-e.face,ground=1-ss(.021,.365,f.y)
 for(let k of sg){
   let foot=f.feet[(k+1)/2]
   const z=e.z+((foot.z+k*.143)*cos(angle)-(foot.x+.068)*sin(angle))*e.size
   const x=e.x+((foot.z+k*.143)*sin(angle)+(foot.x+.068)*cos(angle))*e.size
   let height=land(x,z)
   if(e.z< -29.18&&e.z> -38.82)height=treadSurface(z)
   else if(abs(x)<2.78){
     for(let [j,z0] of [11.5,-8,-21.5,-41].entries()){
       if(abs(z-z0)<3.1&&hypot(x,z-z0)<(j===0?2.16:j===3?2.683:1.246)){height+=.011;break}
     }
   }
   foot.terrain=(sat((height-e.y)/e.size,-.204,.228)-.016)*ground
 }
}

// The courtyard sun is cached. Rasterize the close sword rigs on a separate
// orthographic map so their silhouettes follow the current pose, even in a
// vault, without asking the entire temple and garden to recast every frame.
const duelingLight=(()=>{
 const res=1024,half=12.8,pitch=2*half/res
 const camera=new T.OrthographicCamera(-half,half,half,-half,.1,43)
 const atlas=new T.WebGLRenderTarget(res,res,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false})
 const coords=new T.Matrix4(),on={value:0}
 const mount=new T.MeshBasicMaterial({side:T.DoubleSide,fog:false,toneMapped:false})
 mount.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','gl_FragColor=vec4(vec3(1.-gl_FragCoord.z),1.);')
 }
 camera.layers.set(2)
 const lightDir=v(-21,27,-33.9).normalize()
 const right=v().crossVectors(axis,lightDir).normalize(),up=v().crossVectors(lightDir,right).normalize()
 const center=v()
 let initialized=false
 function paint(){
   on.value=0
   if(economy||!mobs.some(e=>e.casts))return
   if(!initialized){
     rigidPlateShader(mount)
     for(let e of mobs){
       for(let [o] of e.f.details)o.layers.enable(2)
       e.f.root.traverseVisible(o=>{if(o.isMesh&&!o.material.transparent)o.layers.enable(2)})
       for(let o of e.f.actor.children)if(o.isSkinnedMesh)o.layers.enable(2)
     }
     initialized=true
   }
   for(let e of mobs){
     e.f.actor.visible=e.casts
     if(e.casts&&!e.f.far)for(let [o,a,b] of e.f.details)o.geometry=b
   }
   center.set(p.x,p.y+1,p.z)
   let dx=center.dot(right),dy=center.dot(up)
   center.addScaledVector(right,pitch*Math.round(dx/pitch)-dx).addScaledVector(up,pitch*Math.round(dy/pitch)-dy)
   camera.position.copy(center).addScaledVector(lightDir,21)
   camera.lookAt(center);camera.updateMatrixWorld()
   coords.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   const dirty=R.shadowMap.needsUpdate
   R.shadowMap.needsUpdate=false
   scene.overrideMaterial=mount
   R.setRenderTarget(atlas);R.render(scene,camera)
   scene.overrideMaterial=null
   R.shadowMap.needsUpdate=dirty
   R.setRenderTarget(null)
   for(let e of mobs){
    if(e.casts&&!e.f.far)for(let [o,a,b] of e.f.details)o.geometry=a
    e.f.actor.visible=e.cameraVisible||e.reflected
   }
   on.value=1
 }
 function bind(s,pos,strength){
   Object.assign(s.uniforms,{duelAtlas:{value:atlas.texture},duelTransform:{value:coords},duelActive:on})
   s.fragmentShader=`
   uniform sampler2D duelAtlas;uniform mat4 duelTransform;uniform float duelActive;
   float duelShade(vec3 point){
     if(duelActive<.5)return 0.;
     float fade=1.-smoothstep(8.,11.87,length(point-cameraPosition));
     if(fade<.0005)return 0.;
     vec3 q=(duelTransform*vec4(point,1.)).xyz*.5+.5;
     float d=1.-q.z;
     vec2 e=vec2(.000753,.000284);
     vec4 depth=vec4(texture2D(duelAtlas,q.xy+e).x,texture2D(duelAtlas,q.xy-e).x,
                     texture2D(duelAtlas,q.xy+vec2(e.y,-e.x)).x,texture2D(duelAtlas,q.xy+vec2(-e.y,e.x)).x);
     return fade*.25*dot(smoothstep(vec4(-.00047),vec4(.00143),depth-d),vec4(1.));
   }
   `+s.fragmentShader
   if(pos!=='discP')lightFieldShader(s,pos)
   if(pos==='W')s.fragmentShader=s.fragmentShader.replace('c*=.34+.66*','c*=1.-.317*duelShade(W);\n  c*=.34+.66*')
   else s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
     float intensity=clamp(dot(outgoingLight,vec3(.44,.49,.07))*1.89,.72,1.);
     outgoingLight*=vec3(1.)-`+strength+`*vec3(1.,.928,.791)*intensity*duelShade(`+pos+`);
     #include <opaque_fragment>`)
 }
 return {paint,bind}
})()
duelingLight.bind(sea.material,'W')


// Resolve the last few centimetres between the sole and the floor. Keep the
// contact patch below an airborne foot, then fade it as the foot rises.
const soleLight=(()=>{
 const dust=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),
  new T.MeshBasicMaterial({map:haze,color:0x100c10,transparent:true,opacity:.93,depthWrite:false}),22)
 const world=new T.Object3D(),q=v()
 dust.count=0;dust.frustumCulled=false;dust.layers.set(1);dust.renderOrder=18
 scene.add(dust)
 return ()=>{
  let index=0
  for(let e of mobs){
    if(!e.cameraVisible||e.dead>.47||e.air>.33)continue
    for(let [,,boot] of e.f.legs){
      q.set(.072,.006,0).applyMatrix4(boot.matrixWorld)
      let stair=q.z> -38&&q.z< -30
      let level=stair?.22+.165*(.5+floor((-30-q.z)*2)):land(q.x,q.z)
      let weight=(1-ss(.044,.334,q.y-level))*(1-ss(0,.46,e.dead))
      if(weight<.036)continue
      const matrix=boot.matrixWorld.elements
      world.rotation.y=atan2(-matrix[2],matrix[0])
      world.position.set(q.x,max(.009,level+.021),q.z)
      world.scale.set(.744*weight*e.size,1,.432*weight*e.size)
      world.updateMatrix();dust.setMatrixAt(index++,world.matrix)
    }
  }
  dust.count=index;dust.instanceMatrix.needsUpdate=!!index
 }
})()

