let ctx,
  master,
  noise,
  muted = false,
  beat = 0
function audioStart(record = false) {
  if (ctx) {
    if (ctx.state === 'suspended' && !record) ctx.resume().catch(() => {})
    return
  }
  ctx = record ? new OfflineAudioContext(2, 48000 * (Q.has('encore') ? 44 : 105), 48000) : new AudioContext({latencyHint:'interactive'})
  const limit = ctx.createDynamicsCompressor()
  limit.threshold.value = -12
  limit.ratio.value = 5
  limit.attack.value = 0.001
  limit.release.value = 0.15
  master = ctx.createGain()
  master.gain.value = muted ? 0 : 0.49
  master.connect(limit)
  limit.connect(ctx.destination)
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
  let b = noise.getChannelData(0),
    j = 231
  for (let i = 0; i < b.length; i++) {
    j = (Math.imul(j, 1664525) + 1013904223) >>> 0
    b[i] = j / 2147483648 - 1
  }
}
function tone(type, start, end, vol, d, s = 0, attack = 0.005) {
  if (!ctx || muted) return
  let now = (Q.has('capture') ? sim : ctx.currentTime) + s,
    g = ctx.createGain(),
    o
  g.gain.setValueAtTime(0.0001, now)
  g.gain.exponentialRampToValueAtTime(vol, now + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, now + d)
  g.connect(master)
  if (type === 'n') {
    o = ctx.createBufferSource()
    o.buffer = noise
    o.loop = true
    let f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.setValueAtTime(start, now)
    f.frequency.exponentialRampToValueAtTime(end, now + d)
    f.Q.value = 1.5
    o.connect(f)
    f.connect(g)
  } else {
    o = ctx.createOscillator()
    o.type = type
    o.frequency.setValueAtTime(start, now)
    o.frequency.exponentialRampToValueAtTime(end, now + d)
    o.connect(g)
  }
  o.start(now)
  o.stop(now + d + 0.016)
}
// A short, spatial blade pass and a dry impact. Only a blocked strike makes a metal tick.
let voiceId=0
function gust(low,high,level,len,pan=0,peak=.028,lag=0,band=.76){
  if(!ctx||muted)return
  const now=(Q.has('capture')?sim:ctx.currentTime)+lag
  const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),vca=ctx.createGain(),p=ctx.createStereoPanner()
  src.buffer=noise
  src.loop=true
  bp.type='bandpass'
  bp.Q.value=band
  bp.frequency.setValueAtTime(low,now)
  bp.frequency.exponentialRampToValueAtTime(high,now+len)
  p.pan.setValueAtTime(-pan,now)
  p.pan.linearRampToValueAtTime(pan,now+len*.85)
  vca.gain.setValueAtTime(.0001,now)
  vca.gain.linearRampToValueAtTime(level,now+peak)
  vca.gain.exponentialRampToValueAtTime(.0001,now+len)
  src.connect(bp);bp.connect(vca);vca.connect(p);p.connect(master)
  src.start(now,(++voiceId*.29177)%1.75)
  src.stop(now+len+.01)
}
function swish(f,a){
  const k=a.strong?1.09:.85,r=(f.id?-.41:.41)*(a.reverse?-1:1)
  if(a.type===18){
    gust(1317,2506,.178,.149,-.33,.106)
    return
  }
  if(a.type===8||a.type===6||a.type===11){
    gust(1616,319,.281,.244,.09,.082)
    gust(912,163,.387,.317,-.28,.092)
    return
  }
  if(a.type===20){
    gust(827,1785,.242,.191,-.52,.083)
    gust(531,104,.456,.344,.46,.104)
    return
  }
  const up=a.type===3||a.type===14
  gust(490,130,.551*k,.275,r,.069)
  gust(up?680:1890,up?2110:404,.237*k,.157,r,.062)
}
function bootHit(heavy){
  tone('sine',heavy?161:189,43,.73,.265)
  gust(431,82,.874,.258,.28,.006)
  gust(1669,335,.41,.109,-.15,.003)
}
function clang(block,heavy=false){
  const drift=.97+.06*sin(voiceId*7.7)
  if(block){
    gust(2260,790,.345,.098,.28,.003)
    gust(688,305,.438,.137,-.18,.004)
    tone('triangle',532*drift,379,.171,.118)
    tone('sine',1030*drift,853,.058,.081)
    tone('sine',146,71,.336,.15)
  }else{
    gust(1152*drift,206,.67,.141,-.31,.005)
    gust(381,74,.81,heavy?.36:.245,.11,.016)
    gust(2721,623,.174,.103,.23,.012)
    tone('sine',heavy?165:192,42,.53,heavy?.264:.195)
  }
}
// A pair of bowed voices. Separate tuning, resonances and pan keep the rapid ostinato wide.
function bow(hz, d, volume, pan = 0, delay = 0, sw = 0.034) {
  if (!ctx || muted) return
  const now = (Q.has('capture') ? sim : ctx.currentTime) + delay
  let gain = ctx.createGain(),
    p = ctx.createStereoPanner(),
    b = ctx.createBiquadFilter()
  b.type = 'lowpass'
  b.frequency.setValueAtTime(hz * 2.7 + 120, now)
  b.frequency.exponentialRampToValueAtTime(hz * 5 + 435, now + sw)
  b.frequency.exponentialRampToValueAtTime(hz * 1.6 + 120, now + d)
  b.Q.value = 0.72
  p.pan.value = pan
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(volume, now + sw)
  gain.gain.exponentialRampToValueAtTime(volume * 0.52, now + d * 0.58)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + d)
  b.connect(gain)
  gain.connect(p)
  p.connect(master)
  for (let offset of [-6.4, 6.4]) {
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.detune.value = offset
    o.frequency.setValueAtTime(hz * 0.985, now)
    o.frequency.exponentialRampToValueAtTime(hz, now + 0.03)
    o.connect(b)
    o.start(now)
    o.stop(now + d + 0.005)
  }
}
function drum(pitch, a, lag = 0) {
  tone('sine', pitch * 3.4, pitch * 0.77, 0.67 * a, 0.63, lag, 0.003)
  tone('sine', pitch * 2.2, pitch * 1.75, 0.23 * a, 0.27, lag + 0.007)
  tone('n', 1900, 180, 0.34 * a, 0.186, lag, 0.003)
  tone('n', 634, 198, 0.17 * a, 0.7, lag + 0.062, 0.018)
}
// Shrinefall, Third Person. Orchestral score with VSCO Community Edition instruments, ducked by the actual attack clock.
// Decode once before opening the arena. Older browsers retain the synthesized score as a fallback.
let anthem=null,bed=null,bedVolume=null,arrangedLast=null
requests.push((async()=>{
 try {
   const bytes=OFFLINE_BUILD
     ? Uint8Array.from(atob('__battle_theme'),c=>c.charCodeAt(0))
     : new Uint8Array(await (await fetch('assets/boss.ogg')).arrayBuffer())
   const decoder=new OfflineAudioContext(2,1,48000)
   anthem=await decoder.decodeAudioData(bytes.buffer)
 }catch(err){console.warn('Music decoder unavailable, using live score.',err.message)}
})())
function musicTime(){
  return Q.has('capture')?sim:ctx.currentTime
}
function stopTrack(tail=.055){
  if(!bed)return
  const t=musicTime()
  bedVolume.gain.cancelScheduledValues(t)
  bedVolume.gain.setTargetAtTime(.0001,t,tail*.239)
  bed.stop(t+tail+.012)
  bed=null;arrangedLast=null
}
