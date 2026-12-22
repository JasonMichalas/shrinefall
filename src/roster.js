// Name, armor, sash, light, signature, movement, damage, reach and handling.
const roster = [
  ['Kael', 0x1b2c47, 0x159fa8, 0x42ecff, 'Twin Current', 1, 1, 1, 'Two crossing cuts'],
  ['Ren', 0xece3c8, 0xc2250d, 0xff4b0d, 'Crimson Sun', 1, 1, 1, 'Turning overhead strike'],
  ['Sora', 0x2a3262, 0x9982ea, 0xc18aff, 'Sky Vault', 1.17, 0.91, 0.98, 'Leaping reverse slash'],
  ['Goro', 0x51483c, 0xdc6e1d, 0xffad31, 'Iron Bell', 0.82, 1.18, 1.04, 'Guard-crushing overhead'],
  ['Mika', 0xd3c2b9, 0xc22361, 0xff508b, 'Wild Rose', 1.13, 0.91, 0.97, 'Three rapid jabs'],
  ['Rin', 0x174d45, 0x99cc55, 0x9fff78, 'Reed Step', 1.11, 0.94, 1.02, 'Retreat into a thrust'],
  ['Yuna', 0x433154, 0x7d43ae, 0xad64ff, 'Night Wheel', 1.03, 0.96, 1.04, 'Two sweeping turns'],
  ['Daigo', 0x662a17, 0xe29b3b, 0xffb856, 'Meteor', 0.85, 1.15, 1.01, 'Leaping ground strike'],
  ['Nami', 0x416880, 0x9ce5f7, 0x99eaff, 'Undertow', 1.05, 0.95, 1.06, 'Low sweep and lift'],
  ['Taro', 0x171820, 0xe14027, 0xff4a3c, 'Rift', 0.94, 1.12, 0.97, 'Flash lunge'],
  ['Kiri', 0x775129, 0x1c5547, 0x81ffcd, 'Verdant Fang', 0.92, 1.03, 1.13, 'Long reaching spiral'],
  ['Aoi', 0x273766, 0xd4e7fd, 0x589fff, 'Blue Comet', 1.16, 0.91, 0.98, 'Aerial crosscut'],
]
let chosen = [0, 1],
  pickSide = 0,
  portraits = [],
  selecting = false
