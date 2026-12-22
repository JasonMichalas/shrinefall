// Two optional side-path discoveries. Physical plinths share navigation,
// projectile and walk collision. Everything on the pedestals is real geometry.
const shrines=[]
function makeRelic(side) {
  const moon=side<0,x=side*15.82,z=.64,y=land(x,z),g=group(scene,x,y,z)
  g.rotation.y=-side*1.14
  const subject=group(g,0,2.035,0),wings=[], light=moon?hot:lantern,
        tint=moon?0x50faff:0xff6515, lac=moon?crystal:red
  barrier(x,z,1.218,3.54,'relic')
  const s={x,y,z,subject,g,wings,moon,tint,key:moon?'frost':'flame',title:moon?'Moon Crane':'Dawn Drum'}
  shrines.push(s)
  const disc=(m,y,h,r,r2=r,n=12)=>rod(g,m,v(0,y-h*.5,0),v(0,y+h*.5,0),r,r2,n)
  disc(crag,.083,.194,1.22,1.20)
  disc(gilt,.186,.035,1.12)
  disc(slate,.261,.119,1.12,1)
  disc(lac,.407,.196,.88)
  disc(light,.536,.071,.804)
  disc(black,.637,.159,.916,1.061)
  disc(brass,.732,.062,1.09)
  disc(slate,.788,.056,1.08)
  disc(gilt,.844,.062,.784,.737,36)
  disc(black,.897,.065,.69,.635,36)
  for(let i=0;i<36;i++){
    const a=TAU*(i+.5)/36,x=sin(a),z=cos(a)
    const drop=i%3===1?.051:.022
    ball(g,i%3===1?light:gilt,x*.693,.858,z*.693,drop,drop,drop)
    rod(g,i%3===1?gilt:brass,v(x*.887,.61,z*.887),v(x*.778,.782,z*.778),.021,.063,5)
    let tab=box(g,gilt,x*1.065,.24,z*1.065,.025,i%3===1?.095:.055,.041)
    tab.rotation.y=a
  }
  disc(light,.935,.017,.552,.552,36)
  for(let i=0;i<12;i++){
    let t=(i+.5)*TAU/12
    const a=sin(t),b=cos(t)
    let o=box(g,brass,.854*a,.419,.854*b,.116,.14,.037)
    o.rotation.set(0,t,PI/4,'YXZ')
    ball(g,light,.888*a,.421,.888*b,.031,.031,.031)
    rod(g,gilt,v(a*.805,.716,b*.805),v(a*.934,.847,b*.934),.032,.03,7)
    if(i%3===0)glow(g,tint,a*.897,.525,b*.897,1.2,.35)
  }
  // Polygonal contact shadow and light falloff on the paving.
  const floorShadow=new T.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,color:0x050511,map:haze})
  const shadow=mesh(g,new T.PlaneGeometry(5.4,5.4),floorShadow,0,.014,0)
  shadow.rotation.x=-PI/2;shadow.userData.dynamic=true;shadow.castShadow=false
  const aureole=glow(g,tint,0,1.132,0,3.07,.59,1.86)
  s.aureole=aureole
  if(moon){
    // Paper crane. The folded ridge of each wing hinges on a real shoulder.
    // The tips have independent primaries for a split silhouette when raised.
    const paper=mat(0xffffff,.34,.18,{vertexColors:true,side:T.DoubleSide,emissive:0x1d3f51})
    function folded(parent,sign=1) {
      let P=[],C=[]
      const tri=(a,b,c,h)=>{
        let color=col(h)
        for(let pt of [a,b,c]){P.push(sign*pt[0],pt[1],pt[2]);C.push(color.r,color.g,color.b)}
      }
      const seam=(a,b,r=.012,m=gilt)=>{
        const local=pt=>v(sign*pt[0],pt[1],pt[2])
        rod(parent,m,local(a),local(b),r,r*.55,6)
      }
      const end=()=>{
        let geo=new T.BufferGeometry()
        geo.setAttribute('position',new T.Float32BufferAttribute(P,3))
        geo.setAttribute('color',new T.Float32BufferAttribute(C,3))
        geo.computeVertexNormals()
        mesh(parent,geo,paper)
        merge(parent)
      }
      return {tri,seam,end}
    }
    const a=[0,.077,.494],b=[0,-.254,.147],c=[0,.095,-.51],d=[0,.321,-.074],
          k=[0,.886,.862],m=[0,.672,.927],tip=[0,.447,1.492],tail=[0,.724,-1.34]
    const core=folded(subject)
    for(let i of sg){
      let l=[i*.256,.007,.084],n=[i*.092,.641,.797],j=[i*.132,.018,-.53]
      core.tri(a,b,l,0xaff6f9);core.tri(c,l,b,0x7ad8e7);core.tri(a,l,d,0xf6fffe)
      core.tri(l,d,c,0xc0f4ff);core.tri(l,b,n,0xa7e9ef);core.tri(l,k,n,0xfcffff)
      core.tri(a,k,l,0xd3fcff);core.tri(n,m,b,0x74c9e6)
      core.tri(n,m,k,0xffffff);core.tri(k,n,tip,0xffac2a);core.tri(n,m,tip,0x71432d)
      core.tri(l,d,tail,0xdefaff);core.tri(l,tail,j,0x8bc4e7);core.tri(l,j,b,0x6bb2cf)
      core.tri(j,b,tail,0x73c1d9)
      core.seam(l,k,.018);core.seam(j,tail)
      ball(subject,black,i*.079,.723,.877,.032,.036,.035)
      ball(subject,hot,i*.097,.731,.889,.012,.014,.014)
      let wing=group(subject,i*.173,.04,0)
      wings.push({i,wing})
      const {tri,seam,end}=folded(wing,i)
      let base=[0,-.099,.19],rear=[0,.065,-.411],elbow=[.645,.513,.212],
          joint=[.709,.215,-.332],primary=[1.57,.907,-.387]
      tri(base,elbow,joint,0xf7fffc);tri(base,joint,rear,0xadd7ed)
      tri(elbow,joint,primary,0xdaf6ff);seam(elbow,primary,.024);seam(base,elbow,.014)
      let last=primary
      for(let j=0;j<6;j++){
        let ridge=[1.49-.191*j,.798-.106*j,-.633-j*.111]
        let fold=[ridge[0]+.012,ridge[1]-.059,ridge[2]+.093]
        tri(joint,last,fold,0xa4dff2);tri(joint,fold,ridge,j%2?0xd9fcff:0xfdfafa)
        seam(joint,ridge,.009,j%2?hot:gilt)
        last=ridge
      }
      tri(joint,last,rear,0xedffff)
      for(let j=0;j<4;j++) {
        const f=j*.155
        seam([.35+f,.164+f*.42,.095-f*.22],[.48+f,.341+f*.485,.11-f*.3],.019)
      }
      end()
    }
    core.seam(a,k,.014,hot);core.seam(k,tip,.021);core.seam(d,tail,.015)
    ball(subject,red,0,.851,.866,.067,.054,.072)
    core.end()
    subject.rotation.y=-.584
    subject.scale.set(.784,1,.905)
    // A tall suspended crescent with small celestial graduations.
    for(let i of sg){
      let r=1.214+i*.069
      ring(g,i<0?gilt:light,0,2.056,-.377,r,i<0?.035:.011)
      for(let n=0;n<11;n++){
        const a=i*(.2+.244*n),x=sin(a),y=cos(a)
        let h=n%3?.055:.148
        rod(g,gilt,v(x*1.178,2.056+y*1.178,-.377),v(x*(1.189+h),2.056+y*(1.189+h),-.377),.014,.01,6)
      }
    }
    for(let i of sg) {
      let x=i*.83
      rod(g,gilt,v(x,.838,-.377),v(x,1.375,-.377),.05,.023)
      ball(g,light,x,1.247,-.373,.069,.069,.069)
    }
    let crest=box(g,gilt,0,3.315,-.377,.19,.19,.129);crest.rotation.z=.785
    box(g,hot,0,3.315,-.377,.114,.114,.151).rotation.z=.785
    glow(g,tint,0,3.326,-.305,.966,.79)
    glow(g,tint,0,2.198,-.34,4.27,.477)
  }else{
    // Sun-wheel taiko, lacquer barrel, brass hoops, rawhide, laced cords,
    // a three-comma sun crest in relief and two angled mallets.
    const hide=mat(0xf6c48c,.674,.085,{normalMap:rough,normalScale:new T.Vector2(.042,.042),emissive:0x541e07})
    const vermilion=mat(0x951a0b,.4,.325,{emissive:0x400800})
    subject.position.y=2.002
    for(let i of sg){
      const a=v(-i*.623,.801,0),b=v(i*1.057,2.326,0)
      rod(g,black,a,b,.124,.099,8)
      rod(g,gilt,b,b.clone().add(v(i*.087,.077,0)),.126,.116,8)
      rod(g,red,v(i*.63,.793,-.379),v(i*.63,1.461,-.39),.104,.097)
      rod(subject,vermilion,v(),v(0,0,i*.484),1.052,.937,48)
      for(let [z,r,m] of [[.451,.954,gilt],[.387,.967,black],[.341,.979,gilt],[.05,1.058,brass]]){
        ring(subject,m,0,0,z*i,r,z===.387?.042:.019)
      }
      rod(subject,black,v(0,0,i*.464),v(0,0,i*.512),.955,.923,48)
      rod(subject,hide,v(0,0,.508*i),v(0,0,.528*i),.851,.851,64)
      const face=group(subject,0,0,i*.53)
      if(i<0)face.rotation.y=PI
      ring(face,brass,0,0,0,.851,.016);ring(face,vermilion,0,0,0,.788,.01)
      ring(face,vermilion,0,0,0,.631,.027)
      ring(face,gilt,0,0,.015,.565,.012)
      for(let j=0;j<36;j++){
        const t=j*TAU/36,u=sin(t),w=cos(t)
        ball(face,j%3===0?light:gilt,u*.901,w*.901,0,.034,.034,.031)
        if(j%2===0)rod(face,vermilion,v(u*.677,w*.677,0),v(u*.761,w*.761,0),.039,.006,5)
        if(j%2===0){
          let k=t+PI/18
          let a=v(u*.973,w*.973,.339*i),b=v(1.055*sin(k),1.055*cos(k),0)
          rod(subject,rope,a,b,.017,.017,6)
          rod(subject,rope,b,v(.977*sin(k+PI/18),.977*cos(k+PI/18),.338*i),.017,.017,6)
        }
      }
      for(let l=0;l<3;l++){
        // Swept copper engraving tapers into the space around the next pearl.
        let t=l*TAU/3, a=sin(t),b=cos(t)
        ball(face,vermilion,a*.286,b*.286,.003,.157,.157,.026)
        const spiral=new T.Shape()
        spiral.moveTo(-.158,.281)
        spiral.bezierCurveTo(-.158,.626,.453,.656,.5,.005)
        spiral.bezierCurveTo(.447,.213,.228,.419,.158,.281)
        spiral.bezierCurveTo(.059,.341,-.056,.34,-.158,.281)
        const enamel=mesh(face,new T.ShapeGeometry(spiral,26),vermilion,0,0,.009)
        enamel.rotation.z=-t
        ball(face,brass,a*.286,b*.286,.031,.048,.048,.012)
        ball(face,light,a*.286,b*.286,.045,.02,.02,.008)
      }
      ball(face,light,0,0,.034,.069,.069,.019)
      merge(face)
      glow(face,tint,0,0,.066,1.99,.356)
      let d=v(i*.713,.877,.296),e=v(i*1.045,1.545,.556)
      rod(g,rope,d,e,.043,.039)
      rod(g,gilt,e,e.clone().add(v(i*.043,.111,.022)),.073,.076)
      ball(g,red,e.x+i*.064,e.y+.154,e.z+.036,.106,.145,.109)
      rod(g,brass,v(i*1.05,2.387,0),v(i*1.05,1.823,0),.019,.02)
      ball(g,lantern,i*1.05,1.844,0,.067,.067,.067)
      rod(g,red,v(i*1.05,1.781,0),v(i*1.073,1.289,0),.044,.111,10)
      glow(g,tint,i*1.056,1.856,.106,.981,.731)
    }
    merge(subject)
  }
  subject.traverse(n=>n.castShadow=false)
  // Moving gold and ice fragments share a single draw.
  s.dust=new T.InstancedMesh(new T.OctahedronGeometry(1),light,16)
  s.dust.frustumCulled=false
  g.add(s.dust)
  merge(g)
}
makeRelic(-1)
makeRelic(1)
function ritualFrame(t){
  for(let s of shrines){
    let age=t-p[s.key+'At'],pulse=age>=0&&age<1.6?(1-age/1.6)**2:0
    const o=s.subject
    s.aureole.material.opacity=.57+pulse*.33+sin(t*3)*.06
    if(s.moon){
      o.position.y=2.025+.097*sin(t*1.558)+pulse*.407
      o.rotation.y=-.881+.119*sin(t*.832)+TAU*ss(0,1.32,age)
      for(let {i,wing} of s.wings)
        wing.rotation.z=i*(-.037+.156*sin(t*1.862)+pulse*.117*sin(17*t))
    }else{
      o.rotation.x=-.067+pulse*.119*sin(age*36)
      o.scale.z=1-.154*pulse*cos(age*34)
    }
    for(let j=0;j<16;j++){
      const a=2.41*j+t*.72+pulse*3.1,q=(t*(.204+.027*(j%3))+j*.1741)%1
      let r=.47+.819*sin(q*PI)+pulse*.63
      const k=(.012+.027*pulse)*sin(q*PI)
      D.position.set(sin(a)*r,.898+q*2.7,cos(a)*r)
      D.rotation.set(a,q*7,a*.41);D.scale.set(k,k*2.29,k);D.updateMatrix()
      s.dust.setMatrixAt(j,D.matrix)
    }
    s.dust.instanceMatrix.needsUpdate=true
  }
}


