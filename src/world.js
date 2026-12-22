import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const { abs, min, max, sqrt, sin, cos, pow, PI, exp, atan2, floor, hypot } = Math,
  TAU = PI * 2
const sat = (x, a = 0, b = 1) => max(a, min(x, b)),
  lerp = (x, y, k) => x + (y - x) * k,
  ss = (a, b, x) => {
    let t = sat((x - a) / (b - a))
    return t * t * (3 - 2 * t)
  },
  v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  col = (c) => new T.Color(c),
  sg = [-1, 1]
const $ = (s) => document.getElementById(s),
  Q = new URLSearchParams(location.search),
  touch = matchMedia('(pointer:coarse)').matches
let seed = 7397
const rand = (a = 0, b = 1) =>
    a + (b - a) * ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296),
  pick = (a) => a[floor(rand(0, a.length))]
const R = new T.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: Q.has('test'),
})
document.body.prepend(R.domElement)
R.shadowMap.enabled = true
R.shadowMap.type = T.PCFSoftShadowMap
R.toneMapping = T.ACESFilmicToneMapping
R.toneMappingExposure = 1.09
const scene = new T.Scene(),
  eye = new T.PerspectiveCamera(72, 16 / 9, 0.043, 310),
  mir = eye.clone(),
  low = touch || Q.has('light')
const group = (p = scene, x = 0, y = 0, z = 0) => {
  let o = new T.Group()
  p.add(o)
  o.position.set(x, y, z)
  return o
}
const mesh = (p, geo, m, x = 0, y = 0, z = 0) => {
  let o = new T.Mesh(geo, m)
  o.position.set(x, y, z)
  o.castShadow = o.receiveShadow = true
  p.add(o)
  return o
}
const mat = (c, r = 0.56, m = 0.26, d = {}) =>
    new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...d }),
  lit = (c, k = 1) => new T.MeshBasicMaterial({ color: col(c).multiplyScalar(k) })
const ballGeo = new T.SphereGeometry(1, 12, 8)
function ball(p, m, x, y, z, w, h, d) {
  let o = mesh(p, ballGeo, m, x, y, z)
  o.scale.set(w, h, d)
  return o
}
function box(p, m, x, y, z, w, h, d, rad = 0.012) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, 1, min(w * 0.39, h * 0.39, d * 0.39, rad)), m, x, y, z)
}
const axis = v(0, 1, 0)
function rod(p, m, a, b, w, end = w, n = 12) {
  const dir = b.clone().sub(a),
    o = mesh(p, new T.CylinderGeometry(end, w, dir.length(), n), m, ...a.clone().lerp(b, 0.5).toArray())
  o.quaternion.setFromUnitVectors(axis, dir.normalize())
  return o
}
const tube = (p, m, points, rad, n = 14) =>
  mesh(p, new T.TubeGeometry(new T.CatmullRomCurve3(points), n, rad, 7, false), m)
function ring(p, m, x, y, z, rad, width) {
  return mesh(p, new T.TorusGeometry(rad, width, 9, 64), m, x, y, z)
}
function merge(p) {
  const types = new Map()
  for (let o of [...p.children]) {
    if (!o.isMesh || o.userData.dynamic) continue
    if (!types.has(o.material)) types.set(o.material, [])
    o.updateMatrix()
    let geo = o.geometry.clone()
    if (!geo.index) geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i))
    types.get(o.material).push(geo.applyMatrix4(o.matrix))
    p.remove(o)
  }
  for (let [m, a] of types) {
    let t = mesh(p, mergeGeometries(a), m)
    t.castShadow = !m.transparent
  }
}
const requests = []
function texture(file, s = true) {
  let tx
  requests.push(new Promise((res, rej) => (tx = new T.TextureLoader().load(file, res, undefined, rej))))
  if (s) tx.colorSpace = T.SRGBColorSpace
  tx.wrapS = tx.wrapT = T.RepeatWrapping
  tx.anisotropy = 8
  return tx
}
const nebula = texture('__asset_cloud.png'),
  ice = texture('__asset_ice.png'),
  sheetMap = texture('__asset_matter.png'),
  stone = texture('__asset_basalt.jpg'),
  rough = texture('__asset_relief.jpg', false)
const grad = document.createElement('canvas')
grad.width = grad.height = 192
let gc = grad.getContext('2d'),
  g = gc.createRadialGradient(96, 96, 0, 96, 96, 96)
for (let [f, a] of [
  [0, 1],
  [0.06, 0.83],
  [0.16, 0.41],
  [0.36, 0.129],
  [0.76, 0.018],
  [1, 0],
])
  g.addColorStop(f, 'rgba(255,255,255,' + a + ')')
