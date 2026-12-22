// The last vigil. Each blade releases one light. Re-use the same geometry
// in the hall, in the rising fleet and at the defeated fighter's position.
const vigil={
  light:0,goal:0,base:0,start:-1,span:0,
  chime:0,memory:[],folds:[],plan:[],total:0
}
function paperForm(){
 const pos=[],tints=[],ix=[],N=12
 // Radius, height, brightness. Negative weights carry the separate
 // black lacquer, crown and cord colors through the same draw.
 const band=(r,h,c)=>{
   let idx=pos.length/3
   for(let j=0;j<N;j++){
     let a=j*TAU/N
     pos.push(r*sin(a),h,r*cos(a));tints.push(c)
     if(!idx)continue
     let next=(j+1)%N
     ix.push(idx+j-N,idx+next-N,idx+j,idx+j,idx+next-N,idx+next)
   }
 }
 for(let [r,h,c] of [
   [.01,-.875,-2],[.083,-.864,-2],[.031,-.609,-2],[.031,-.587,-1],
   [.24,-.574,-1],[.255,-.519,-1],[.289,-.502,-3],
   [.289,-.483,.315],[.397,-.336,.701],[.436,-.199,1.083],
   [.45,.033,1.421],[.434,.24,1.371],[.374,.384,.959],
   [.282,.476,.488],[.28,.478,-3],[.316,.511,-3],
   [.31,.524,-1],[.258,.537,-1],[.259,.584,-1],[.005,.594,-1]
 ])band(r,h,c)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('paper',new T.Float32BufferAttribute(tints,1))
 geo.setIndex(ix)
 return geo
}
function lanternKit(count){
 const geometry=paperForm()
 const material=new T.ShaderMaterial({
   side:T.DoubleSide,
   vertexShader:`
    attribute float paper;
    varying vec3 dye,local;
    varying float stripe,dist;
    void main(){
     vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);
     local=position;dye=instanceColor;stripe=paper;dist=-mv.z;
     gl_Position=projectionMatrix*mv;
    }`,
   fragmentShader:`
    varying vec3 dye,local;
    varying float stripe,dist;
    void main(){
     float a=atan(local.x,local.z);
     float h=local.y;
     vec3 light;
     if(stripe<0.){
       light=stripe< -2.5?vec3(.621,.266,.037):stripe< -1.5?vec3(.387,.029,.006):vec3(.029,.013,.01);
     }else{
       float width=clamp(.839*fwidth(h),.002,.145);
       float cote=cos(a*12.);
       float rib=smoothstep(.966-width*.566,1.,cote);
       float pleat=cos(113.*h);
       vec3 core=pow(dye,vec3(1.052))*1.12+vec3(.052,.031,.011);
       light=mix(dye*.319,core,clamp(stripe*.715,0.,1.))*stripe*1.46;
       light*=1.+.085*pleat*(1.-smoothstep(.004,.052,width));
       light*=1.-rib*.866*(1.-smoothstep(.044,.144,width));
       // Lacquer blossom repeated around the four faces.
       vec2 q=vec2(asin(sin(2.*a))*.222,h+.012);
       float r=length(q);
       float petal=.124+.037*cos(atan(q.x,q.y)*5.);
       float crest=(1.-smoothstep(petal-width,petal+width,r))*smoothstep(.025,.038+width,r);
       float outline=1.-smoothstep(.006,.006+width,abs(r-.183));
       light=mix(light,vec3(.187,.04,.008),.8*max(crest,outline)*(1.-smoothstep(.026,.085,width)));
     }
     light=mix(light,vec3(.692,.286,.167),smoothstep(27.,98.,dist)*.424);
     gl_FragColor=vec4(light,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
 })
 const body=new T.InstancedMesh(geometry,material,count)
 const aura=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,
   vertexShader:`
    varying vec2 U;varying vec3 tint;
    void main(){
     vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
     float d=length(instanceMatrix[0].xyz);
     center.xy+=position.xy*d*3.86;
     tint=instanceColor;U=uv-.5;
     gl_Position=projectionMatrix*center;
    }`,
   fragmentShader:`
    varying vec2 U;varying vec3 tint;
    void main(){
     float radius=dot(U,U);
     float a=exp(-19.*radius)*(1.-smoothstep(.139,.246,radius));
     gl_FragColor=vec4(tint*.647,a*.29);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
 }),count)
 body.frustumCulled=aura.frustumCulled=false
 body.count=aura.count=0
 body.setColorAt(0,col(0xff913c))
 aura.instanceColor=body.instanceColor
 aura.instanceMatrix=body.instanceMatrix
 body.instanceMatrix.setUsage(T.DynamicDrawUsage);body.instanceColor.setUsage(T.DynamicDrawUsage)
 scene.add(body,aura)
 return {body,aura}
}
function memoryWall(){
 // Columns are half a metre deep at most. Keep them behind the back row
 // of beams, outside the player's head and wall spring clearance.
 const panel=group(scene,0,4.876,-47.843)
 const blueWood=mat(0x171b28,.456,.361,{normalMap:rough,normalScale:new T.Vector2(.143,.126)})
 box(panel,blueWood,0,.026,-.036,11.38,3.54,.102)
 for(let y of [-1.76,-1.685,1.654,1.753]){
   box(panel,brass,0,y,.057,11.428,.034,.064)
   box(panel,lacquer,0,y-.036,.064,11.462,.061,.084)
 }
 const violet=mat(0x432433,.547,.41)
 // One atlas holds the engraved names, initials and geometric family seals.
 const ink=document.createElement('canvas'),pen=ink.getContext('2d')
 ink.width=1536;ink.height=1536
 const cards=[],N=11
 for(let j=0;j<N;j++){
   const e=mobs[j]
   const x=(j===10?0:(j%2?1:-1)*(5-floor(j/2)))*.998
   const c=col(roster[e.id][3])
   const label=roster[e.id][0].toUpperCase()
   
   const attribute=roster[e.id][4].toUpperCase()
   const bright=col(0xff9b54).lerp(c,.33)
   const cx=(j%6)*256,cy=floor(j/6)*768
   pen.save();pen.translate(cx+128,cy+384)
   let bg=pen.createLinearGradient(-115,-369,105,369)
   bg.addColorStop(0,'#2c2437');bg.addColorStop(.4,'#0e111c');bg.addColorStop(1,'#302037')
   pen.fillStyle=bg;pen.fillRect(-128,-384,256,768)
   pen.lineWidth=1.96;pen.strokeStyle='#c48d54'
   for(let k of [14,22])pen.strokeRect(-128+k,-384+k,256-2*k,768-2*k)
   pen.fillStyle='#ffdc9d';pen.font='bold 34px Georgia';pen.textAlign='center'
   pen.fillText(label,0,142,195)
   pen.fillStyle='#efd09b';pen.font='600 17px Segoe UI'
   pen.fillText(attribute,0,182,177)
   let alpha='#'+bright.getHexString()
   function seal(y,r,n,spokes){
    pen.save();pen.translate(0,y)
    pen.strokeStyle=alpha;pen.lineWidth=2.3
    for(let d of [r,r*.861,r*.25]){
      pen.beginPath();pen.arc(0,0,d,0,TAU);pen.stroke()
    }
    pen.fillStyle='#'+c.getHexString()
    for(let k=0;k<n;k++){
      pen.rotate(TAU/n)
      pen.beginPath();pen.moveTo(0,-r*.274)
      pen.lineTo(-r*.145,-r*.44)
      pen.lineTo(0,-r*(k%2&&spokes?.565:.792))
      pen.lineTo(r*.145,-r*.44);pen.closePath()
      pen.stroke();if(k%2===0)pen.fill()
    }
    pen.restore()
   }
   seal(-249,77,5+j%6,j%3)
   for(let k=0;k<7;k++){
    pen.fillStyle=k===3?alpha:'#96724b'
    pen.save();pen.translate(0,218+k*17);pen.rotate(.7854)
    const r=k===3?7:3;pen.fillRect(-r,-r,r*2,r*2);pen.restore()
   }
   pen.restore()
   let geo=new T.PlaneGeometry(.831,2.77),uv=geo.attributes.uv
   for(let i=0;i<uv.count;i++){
    uv.setXY(i,(cx+3+250*uv.getX(i))/1536,1-(cy+4+760*(1-uv.getY(i)))/1536)
   }
   geo.translate(x,.046,.128);cards.push(geo)
   for(let i of sg){
     box(panel,gilt,x+i*.434,.03,.079,.03,2.791,.108)
     box(panel,violet,x,1.429*i+.03,.101,.932,.086,.092)
     box(panel,brass,x,1.476*i+.03,.1,.821,.021,.111)
     for(let k of sg)box(panel,gilt,x+i*.358,k*1.428+.03,.163,.057,.057,.039).rotation.z=PI*.25
   }
   rod(panel,gilt,v(x,.394,.133),v(x,.194,.218),.009,.008,7)
   vigil.memory.push({x,e,c,bright})
 }
 merge(panel)
 let paper=new T.CanvasTexture(ink)
 paper.colorSpace=T.SRGBColorSpace;paper.anisotropy=4
 const cards3d=mesh(panel,mergeGeometries(cards),new T.MeshBasicMaterial({map:paper}))
 cards3d.castShadow=false
 panel.traverse(q=>q.castShadow=false)
 // A braided lintel, three rows of rails and interlocking carved brackets.
 for(let side of sg){
   let crook=group(scene,side*5.31,7.472,-42.98)
   canopy(side*5.31,-42.98,1.721,4.87,7.33)
   for(let index=0;index<4;index++){
     const z=-3.652+index*2.42
     for(let i of sg){
       box(crook,lacquer,i*1.171,.037,z,.246,.197,2.56)
       box(crook,brass,i*1.171,-.051,z,.272,.048,2.565)
       const block=box(crook,red,i*.946,.148,z,.55,.211,.68)
       block.rotation.y=PI/4
     }
     box(crook,red,0,.157,z,3.421,.209,.264)
     box(crook,gilt,0,.043,z,3.36,.051,.241)
   }
   merge(crook);crook.traverse(q=>q.castShadow=false)
 }
}


