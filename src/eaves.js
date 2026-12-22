// An open gallery on each storey. The paper is backed by a warm lamp,
// the fine fretwork shares one mipmapped tile and the rails are solid.
function paperLattice(){
 const c=document.createElement('canvas'),b=c.getContext('2d')
 c.width=256;c.height=512
 const sun=b.createRadialGradient(114,268,16,146,248,303)
 sun.addColorStop(0,'#fff8bc');sun.addColorStop(.58,'#ffa54d');sun.addColorStop(1,'#651d12')
 b.fillStyle=sun;b.fillRect(0,0,256,512)
 b.globalAlpha=.131
 for(let j=0;j<90;j++){b.fillStyle=j%3?'#da6821':'#fff9cf';b.fillRect(4,4+j*5.61,248,1)}
 b.globalAlpha=1
 b.strokeStyle='#602318';b.lineWidth=13
 b.strokeRect(4,6,248,500)
 for(let y of [65,448]){
   b.save();b.translate(128,y)
   for(let j=0;j<8;j++){
    b.rotate(PI/4);b.beginPath();b.moveTo(0,-37);b.lineTo(13,-18);b.lineTo(0,-8);b.lineTo(-13,-18);b.closePath()
    b.lineWidth=6;b.stroke()
   }
   b.restore()
 }
 b.lineWidth=8;b.strokeStyle='#903720'
 for(let i=0;i<5;i++){
   b.beginPath();b.moveTo(0,111+72*i);b.lineTo(256,111+72*i);b.stroke()
 }
 b.fillStyle='#622115'
 for(let u of [42,126,207])b.fillRect(u,107,6,294)
 for(let y of [119,391])b.fillRect(6,y,244,6)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return new T.MeshBasicMaterial({map:t,color:col(0xffe6bd).multiplyScalar(1.62)})
}
const lanternPane=paperLattice()
const tierTiles=mat(0x465269,.421,.383,{vertexColors:true,side:T.DoubleSide,normalMap:rough,normalScale:new T.Vector2(.116,.116)})
function tiledEave(t,y,W,crown,small){
 const D=.5*W+.63,half=crown?.093:D-.716
 const P=[],C=[],UV=[],I=[]
 const rows=small?2:crown?7:4,courses=small?5:18
 const at=(d,u,r,h=0)=>{
   const q=lerp(half,D,r),a=d*PI*.5
   const x=u*q,z=q
   const slope=(crown?.763:.324)*pow(1-r,1.44)
   return v(x*cos(a)+z*sin(a),y+1.126+h+slope+.366*pow(abs(u),4.661)*pow(r,2),z*cos(a)-x*sin(a))
 }
 const color=col(0xffffff)
 for(let face=0;face<4;face++){
   for(let j=0;j<=rows;j++)for(let i=0;i<=courses*4;i++){
     let u=i/(2*courses)-1,r=j/rows,ridge=(i%4===0?.046:i%2?.014:.002)*(.35+.65*r)
     const q=at(face,u,r,ridge),idx=P.length/3
     let tint=i%4===0?1.147:i%2?.753:.513
     tint*=.873+.073*sin(i*7.433+j*17.513)+.049*cos(i*.13-j)
     color.setRGB(tint,tint,tint)
     P.push(q.x,q.y,q.z);C.push(color.r,color.g,color.b);UV.push(i/23,j/rows)
     if(i>0&&j>0){const prev=idx-(courses*4+1);I.push(prev-1,idx-1,prev,idx-1,idx,prev)}
   }
   if(small){
     let points=Array.from({length:7},(_,i)=>at(face,i/3-1,1,-.059))
     tube(t,slate,points,.068,7)
     const c=at(face,1,1,.088)
     pennonBall(t,gilt,c.x,c.y,c.z,.082,.084,.082)
     for(let i=1;i<6;i+=2){
       const end=points[i]
       pennonBall(t,brass,end.x,end.y+.066,end.z,.077,.071,.077)
     }
     rod(t,red,at(face,-1,.854).setY(y+.336),at(face,1,.854).setY(y+.336),.024,.024,4)
     continue
   }
   // The tiles are capped with gilt florets. Tie adjacent floors together
   // with vermilion balusters, a pair of copper rails and lattice supports.
   let lip=i=>at(face,-1+i/9,1),base=i=>at(face,-1+i/9,1,-.114)
   for(let i=0;i<=18;i++){
     const a=lip(i),q=base(i)
     pennonBall(t,i%3?brass:gilt,a.x,a.y+.026,a.z,.058,.053,.058)
     if(i%2===0){
       pennonBall(t,red,q.x,q.y,q.z,.056,.073,.056)
       const x=at(face,-1+i/9,.854);x.y=y+.054
       rod(t,red,x,x.clone().add(v(0,.334,0)),.023,.024,5)
       pennonBall(t,brass,x.x,y+.38,x.z,.041,.046,.041)
     }
     if(i%3===0){
       const mid=at(face,-1+i/9,.72)
       rod(t,red,mid.setY(y+.927),at(face,-1+i/9,.11).setY(y+.931),.041,.052,5)
     }
   }
   for(let [m,h,r] of [[brass,.108,.018],[red,.204,.022],[brass,.339,.022]]){
     const x=at(face,-1,.854).setY(y+h),z=at(face,1,.854).setY(y+h)
     rod(t,m,x,z,r,r,6)
   }
   const edge=Array.from({length:11},(_,j)=>at(face,j/5-1,1,-.064))
   tube(t,slate,edge,.063,16)
   tube(t,brass,edge.map(x=>x.clone().add(v(0,-.074,0))),.017,16)
   const ridge=Array.from({length:7},(_,i)=>at(face,1,i/6,.066))
   const a=at(face,1,1,.066)
   ridge.push(v(a.x*1.034,a.y+.112,a.z*1.034))
   tube(t,slate,ridge,.071,10)
   tube(t,brass,ridge.map(o=>o.clone().add(v(0,.058,0))),.021,10)
   pennonBall(t,gilt,a.x*1.034,a.y+.127,a.z*1.034,.092,.091,.092)
   // Paper lamp under a corner shoe.
   const corner=at(face,.937,1)
   rod(t,brass,corner,corner.clone().add(v(0,-.311,0)),.012,.012,5)
   pennonBall(t,red,corner.x,corner.y-.299,corner.z,.066,.059,.066)
   pennonBall(t,lantern,corner.x,corner.y-.389,corner.z,.067,.104,.067)
   pennonBall(t,brass,corner.x,corner.y-.497,corner.z,.059,.028,.059)
 }
 let g=new T.BufferGeometry()
 for(let [n,a,s] of [['position',P,3],['color',C,3],['uv',UV,2]])g.setAttribute(n,new T.Float32BufferAttribute(a,s))
 g.setIndex(I);g.computeVertexNormals()
 mesh(t,g,tierTiles)
}