gc.fillStyle = g
gc.fillRect(0, 0, 192, 192)
const haze = new T.CanvasTexture(grad)
function glow(p, c, x, y, z, w, a = 0.6, h = w) {
  let o = new T.Sprite(
    new T.SpriteMaterial({
      map: haze,
      color: c,
      depthWrite: false,
      transparent: true,
      opacity: a,
      blending: T.AdditiveBlending,
      fog: false,
    }),
  )
  p.add(o)
  o.position.set(x, y, z)
  o.scale.set(w, h, 1)
  return o
}
const hour = { value: 0 },
  clock = { value: 0 },
  eclipse = { value: 0 },
  daybreak = { value: 0 }
const sky = mesh(
  scene,
  new T.SphereGeometry(210, 60, 30),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { hour, dawn: daybreak, t: clock, cloud: { value: nebula }, grit: { value: ice }, flare: eclipse },
    vertexShader: `varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 D; uniform float t,flare,hour,dawn; uniform sampler2D cloud,grit;
float rand2(vec2 p){return fract(sin(dot(mod(p,777.),vec2(12.9,78.21)))*4378.54);}
void main(){
 vec3 n=normalize(D);vec2 uv=vec2(atan(n.x,-n.z),asin(n.y));
 vec2 p=uv-vec2(.005,.252);float d=max(.00001,length(p)),a=atan(p.y,p.x);
 float atSeam=smoothstep(2.24,3.126,abs(uv.x));
 vec2 w=vec2(uv.x,uv.y*.8)+p*.025*(1.-atSeam)/(.018+d*d);
 // Texture gradients along the equirectangular seam must not
 // request the coarsest mip level on a single vertical line.
 vec2 gx=dFdx(w),gy=dFdy(w);
 gx.x-=6.2831853*floor(gx.x/6.2831853+.5);
 gy.x-=6.2831853*floor(gy.x/6.2831853+.5);
 vec3 neb=textureGrad(cloud,w*vec2(.63661977,1.17)+vec2(.1,.45)+vec2(t*.00048,0.),gx*vec2(.63661977,1.17),gy*vec2(.63661977,1.17)).rgb;
 vec3 mass=textureGrad(grit,w*vec2(.79577472,1.15)+.37,gx*vec2(.79577472,1.15),gy*vec2(.79577472,1.15)).rgb;
 float clouds=smoothstep(.15,.83,neb.r+.22*mass.g);
 vec3 c=mix(vec3(.002,.006,.02),vec3(.034,.079,.139),clouds);
 c+=vec3(.44,.102,.049)*pow(clouds,3.)*exp(-abs(w.y-.12)*5.8);
 float star=rand2(floor(uv*539.));
 c+=vec3(.83,.78,.62)*step(.987,star)*(1.-smoothstep(.0,.33,length(fract(uv*539.)-.5)));
 float edge=.1185+.003*flare;
 float fl=texture2D(grit,vec2(cos(a),sin(a))*.52+vec2(.19*t*.04,d*2.7)).g;
 float co=texture2D(cloud,vec2(.11*a+.002*t,37.*d+.004*t)).r;
 float dist=abs(d-edge);
 c+=vec3(.42,.147,.05)*exp(-dist*14.)*(.44+clouds+.84*fl);
 c+=vec3(1.,.51,.17)*(.0022+.0013*flare)/(.00045+dist)*(.44+.88*fl+.25*co);
 c+=vec3(.95,.62,.22)*exp(-abs(dist-.003*fl)*630.)*(1.1+3.*fl);
 float b=p.y+.092*p.x-.009;
 float lens=.044*exp(-abs(p.x)*12.)/(abs(p.x)+.22);
 float fog=exp(-abs(b)*64.);
 c+=vec3(.65,.155,.019)*fog*(.27+1.6*neb.r);
 float disk=abs(b-.064*lens/(.12+d));
 vec3 strata=texture2D(cloud,vec2(.58+p.x*.72+.008*t,17.*disk+sin(28.*d)*.044)).rgb;
 c+=(vec3(1.,.51,.15)+strata)*(.41+strata.r*2.1)*exp(-disk*412.)/(.75+2.7*abs(p.x));
 c+=vec3(.97,.491,.16)*exp(-abs(uv.y+.025)*21.)*(.18+clouds*.42);
 float sil=1.-smoothstep(edge-.00068,edge+.00068,d);
 c=mix(c,vec3(.00035,.00068,.0029)+vec3(.07,.012,.007)*pow(max(0.,d/edge),21.)+.003*neb,sil);
 float spark=length(p-vec2(-.116,.021));c+=vec3(1.,.73,.27)*.00023/(.000023+spark*spark);
 c+=vec3(1.,.31,.06)*exp(-abs(p.y-.024)*800.-abs(p.x+.103)*17.);
 c+=flare*vec3(.63,.24,.055)*exp(-dist*5.);
 if(hour>.5&&hour<1.5)c=c.bgr*vec3(1.,.98,1.3)+c.rgb*vec3(.14,.067,.095)+vec3(.012,.009,.067)*clouds;
 if(hour>2.5)c=c.brg*vec3(.6,1.15,.88)+c*vec3(.095,.12,.19)+vec3(.0,.034,.065)*clouds;
 else if(hour>1.5)c=c*vec3(1.37,.535,.47)+vec3(.055,.007,.012)*clouds;
 // The rear horizon wraps without the accretion line jumping across the seam.
 vec3 farCloud=mix(vec3(.003,.008,.022),vec3(.039,.086,.165),clouds);
 farCloud+=vec3(.54,.172,.074)*pow(clouds,2.4)*exp(-abs(w.y-.12)*5.8);
 farCloud+=vec3(1.,.51,.19)*exp(-abs(uv.y+.025)*18.)*(.23+clouds*.38);
 c=mix(c,farCloud,atSeam);
 // The moon uncovers a real, separate luminous disk. Rebuild the sky from
 // two periodic cloud layers as the distant horizon warms behind the torii.
 if(dawn>.0001){
   float h=clamp(uv.y*.87,0.,1.);
   vec2 atlas=vec2(uv.x*.318309886,uv.y);
   vec3 cloudA=textureGrad(cloud,vec2(atlas.x,.91*atlas.y)+vec2(.000535*t,.225),gx*vec2(.31831,1.1375),gy*vec2(.31831,1.1375)).rgb;
   vec3 cloudB=textureGrad(grit,vec2(2.*atlas.x,1.52*atlas.y)+vec2(-.000732*t,.24),gx*vec2(.63662,1.9),gy*vec2(.63662,1.9)).rgb;
   float v=clamp(.65*cloudA.r+.36*cloudA.g+.32*cloudB.r,0.,1.);
   vec3 dome=mix(vec3(.974,.26,.092),vec3(.064,.146,.26),smoothstep(.032,.39,h));
   dome=mix(dome,vec3(.007,.032,.087),smoothstep(.28,.774,h));
   vec3 cover=mix(vec3(.086,.045,.112),vec3(.638,.246,.129),smoothstep(.18,.863,v));
   float shade=smoothstep(.043,.571,v)*.681;
   dome=mix(dome,cover,shade);
   dome+=vec3(.061,.035,.021)*cloudA.g;
   float reveal=smoothstep(.032,.883,dawn);
   vec2 back=vec2(-.165,.245)*reveal;
   float lightD=length(p-back);
   float rim=length(p-vec2(.052,.059)*reveal);
   float lunar=(1.-smoothstep(edge-.0007,edge+.0007,rim))*(1.-smoothstep(.622,.993,dawn));
   float halo=exp(-lightD*6.01);
   dome+=vec3(1.17,.411,.077)*halo*(.518+.57*cloudB.r);
   float radius=.115-.038*reveal;
   float glowDisk=1.-smoothstep(radius-.00092,radius+.00099,lightD);
   dome+=vec3(5.4,3.43,1.467)*glowDisk*(.81+.22*cloudB.g);
   dome+=vec3(.479,.186,.051)*exp(-abs(lightD-radius)*127.);
   dome+=vec3(.472,.34,.165)*exp(-lightD*23.);
   dome=mix(dome,vec3(.009,.013,.024)+cloudA*.055,lunar);
   dome+=vec3(.863,.487,.216)*exp(-abs(rim-edge)*141.)*(1.-smoothstep(.21,.88,dawn));
   c=mix(c,dome,smoothstep(.0,.806,dawn));
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,
  }),
)
// Shade the procedural sky and reflecting sea only in samples left uncovered by architecture.
sky.renderOrder = 20
sky.castShadow = false
const reflection = new T.WebGLRenderTarget(1, 1, {
    type: R.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
    depthBuffer: true,
  }),
  proj = new T.Matrix4()
let pixels = false, economy=low,nativeRes=false
function resize() {
  let scale = Q.has('capture')
    ? 1
    : nativeRes ? min(devicePixelRatio,Math.sqrt(8294400/(innerWidth*innerHeight))) : min(devicePixelRatio, Math.sqrt((economy ? 1390000 : 3300000) / (innerWidth * innerHeight)))
  let w = pixels ? Math.round((innerWidth / innerHeight) * 252) : Math.round(innerWidth * scale),
    h = pixels ? 252 : Math.round(innerHeight * scale)
  R.domElement.style.imageRendering = pixels ? 'pixelated' : 'auto'
  R.setSize(w, h, false)
  eye.aspect = w / h
  eye.updateProjectionMatrix()
  reflection.setSize(Math.round(w * (economy?.305:.56)), Math.round(h * (economy?.305:.56)))
}
addEventListener('resize', resize)
resize()
const spots = Array.from({ length: 12 }, () => new T.Vector4(0, 0, 9, 0))
let current = 0
function ripple(x, z, k = 1) {
  spots[current].set(x, z, 0, k)
  current = (current + 1) % spots.length
}
const sea = mesh(
  scene,
  new T.PlaneGeometry(270, 270),
  new T.ShaderMaterial({
    uniforms: {
      t: clock,
      mirror: { value: reflection.texture },
      roughnessMap1: { value: rough },
      iceMap: { value: ice },
      projection: { value: proj },
      ripples: { value: spots },
      actors: { value: new T.Vector2() },
    },
    vertexShader: `varying vec3 W; varying vec4 U;uniform mat4 projection;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;U=projection*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 W; varying vec4 U;uniform sampler2D mirror,roughnessMap1,iceMap;uniform float t;uniform vec4 ripples[12];uniform vec2 actors;
 void main(){
  vec2 p=W.xz, V=U.xy/U.w*.5+.5;
  vec2 m=texture2D(roughnessMap1,p*vec2(.112,.38)+t*vec2(.006,-.022)).rg-.5;
  m+=.61*(texture2D(roughnessMap1,p*vec2(.28,.91)-t*.014).rg-.5);
  vec2 pulse=vec2(0.); float foam=0.;
  for(int j=0;j<12;j++){
   vec2 r=p-ripples[j].xy;float age=ripples[j].z;
   float l=length(r);float edge=l-age*1.7;
   float e=exp(-abs(edge)*7.)*(1.-smoothstep(.1,1.65,age))*ripples[j].w;
   float ring=sin(edge*32.); pulse+=r/(.001+l)*ring*e;
   foam+=max(0.,ring)*e;
  }
  float dist=length(W-cameraPosition);
  vec2 wave=(m*vec2(.014,.033)+pulse*vec2(.008,.025))*(.32+.68*smoothstep(3.,11.,dist));
  vec3 refl=texture2D(mirror,clamp(V+wave,.001,.999)).rgb;
  vec3 caustic=texture2D(iceMap,p*.071+m*.034).rgb;
  vec3 c=mix(vec3(.006,.026,.037),vec3(.012,.036,.057),caustic.b)+caustic*.146;
  // Carved brass beneath the thin floodwater. Ripples refract the inlay.
  vec2 bed=p+vec2(0.,8.)+.064*m+.026*pulse;
  float r=length(bed), a=atan(bed.y,bed.x);
  float thick=max(.009,fwidth(r)*.89);
  float band=1.-smoothstep(.012,.012+thick,min(abs(r-2.37),abs(r-2.53)));
  float band2=1.-smoothstep(.008,.009+thick,min(abs(r-1.48),abs(r-3.63)));
  float filigree=1.-smoothstep(.009,.009+thick,abs(r-2.45-.052*sin(a*36.)));
  float lines=1.-smoothstep(.0,.01+thick,abs(fract(r*.665+.5)-.5));
  float petal=1.-smoothstep(.003,.017+thick,abs(r-.84-.55*cos(a*8.)));
  float scrape=texture2D(roughnessMap1,bed*.4).r;
  float gilt=max(max(band,pow(filigree,2.)),max(petal*.6,band2*.68));
  c+=vec3(.39,.219,.066)*gilt*(.28+scrape)*exp(-r*.21);
  c*=1.-.25*lines;
  float facing=1.-abs(normalize(W-cameraPosition).y);
  float cob=texture2D(roughnessMap1,p*.074).r;
  c+=refl*(.205+.54*pow(facing,2.1))*(.91+cob*.18);
  c+=vec3(.29,.49,.45)*foam*.57;
  c*=.34+.66*smoothstep(.0,.92,length(p-actors));
  c=mix(c,vec3(.195,.126,.159),smoothstep(42.,122.,dist));gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,
  }),
)
sea.position.z = -12
sea.rotation.x = -PI / 2
sea.renderOrder = 16
sea.castShadow = false
const cut = [new T.Plane(v(0, 1, 0), -0.004)]
const target = v()