// For the falling warrior, keep all parts attached to their own joints
// until the salute ends. Groups of plates release together in the updraft.
function disassembly(f){
 let slots=new Map()
 f.root.traverse(q=>{
   if(!q.isMesh)return
   if(!slots.has(q.parent))slots.set(q.parent,[])
   slots.get(q.parent).push(q)
 })
 const sections=[]
 let i=0
 for(const [joint,plates] of slots){
   const t=i*2.399963,dt=.5+.5*sin(i*7.28)
   const leaf={joint,plates,offset:.12*dt,angle:t,wind:.34+.57*(.5+.5*sin(2.84*i)),
      radial:v(cos(t),0,sin(t)),spin:v(.47+sin(t),.33*cos(t),1).normalize()}
   sections.push(leaf);i++
 }
 return sections
}
const scatterPose=new T.Matrix4(),scatterTilt=new T.Quaternion(),scatterPos=v(),scatterSize=v(),scatterOrigin=v()
function loosenArmor(){
 for(let e of mobs){
   if(!e.memorial||e.dead<.268||e.dead>1.17||!e.f.actor.visible)continue
   for(let leaf of e.shell){
     const u=sat((e.dead-.268-leaf.offset)/.774)
     if(!u)continue
     const f=ss(.0,1,u),s=max(.002,1-ss(.084,.851,u))
     scatterSize.setScalar(s)
     scatterOrigin.setFromMatrixPosition(leaf.joint.matrixWorld)
     scatterTilt.setFromAxisAngle(leaf.spin,(1.67+leaf.wind)*f)
     scatterPos.copy(scatterOrigin).multiplyScalar(-s).applyQuaternion(scatterTilt).add(scatterOrigin)
     scatterPos.addScaledVector(leaf.radial,(.398+leaf.wind*.22)*sin(PI*f))
     scatterPos.y+=.33*f-leaf.wind*f*.45
     scatterPose.compose(scatterPos,scatterTilt,scatterSize)
     for(let q of leaf.plates)q.matrixWorld.premultiply(scatterPose)
   }
 }
}
function beginVigil(){
 // A local sequence keeps the scenery and the initial spacing unchanged.
 let state=8721
 function roll(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
 for(let i=0;i<164;i++){
   let x,z,base,limit,size,speed
   if(i<54){
     // The first lights rise out of the reflecting pools either side of the
     // inlaid walks. Leave an open lane in front of the player's eye.
     x=(i%2?1:-1)*(2.302+roll()*4.42)
     z=-[.17,10.81,23.784][i%3]-roll()*[4.64,7.552,1.56][i%3]
     base=.094;limit=19+roll()*9;size=.218+roll()*.334;speed=.616+roll()*.91
   }else{
     let a=TAU*(i-54)/110+roll()*.053,r=24+roll()*34
     x=sin(a)*r;z=cos(a)*r-11.56
     base=4.213+roll()*6;limit=25+roll()*29;size=.321+roll()*.714;speed=.678+roll()*1.27
   }
   let tone=pickSky(i,roll())
   vigil.plan.push({i,x,z,base,limit,size,speed,tone,delay:1.04+roll()*6.85,turn:TAU*roll()})
 }
 for(let e of mobs){e.shell=disassembly(e.f)}
 vigil.kit=lanternKit(200)
 vigil.shreds=new T.InstancedMesh(mapleGeo,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}),286)
 vigil.shreds.setColorAt(0,col(0xff9f42))
 vigil.shreds.count=0;vigil.shreds.frustumCulled=false;scene.add(vigil.shreds)
 for(let i=0;i<26;i++){
   let a=2.39996*i
   vigil.folds.push({u:roll(),x:sin(a),z:cos(a),y:roll()*1.69,w:roll()*.079+.042,r:roll()*.385+.185})
 }
 memoryWall()
}
function pickSky(i,k){
 const c=col([0xeb4919,0xff9a32,0xda2811,0xffb03e,0xff6419][i%5])
 return c.multiplyScalar(.714+k*.619)
}
function resetVigil(){
 Object.assign(vigil,{light:0,goal:0,base:0,start:-1,span:0,chime:0,total:0})
 daybreak.value=0
 for(let e of mobs)e.memorial=false
}
function changeSky(goal,seconds){
 vigil.base=vigil.light;vigil.goal=goal;vigil.start=sim;vigil.span=seconds
}
function finishIsland(){
 winTime=sim||.001
 changeSky(1,8.7)
 // Dismiss any shots already in flight so the victory walk stays peaceful.
 for(let b of bolts)if(!b.player)b.life=0
 activeBell=true;nextRing=sim
 p.hp=200;p.focus=100;p.endurance=100
 waveBurst(p.x,p.y+.113,p.z,9.85,0xffc767)
 notice('Eleven blades at rest',3.282)
 for(let hz of [82.41,123.47,165.81,246.94])tone('sine',hz*1.019,hz,.086,3.8,0,.043)
}
const closingBells=[
  [0,329.63,-.421],[.64,440,.17],[1.37,493.88,-.11],[2,659.26,.36],
  [3.65,739.99,-.48],[4.12,659.26,.311],[4.813,554.36,.259],
  [5.66,493.88,-.197],[6.58,329.63,.377],[7.94,440,-.224],[8.22,659.26,.14]
]
function vigilTick(){
 if(!winTime)return
 const u=sim-winTime
 vigil.light=lerp(vigil.base,vigil.goal,ss(0,vigil.span,sim-vigil.start))
 daybreak.value=vigil.light
 while(vigil.chime<closingBells.length&&u>=closingBells[vigil.chime][0]){
   const [beat,hz,pan]=closingBells[vigil.chime++]
   if(beat===3.65)notice('Dawn over the Glass Sea',3.14)
   if(beat===8.22){
     p.bellCD=0
     notice('The last bell can turn the sky',3.4)
   }
   bow(hz*.5,2.7,.087,pan,.012)
   tone('sine',hz*1.002,hz,.068,1.74,0,.024)
   tone('sine',hz*2.012,hz*2,.021,1.26,.013,.028)
 }
}
const eclipseMist=scene.fog.color.clone(),sunriseMist=col(0xf0af8d),
      lastSun=sun.color.clone(),dawnSun=col(0xffcb96),
      lastMoon=moon.color.clone(),dawnMoon=col(0xc5ddfa),
      emberDye=col(0xff7228),petalDye=col(0xffbb60)