// Interaction uses the visible edge of a plinth. The opposite bank or
// a neighbouring boulder cannot activate it through a solid obstruction.
function nearRelic(){
  for(let s of shrines){
    let d=distTo(s)
    if(p[s.key]||d>3.37||abs(p.y-s.y)>2.02||d<1.17)continue
    let u=1.32/d
    if(straight(p.x,p.z,lerp(s.x,p.x,u),lerp(s.z,p.z,u),.035,p.y+1.062))return s
  }
  return null
}
function consecrate(s){
  if(p[s.key])return
  p[s.key]=true;p[s.key+'At']=sim
  waveBurst(s.x,s.y+.178,s.z,4.27,s.tint)
  splinter(s.x,s.y+2.28,s.z,s.tint,72,1.14)
  if(s.moon){
    for(let [i,f] of [554,831,1108,1662].entries())tone('sine',f*1.04,f,.102,1.74,i*.082,.011)
    notice('Frost Fan   ·   X throws three stars',2.52)
    p.castCD=0
  }else{
    drum(82,.68);drum(62,.64,.207);tone('sine',209,73,.118,1.32,.207)
    notice('Sunfire   ·   E ignites your dash',2.52)
    p.dashCD=0
  }
}
function frostFan(){
  let main=orbShot()
  if(!p.frost)return
  main.volley=new Set()
  for(let i of sg){
    let target=null,score=10
    // Each wing seeks a different visible fighter. A solitary opponent
    // cannot take three simultaneous hits at point-blank range.
    for(let e of mobs){
      if(!e.hp||e===main.target)continue
      const a=i*turn(main.spin,aimTo(p,e)),d=distTo(e),w=abs(.244-a)*2+d*.042
      if(a>.063&&a<.535&&d<=19&&w<score&&straight(p.x,p.z,e.x,e.z,.082,min(p.y,e.y)+1.2)){
        target=e;score=w
      }
    }
    const b=orbShot(null,true)
    b.target=target;b.volley=main.volley
    b.spin=target?aimTo(p,target):main.spin+i*.233
    b.pitch=target?atan2(target.y+target.air+1.18-b.y,distTo(p,target)):main.pitch
    tone('sine',712+i*72,1437+i*139,.043,.249,.048)
  }
}
function burnPath(){
  const dx=p.dashX,dz=p.dashZ
  if(p.trailAt<=sim){
    p.trailAt=sim+.023
    for(let i of sg){
      let x=p.x-i*.592*dz+dx*.682,z=p.z+i*.592*dx+dz*.682
      splinter(x,p.y+.384,z,0xff6611,5,.765)
    }
  }
  for(let e of mobs){
    if(!e.hp||(p.fireHits&(1<<e.j))||abs(p.y-e.y-e.air)>1.73||distTo(e)>1.951)continue
    if(!straight(p.x,p.z,e.x,e.z,.06,min(p.y,e.y)+1.086))continue
    p.fireHits|=1<<e.j
    damageEnemy(e,31,19,5.75)
    waveBurst(e.x,e.y+.19,e.z,1.83,0xff842d)
    splinter(e.x,e.y+1.173,e.z,0xff550e,33,1.199)
    drum(98,.42)
  }
}