function ornament(f, i) {
  let o = group(f.head),
    sash = f.style.sash,
    metal = f.style.main,
    glint = f.style.edge
  if (i === 0 || i === 1) {
    if (i === f.id) {
      o.visible = false
      return o
    }
    if (i === 1) {
      rod(o, metal, v(-0.04, 0.21, 0), v(-0.12, 0.49, 0), 0.391, 0.02, 36)
      ring(o, gilt, -0.04, 0.21, 0, 0.39, 0.014).rotation.x = PI / 2
    } else
      for (let s of sg)
        tube(o, gilt, [v(0.21, 0.21, s * 0.08), v(0.34, 0.36, s * 0.16), v(0.397, 0.6, s * 0.23)], 0.029)
  } else
    for (let s of sg) {
      const at = (x, y, z) => v(x, y, s * z)
      function horn(points, thick, m = gilt) {
        for (let j = 1; j < points.length; j++) {
          const a = 1 - (j - 1) / (points.length - 1),
            b = 1 - j / (points.length - 1)
          if (j > 1) ball(o, m, ...at(...points[j - 1]).toArray(), thick * a, thick * a, thick * a)
          rod(o, m, at(...points[j - 1]), at(...points[j]), thick * a, thick * b + 0.004)
        }
      }
      switch (i) {
        case 2:
        case 11:
          for (let n = 0; n < 5; n++) {
            let x = -0.38 - n * 0.066
            horn(
              [
                [-0.06, 0.22, 0.186],
                [-0.23, 0.311, 0.209],
                [x, 0.34 + 0.074 * n, 0.25 + n * 0.014],
              ],
              0.057,
              n % 2 ? sash : metal,
            )
            tube(
              o,
              n % 2 ? glint : gilt,
              [at(-0.08, 0.22, 0.237), at(-0.23, 0.31, 0.248), at(x, 0.34 + 0.074 * n, 0.25 + n * 0.014)],
              0.006,
            )
          }
          if (i === 11)
            horn(
              [
                [0.18, 0.21, 0.128],
                [0.29, 0.43, 0.164],
                [0.27, 0.593, 0.197],
              ],
              0.044,
            )
          break
        case 3:
        case 7:
          horn(
            [
              [0.04, 0.221, 0.134],
              [0.201, 0.275, 0.297],
              [0.34, 0.4, 0.314],
              [0.34, 0.568, 0.249],
              [0.288, 0.613, 0.214],
            ],
            0.107,
            i === 3 ? gilt : sash,
          )
          for (let j = 0; j < 4; j++) ball(o, brass, 0.05 - 0.05 * j, 0.277, 0.207 * s, 0.029, 0.035, 0.023)
          if (i === 7)
            for (let k = 0; k < 6; k++)
              horn(
                [
                  [-0.02, 0.413, 0.03],
                  [-0.185, 0.53, 0.056],
                  [-0.38 - k * 0.015, 0.512 - 0.049 * k, 0.077],
                ],
                0.05,
                sash,
              )
          break
        case 4:
        case 5:
          for (let j = 0; j < 7; j++) {
            let a = (j * TAU) / 7
            let l = ball(
              o,
              j % 2 ? gilt : sash,
              -0.119 + cos(a) * 0.1,
              0.251 + sin(a) * 0.1,
              0.236 * s,
              0.066,
              0.029,
              0.019,
            )
            l.rotation.z = a
          }
          ball(o, glint, -0.119, 0.251, 0.26 * s, 0.043, 0.043, 0.027)
          horn(
            [
              [0.092, 0.231, 0.093],
              [0.028, 0.418, 0.158],
              [-0.098, i === 4 ? 0.57 : 0.685, 0.21],
            ],
            0.061,
            i === 4 ? gilt : metal,
          )
          if (i === 5)
            horn(
              [
                [0.04, 0.219, 0.133],
                [0.22, 0.362, 0.172],
                [0.432, 0.568, 0.27],
              ],
              0.046,
              brass,
            )
          break
        case 6:
          ring(o, gilt, -0.076, 0.346, 0.17 * s, 0.232, 0.021)
          ring(o, glint, -0.076, 0.346, 0.17 * s, 0.207, 0.007)
          for (let j = 0; j < 5; j++)
            horn(
              [
                [-0.237, 0.199, 0.161],
                [-0.27, 0.303, 0.21],
                [-0.42 + 0.065 * j, 0.423 + 0.054 * j, 0.23],
              ],
              0.03,
              sash,
            )
          break
        case 8:
          for (let j = 0; j < 5; j++)
            horn(
              [
                [0.162, 0.215, 0.105],
                [0.1 - j * 0.047, 0.357, 0.22],
                [0.26 - 0.16 * j, 0.513 + 0.112 * cos(j), 0.25],
              ],
              0.05,
              j % 2 ? steel : sash,
            )
          break
        case 9:
          for (let j = 0; j < 9; j++)
            horn(
              [
                [0.121 - j * 0.04, 0.302, 0.015],
                [0.136 - j * 0.052, 0.441, 0.06],
                [0.17 - j * 0.084, 0.579 + 0.073 * sin(j * 0.57), 0.02],
              ],
              0.039,
              j % 3 ? sash : gilt,
            )
          horn(
            [
              [0.205, 0.021, 0.132],
              [0.27, 0.07, 0.17],
              [0.261, 0.119, 0.201],
            ],
            0.022,
            steel,
          )
          break
        case 10:
          horn(
            [
              [0.021, 0.18, 0.1],
              [0.072, 0.434, 0.24],
              [0.021, 0.53, 0.32],
              [-0.086, 0.679, 0.41],
            ],
            0.059,
          )
          horn(
            [
              [0.064, 0.41, 0.214],
              [0.215, 0.49, 0.279],
              [0.206, 0.633, 0.315],
            ],
            0.035,
          )
          horn(
            [
              [0.062, 0.43, 0.21],
              [-0.095, 0.473, 0.3],
              [-0.202, 0.575, 0.34],
            ],
            0.039,
          )
          break
      }
      if (i > 1) {
        for (let n = 0; n < 3; n++)
          tube(
            o,
            gilt,
            [
              at(-0.18, 0.343 - n * 0.024, 0.151 + n * 0.018),
              at(0.06, 0.359 - n * 0.019, 0.196 + n * 0.009),
              at(0.183, 0.259 - n * 0.014, 0.159),
            ],
            0.0046,
            9,
          )
        rod(o, brass, at(-0.16, 0.152, 0.222), at(-0.167, -0.025, 0.243), 0.006)
        ball(o, glint, -0.167, -0.022, s * 0.243, 0.014, 0.025, 0.014)
      }
    }
  merge(o)
  return o
}
function wear(f, id) {
  if (f.hero === id) return
  const spec = roster[id]
  f.hero = id
  f.spec = spec
  f.name = spec[0].toUpperCase()
  if (!f.style) {
    let main = (f.id ? ivory : indigo).clone(),
      sash = (f.id ? tassel : silk).clone(),
      edge = (f.id ? fire : hot).clone()
    main.userData.forge = false
    sash.userData.forge = false
    finishMaterial(main, 0)
    finishMaterial(sash, 1)
    f.style = { main, sash, edge, helms: [] }
    f.root.traverse((n) => {
      if (n.material === (f.id ? ivory : indigo)) n.material = main
      if (n.material === (f.id ? tassel : silk)) n.material = sash
      if (n.material === (f.id ? fire : hot)) n.material = edge
    })
    merge(f.head.userData.crown)
  }
  const p = f.style
  p.main.color.set(spec[1])
  p.sash.color.set(spec[2])
  p.edge.color.set(spec[3]).multiplyScalar(3.55)
  f.light = spec[3]
  f.lamp.color.set(f.light)
  f.trail.material.color.set(f.light)
  f.sword.traverse((n) => {
    if (n.isSprite) n.material.color.set(f.light)
  })
  f.sword.scale.set(0.849 * spec[7], id === 3 || id === 7 ? 1.54 : id === 9 ? 1.22 : 1, 1)
  f.head.userData.crown.visible = id === f.id
  for (let c of p.helms) if (c) c.visible = false
  if (!p.helms[id]) p.helms[id] = ornament(f, id)
  if (id !== f.id) p.helms[id].visible = true
}