const lampMix=col(0xffffff)
function lightVotive(x,y,z,scale,wind,tint,sway=0){
 if(scale<.007)return
 const i=vigil.total++
 D.position.set(x,y,z);D.rotation.set(.068*sin(wind*1.145),wind,sway)
 D.scale.set(scale,scale*1.119,scale);D.updateMatrix()
 vigil.kit.body.setMatrixAt(i,D.matrix);vigil.kit.body.setColorAt(i,tint)
}
function vigilFrame(t){
 setPavingJewels()
 const {kit,light,shreds}=vigil
 scene.fog.color.copy(eclipseMist).lerp(sunriseMist,light)
 scene.fog.density=.0147+.00217*light
 sun.color.copy(lastSun).lerp(dawnSun,light)
 sun.intensity=3.85+1.163*light
 moon.color.copy(lastMoon).lerp(dawnMoon,light)
 moon.intensity=1.82-.113*light
 vigil.total=0
 let j=0
 for(let m of vigil.memory){
   const {x,e,c,bright}=m
   if(!e.memorial)continue
   const age=e.dead
   lampMix.copy(bright).lerp(c,.758)
   lightVotive(x,4.933,-47.631,.249*ss(.457,1.212,age),.026*sin(t*2.6+e.j),lampMix,.029*cos(t*1.477+e.j))
   if(age>5.33)continue
   const a=ss(.4,5.25,age)
   const root=e.y+e.air*(1-ss(0,.633,age))
   const roof=overhead(e.x,e.z,.642)
   let y=root+1.092+6.6*a
   const fade=1-ss(min(roof-.66,root+5.98),min(roof-.199,root+7.61),y)
   const size=ss(.318,.993,age)*fade
   const away=ss(.563,1.726,hypot(e.x-p.x+.274*sin(4*a+e.j)*a,e.z-p.z+.368*a,y-1.6-p.y+.658*p.duck))
   lampMix.copy(c).lerp(emberDye,.39)
   lightVotive(e.x+.274*sin(4*a+e.j)*a,y,e.z+.368*a,.575*size*away,t*.68+e.j,lampMix,.124*sin(t*1.99+e.j))
   if(age>2.42)continue
   for(const f of vigil.folds){
     const u=(age-.168-f.u*.427)/(1.31+f.u*.482)
     if(u<=0||u>=1)continue
     const a=ss(0,1,u)*4.84,rot=sin(a),h=cos(a)
     const r=(.24+f.r*sin(PI*u))*(1-.832*u*u)
     const y=root+.273+f.y*(1-u)+1.825*u
     const scale=f.w*ss(0,.141,u)*(1-ss(.71,1,u))
     D.position.set(e.x+(f.x*h+f.z*rot)*r,y,e.z+(f.z*h-f.x*rot)*r)
     D.rotation.set(3.71*u+f.x,7.145*u+f.y,u+f.z);D.scale.setScalar(scale)
     D.updateMatrix();shreds.setMatrixAt(j,D.matrix)
     lampMix.copy(petalDye).lerp(c,.51-.446*f.x).multiplyScalar(1.241+f.u)
     shreds.setColorAt(j++,lampMix)
   }
 }
 // The load frame has zero instances and prepares both shader variants.
 shreds.visible=!!j||!window.ready;shreds.count=j
 if(j){shreds.instanceMatrix.needsUpdate=true;shreds.instanceColor.needsUpdate=true}
 if(winTime){
   for(let lamp of vigil.plan){
     if(economy&&lamp.i>87)break
     const age=t-winTime-lamp.delay
     if(age<0)continue
     const u=(age*lamp.speed/lamp.limit)%1,v=(lamp.turn+age*.526)
     const size=lamp.size*ss(0,.045,u)*(1-ss(.78,1,u))
     const x=lamp.x+sin(v)*.441+u*u*1.259,z=lamp.z+cos(v*.719)*.4
     const y=lamp.base+u*lamp.limit+.095*sin(v*.43)
     const range=hypot(x-p.x,z-p.z,y-p.y-1.62)
     let distanceFade=ss(.602,1.941,range)
     if(lamp.i>=54&&y<11)distanceFade*=ss(4,13,range)
     lightVotive(x,y,z,size*distanceFade,v*.431,lamp.tone,.124*sin(v*.865))
   }
 }
 kit.body.count=kit.aura.count=vigil.total
 kit.body.visible=kit.aura.visible=vigil.total>0||!window.ready
 if(vigil.total){
   kit.body.instanceMatrix.needsUpdate=true
   kit.body.instanceColor.needsUpdate=true
 }
}

