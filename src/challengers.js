// Mobile challengers, with the last duelist guarding the bell.
// Keep the two closest fighters engaged. Others close the gaps and
// circle, changing sides as the player makes room. Existing terrain
// pathfinding, parry windows and the shared swing clock still apply.
let timeToRank18=0
function resetHunt18(){
 timeToRank18=0
 for(const e of mobs){
    e.rank18=10;e.turn18=e.j%2?1:-1;e.armed18=false;e.tired18=-2
    e.progress18=0;e.lastD18=0;e.patrol18=0;e.sway18=0;e.rejoin18=0
    e.route=undefined;e.pose18=null
 }
}
function hunt18(){
 if(sim<timeToRank18)return
 timeToRank18=sim+.144
 let rank=[]
 for(const e of mobs){
   if(!e.hp)continue
   const d=distTo(e),boss=e.role==='champion'
   if(!e.armed18){
     if(boss){
       if(!p.ride&&p.z< -36.34&&abs(p.x)<5.76&&d<6.12&&p.y>1.91){
         e.armed18=true;e.wait=.39
         notice('Taro   ·   Keeper of the last bell',1.25)
         drum(66,.42)
       }
     }else{
       const start=[.33,.64,1.97,3.8,5.9,8.29,7.42,9.43,11.67,13.7][e.j]??.36
       if(sim>=start||sim>=.26&&d<7.2||e.hp<e.strength||e.alert>0)e.armed18=true
     }
   }
   if(!e.armed18)continue
   // The current attacker keeps the lane through the end of the hit.
   const attacking=['wind','attack','rift'].includes(e.state)
   const priority=(boss?-32:0)+(attacking?-13:0)+(e.rank18===0?-1.42:e.rank18===1?-.61:0)
   const onguard=e.tired18>sim?2.21:0
   rank.push([e,d+priority+onguard+min(1.63,abs(angleTo(e))*.62)])
 }
 rank.sort((a,b)=>a[1]-b[1])
 for(let i=0;i<rank.length;i++)rank[i][0].rank18=i
}
function sentinel18(e,dt){
 const b=e.role==='champion'
 if(!b||e.armed18)return false
 e.state='idle';e.x=e.ox;e.z=e.oz;e.y=land(e.x,e.z)
 e.vx=e.vz=e.walk=e.air=e.alert=e.driftX=e.driftZ=0
 e.age+=dt;e.face+=turn(e.face,aimTo(e,p))*(1-exp(-dt*2.35))
 return true
}
function allowStrike18(e,d,aim,ranged){
 if(e.role==='champion')return true
 if(e.rank18>1&&d>2.42)return false
 if(e.tired18>sim&&d>1.7)return false
 // A rival out of sight has to step around into view first.
 if(abs(angleTo(e))>(controls.duelist?1.97:1.381)&&d>1.52)return false
 if(ranged&&e.rank18>0&&d>6.48)return false
 return true
}
function approach18(e,chase,d,direction,gap,aim,line,dt){
 const rank=e.rank18,urgent=rank===0,boss=e.role==='champion'
 const dx=sin(direction),dz=-cos(direction)
 const fatigued=e.tired18>sim&&d<5
 const guard=rank<2||d<2.66
 let reach=urgent?gap:rank===1?min(4.1,gap+.93):4.52+min(5,rank-2)*.764+.23*sin(e.j+sim*.89)
 if(fatigued)reach=max(reach,3.39)
 const run=(boss?3.5:3.98)*e.pace*(controls.duelist?1.111:1)
 let speed=lerp(2.12*e.pace,run,ss(3.21,6.83,d))
 let side=0
 if(chase&&line){
    const bias=abs(angleTo(e)),rear=ss(.878,2.413,bias)
    if(rear>.09)reach=lerp(reach,guard?2.84:reach+.34,rear)
    const gapD=d-reach
    speed=sat(gapD*1.596,-1.47,speed)
    const lead=e.turn18*(rank===0?.37:rank===1?.79:.69)
    side=lead+sin(sim*1.47+e.j*3.732)*.568
    if(rear>.09){
      const cross=angleTo(e)>=0?1:-1
      side=lerp(side,cross*(guard?2.834:1.993),rear)
    }
    side*=1-ss(5.1,8.61,d)
    if(!boss&&rank>1&&d>reach&&gapD>1.9)speed=max(speed,run*.72)
    if(boss&&d<2.78)side*=.68
    if(fatigued)side+=e.turn18*.82
    if(guard&&d<1.38)speed=-1.52
 }
 if(!chase){
   side=0
   speed*=.73+.27*cos(turn(e.face,direction))
 }
 // Ease back when the next step would drive a shin into a pillar.
 if(chase&&side&& !straight(e.x,e.z,e.x-dz*side*.406,e.z+dx*side*.406,.475,e.y+.45))side*=.038
 return [speed*dx-side*dz,speed*dz+side*dx]
}
function walkBoots18(e,sign){
 const speed=sat(e.walk/3.806),walk=ss(.018,1.883,e.walk)
 const angle=turn(sign>0?PI:0,e.step),arc=1.293-.164*speed
 const range=arc/2.744,span=2*(PI-arc)/2.744
 const u=sat((abs(angle)-arc)/(PI-arc)),t=angle>0?.5*u:1-.5*u
 const step=abs(angle)<arc?-angle/2.744:range*(2*t*t*(3-2*t)-1)-span*t*(1-t)*(1-2*t)
 const rise=sin(PI*t)
 return {x:sign*lerp(.29,.048,walk)+step*e.gaitX,
  y:walk*rise*rise*(.154+.159*speed),z:sign*(.059-.048*walk)+step*e.gaitZ*.619}
}
function blendBody18(who,f,fast=false){
 const history=who.pose18
 const dt=history?sim-history.at:0
 if(!history||dt<0||dt>.256)who.pose18={at:sim}
 const memo=who.pose18
 const committed=fast||f.lunge>.248
 for(const field of ['arc','sweep','twist','lean','bend','lunge','poke','coil','crouch','guard','reel']){
   let x=f[field]
   if(!Number.isFinite(x))continue
   const before=memo[field]
   const rigidity=committed?57:field==='arc'||field==='sweep'?26:19
   if(Number.isFinite(before)&&dt>0)x=damp(before,x,rigidity,dt)
   f[field]=memo[field]=x
 }
 memo.at=sim
}

window.resetHunt18=resetHunt18;resetHunt18()
