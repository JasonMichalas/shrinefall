scene.fog = new T.FogExp2(0x9a7780, 0.0147)
const sun = new T.DirectionalLight(0xffaf63, 3.85)
sun.position.set(-19, 27, -34)
sun.castShadow = true
Object.assign(sun.shadow.camera, { left:-17,right:17,top:17,bottom:-17,near:.8,far:91 })
sun.shadow.mapSize.setScalar(low ? 1536 : 3072)
sun.shadow.normalBias = 0.021
sun.shadow.bias = -0.0002
const moon = new T.DirectionalLight(0x9bdcff, 1.82)
moon.position.set(6, 5, 2)
const key = new T.DirectionalLight(0xffeddb, 1.5)
key.position.set(-4, 3, 4)
scene.add(new T.HemisphereLight(0xcfe8ff, 0xd18f80, 1.04), sun, moon, key)
const brass = mat(0xc79143, 0.28, 0.8),
  gilt = mat(0xffcf72, 0.29, 0.68),
  black = mat(0x13181f, 0.42, 0.49),
  red = mat(0x9e2414, 0.43, 0.32),
  pale = mat(0xeee9cd, 0.54, 0.27),
  rope = mat(0xb78a58, 0.83, 0)
const lantern = lit(0xffb03a, 3.8),
  blood = lit(0xff4005, 1.6),
  ember = lit(0xffad48, 1.89)
const crag = mat(0x83909c, 0.73, 0.09, {
  map: stone,
  normalMap: rough,
  normalScale: new T.Vector2(1.09, 1.09),
})
const crystal = mat(0x435f73, 0.17, 0.42, {
  map: ice,
  normalMap: rough,
  normalScale: new T.Vector2(0.21, 0.21),
  emissive: 0x06161a,
})
// Secondary mineral seams follow the rock instead of the camera.
crag.onBeforeCompile = (s) => {
  s.vertexShader =
    'varying vec3 cliff;\n' +
    s.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\ncliff=position;\n#ifdef USE_INSTANCING\ncliff=(instanceMatrix*vec4(position,1.)).xyz;\n#endif',
    )
  s.fragmentShader =
    'varying vec3 cliff;\n' +
    s.fragmentShader.replace(
      '#include <map_fragment>',
      `
 #include <map_fragment>
 vec2 coords=vec2(cliff.x+.31*cliff.z,cliff.y+.24*cliff.x-.39*cliff.z);
 float grain=texture2D(map,coords*.59).r;
 float strata=texture2D(map,coords*vec2(.13,.74)+.031*grain).g;
 float seam=1.-smoothstep(.004,.044,abs(strata+.15*grain-.302));
 diffuseColor.rgb*=.89+grain*.58+strata*.51;
 diffuseColor.rgb+=vec3(.11,.087,.063)*seam+.065*vec3(.25,.42,.49)*smoothstep(.23,.44,grain);
 float quartz=texture2D(map,coords*vec2(.73,.217)+strata*.039).b;
 float hairline=1.-smoothstep(.006,.021,abs(quartz-.135+.018*sin(coords.y*5.)));
 float bed=texture2D(map,cliff.xz*.19).g;
 float patina=(1.-smoothstep(.12,1.19,cliff.y+.19*grain))*smoothstep(.037,.217,.79*bed+.433*strata);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.108,.042)*(.28+grain*3.1),patina*.644);
 diffuseColor.rgb+=vec3(.14,.08,.034)*hairline*(.25+strata);
 diffuseColor.rgb*=.531+.469*smoothstep(.0,.77,cliff.y);
 `,
    )
}
function rockForm(i) {
  let g = new T.IcosahedronGeometry(1, 3),
    p = g.attributes.position
  for (let k = 0; k < p.count; k++) {
    let x = p.getX(k),
      y = p.getY(k),
      z = p.getZ(k)
    let d =
      1 +
      0.184 * sin(4 * y + x * 2 + i) * cos(3 * z + x) +
      0.082 * cos(y * 9 + z + i) * sin(7 * x + y) +
      0.037 * sin(21 * x + i + z * 13)
    d += 0.044 * sin(16 * y + 7 * x + 1.9 * sin(z * 7)) + 0.019 * cos(25 * z + 37 * x + 29 * y)
    p.setXYZ(k, x * d + 0.19 * y, y * d + 0.16 * x + 0.054 * sin(z * 9) - 0.014 * cos(38 * y + 18 * x), z * d)
  }
  g.computeVertexNormals()
  return g
}
const shapes = Array.from({ length: 6 }, (_, i) => rockForm(i)),
  shards = []
const gates = group(),
  fires = []
