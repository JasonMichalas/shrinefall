const fabric = mat(0x161b29, 0.84, 0.026),
  indigo = mat(0x1b2c47, 0.39, 0.61),
  lacquer = mat(0x091426, 0.26, 0.56),
  ivory = mat(0xece3c8, 0.35, 0.48),
  steel = mat(0x95afb9, 0.21, 0.79),
  tassel = mat(0xc2250d, 0.63, 0.18, { side: T.DoubleSide }),
  silk = mat(0x159fa8, 0.53, 0.2, { side: T.DoubleSide }),
  hot = lit(0x62fcff, 3.8),
  fire = lit(0xff5d1b, 4.7)
function bladeShape(p, m, points, depth = 0.015) {
  const s = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)))
  let o = mesh(
    p,
    new T.ExtrudeGeometry(s, { depth, bevelSize: 0.0034, bevelThickness: 0.0034, bevelSegments: 2 }),
    m,
  )
  o.position.z = -depth / 2
  return o
}
// The far rig keeps the same joints, ornament shapes, lengths and palette.
const forged={box,ball,tube,rod,ring,bladeShape},remoteBall=new T.SphereGeometry(1,7,5)
const distantForge={
 box:(p,m,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z),
 ball(p,m,x,y,z,w,h,d){let o=mesh(p,remoteBall,m,x,y,z);o.scale.set(w,h,d);return o},
 tube:(p,m,pts,r,n=14)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts),max(4,floor(n*.57)),r,4,false),m),
 rod:(p,m,a,b,w,end=w,n=12)=>rod(p,m,a,b,w,end,max(5,floor(n*.545))),
 ring:(p,m,x,y,z,r,w)=>mesh(p,new T.TorusGeometry(r,w,5,21),m,x,y,z),
 bladeShape(p,m,points,depth=.015){
   const s=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
   return mesh(p,new T.ExtrudeGeometry(s,{depth,bevelEnabled:false}),m,0,0,-depth/2)
 }
}
function warrior(id,forge=forged) {
  const {box,ball,tube,rod,ring,bladeShape}=forge
  let b = id === 1,
    main = b ? ivory : indigo,
    trim = b ? brass : steel,
    suit = b ? mat(0x53150e, 0.53, 0.31) : lacquer,
    scarf = b ? tassel : silk,
    edge = b ? fire : hot,
    light = b ? 0xff4b0d : 0x42ecff
  let root = group(),
    hip = group(root),
    torso = group(hip),
    head = group(torso, 0.04, 0.875),
    sword = group(root)
  head.scale.setScalar(.81)
  const lines = [],
    feet = [],
    arms = [],
    legs = []
  // The waist is separate from the rib cage. The upper coat pivots over the sash.
  const waist=group(hip)
  ball(waist,fabric,-.018,.203,0,.151,.239,.194)
  for(let i=0;i<5;i++){
    const r=.153+.009*i,h=.104+.044*i
    const fold=ball(waist,i===1?suit:fabric,0,h,0,r,.067,r*1.21)
    fold.rotation.z=.12*sin(i*2)
  }
  merge(waist)
  ball(torso,fabric,0,.482,0,.194,.278,.264)
  // Tailored wrap-front coat with raised piping, flared pauldrons and hand-stitched collars.
  for(const d of sg){
    const sashBand=bladeShape(torso,main,[[-.162,.25],[.102,.232],[.202,.429],[.187,.618],[.098,.718],[-.139,.656],[-.209,.515]],.115)
    sashBand.position.z=d*.145-.057
    for(const [x,width,color] of [[-.015,.037,suit],[.03,.026,scarf],[.067,.006,gilt]]){
      tube(torso,color,[v(-.129+x,.668,d*.168),v(-.003+x,.554,d*.226),v(.071+x,.45,d*.222),v(.109+x,.29,d*.16)],width)
    }
    for(let i=0;i<4;i++){
      const y=.28+i*.063
      tube(torso,i===0?gilt:suit,[v(-.144,y,d*.197),v(-.064,y+.007,d*.213),v(.041,y+.049,d*.227)],.009,10)
      ball(torso,gilt,-.117,y,d*.207,.014,.014,.013)
    }
    let brooch=ring(torso,gilt,.058,.547,d*.229,.068,.007)
    ball(torso,suit,.058,.547,d*.225,.063,.063,.015)
    const inset=box(torso,edge,.058,.547,d*.248,.047,.047,.008,.003)
    inset.rotation.z=PI*.25
  }
  for(let i=0;i<3;i++){
    const band=ball(torso,scarf,0,.716+.032*i,0,.225-.01*i,.061,.231-.012*i)
    band.rotation.z=.104*sin(2*i)
    band.rotation.x=.1*i
  }
  ball(torso,black,.018,.814,0,.133,.158,.146)
  ball(hip, suit, 0, 0, 0, 0.218, 0.193, 0.265)
  for (let j = 0; j < 5; j++)
    rod(
      hip,
      j === 1 ? gilt : j === 3 ? suit : scarf,
      v(0, 0.026 * j, 0),
      v(0, 0.026 * j + 0.031, 0),
      0.267,
      0.263,
      23,
    )
  box(hip, brass, 0, 0.048, 0.259, 0.198, 0.115, 0.029)
  box(hip, black, 0, 0.048, 0.277, 0.17, 0.087, 0.015)
  ring(hip, gilt, 0, 0.05, 0.29, 0.036, 0.007)
  for (let i = 0; i < 3; i++) {
    const x = -0.15 - 0.021 * i
    box(hip, i === 4 ? trim : main, x, -0.044 - 0.06 * i, 0.219, 0.258, 0.1, 0.047, 0.018).rotation.z = -0.23
    box(hip, gilt, x, -0.086 - 0.06 * i, 0.245, 0.26, 0.012, 0.02).rotation.z = -0.23
    for (let d of sg) ball(hip, scarf, x + 0.078 * d, -0.04 - 0.059 * i, 0.252, 0.017, 0.014, 0.014)
  }
  // Lacquered half-mask with visible eyes, layered swept hair and a silk headband.
  const complexion=mat(b?0xba7650:0xc9865c,.78,.035),hair=mat(b?0x2a1817:0x10121f,.54,.07)
  const brow=mat(0x160f14,.71,.08)
  ball(head,hair,-.052,.193,0,.233,.231,.201)
  ball(head,hair,-.215,.263,0,.146,.119,.133)
  for(const d of sg){
    ball(head,complexion,-.023,.098,.155*d,.049,.061,.031)
    ball(head,gilt,-.023,.047,.18*d,.017,.017,.015)
    // Tapered hair clumps framing the ear. Skin, lashes and lower lid remain visible.
    for(let j=0;j<7;j++){
      const strand=bladeShape(head,j%3?hair:brow,[[.112,.276],[-.011,.332],[-.219,.302],[-.329-j*.009,.091+j*.029],[-.21,.167],[-.112,.154],[.014,.142]],.028)
      strand.position.z=d*(.117+.011*j)-.016
      strand.rotation.z=.215-j*.052
    }
    // Fitted headband and engraved edge.
    for(let n=0;n<3;n++)tube(head,n===0?trim:n===1?main:scarf,[v(-.25,.214+.021*n,d*.082),v(-.102,.239+.019*n,d*.199),v(.093,.225+.021*n,d*.164),v(.198,.211+.019*n,d*.063),v(.206,.211+.019*n,0)],n===0?.009:.022,19)
    tube(head,hair,[v(.028,.258,.174*d),v(.074,.177,.167*d),v(.045,.047,.177*d)],.019)
  }
  // Face-on lamellar cuirass. Facets are bent in depth around the ribcage.
  for(let i=0;i<5;i++){
    let y=.313+i*.067,w=.156+.011*i,r=.195+.005*i
    let x=k=>r-.072*k*k
    let points=[-1,-.5,0,.5,1].map(k=>v(x(k),y+.031*abs(k),k*w))
    for(let j=0;j<4;j++){
      let m=points[j].clone().lerp(points[j+1],.5)
      const plate=box(torso,i%2?suit:main,m.x,m.y,m.z,.026,.076,points[j].distanceTo(points[j+1])+.015,.008)
      plate.rotation.y=atan2(points[j+1].x-points[j].x,w/2)
      plate.rotation.x=j<2?.132:-.132
    }
    tube(torso,i%2?brass:gilt,points.map(q=>q.clone().add(v(.016,-.026,0))),.0049,10)
    for(let side of sg){
      let z=w*.68
      rod(torso,scarf,v(x(.72)+.023,y-.019,side*z),v(x(.72)+.029,y+.039,side*z),.008,.01,6)
      ball(torso,gilt,x(.72)+.025,y+.028,side*z,.009,.009,.009)
    }
  }
  for(const d of sg){
   tube(torso,scarf,[v(.078,.679,.174*d),v(.161,.646,.116*d),v(.244,.58,.021*d)],.025,10)
   tube(torso,gilt,[v(.105,.681,.18*d),v(.198,.624,.134*d),v(.239,.536,.027*d)],.006,9)
   tube(torso,main,[v(.185,.227,.122*d),v(.231,.333,.053*d),v(.243,.499,.015*d)],.016,10)
   box(hip,suit,.217,-.036,d*.119,.059,.172,.143,.022).rotation.y=-d*.56
   for(let j=0;j<3;j++){
    box(hip,j===0?brass:main,.249,-.023-j*.046,d*.13,.023,.032,.144,.006).rotation.y=-d*.56
   }
  }
  // Sun emblem, gold-clad waist clasp and folded cords.
  ball(torso,suit,.239,.536,0,.022,.079,.079)
  ring(torso,gilt,.253,.536,0,.067,.007).rotation.y=PI/2
  box(torso,edge,.265,.536,0,.014,.048,.048,.003).rotation.x=.79
  box(hip,brass,.261,.071,0,.041,.129,.179,.01)
  box(hip,suit,.284,.071,0,.015,.11,.158,.008)
  ring(hip,gilt,.295,.073,0,.042,.006).rotation.y=PI/2
  box(hip,scarf,.299,.073,0,.014,.039,.039).rotation.x=.78
  box(head,gilt,.203,.232,0,.025,.077,.081,.006).rotation.x=.76
  // Bound topknot
  if(!b)rod(head,scarf,v(-.16,.313,0),v(-.275,.423,0),.067,.084)
  if(!b)ball(head,hair,-.305,.439,0,.124,.098,.101)
  if(!b)for(let j=0;j<3;j++)ring(head,j===1?gilt:suit,-.205-.014*j,.364+.013*j,0,.074,.007).rotation.y=.97
  const crown = group(head)
  head.userData.crown = crown
  if (!b) {
    for (let d of sg) {
      const f = bladeShape(
        crown,
        gilt,
        [
          [0.155, 0.247],
          [0.246, 0.253],
          [0.328, 0.37],
          [0.395, 0.603],
          [0.351, 0.536],
          [0.23, 0.39],
          [0.188, 0.38],
        ],
        0.025,
      )
      f.position.z = d * 0.084
      f.rotation.x = d * 0.39
    }
    ball(crown, hot, 0.226, 0.312, 0, 0.026, 0.054, 0.041)
  } else {
    ring(crown, suit, -.014,.25,0,.303,.012).rotation.x=PI*.5
  }
  for (let d of sg) {
    const thigh = group(root),
      shin = group(root),
      boot = group(root),
      upper = group(root),
      arm = group(root)
    for (let [part, len, w] of [
      [thigh, 0.54, 0.146],
      [shin, 0.527, 0.109],
      [upper, 0.37, 0.104],
      [arm, 0.355, 0.081],
    ]) {
      const cloth = part===thigh || part===upper
      ball(part,cloth?fabric:suit,0,-len*.46,0,w*(cloth?1.06:.86),len*.557,w*(cloth?1.02:.84))
      for(let j=0;j<5;j++){
        const h=len*(.14+j*.148),wr=w*(1-.076*j)*(cloth?1.15:1.04)
        const band=ball(part,cloth?fabric:j===0||j===4?trim:main,0,-h,0,wr,.058,wr*.98)
        band.rotation.z=.17*sin(2*j+d)
      }
      if(!cloth){
        for(let side of sg){
          const plate=bladeShape(part,main,[[-w*.57,-len*.11],[w*.73,-len*.05],[w*.96,-len*.39],[w*.48,-len*.85],[-w*.23,-len*.91],[-w*.54,-len*.54]],.029)
          plate.position.z=w*.75*side-.015
          tube(part,gilt,[v(-.014,-len*.14,w*.92*side),v(.028,-len*.49,w*.96*side),v(.015,-len*.83,w*.92*side)],.006,9)
          for(let j=0;j<4;j++)ball(part,trim,-.034,-len*(.2+.136*j),w*.932*side,.008,.008,.007)
        }
      }
    }
    for(let j=0;j<3;j++){
      const guard=bladeShape(upper,j===0?main:suit,[[-.173,.02],[-.121,.113],[.065,.126],[.141,.053],[.13,-.028],[-.099,-.078],[-.191,-.054]],.047)
      guard.position.set(-.022*j,-.076*j,d*(.095+j*.011)-.024)
      tube(upper,j===2?scarf:gilt,[v(-.165,-.035-j*.08,.14*d),v(-.083,-.065-j*.078,.14*d),v(.119,-.017-j*.076,.14*d)],.009,9)
      for(let k=0;k<3;k++)ball(upper,gilt,-.093+k*.071,-.011-j*.074,d*.15,.012,.012,.01)
    }
    ball(shin, main, 0.054, 0, 0.018, 0.104, 0.125, 0.11)
    ball(shin, brass, 0.112, 0.022, 0.035, 0.063, 0.071, 0.065)
    ball(upper,fabric,0,-.339,0,.088,.106,.084)
    ball(arm,suit,0,.005,0,.091,.088,.091)
    rod(arm,suit,v(0,-.303,0),v(0,-.365,0),.071,.058,14)
    rod(arm,trim,v(0,-.318,0),v(0,-.333,0),.074,.072,14)
    rod(arm,scarf,v(0,-.336,0),v(0,-.348,0),.069,.068,14)
    box(boot, black, 0.066, 0.087, 0, 0.34, 0.141, 0.184, 0.054)
    box(boot, trim, 0.144, 0.073, 0, 0.189, 0.069, 0.195, 0.026)
    box(boot, suit, 0.071, 0.029, 0, 0.358, 0.048, 0.195)
    for (let j = 0; j < 3; j++)
      box(boot, j === 1 ? scarf : main, 0.01 + 0.038 * j, 0.145, 0, 0.035, 0.053, 0.17).rotation.z = -0.32
    legs.push([thigh, shin, boot, d])
    arms.push([upper, arm, d])
    for (let p of [thigh, shin, boot, upper, arm]) merge(p)
  }
  for (let j = 0; j < 2; j++) {
    let geo = new T.PlaneGeometry(1, 1, 29, 3),
      o = mesh(root, geo, scarf)
    o.frustumCulled = false
    lines.push(o)
  }
  rod(sword, black, v(-0.39, 0, 0), v(0.09, 0, 0), 0.032)
  for (let i = 0; i < 18; i++)
    rod(sword, i % 3 ? scarf : gilt, v(-0.379 + 0.024 * i, 0, 0), v(-0.372 + 0.024 * i, 0, 0), 0.035)
  rod(sword, gilt, v(0.053, 0, 0), v(0.082, 0, 0), 0.119, 0.119, 14)
  rod(sword, black, v(0.081, 0, 0), v(0.091, 0, 0), 0.089)
  rod(sword, gilt, v(0.091, 0, 0), v(0.173, 0, 0), 0.042, 0.029)
  let B = [],
    C = [],
    F = []
  for (let i = 0; i <= 22; i++) {
    let x = 0.14 + (1.57 * i) / 22,
      y = 0.133 * (i / 22) ** 2
    B.push(v(x, y, 0))
    C.push(v(x, y - 0.025, 0))
    F.push(v(x, y + 0.017, 0))
  }
  const bladeLine = B.map((t) => [t.x, t.y - 0.04])
  bladeShape(
    sword,
    steel,
    [
      ...bladeLine,
      [1.862, 0.188],
      ...B.slice()
        .reverse()
        .map((t) => [t.x, t.y + 0.033]),
    ],
    0.018,
  )
  for (let s of sg) {
    tube(
      sword,
      suit,
      B.map((t) => v(t.x, t.y + 0.012, s * 0.012)),
      0.0092,
      26,
    )
    tube(
      sword,
      edge,
      B.map((t) => v(t.x, t.y - 0.024, s * 0.011)),
      0.0052,
      26,
    )
    for (let n = 0; n < 6; n++)
      box(sword, gilt, 0.23 + n * 0.019, 0.01, s * 0.022, 0.006, 0.028, 0.004).rotation.z = 0.22
  }
  tube(
    sword,
    edge,
    [...C.map((t) => v(t.x, t.y - 0.017, 0)), v(1.8, 0.141, 0), v(1.862, 0.188, 0)],
    0.0087,
    33,
  )
  tube(
    sword,
    brass,
    F.map((t) => v(t.x, t.y + 0.016, 0)),
    0.0057,
    27,
  )
  // Polished temper line and etched blade collar.
  for (let side of sg) {
    let pts = Array.from({ length: 45 }, (_, j) => {
      let x = 0.36 + j * 0.029
      return v(x, 0.133 * ((x - 0.14) / 1.57) ** 2 - 0.011 + 0.0046 * cos(39 * x), side * 0.0175)
    })
    tube(sword, gilt, pts, 0.0021, 50)
    for (let n = 0; n < 3; n++)
      rod(
        sword,
        trim,
        v(0.081, -0.064 + n * 0.043, side * 0.084),
        v(0.108, -0.052 + n * 0.043, side * 0.091),
        0.009,
      )
  }
  for (let s of [hip, torso, head, sword]) merge(s)
  sword.scale.set(0.849, 1, 1)
  for (let x of [0.41, 1.12, 1.69]) glow(sword, light, x, x * x * 0.048, 0.01, 1.11, 0.26, 0.54)
  let lamp = new T.PointLight(light, 0.58, 2.4)

  lamp.position.set(0.66, -0.023, 0.21)
  let ghost = new T.BufferGeometry(),
    pts = new Float32Array(2 * 16 * 3),
    colors = new Float32Array(pts.length),
    ix = []
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 2; j++)
      col(light)
        .multiplyScalar((j ? 1.55 : 0.051) * pow(1 - i / 15, 1.67))
        .toArray(colors, i * 6 + j * 3)
    if (i) ix.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1)
  }
  ghost.setAttribute('position', new T.BufferAttribute(pts, 3))
  ghost.setAttribute('color', new T.BufferAttribute(colors, 3))
  ghost.setIndex(ix)
  let trail = mesh(
    scene,
    ghost,
    new T.MeshBasicMaterial({
      side: T.DoubleSide,
      transparent: true,
      vertexColors: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      opacity: 0,
    }),
  )
  trail.castShadow = false
  trail.frustumCulled = false
  return { id, root, waist, torso, head, hip, sword, arms, legs, lines, lamp, light, trail, pts }
}
function limb(A, B, p, q, len0, len1, sign) {
  const ray = q.clone().sub(p),
    d = max(.035,ray.length())
  const stretch=max(1,d/(len0+len1-.003)), L=len0*stretch,K=len1*stretch
  ray.normalize()
  let u = (d * d + L*L - K*K) / (2 * d),
    h = sqrt(max(0, L*L - u*u))
  const middle = p
    .clone()
    .addScaledVector(ray, u)
    .addScaledVector(v(-ray.y, ray.x, 0).normalize(), sign * h)
  for (let [obj, a, b, l] of [
    [A, p, middle, len0],
    [B, middle, q, len1],
  ]) {
    obj.position.copy(a)
    let v = b.clone().sub(a)
    obj.scale.y = v.length() / l
    obj.quaternion.setFromUnitVectors(axis.clone().negate(), v.normalize())
  }
}
function pose(f, t) {
  let { root, head, hip, sword, torso, arms, legs, lines } = f
  const dir = 1,
    step = f.step,
    run = min(1, abs(f.vx) * 0.31),
    air = f.y,
    hit = f.reel,
    down = f.fall,
    theta = f.arc
  root.position.set(f.x, air + 0.019, 0)
  root.scale.x = dir
  root.rotation.z = dir*(f.flip || 0)
  if (f.flip) {
    root.position.x += dir * sin(f.flip) * 1.03
    root.position.y += (1 - cos(f.flip)) * 1.03
  }
  root.rotation.y = f.spin * dir
  if (down) root.position.y += 0.024 * down
  const lift = f.lunge,
    duck = f.guard,
    win = f.win
  const landing = 0.136 * sin(PI * sat(f.land / 0.26)),
    coil = f.coil,
    tw = f.twist,
    walk = (f.player17?.59:.63) * sin(step) * run * (1 - lift * 0.64),
    tuck = sat(air * 1.72)
  const id=f.attack?.type,n=f.attack?.age||0,unwind=f.unwind??1
  const sideKick=id===16,scissor=id===17, legStrike=sideKick||scissor
  const sweepKick=legStrike ? unwind*sin(PI*ss(.025,sideKick?.73:1.04,n)):0
  const extend=sideKick ? unwind*ss(.18,.339,n)*(1-ss(.395,.608,n)) : scissor ? ss(.376,.543,n)*(1-ss(.589,.83,n)) : 0
  const flutter=sin(t*3.49+f.id*2.9)*(1-duck)*(1-win)*(1-down)
  const halfTurn=sin(PI*ss(0,.63,n))
  const chamber=f.chamber||0,drive=f.drive||0,cast=id===18?unwind*sin(PI*ss(.004,.552,n)):0
  const liftOff=tuck*(1-down),vault=f.vault?sin(PI*sat(1-f.vault/.674)):0
  const sway=run*sin(step*.5)
  const wide=legStrike?extend:0
  const flow=0
  const crosscut=f.attack&&!legStrike ? unwind*sin(PI*ss(0,f.attack.d,n)):0
  const chase=sin(PI*ss(0,.21,f.dash))
  // Transfer weight over the supporting foot. Offset just the committed attack, never idle spacing.
  const strikeStep=legStrike ? unwind*min(.96,max(0,f.range-1.548))*ss(.08,sideKick?.312:.493,n)*(1-ss(sideKick?.43:.589,sideKick?.756:1.034,n)):0
  root.position.x+=dir*strikeStep
  const py =
    0.972 + wide*.088 - sweepKick*.08 - .049*crosscut - .32*(f.crouch||0) -
    0.154 * coil -
    landing +
    0.019 * sin(t * 3 + f.id * 2) +
    run * 0.041 * cos(step * 2) -
    0.095 * lift -
    0.114 * f.bend -
    0.102 * duck -
    0.089 * air -
    0.428 * down
  hip.position.set(.196*lift+.262*f.lean-.112*f.bend+.039*flutter+.135*wide+.022*flow+.126*drive+.051*sway-.072*vault,py,.034*walk)
  f.waist.rotation.z=-.109-.128*f.lean+.19*hit+.12*wide-.074*crosscut+.12*chamber-.21*vault-.119*walk+.104*hit
  hip.rotation.y=.048*flutter-.191*tw+.079*walk+.128*wide
  hip.rotation.z=.057*walk-.093*crosscut+.095*sweepKick-.065*chase+.094*chamber-.113*liftOff+.057*flutter
  torso.rotation.z =
    -0.182 -
    f.lean * 0.59 -
    0.203 * lift +
    0.443 * hit +
    0.112 * win -
    0.47 * down -
    0.204 * coil -
    0.062 * f.bend +
    0.089 * walk -
    0.27 * landing
  torso.rotation.z +=
    -.27*(f.crouch||0) + 0.289 * f.crumple + f.tumble + (-0.091 * f.bend - 0.062 * lift + 0.079 * tw)
  torso.rotation.y = tw * 0.73 + 0.128 * walk + 0.047 * sin(t * 3 + f.id) - 0.23 * duck
  torso.rotation.x = 0.066 * sin(t * 3.1 + f.id) * run + tw * 0.23
  torso.rotation.z+=.028*flutter-.18*crosscut+.166*tw+.53*wide+.24*sweepKick-.21*chase+.23*flow
  torso.rotation.y+=.078*flutter+.28*tw-.21*wide+.12*walk
  torso.rotation.x+=.094*crosscut+.23*sweepKick-.116*hit
  torso.rotation.z+=.398*drive-.199*liftOff+.097*chamber-.203*vault+.138*walk-.143*cast-.183*(f.pierce||0)
  torso.rotation.y+=.286*walk-.393*drive-.26*cast+.31*liftOff
  torso.rotation.x+=.137*sway+.117*chamber+.113*walk-.146*crosscut
  const opened=f.opened||0,flinch=f.flinch||0
  torso.rotation.x+=opened*.126+flinch*.213
  torso.rotation.z-=opened*.116
  const waistPin=v(0,.265,0).applyQuaternion(f.waist.quaternion)
  torso.position.copy(waistPin).sub(v(0,.265,0).applyQuaternion(torso.quaternion))
  head.rotation.y = -torso.rotation.y * 0.76 - .03*flutter
  head.rotation.x = -torso.rotation.x * 0.74
  head.rotation.z =
    0.114 -
    0.09 * duck + .15*(f.crouch||0) -
    0.15 * win -
    0.27 * down +
    0.104 * lift +
    0.23 * f.lean +
    0.121 * coil +
    0.023 * sin(t * 3.4) -.37*wide-.14*sweepKick+.15*crosscut-.14*tw+.09*chase+.233*flow-.312*drive+.256*vault+.125*liftOff-.089*walk-.124*hit
  head.rotation.y+=.223*flinch
  head.rotation.z+=.127*opened-.129*abs(flinch)
  for (let [a, b, c, k] of legs) {
    let foot = f.feet?.[k === 1 ? 1 : 0],
      x = foot ? (foot.x - f.x) * dir : k * 0.45
    let y = foot?.y || 0
    const fold = (k > 0 ? 0.227 : 0.091) + 0.083 * (f.kickLeg || 0) * sin(11 * sim + k * 2.7)
    c.position.set(
      lerp(
        x + k*.139*(f.crouch||0) + k * 0.121 * coil + k * 0.094 * lift - (k < 0 ? 0.23 : 0.09) * tuck,
        k === 1 ? 0.64 : -0.53,
        down,
      ),
      y + (foot?.terrain || 0) + tuck * fold + (k < 0 ? 0.067 * lift : 0),
      k * 0.143+(foot?.z||0),
    )
    c.rotation.z = -y * 1.25 + (k < 0 ? -0.44 * lift - 0.47 * tuck - 0.14 * coil : 0.21 * tuck)
    if(legStrike){
      if(k===1){
        c.position.lerp(v(.255+.93*extend,.387+extend*(sideKick?.988:.934),.095+.174*sin(PI*extend)),unwind*ss(.012,.183,n)*(1-ss(sideKick?.57:.695,sideKick?.758:1.003,n)))
        c.rotation.z+=.64*extend-.339*sweepKick
      }else{
        c.position.x=lerp(c.position.x,-.205,wide)
        c.position.y+=scissor?.205*sweepKick:0
        c.rotation.z-=scissor?.64*sweepKick:0
      }
    }else if(!down){
      c.position.x+=k*.041*crosscut-.078*walk*(k===1?1:-1)*tuck
      c.rotation.z-= k===-1?.212*max(0,lift)+.31*coil:0
      c.position.y+= k===-1?.035*max(0,lift)+.038*coil:0
    }
    if(!legStrike&&!down){
      const high=k===1
      c.position.x+=liftOff*(high?.061:-.199)+.102*vault*(high?1:-1)
      c.position.y+=(high?.187:.046)*liftOff+(high?.218:.277)*vault
      c.rotation.z+=(high?-.324:-.266)*vault
      if(high&&chamber){
        c.position.lerp(v(.185+.899*drive,.536+.953*drive,.207),chamber)
        c.rotation.z=lerp(c.rotation.z,-.549+1.316*drive,chamber)
      }
      if(!high&&chamber)c.position.x=lerp(c.position.x,-.093,chamber)
    }
    limb(a, b, v(hip.position.x, py, k * 0.108), c.position.clone().add(v(0, 0.103, 0)), 0.54, 0.527, 1)
  }
  let hold = v(
    0.566 + 0.22 * lift + 0.152 * f.poke - 0.25 * hit - 0.108 * duck - 0.28 * win,
    py +
      0.236 +
      0.036 * sin(2 * t) +
      0.16 * duck +
      0.19 * sin(theta) +
      0.206 * win +
      0.19 * f.bend -
      0.216 * down -
      0.076 * coil +
      0.041 * walk,
    0.166 - 0.245 * tw,
  )
  hold.x+=.06*flutter+.062*crosscut+.062*tw
  hold.y+=.039*flutter+.12*tw-.098*crosscut
  if(legStrike)hold.lerp(v(.02,1.51,-.246),sweepKick)
  if(flow||chamber)hold.lerp(v(.146-.293*drive,.945+.218*drive,-.278),max(flow,chamber))
  if(cast)hold.lerp(v(-.041,1.279,-.273),cast)
  if(f.pierce)hold.lerp(v(.342+.481*f.plunge,1.191+.021*f.plunge,-.117),f.pierce)
  const dual = f.dual || 0
  if (dual > 0) hold.lerp(v(0.514 + 0.081 * dual, 1.383 + f.splitReach + 0.064 * f.split, 0.376), dual)
  hold.z += 0.193 * (f.kickLeg || 0)
  hold.lerp(v(.312,1.278,-.499),opened)
  hold.z-=.237*flinch
  hold.y+=.109*abs(flinch)
  sword.position.copy(hold)
  sword.rotation.z = theta
  sword.rotation.y = f.sweep * 0.44 + tw * 0.24
  sword.rotation.x = tw * 0.37
  if(f.pierce){sword.rotation.y*=1-f.pierce;sword.rotation.x*=1-f.pierce}
  f.lamp.intensity = 0.59 + max(f.flash, 0) * 5.3 + 0.45 * max(0, f.lunge)
  for (let [a, b, k] of arms) {
    let elbow = v(0.024, 0.598, k * 0.245)
      .applyQuaternion(torso.quaternion).add(torso.position)
      .applyQuaternion(hip.quaternion).add(hip.position)
    let target = hold.clone().add(v(k < 0 ? -0.029 : -0.204, 0, 0).applyQuaternion(sword.quaternion))
    target.z += k * 0.04
    if (k < 0 && dual)
      target.lerp(f.twin.position.clone().add(v(-0.117, 0, 0).applyQuaternion(f.twin.quaternion)), dual)
    const freeHand=k===1 && !dual ? max(flow,sweepKick,coil*.65, (id===5||id===14)?.9*halfTurn:0) : 0
    if(freeHand){
      const offset=flow ? v(.857-.122*(f.drawCore||0),1.389+.146*(f.drawCore||0),.276):
        v(-.616+.212*walk,1.055+.366*sweepKick-.155*coil,.324)
      target.lerp(offset,freeHand)
    }
    if(k===1){
      target.lerp(v(-.046,1.246,.561),opened)
      if(cast)target.lerp(v(.949,1.338,.193),cast)
      if(chamber)target.lerp(v(.121-.245*drive,1.303+.381*drive,.38),chamber)
      if(vault)target.lerp(v(-.445,1.107,.354),vault)
      if(!f.attack)target.lerp(v(-.17+.65*walk,1.058+.23*walk,.301),run*(1-duck)*.86)
    }
    if(f.gloves){
      const loose=k===1 ? sat(max(freeHand,opened,cast,chamber,vault,!f.attack?run*(1-duck)*.64:0)) : 0
      seatHand(f,k,hold,target,loose,cast,opened)
    }
    limb(a, b, elbow, target, 0.37, 0.361, -1)
  }
  for (let n = 0; n < lines.length; n++) {
    let geo = lines[n].geometry,
      p = geo.attributes.position,
      B = v(-0.12, 0.744, 0.083).applyQuaternion(torso.quaternion).add(torso.position).applyQuaternion(hip.quaternion).add(hip.position)
    for (let i = 0; i < p.count; i++) {
      let u = (i % 30) / 29,
        w = floor(i / 30) / 3 - 0.5,
        A = u * 6.4 - 5.3 * t + n * 0.76
      let length = .915 + .312 * n + 0.212 * run+.137*crosscut
      let x = B.x - u * length + u * u * u * (0.105 * w + 0.032 * cos(w * 5 + u * 0.44))
      let y =
        B.y +
        u *
          (0.168 * sin(A) +
            0.19 * run +
            0.087 * air -
            0.13 -
            0.13 * n +
            0.171 * lift * sin(A * 0.5) +
            0.1 * coil +
            0.042 * sin(A * 2.7)) +
        w * (0.125 + n * 0.057) * (1 - 0.24 * u)
      p.setXYZ(
        i,
        x,
        y,
        0.059 +
          0.036 * cos(w * 5 + A * 0.53) * u +
          u * 0.158 * cos(A) +
          w * 0.07 +
          tw * u * 0.368 +
          0.08 * u * sin(t * 3.31) - (f.player17?.55*u:0),
      )
    }
    p.needsUpdate = true
    geo.computeVertexNormals()
  }
}

