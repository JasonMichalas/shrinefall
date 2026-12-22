// Close-range portraits. The planes of a menpo, the knot below the ear
// and the motif on the gauntlet belong to a fighter, not a team color.
const portraitStyles=[
 // shell, inset, iris, skin, horn sweep, brow slope, cheek relief, rays
 [0x14293e,0x0d767c,0x4abcc9,0xc88963,.009,.042,0,8],
 [0x4a1515,0xb72a13,0xc16b2b,0xc38359,.019,.121,0,8],
 [0x191c3b,0x65528c,0x988be2,0xe2a179,.002,.013,1,6],
 [0x432820,0xad6a1e,0xec9741,0x985e45,.044,.142,2,9],
 [0x461931,0xd54765,0xa0562a,0xd69774,.007,-.048,3,5],
 [0x092e2e,0x4d8739,0x71aa62,0x996145,.006,.007,4,7],
 [0x251337,0x67348f,0xb481f2,0xc47a58,.019,.062,5,6],
 [0x351b1b,0xbd4518,0xe29932,0xad6a4e,.044,.162,2,10],
 [0x142f48,0x377c96,0x3bafc7,0xf2ba96,.008,-.064,4,5],
 [0x120f16,0x9a1f12,0xff682f,0x9e5e47,.059,.175,6,11],
 [0x0c2927,0x206445,0x5bc297,0xa66c46,.033,.078,3,7],
 [0x162241,0x375692,0x437ab5,0xc98e6b,.009,.055,1,9]
]
const faceInk=mat(0x100f19,.483,.141),knotBrass=mat(0xc89352,.356,.446),
 paleGold=mat(0xffda8c,.263,.485),sealBone=mat(0xffe6bc,.353,.152,{side:T.DoubleSide}),
 gripHide=mat(0x171728,.711,.142)