// Use one pair of carvings for all seven crossings. The low mesh is
// reflected and carries the shadow so the ornamental caps needn't be
// rendered three times.
let gatePair
function gate(x,z,sz,turn=0,tilt=0){
  if(!gatePair)gatePair=[carveTorii(forged),carveTorii(distantForge)]
  const o=group(gates,x,land(x,z),z)
  o.scale.setScalar(sz);o.rotation.set(0,turn,tilt)
  for(const entry of gatePair)o.add(entry.clone())
  gateBraid(o)
  return o
}
function carveTorii(forge){
  const {box,ball,rod,ring}=forge,o=new T.Group()
  for (let s of sg) {
    let x = 2.04 * s
    for (let j = 0; j < 3; j++) {
      let y = 2.19 + 0.13 * j
      rod(
        o,
        j === 1 ? black : gilt,
        v(x * (1 - y * 0.016), y, 0),
        v(x * (1 - y * 0.016), y + 0.025, 0),
        0.208,
        0.208,
        22,
      )
    }
    for (let j = 0; j < 8; j++) {
      const p = (j + 0.26) * 0.313 * s
      box(o, brass, p, 3.319, 0.153, 0.045, 0.045, 0.019).rotation.z = PI * 0.25
      box(o, black, p, 4.039, 0.098, 0.103, 0.119, 0.366)
    }
    ring(o, gilt, s * 2.15, 3.349, 0.174, 0.159, 0.014)
    ring(o, black, s * 2.15, 3.349, 0.172, 0.12, 0.02)
    for (let a = 0; a < 8; a++)
      ball(
        o,
        gilt,
        s * 2.15 + 0.095 * cos(a * 0.7854),
        3.349 + 0.095 * sin(a * 0.7854),
        0.178,
        0.019,
        0.019,
        0.016,
      )
    rod(o, red, v(x, -0.5, 0), v(x * 0.93, 4.12, 0), 0.216, 0.164, 18)
    for (let [y, w, h, m] of [
      [0.12, 0.333, 0.61, black],
      [0.45, 0.32, 0.053, brass],
      [0.62, 0.246, 0.046, gilt],
      [3.77, 0.221, 0.044, brass],
      [3.84, 0.216, 0.041, brass],
      [3.95, 0.24, 0.21, black],
    ]) {
      rod(o, m, v(x * (1 - y * 0.016), y, 0), v(x * (1 - y * 0.016), y + h, 0), w, w, 18)
    }
    // Follow the rake of the post. Every wrap stays outside the lacquer,
    // with an overlap beneath the next coil when viewed at grazing angles.
    const wrapAxis=y=>v(x*(1-.07*(y+.5)/4.62),y,0)
    for (let j = 0; j < 13; j++) {
      let y=.9+.024*j,r=.222-.00038*j+(j%5?.0:.002)
      rod(o,j%5?rope:gilt,wrapAxis(y),wrapAxis(y+.0245),r,r-.00038,24)
    }
    for(let y of [.89,1.208])rod(o,brass,wrapAxis(y),wrapAxis(y+.014),.229,.229,24)
    for(let [y,w,h] of [[.06,.342,.019],[.099,.341,.012],[.356,.34,.026],[.399,.342,.012],[.557,.257,.012]]){
      rod(o,brass,v(x*(1-y*.016),y,0),v(x*(1-y*.016),y+h,0),w,w,24)
    }
    // A row of pressed bronze caps on a slightly tapered iron footing.
    for(let j=0;j<12;j++){
      let a=TAU*j/12,cx=x*.997+.328*sin(a),cz=.328*cos(a)
      const rivet=mesh(o,new T.OctahedronGeometry(1),brass,cx,.236,cz)
      rivet.scale.set(.057,.078,.021)
      rivet.rotation.y=a
      ball(o,gilt,cx+.015*sin(a),.237,cz+.015*cos(a),.018,.018,.018)
    }
    box(o, black, s * 2.08, 4.4, 0, 0.68, 0.32, 0.64)
    for (let k = 0; k < 6; k++)
      box(o, k % 2 ? gilt : black, s * 2.18, 4.39 + 0.061 * k, 0, 0.73 + 0.04 * k, 0.053, 0.73 + 0.039 * k)
    for (let j = 0; j < 4; j++) {
      let D = 0.24 * j,
        x = (2.76 + D) * s,
        y = 4.736 + 0.315 * D * D
      box(o, black, x, y, 0, 0.31, 0.217, 0.85, 0.02).rotation.z = s * 0.62 * D
      box(o, gilt, x, y - 0.11, 0.4, 0.32, 0.042, 0.08).rotation.z = s * 0.62 * D
    }
  }
  box(o, red, 0, 3.34, 0, 5.59, 0.23, 0.29)
  box(o, brass, 0, 3.457, 0.147, 5.55, 0.026, 0.023)
  box(o, red, 0, 4.22, 0, 6.17, 0.348, 0.532)
  box(o, black, 0, 4.635, 0, 5.45, 0.35, 0.844)
  box(o, gilt, 0, 4.481, 0.437, 5.47, 0.052, 0.04)
  box(o, black, 0, 3.82, 0.33, 0.64, 1, 0.088)
  box(o, brass, 0, 3.82, 0.38, 0.54, 0.92, 0.065)
  box(o, red, 0, 3.82, 0.42, 0.48, 0.86, 0.036)
  ring(o, lantern, 0, 3.82, 0.46, 0.176, 0.015)
  for (let s of sg) box(o, lantern, 0, 3.82, 0.468, 0.048, 0.29, 0.03).rotation.z = s * 0.74
  merge(o)
  for(let q of o.children)q.layers.set(forge===forged?1:3)
  return o
}
const slate = mat(0x282534, 0.54, 0.42),
  templeGold = lit(0xff9a32, 1.56)