// The high island rim has its own rock scale. Use far fewer rock samples
// than the stones within sword reach. Drift a bank of vapor up from the sea.
function farStone(){
 const m=mat(0xc0cddb,.859,.088,{map:stone,normalMap:rough,normalScale:new T.Vector2(.571,.571)})
 m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{fogClock:clock,mistGlow:daybreak})
   s.vertexShader='varying vec3 caldera;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   caldera=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`)
   s.fragmentShader='varying vec3 caldera;uniform float fogClock,mistGlow;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 rim=vec2(.938*caldera.x+.77*caldera.z,caldera.y+caldera.x*.32+caldera.z*.131);
   vec3 colorRock=texture2D(map,rim*vec2(.179,.038)).rgb;
   float cliffBed=texture2D(map,rim*vec2(.058,.258)+colorRock.r*.016).r;
   float flint=smoothstep(.096,.326,colorRock.r)*.817;
   float crystal=(1.-smoothstep(.007,.028,abs(cliffBed-.26)))*flint;
   float facet=1.-abs(normalize(cross(dFdx(caldera),dFdy(caldera))).y);
   diffuseColor.rgb=mix(vec3(.045,.054,.096),vec3(.276,.189,.164),flint)*(.413+1.94*cliffBed+diffuseColor.g);
   diffuseColor.rgb*=1.24-.543*facet;
   diffuseColor.rgb+=vec3(.136,.102,.049)*crystal;
   `).replace('#include <opaque_fragment>',`
   vec2 horizon=caldera.xz*.011;
   float quiet=texture2D(map,horizon+fogClock*.0021).g;
   float mantle=texture2D(map,horizon*2.319-.0035*fogClock).r;
   float fog=1.-smoothstep(1.34,13.2,caldera.y-quiet*15.-mantle*9.);
   vec3 cloud=mix(vec3(.237,.157,.157),vec3(.39,.267,.191),mistGlow);
   outgoingLight=mix(outgoingLight,cloud,fog*.767);
   #include <opaque_fragment>`)
 }
 return m
}

