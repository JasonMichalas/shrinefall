function readStroke(path, threshold) {
  const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
  const p=path[0],end=path[path.length-1], X=end[0]-p[0], Y=end[1]-p[1]
  let left=p[0],right=left,top=p[1],bottom=top,len=0
  for(let i=1;i<path.length;i++){
    const [x,y]=path[i]
    left=min(left,x);right=max(right,x);top=min(top,y);bottom=max(bottom,y)
    len+=dist(path[i],path[i-1])
  }
  const w=right-left,h=bottom-top,span=max(w,h),chord=dist(p,end)
  if(span<threshold)return 1
  // Two-stroke reversals. The first long leg sets the direction even on overshoot.
  if(min(w,h)<.31*span && len>1.35*span && !(w>h&&h>.19*w&&chord<.39*w&&len>2.16*w)){
    if(w>h && p[0]-left>w*.49 && end[0]-left>w*.42)return 11
    if(h>w && p[1]-top>h*.49 && end[1]-top>h*.42)return 9
    if(h>w && bottom-p[1]>h*.49 && bottom-end[1]>h*.42)return 10
  }
  // A sideways eight winds in opposite directions around its two lobes.
  // Work in relative coordinates, so it can start anywhere on the loop.
  if(w>1.16*h&&h>.19*w&&chord<.39*w&&len>2.16*w&&len<5.4*w){
    function turns(cx){
      const cy=top+.5*h
      let angle=0
      for(let i=1;i<=path.length;i++){
        const a=path[i-1],b=path[i%path.length]
        const x=a[0]-cx,y=a[1]-cy,u=b[0]-cx,v=b[1]-cy
        angle+=atan2(x*v-y*u,x*u+y*v)
      }
      return Math.round(angle/TAU)
    }
    if(turns(left+.255*w)*turns(right-.255*w)===-1)return 25
  }
  // Simplify by perpendicular error. A vertex at the start of a straight edge is not a corner.
  const deviation=(a,b,u)=>{
    const x=b[0]-a[0],y=b[1]-a[1],s=sat(((u[0]-a[0])*x+(u[1]-a[1])*y)/(x*x+y*y||1))
    return hypot(u[0]-a[0]-s*x,u[1]-a[1]-s*y)
  }
  function simplify(P,tolerance){
    const out=[P[0]]
    function add(i,j,depth){
      let e=tolerance,cut=-1
      for(let k=i+1;k<j;k++){
        let d=deviation(P[i],P[j],P[k])
        if(d>e){e=d;cut=k}
      }
      if(cut>0 && depth<12){add(i,cut,depth+1);add(cut,j,depth+1)}
      else out.push(P[j])
    }
    add(0,P.length-1,0);return out
  }
  // Measure along the stroke, independent of how fast the mouse moved.
  // Expanding a jittery 800 Hz edge into more vertices must never make
  // a square read as a circle or a half moon read as a straight cut.
  function spaced(raw,loop){
    const L=[0],out=[]
    for(let i=1;i<raw.length;i++)L[i]=L[i-1]+dist(raw[i],raw[i-1])
    for(let i=0,j=1;i<(loop?48:49);i++){
      const d=L.at(-1)*i/48
      while(j+1<raw.length&&d>L[j])j++
      const f=(d-L[j-1])/(L[j]-L[j-1]||1),a=raw[j-1],b=raw[j]
      out.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])
    }
    return out.map(([x,y],i)=>{
      if(!loop&&(i===0||i===48))return [x,y]
      const a=out[(i+out.length-1)%out.length],b=out[(i+1)%out.length]
      return [x*.5+.25*(a[0]+b[0]),y*.5+.25*(a[1]+b[1])]
    })
  }
  if(min(w,h)>.32*span && chord<.45*span && len>2.02*span){
    // Trim an extra bit of arc after closing a loop.
    let ix=path.length-1,best=chord,l=0
    for(let i=1;i<path.length;i++){
      l+=dist(path[i-1],path[i])
      if(l>2.05*span && l>.65*len && dist(p,path[i])<best){best=dist(p,path[i]);ix=i}
    }
    const q=spaced([...path.slice(0,ix+1),p],true)
    // Count evenly spaced, large changes of heading. A circle or an
    // ellipse bends continuously. A triangle has three clear beats.
    let x3=0,y3=0,x4=0,y4=0
    for(let i=0;i<48;i++){
      const a=q[(i+45)%48],b=q[i],c=q[(i+3)%48]
      const ax=b[0]-a[0],ay=b[1]-a[1],bx=c[0]-b[0],by=c[1]-b[1]
      const u=atan2(ax*by-ay*bx,ax*bx+ay*by),phase=i*TAU/48
      x3+=u*cos(3*phase);y3+=u*sin(3*phase)
      x4+=u*cos(4*phase);y4+=u*sin(4*phase)
    }
    const tri=hypot(x3,y3),quad=hypot(x4,y4)
    if(tri>8.16&&tri>=quad*.834)return 12
    if(quad>7.72)return 13
    return 5
  }
  if(min(w,h)>.235*span){
    // Find both horizontal reversals of a Z even with extra corners.
    if(X>.35*w&&Y>.44*h){
      let tip=p
      for(let b of path){
        if(tip[0]>left+.632*w&&b[0]<left+.36*w&&b[1]-tip[1]>.41*h)return 8
        if(b[0]>tip[0]&&b[1]<top+.46*h)tip=b
      }
    }
    let turn=0,total=0
    const arc=simplify(spaced(path,false),.065*span)
    for(let i=2;i<arc.length;i++){
      let a=arc[i-2],b=arc[i-1],c=arc[i]
      const angle=atan2(c[1]-b[1],c[0]-b[0])-atan2(b[1]-a[1],b[0]-a[0])
      const d=atan2(sin(angle),cos(angle))
      turn+=d;total+=abs(d)
    }
    if(arc.length>=4 && abs(turn)>1.43 && abs(turn)<4.86 && abs(turn)>.65*total && chord<.84*len && chord>.197*len)return 14
  }
  return abs(X)>abs(Y)*1.48 ? (X>0?4:6) : Y<0 ? 3 : abs(X)>.28*Y?1:2
}