const roofOrb=new T.SphereGeometry(1,6,3)
function pennonBall(p,m,x,y,z,w,h,d){
 const q=mesh(p,roofOrb,m,x,y,z);q.scale.set(w,h,d);return q
}
function panel(p,m,x,y,z,w,h,d){
 const q=mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z);return q
}
const tiers=new Map()
function shrine(x,z,k,layers){
 // Sky-line towers stay on one light mesh. The main court keeps the full
 // carving at any range. The reflected terraces only need the silhouette.
 const tier=small=>{
   const id=layers+(small?10:0)
   if(!tiers.has(id)){
     const template=carveShrine(0,0,1,layers,small)
     scene.remove(template);tiers.set(id,template)
   }
   return tiers.get(id).clone()
 }
 const far=hypot(x,z+15)>48,t=tier(far)
 if(!far){
   t.traverse(o=>o.layers.set(1))
   let echo=tier(true)
   echo.traverse(o=>o.layers.set(3))
   echo.position.set(0,0,0);echo.rotation.set(0,0,0);t.add(echo)
 }
 t.position.set(x,.11,z);t.rotation.y=x*.36;t.scale.setScalar(k);scene.add(t)
 return t
}
function carveShrine(x, z, k, layers, small) {
  const t = group(scene, x, 0.11, z)
  t.scale.setScalar(k)
  t.rotation.y = x * 0.36
  for (let j = 0; j < layers; j++) {
    const y = j * 1.22,
      W = 2.61 - 0.24 * j
    panel(t, red, 0, y + 0.61, 0, W, 0.99, W, 0.053)
    if(!small)for (let side of sg) {
      for (let p = -3; p <= 3; p++) {
        let pole = (p+.5) * 0.129 * W
        rod(
          t,
          black,
          v(pole, y + 0.44, side * 0.52 * W),
          v(pole, y + 0.883, side * 0.52 * W),
          0.0123,
          0.0123,
          4,
        )
        if (p % 2 === 0) pennonBall(t, lantern, pole, y + 0.248, side * 0.565 * W, 0.049, 0.074, 0.049)
      }
      for (let d of sg) {
        let x = d * (W / 2 + 0.5)
        rod(
          t,
          brass,
          v(x, y + 1.18, side * (W / 2 + 0.62)),
          v(x, y + 0.686, side * (W / 2 + 0.62)),
          0.012,
          0.012,6,
        )
        pennonBall(t, blood, x, y + 0.825, side * (W / 2 + 0.62), 0.068, 0.109, 0.068)
      }
    }
    for (let q = 0; q < 2; q++) panel(t, brass, 0, y + 0.36 + q * 0.568, 0, W + 0.18, 0.042, W + 0.18)
    for (let d of sg) {
      for (let q = 0; q < 7; q++) {
        let a = (q - 3) * W * 0.129
        panel(t, lanternPane, a, y + 0.65, d * W * 0.505, W * 0.079, 0.44, 0.037)
        panel(t, lanternPane, d * W * 0.505, y + 0.65, a, 0.037, 0.44, W * 0.079)
      }
      for (let r of sg)
        rod(t, red, v(d * W * 0.51, y + 0.18, r * W * 0.51), v(d * W * 0.51, y + 1.11, r * W * 0.51), 0.091)
    }
    panel(t,red,0,y+1.008,0,W+1.042,.115,W+1.042)
    panel(t,slate,0,y+1.104,0,W+.981,.122,W+.981)
    panel(t,brass,0,y+.942,0,W+1.073,.043,W+1.073)
    tiledEave(t,y,W,j===layers-1,small)
  }
  rod(t, slate, v(0, layers * 1.22, 0), v(0, layers * 1.22 + 1.961, 0), 0.21, 0.014)
  if(!small)for (let i = 0; i < 5; i++)
    mesh(t,new T.TorusGeometry(.2-i*.025,.044,6,24),brass,0,layers*1.22+.688+i*.204,0).rotation.x=PI/2
  pennonBall(t,gilt,0,layers*1.22+1.801,0,.098,.137,.098)
  merge(t)
  for (let c of t.children) c.castShadow = false
  glow(t, 0xff6828, 0, 1.91, 1.36, 8, 0.35)
  return t
}