// Stars and solar wheels are reusable models. Build each style just once,
// including its seam lines. Reversing a shot reverses its wake, too.
const boltForge=[]
function forgeStar(frost){
  const root=new T.Group(),hub=group(root),tail=group(root)
  const iceColor=frost?0x2cb6ff:0xff5106, tip=frost?0xb7fbff:0xffc745,
        edge=lit(tip,1.37),inset=lit(iceColor,.846),metal=mat(frost?0x5794b7:0xab3021,.22,.71,{emissive:frost?0x012349:0x50200a})
  const point=(a,r,z)=>v(sin(a)*r,cos(a)*r,z)
  const facets=[],colors=[]
  function face(A,B,C,h){
    const c=col(h)
    for(let p of [A,B,C]){facets.push(p.x,p.y,p.z);colors.push(c.r,c.g,c.b)}
  }
  for(let i=0;i<6;i++){
    const a=TAU*i/6
    const base=point(a,.062,0),joint=point(a+.55,.099,0),corner=point(a+.199,.151,0),
          tipPt=point(a+.06,.243,0),hook=point(a-.2,.117,0)
    for(let side of sg){
      let spine=point(a,.118,side*.037)
      face(base,hook,spine,iceColor);face(spine,hook,tipPt,tip)
      face(tipPt,spine,corner,iceColor)
      face(joint,base,spine,frost?0x135b99:0xb82406)
      face(corner,joint,spine,frost?0x529ed1:0xfe7c22)
    }
    rod(hub,edge,hook,tipPt,.008,.001,5)
    ball(hub,gilt,base.x,base.y,0,.019,.019,.037)
    let L=.567+(i%3)*.07
    rod(tail,inset,point(a,.107,.04),point(a-.183,.061,L),.008,.00047,5)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(facets,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  mesh(hub,geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
  rod(hub,metal,v(0,0,-.045),v(0,0,.045),.077,.077,12)
  ring(hub,gilt,0,0,.041,.067,.007)
  ring(hub,gilt,0,0,-.041,.067,.007)
  mesh(hub,new T.IcosahedronGeometry(.056),edge,0,0,.037)
  mesh(hub,new T.IcosahedronGeometry(.056),edge,0,0,-.037)
  rod(tail,edge,v(0,0,.09),v(0,0,.753),.019,.001,6)
  glow(hub,iceColor,0,0,.028,1.06,.431);glow(hub,iceColor,0,0,-.028,1.06,.431)
  merge(hub);merge(tail)
  root.traverse(n=>{n.castShadow=n.receiveShadow=false})
  return root
}
function takeStar(frost){
  let key=frost?1:0
  let kit=boltForge[key]??={proto:forgeStar(frost),free:[]}
  const o=kit.free.pop()||kit.proto.clone(true)
  o.userData.kit=key
  scene.add(o);return o
}
function turnStar(b){
  const o=b.o
  o.position.set(b.x,b.y,b.z)
  o.rotation.set(b.pitch,-b.spin,0,'YXZ')
  const core=o.children[0],wake=o.children[1]
  core.rotation.set(.16*sin(sim*5.2),.132*cos(sim*4.68),sim*10.4+b.spin*.5)
  wake.rotation.z=-sim*4.21
  wake.scale.z=ss(0,.097,sim-b.birth)
  wake.visible=wake.scale.z>.005
}

