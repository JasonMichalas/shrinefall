// Mirror step. The double inherits Kael's actual sword, scarf and helm.
// Bake two complete skeletal poses once and let the armor dissolve upward.
let stepImage=null,anticipated=null,imprint=null
function forgeDouble(){
 const f=outfit(0)
 wear(f,0)
 fitDuelist(f,0)
 Object.assign(f,{step:.128,vx:0,x:0,y:0,reel:0,fall:0,arc:1.074,lunge:0,win:0,guard:.86,
 land:0,lean:.187,bend:.083,coil:.26,twist:.295,sweep:.92,poke:.014,attack:null,crouch:.17,spin:0,
 flash:0,range:4,crumple:0,tumble:0,dash:0,flip:0,feet:[{x:-.426,y:0},{x:.401,y:0}]})
 const parts=[]
 pose(f,1.628);f.root.updateMatrixWorld(true)
 f.root.traverseVisible(o=>{if(o.isMesh){
    const src=lowParts.get(o.geometry)||o.geometry
    const g=src.clone().applyMatrix4(o.matrixWorld)
    if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
    if(g.attributes.uv)g.deleteAttribute('uv')
    const n=g.attributes.position.count,tints=new Float32Array(n*3)
    const dye=o.material.color||col(0x458cb2)
    for(let i=0;i<n;i++)dye.toArray(tints,3*i)
    g.setAttribute('dye',new T.BufferAttribute(tints,3))
    parts.push({o,g,src})
 }})
 Object.assign(f,{twist:-.34,arc:.57,sweep:-.246,guard:0,lunge:.124,bend:.044,crouch:.016,coil:.065,lean:.005})
 pose(f,2.38);f.root.updateMatrixWorld(true)
 for(let {src,o,g} of parts){
   g.setAttribute('withdraw',src.attributes.position.clone().applyMatrix4(o.matrixWorld))
 }
 const skin=mergeGeometries(parts.map(x=>x.g))
 scene.remove(f.root)
 const coat=new T.ShaderMaterial({
  transparent:true,depthWrite:true,uniforms:{release:{value:0}},
  vertexShader:`
    uniform float release;
    attribute vec3 dye,withdraw;
    varying vec3 wax,N,V,rest;
    void main(){
      vec3 q=mix(position,withdraw,smoothstep(.04,.71,release));
      float u=smoothstep(.34,.99,release);
      rest=position;wax=dye;
      float flutter=sin(14.*q.y+release*5.31);
      q+=vec3(.039*flutter,.32+.039*flutter,.088*cos(q.x*4.+q.y*2.+7.*release))*u;
      vec4 mv=modelViewMatrix*vec4(q,1.);
      N=normalMatrix*normal;V=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,
  fragmentShader:`
    uniform float release;
    varying vec3 wax,N,V,rest;
    void main(){
     float k=rest.y+.105*sin(rest.x*11.+rest.z*4.)+.042*sin(dot(rest,vec3(3.,16.,7.)));
     float threshold=-.38+3.46*smoothstep(.29,1.,release);
     float delta=k-threshold;
     if(delta<0.) discard;
     float rho=dot(normalize(N),normalize(V));
     float rim=pow(1.-abs(rho),2.15);
     float band=1.-smoothstep(.0,.122,delta);
     float plate=dot(wax,vec3(.355,.651,.214));
     vec3 silver=vec3(.092,.623,.724);
     vec3 deep=vec3(.007,.063,.151);
     vec3 dye=mix(deep,silver,clamp(plate*1.29+.229*N.y+.088,.0,1.));
     dye+=vec3(.058,.414,.426)*(.87+.525*sin(k*9.-release*6.28))*rim;
     dye+=vec3(.683,1.92,1.56)*(band+pow(rim,2.)*.377);
     dye+=vec3(1.,.945,.589)*smoothstep(.332,1.54,wax.r);
     float a=(.793+.198*rim+.287*band)*smoothstep(.0,.087,release)*(1.-smoothstep(.682,.978,release));
     gl_FragColor=vec4(dye,a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
 })
 const o=mesh(scene,skin,coat)
 o.frustumCulled=false;o.visible=false;o.castShadow=o.receiveShadow=false;o.renderOrder=21
 return o
}
function anticipateStep(dx,dz){
 anticipated=null
 if(!p.ground||p.hold)return
 let deadline=.259
 for(let e of mobs){
    if(!e.hp||!e.art||e.kind==='cast'||(e.state!=='wind'&&e.state!=='attack'))continue
    const beat=e.art.hits[e.beat]
    if(!beat)continue
    const remaining=beat[0]-e.age+(e.state==='wind'?e.duration:0)
    if(remaining>=deadline||remaining<.054||distTo(e)>e.art.reach+.664)continue
    if(abs(angleTo(e))>1.084||abs(turn(e.face,aimTo(e,p)))>.524)continue
    if(abs(dx*cos(e.face)+dz*sin(e.face))<.762)continue
    if(!straight(e.x,e.z,p.x,p.z,.125,min(e.y,p.y)+1.2))continue
    deadline=remaining
    anticipated={e,x:p.x,y:p.y,z:p.z,at:sim,beat:e.beat,pattern:e.pattern,yaw:aimTo(p,e)}
 }
}
function confirmStep(e){
 const a=anticipated
 if(!a||e!==a.e||e.pattern!==a.pattern||e.beat!==a.beat+1||sim-a.at>.317)return false
 anticipated=null
 const lateral=(p.x-a.x)*cos(e.face)+(p.z-a.z)*sin(e.face)
 if(abs(lateral)<.743||distTo(e,a)>e.art.reach+.214||abs(e.y+e.air-a.y)>1.513)return false
 if(!straight(e.x,e.z,a.x,a.z,.112,min(a.y,e.y)+1.066))return false
 // Reward a true near miss. A guard, a dash into a post or a whiff
 // from across the pool must never charge the sword.
 imprint={...a,at:sim}
 p.focus=min(100,p.focus+18);p.endurance=min(100,p.endurance+12)
 splinter(a.x,a.y+1.114,a.z,0x6ee5ff,31,.776)
 if(a.y<.021)ripple(a.x,a.z,1.169)
 else waveBurst(a.x,a.y+.049,a.z,1.279,0x6eedff)
 notice(p.focus>=100?'Mirror step   ·   Eclipse ready':'Mirror step   ·   +18 power',.92)
 bow(739.99,.65,.133,lateral>0?-.44:.44,.017)
 gust(2231,511,.437,.393,lateral>0?-.44:.44)
 return true
}
function stepDouble(t){
 if(!stepImage)return
 const g=stepImage.geometry,age=imprint?t-imprint.at:2
 if(!window.ready){g.setDrawRange(0,0);stepImage.visible=true;return}
 stepImage.visible=age>=0&&age<1.084
 if(!stepImage.visible)return
 g.setDrawRange(0,Infinity)
 stepImage.position.set(imprint.x,imprint.y,imprint.z)
 stepImage.rotation.y=PI/2-imprint.yaw
 stepImage.material.uniforms.release.value=age/1.084
}