// Inlay, brushwork, edge scuffs and fabric weave stay anchored to each rigid armor plate.
function finishMaterial(m, fabricMode = 0) {
  if (m.userData.forge) return
  m.userData.forge = true
  m.customProgramCacheKey = () => 'forge' + fabricMode
  m.onBeforeCompile = (s) => {
    s.uniforms.clad = { value: sheetMap }
    s.uniforms.clothTex = { value: stone }
    s.vertexShader =
      'varying vec3 restP;varying vec3 restN;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nrestP=position;restN=normal;',
      )
    s.fragmentShader =
      'varying vec3 restP;varying vec3 restN;uniform sampler2D clad,clothTex;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
   #include <color_fragment>
   vec2 atlas=vec2(restP.x+.41*restP.z,restP.y+.57*restP.z);
   vec3 surf=texture2D(clad,.012+.474*fract(atlas*${fabricMode === 2 ? '0.33' : '1.4'})).rgb;
   float f=texture2D(clothTex,atlas*3.09).x;
   float s=texture2D(clothTex,atlas*.721).r;
   float edgeLight=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),3.);
   float wear=smoothstep(.14,.41,f+.37*s+.094*edgeLight);
   diffuseColor.rgb*=.71+.61*surf.r+.62*f+.37*s;
   diffuseColor.rgb+=vec3(.11,.091,.069)*wear*(.39+edgeLight);
   ${
     fabricMode === 1
       ? `float weft=.5+.5*cos(atlas.x*343.+5.*cos(atlas.y*270.));diffuseColor.rgb*=.84+.13*weft+f*.38;
 float seam=abs(fract(restP.y*7.16)-.5);
 diffuseColor.rgb+=.034*vec3(1.,.72,.44)*smoothstep(.436,.494,seam);`
       : ''
   }
  `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.34*f+.18*s+.14*(1.-surf.r),.25,.98);',
        )
        .replace(
          '#include <normal_fragment_maps>',
          '#include <normal_fragment_maps>\nnormal=normalize(normal+vec3(f-s,s-.12,f-.12)*.17);',
        )
  }
}
for(let m of [fabric,indigo,lacquer,steel,ivory,brass,gilt,black,red,rope])finishMaterial(m,m===fabric?1:2)