const carvingMaterials=new Map()
function detailMetal(c){
 if(!carvingMaterials.has(c)){
   let m=mat(c,.367,.431)
   finishMaterial(m,2);carvingMaterials.set(c,m)
 }
 return carvingMaterials.get(c)
}
// Parametric curved patches are shared by all face and glove variants.
// The winding below runs along local U and then V.
function chasedSheet(parent,m,n,k,give){
 const P=[],UV=[],I=[]
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
   const a=i/n,b=j/k,[point,u=a,w=b]=give(a,b)
   P.push(point.x,point.y,point.z);UV.push(u,w)
   if(i*j){
     const idx=j*(n+1)+i
     I.push(idx-n-2,idx-n-1,idx-1,idx-n-1,idx,idx-1)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(P,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(UV,2))
 g.setIndex(I);g.computeVertexNormals()
 return mesh(parent,g,m)
}
// A sloping eye opening on each side of the nose. Both surfaces carry the
// same material but opposite signed U so the irises can follow one subject.
function paintEyes(id){
 const spec=portraitStyles[id]
 const iris=mat(0xffffff,.45,.031)
 const gaze={value:new T.Vector4(0,0,0,0)}
 const tint={value:col(spec[2])},skin={value:col(spec[3])}
 iris.userData.look=gaze
 iris.customProgramCacheKey=()=>'iris-our-island-3'
 iris.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{gaze,irisTint:tint,skinBase:skin})
   s.vertexShader='varying vec2 eyeArc;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     eyeArc=uv;
   `)
   s.fragmentShader='varying vec2 eyeArc; uniform vec4 gaze; uniform vec3 irisTint,skinBase;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float side=sign(eyeArc.x);
     float u=abs(eyeArc.x)-1.;
     float x=u*2.-1.,y=eyeArc.y*2.-1.;
     float aa=clamp(fwidth(x)*.63,.011,.197);
     float blink=clamp(gaze.z,0.,1.);
     float angry=gaze.w;
     float arc=sqrt(max(0.,1.-x*x));
     float crease=.084*x+.083*angry*x-.093;
     float upper=crease+(.526-.18*angry)*arc;
     float lower=crease-.311*arc;
     upper=mix(upper,lower,blink);
     float gap=min(y-lower,upper-y);
     float inside=smoothstep(-aa,aa,gap)*smoothstep(.0,.17,arc)*(1.-blink);
     vec2 q=vec2((x+.181-side*gaze.x)*1.79,y+.034-gaze.y);
     float r=length(q)*.697;
     float phase=atan(q.y,q.x);
     float groove=.82+.129*sin(18.*phase+27.*r)+.06*sin(31.*phase+53.*r);
     vec3 ringTint=irisTint*groove*(.6+.95*smoothstep(.03,.286,r));
     vec3 ink=vec3(.007,.004,.008);
     vec3 iris=mix(ink,ringTint,smoothstep(.154,.187,r)*(1.-smoothstep(.291,.381,r)));
     vec3 white=mix(vec3(.264,.164,.142),vec3(.68,.57,.53),smoothstep(.0,.187,gap));
     vec3 bead=mix(iris,white,smoothstep(.432-aa,.432+aa,r));
     vec2 glint=q*.734-vec2(-.124*side,.143);
     float spec=(1.-smoothstep(.044,.109+aa*.37,length(glint)))+.487*(1.-smoothstep(.021,.055,length(q-vec2(.153*side,-.17))));
     bead+=spec*vec3(1.,.959,.86);
     float liner=max(.97*(1.-smoothstep(.071,.17+aa,abs(y-upper))),.61*(1.-smoothstep(.013,.083+aa,abs(y-lower))));
     float creaseMask=1.-smoothstep(.017,.048+.55*aa,abs(y+.626-.266*x));
     float creaseTaper=smoothstep(.12,.42,x)*(1.-smoothstep(.72,.93,x));
     liner+=.81*creaseMask*creaseTaper;
     float taper=smoothstep(.006,.21,arc);
     vec3 eyelid=mix(skinBase*.49,skinBase,smoothstep(.0,.61,abs(gap)+max(0.,abs(x)-1.)));
     eyelid=mix(eyelid,ink,liner*taper);
     diffuseColor.rgb=mix(eyelid,bead,inside);
   `).replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     totalEmissiveRadiance+=inside*(spec*vec3(.97,.87,.79)+.39*iris+.04*bead);
   `)
 }
 return iris
}
function visors(id,main,sash,edge,eyes,forge){
 const {rod,box,ball,tube,ring,bladeShape}=forge
 const high=forge===forged
 const root=group(),brows=[]
 const spec=portraitStyles[id],shell=detailMetal(spec[0]),enamel=detailMetal(spec[1])
 const points=spec[7],pattern=spec[6],tuft=spec[4],slope=spec[5]
 const rim=id===8||id===2||id===11?steel:paleGold
 const skin=mat(spec[3],.798,.027)
 const hardware=group(root),head=group(root)
 ball(head,skin,.019,.126,0,.197,.231,.177)
 // Convex lacquer panel. The ridge over the nose and the tucked chin
 // stand proud of the cheek plates and taper back toward the ears.
 function surface(u,w,relief=0){
   const a=abs(u),angle=1.437*u
   const y=lerp(-.093+.059*a*a,.098+.041*exp(-48*u*u)-.015*sin(PI*a)+.023*a*a,w)
   const top=.963+.061*w
   const z=.187*sin(angle)*top*(.876+.124*ss(0,.453,w))
   const ridge=(.036+.012*sin(PI*w))*exp(-14*u*u)
   const x=(.235+ridge+.013*sin(PI*w)-.031*(1-w)**2)*cos(angle)+.016+relief
   return v(x,y,z)
 }
 const row=(m,h,r,lo=-1,hi=1,offset=.0036)=>tube(hardware,m,Array.from({length:15},(_,i)=>surface(lerp(lo,hi,i/14),h,offset)),r,21)
 // U runs right to left along Z so the front normal points along +X.
 chasedSheet(head,shell,high?42:19,high?11:5,(u,w)=>[surface(1-2*u,w)])
 row(rim,.988,.0058)
 row(enamel,.909,.0071)
 row(knotBrass,.046,.0063)
 row(rim,.13,.0027,-.681,.681)
 // A folded seal in the middle of the forehead and recessed chin vents.
 const seal=(parent,x,y,z,scale,n,accent)=>{
   rod(parent,faceInk,v(x-.008,y,z),v(x+.006,y,z),scale,scale,12)
   ring(parent,rim,x+.006,y,z,scale*.91,scale*.086).rotation.y=PI/2
   for(let j=0;j<n;j++){
     let a=j*TAU/n
     let pie=mesh(parent,new T.OctahedronGeometry(),j%2?rim:accent,x+.007,y+scale*.534*cos(a),z+scale*.534*sin(a))
     pie.scale.set(.0028,scale*.277,scale*.119)
     pie.rotation.x=a
   }
   ball(parent,edge,x+.009,y,z,.004,scale*.222,scale*.222)
 }
 seal(hardware,.225,.232,0,.041,points,enamel)
 // Silhouette at the bridge and just under the eyes.
 for(let sign of sg){
   const at=(u,h,o=.006)=>surface(u*sign,h,o)
   const line=(m,data,r,off=.006)=>tube(hardware,m,data.map(([u,h])=>at(u,h,off)),r,high?14:7)
   const d=sign
   // One continuous strip of eyelid from the bridge to the temple.
   chasedSheet(head,eyes,high?29:14,high?15:7,(u,w)=>{
     // Carry the cheek all the way from hairline to bridge and tuck both
     // ends underneath the armor. Only the eye opening uses the full UV.
     const z=.188*(d>0?1-u:u)
     const h=(z-.021)/.131,ey=.059+w*.185
     const y=ey+.014*h
     const j=(ey-.133)/.082+.5
     const arch=.0092*(1-ss(.003,.084,abs(y-.14)))*ss(0,.046,z)
     const nose=.017*(1-ss(.0,.042,z))
     const x=.223-.072*h**2+arch+nose-.066*ss(1,1.279,h)-.057*ss(.178,.247,y)
     return [v(x,y,z*d),d*(1+h),j]
   })
   // The brow lives on its own joint. The inner point compresses on a windup.
   const brow=group(root,.216,.164,d*.083)
   const eyebrow=[v(.008,-.004,-.055*d),v(.006,.006,-.022*d),v(-.007,.016,.013*d),v(-.029,.025,.048*d),v(-.061,.021,.076*d)]
   tube(brow,faceInk,eyebrow,.0107,14)
   tube(brow,faceInk,eyebrow.map((q,j)=>q.clone().add(v(0,.01-.0019*j,0))),.0076,14)
   for(let k of [0,4])ball(brow,faceInk,...eyebrow[k].toArray(),.011,.0107,.009)
   rod(brow,faceInk,eyebrow[4],v(-.074,.019,d*.084),.009,.0007,9)
   merge(brow)
   brows.push(brow)

   // New layered cheek armor, turned-back ear guards and the hinge cord.
   for(let j=0;j<3;j++){
     let a=.071*j
     line(j===1?sash:rim,[[.616,.749-a],[.737,.801-a],[.895,.763-a],[1.032,.711-a]],.0033,.006)
   }
   line(knotBrass,[[.24,.037],[.348,.136],[.397,.354],[.479,.615],[.534,.876]],.0057)
   line(faceInk,[[.067,.914],[.17,.749],[.231,.486],[.187,.216]],.0077,.009)
   line(rim,[[.037,.918],[.123,.737],[.184,.511],[.157,.23]],.0034,.013)
   const ge=at(.407,.769,.012)
   ball(hardware,paleGold,ge.x,ge.y,ge.z,.008,.009,.009)
   for(let k=0;k<4;k++){
     const y=.28+k*.117
     line(faceInk,[[-.004,y],[.068,y+.026],[.146,y+.018],[.236,y+.069]],.008,.007)
     line(k%2?knotBrass:enamel,[[-.004,y-.041],[.082,y-.012],[.183,y],[.236,y+.026]],.0031,.013)
   }
   // The tapered jaw is different from the profile of the raised crest.
   if(pattern===0||pattern===2||pattern===6){
     for(let j=0;j<3;j++){
       const t=j*.157
       line(j===1?enamel:rim,[[.236,.32+t],[.362,.347+t],[.548,.523+t],[.73,.53+t]],.0053,.011)
     }
   }else if(pattern===1||pattern===4||pattern===5){
     for(let j=0;j<4;j++){
       const t=j*.117
       line(j%2?rim:enamel,[[.237,.211+t],[.392,.196+t],[.618,.334+t],[.819,.642+t*.83]],j%2?.0039:.009,.01)
     }
   }else{
     for(let j=0;j<5;j++){
       let a=j*TAU/5
       const base=at(.51,.55,.013),end=at(.51+.197*cos(a),.55+.243*sin(a),.017)
       const mid=base.clone().lerp(end,.61)
       mid.x+=.016
       rod(hardware,j%2?rim:enamel,base,mid,.004,.012,8)
       rod(hardware,j%2?rim:enamel,mid,end,.012,.001,8)
     }
     ball(hardware,paleGold,...at(.51,.55,.029).toArray(),.011,.012,.012)
   }
   if(tuft>.022){
     const a=at(.316,.19,.021),b=a.clone().add(v(.029,.059,.007*sign)),c=b.clone().add(v(-.004,tuft,.016*sign))
     rod(hardware,sealBone,a,b,.018,.012,12)
     rod(hardware,sealBone,b,c,.012,.001,12)
     ball(hardware,paleGold,a.x,a.y,a.z,.019,.018,.02)
   }
   if(pattern===3||pattern===4||pattern===1){
     let ribbon=[v(-.072,.137,.188*d),v(-.096,.037,.217*d),v(-.129,-.095,.242*d)]
     tube(hardware,knotBrass,ribbon,.0041)
     for(let j=0;j<4;j++){
       const l=ribbon[1].clone().lerp(ribbon[2],.068+j*.23)
       ball(hardware,j===1?edge:enamel,...l.toArray(),.009,.012,.009)
     }
   }
   // Hair wisps inclined over the headband.
   for(let j=0;j<3;j++){
     let u=j*.011
     tube(hardware,j===0?faceInk:gripHide,[v(-.08,.301,.145*d),v(.052,.287,.179*d),v(.114-u,.178+u,(.16+u)*d)],.009,11)
   }
 }
 // The crown and scarf stay clear of the face at all head inclinations.
 if(id===1){
    const brim=group(root)
    const n=high?68:32
    function cone(a,u){
       let r=.029+u*.36
       return v(-.077+.064*u+r*cos(a),.491-.28*u+.021*cos(a)*u**2,r*sin(a))
    }
    const paddy=mat(0xffda9b,.694,.208)
    chasedSheet(brim,sealBone,n,6,(a,b)=>[cone(a*TAU,b)])
    for(let i=0;i<(high?40:22);i++){
       const a=TAU*i/(high?40:22)
       const points=[.0,.38,.76,1].map(u=>cone(a,u).add(v(0,.003,0)))
       tube(brim,i%5?paddy:knotBrass,points,i%5?.0022:.0036,6)
    }
    for(let i=1;i<=6;i++){
      const u=i/6,r=.029+.36*u
      const rimPts=Array.from({length:41},(_,k)=>cone(k*TAU/40,u).add(v(0,.003,0)))
      tube(brim,i===6?knotBrass:i===5?sash:paddy,rimPts,i===6?.006:i===5?.004:.0016,high?52:26)
    }
    rod(brim,sash,v(-.076,.465,0),v(-.076,.503,0),.067,.049,20)
    rod(brim,paleGold,v(-.076,.5,0),v(-.076,.514,0),.042,.038,20)
    merge(brim)
 }
 // An engraved disk along the bridge.
 rod(hardware,rim,v(.285,.084,0),v(.23,.144,0),.014,.003)
 merge(head);merge(hardware)
 return {root,brows}
}


// Tie the upper and lower detail versions to the same skeleton. The swap
// takes place at exactly the same distance as the underlying cuirass.
function matchedWork(parent,make){
 const full=make(forged),cheap=make(distantForge),small=[]
 cheap.root.traverse(o=>{if(o.isMesh)small.push(o.geometry)})
 let i=0
 full.root.traverse(o=>{
   if(!o.isMesh)return
   const lo=small[i++]
   if(!lo)throw Error('Missing low detail inlay')
   lowParts.set(o.geometry,lo)
 })
 if(i!==small.length)throw Error('Mismatched inlays')
 scene.remove(cheap.root)
 parent.add(full.root)
 return full
}
function fitDuelist(f,id){
 const {main,sash,edge}=f.style
 const eyes=paintEyes(id)
 const full=matchedWork(f.head,forge=>visors(id,main,sash,edge,eyes,forge))
 f.faceKit={...full,look:eyes.userData.look}
 f.gloves=matchedWork(f.root,forge=>guardHands(main,sash,forge)).hands
}
function animateVisage(e,f,t){
 const {look,brows}=f.faceKit
 const side=turn(e.face,aimTo(e,p))
 const tracking=(1-ss(.061,.48,e.dead))*(1-sat(abs(f.flinch)*.63+f.opened*.54))
 const tilt=atan2(p.y+1.6-e.y-e.air-1.942*e.size,max(1.7,distTo(e)))
 const effort=sat(.09+f.coil*1.16+f.lunge*.83+e.deflection*.59+abs(f.flinch)*.45)
 const beat=(t+e.id*.47)%(3.4+.086*e.id)
 const blink=sin(PI*sat(beat/.137))**2
 const shut=max(blink,ss(.073,.172,e.dead),.62*sat(e.hurt*6))
 look.value.set(sin(side)*.31*tracking,sat(tilt,-.36,.41)*.38*tracking,shut,effort)
 for(let i=0;i<2;i++){
   const b=brows[i]
   b.rotation.x=sg[i]*(portraitStyles[e.id][5]-.096*effort)
   b.position.y=.164-.009*effort-.005*shut+.007*f.opened
 }
 f.head.rotation.y-=sat(side,-.60,.60)*.47*tracking
 f.head.rotation.z+=sat(tilt,-.36,.31)*.4*tracking
}


// Local +X follows the wrapped grip. Link the fingertips independently
// from the wrist so the supporting hand can open and return to it.
function guardHands(main,sash,forge){
 const {rod,box,ball}=forge
 const root=group(),hands={}
 for(let k of sg){
   const h=group(root)
   const row=group(h,0,.039,.043*k),last=group(row,0,.012,-.073*k),tip=group(last,0,-.061,-.017*k)
   const thumb=group(h,.034,-.025,.046*k)
   hands[k]={h,row,last,tip,thumb}
   box(h,gripHide,0,-.007,.048*k,.142,.118,.049,.016)
   ball(h,gripHide,-.029,-.039,.051*k,.07,.061,.061)
   box(h,main,0,-.006,.074*k,.104,.083,.012,.007)
   box(h,knotBrass,0,.028,.08*k,.114,.008,.01,.004)
   box(h,knotBrass,0,-.036,.08*k,.114,.007,.01,.004)
   box(h,paleGold,.009,-.005,.082*k,.041,.041,.008,.004).rotation.z=PI/4
   box(h,sash,.009,-.005,.087*k,.028,.028,.007,.003).rotation.z=PI/4
   for(let i=0;i<4;i++){
     const x=(i-1.5)*.034,w=i?.0157:.0145
     const A=v(x,0,0),B=v(x,.012,-.073*k)
     ball(row,gripHide,x,0,0,w*1.14,w*1.19,w*1.27)
     rod(row,gripHide,A,B,w*1.09,w,9)
     box(row,main,x,.022,-.032*k,.029,.012,.043,.005).rotation.x=.155*k
     rod(row,knotBrass,v(x,.002,-.013*k),v(x,.003,-.02*k),w*1.15,w*1.15,9)
     ball(last,gripHide,x,0,0,w*1.09,w*1.09,w*1.09)
     rod(last,gripHide,v(x,0,0),v(x,-.061,-.017*k),w,w*.98,9)
     box(last,main,x,-.025,-.022*k,.027,.039,.009,.004).rotation.x=.28*k
     ball(tip,gripHide,x,0,0,w,w,w)
     rod(tip,gripHide,v(x,0,0),v(x,-.033,.013*k),w,w*.95,8)
     ball(tip,gripHide,x,-.033,.013*k,w*.928,w*.936,w*.951)
   }
   rod(thumb,gripHide,v(),v(.018,-.029,-.049*k),.036,.025)
   ball(thumb,gripHide,.018,-.029,-.049*k,.024,.024,.026)
   rod(thumb,gripHide,v(.018,-.029,-.049*k),v(-.026,-.036,-.104*k),.025,.021)
   ball(thumb,gripHide,-.026,-.036,-.104*k,.021,.022,.021)
   box(thumb,main,.019,-.051,-.041*k,.044,.014,.04,.008)
   for(let part of [row,last,tip,thumb,h])merge(part)
 }
 return {root,hands}
}
function seatHand(f,k,hold,target,loose,cast,opened){
 const {h,row,last,tip,thumb}=f.gloves[k],s=f.sword
 // Recover only the motion of the free hand from the pose. Grip offsets
 // are scaled to the personal length of this fighter's handle.
 const base=v(k<0?-.029:-.204,0,0).applyQuaternion(s.quaternion).add(hold)
 base.z+=.04*k
 h.position.set((k<0?-.04:-.219)*s.scale.x,0,0).applyQuaternion(s.quaternion).add(hold)
 if(loose)h.position.add(target).sub(base)
 // The source is an authored XYZ track, bounded throughout the swing.
 // The free hand stays on this track when rotating away from an overhead
 // cut. Choosing a shortest quaternion path here can flip it mid-strike.
 const palm=sat(cast+opened*.34)
 h.rotation.set(lerp(s.rotation.x,lerp(.841,-.213,palm),loose),
    lerp(s.rotation.y,lerp(.375,-.517,palm),loose),
    lerp(s.rotation.z,lerp(-.871,-1.317,palm),loose))
 const release=sat(loose*(.865+.16*cast+.145*opened))
 row.rotation.x=1.36*k*release
 last.rotation.x=1.28*k*release
 tip.rotation.x=.45*k*release
 thumb.rotation.y=-k*.846*release
 thumb.rotation.x=k*.326*release
 target.set(-.029,-.039,.051*k).applyQuaternion(h.quaternion).add(h.position)
}

