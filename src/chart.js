// An optional in-world field chart. The coordinates come from the live
// navigation and height data. No camera movement or input capture.
function fieldChart(W,H) {
 const c=ink,unit=min(H*.72/86,W*.428/69),w=69*unit,h=86*unit
 const left=W<760?W*.017:W*.033,top=H*.461-h*.5
 c.save()
 c.translate(left,top)
 let mapX=x=>w*.5+x*unit,mapY=z=>(z+58.45)*unit
 const font=max(10,min(17,unit*1.93)),gold='#dfbe7f',blue='#89faff',warm='#ffb274',cloud='#fff2d6'
 function border(pad){
   let a=unit*1.968,b=w-pad,d=h-pad
   c.beginPath();c.moveTo(pad+a,pad);c.lineTo(b-a,pad);c.lineTo(b,pad+a);c.lineTo(b,d-a);c.lineTo(b-a,d);c.lineTo(pad+a,d);c.lineTo(pad,d-a);c.lineTo(pad,pad+a);c.closePath()
 }
 border(0)
 c.shadowColor='#03040a88';c.shadowBlur=14
 let field=c.createLinearGradient(0,0,0,h)
 field.addColorStop(0,'rgba(8,15,28,.97)');field.addColorStop(.7,'rgba(6,21,32,.95)');field.addColorStop(1,'rgba(6,12,25,.94)')
 c.fillStyle=field;c.fill()
 c.shadowBlur=0
 c.strokeStyle=gold;c.lineWidth=1.1;c.stroke();border(.7*unit);c.strokeStyle='#c795592f';c.stroke()
 const line=(x,y,X,Y,color,width=1)=>{
   c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 const area=(x,z,X,Z,color)=>{
   c.fillStyle=color;c.fillRect(mapX(x),mapY(z),(X-x)*unit,(Z-z)*unit)
 }
 const dot=(x,y,r,color)=>{
   c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
 }
 const words=(s,x,y,color,size=font,align='center',serif=false)=>{
   c.textAlign=align;c.textBaseline='middle'
   c.font='600 '+size+'px '+(serif?'Georgia':'"Segoe UI",sans-serif')
   c.fillStyle=color;c.fillText(s,x,y)
 }
 words('THE  GLASS  SEA',w*.5,unit*4.76,cloud,font*1.14,'center',true)
 words('N',w-unit*5,unit*4.78,gold,font*.89)
 line(unit*4.99,unit*6.4,unit*4.99,unit*3.1,gold,unit*.224)
 line(unit*4.14,unit*4.4,unit*4.99,unit*3.1,gold,unit*.224)
 line(unit*5.84,unit*4.4,unit*4.99,unit*3.1,gold,unit*.224)
 line(3.21*unit,8*unit,w-3.21*unit,8*unit,'#a97d474f')
 c.save()
 c.beginPath();c.rect(mapX(-29.1),mapY(-47.81),58.2*unit,67.91*unit);c.clip()
 area(-29.1,-48,29.1,21,'#2c3037')
 area(-6,-47.81,6,-37,'#66412d')
 area(-4,-37,4,-28,'#413933')
 for(let j=0;j<13;j++)area(-4.2,-37+j*.579,4.2,-36.79+j*.579,'#87745666')
 area(-9.7,-26,9.7,1.8,'#143944')
 // Scalloped waves sit below both stone causeways.
 c.strokeStyle='#7ed6d936';c.lineWidth=.134*unit
 for(let v=0;v<15;v++)for(let u=0;u<4;u++){
   const x=mapX(-7.3+4.82*u)+sin(v*.45)*unit*.48
   const y=mapY(-23.562+v*1.706)
   for(let r of [.88,1.51,2.117]){
     c.beginPath();c.arc(x,y,r*unit,PI*1.192,PI*1.808);c.stroke()
   }
 }
 area(-1.51,-26,1.51,-10,'#534638')
 area(-11,-10.06,11,-5.94,'#534638');area(-11,-23.26,11,-19.74,'#534638')
 for(let b of walls){
   if(b.x< -33||b.x>33||b.z>25||b.z< -51||b.kind==='relic')continue
   let x=mapX(b.x),y=mapY(b.z)
   if(b.kind==='lamp'){
      const faded=phoenix.lamp&&phoenix.lamp.position.x===b.x&&phoenix.lamp.position.z===b.z
      dot(x,y,unit*.379,faded?'#675957':'#ef9b47')
      if(!faded)dot(x,y,unit*.191,'#ffecb4')
   }
   else{
     if(b.r<.76)dot(x,y,b.r*unit,'#844232')
     else {
       // Irregular, inset graphite contours instead of flat collision areas.
       const k=b.x*.37+b.z,a=b.r*unit
       c.save();c.translate(x,y);c.rotate(k)
       for(let r of [1,.68]){
         c.beginPath()
         for(let j=0;j<12;j++){
           const f=TAU*j/12,d=a*r*(1+sin(k*1.6+j*8.859)*.091)
           c.lineTo(d*cos(f),d*sin(f))
         }
         c.closePath()
         c.fillStyle=r===1?'#18202b':'#1b2431';c.fill()
         c.strokeStyle=r===1?'#88785c95':'#7a746540';c.lineWidth=.17*unit;c.stroke()
       }
       c.restore()
     }
   }
 }
 for(let q of perches){
   c.save();c.translate(mapX(q.x),mapY(q.z));c.rotate(-q.angle)
   const r=q.size*unit*2.08
   line(-r,0,r,0,'#d2653a',unit*.375)
   for(let j of sg)line(j*r,-unit*.48,j*r,unit*.48,gold,unit*.39)
   c.restore()
 }
 // Sight cone and arrow always agree with movement in world coordinates.
 const px=mapX(p.x),py=mapY(p.z)
 c.save();c.translate(px,py);c.rotate(p.yaw)
 let sweep=c.createLinearGradient(0,0,0,-13*unit)
 sweep.addColorStop(0,'#9bfff798');sweep.addColorStop(1,'#68eade00')
 c.fillStyle=sweep;c.beginPath();c.moveTo(0,0);c.lineTo(unit*13,-unit*13);c.lineTo(-unit*13,-unit*13);c.fill();c.restore()
 c.restore()
 const dim='#0c1522', occupied=[[px-unit*2,py-unit*2,px+unit*2,py+unit*2]]
 const points=[]
 for(let s of shrines)points.push({x:mapX(s.x),y:mapY(s.z),name:s.title,col:s.moon?blue:warm,active:p[s.key],kind:'relic'})
 points.push({x:mapX(0),y:mapY(-45.37),name:'Bell',col:gold,active:p.bellCD>0,kind:'relic'})
 for(let q of koiPier)points.push({x:mapX(q.x),y:mapY(q.z),name:'Koi',col:blue,active:false,kind:'relic'})
 const order=mobs.filter(e=>e.hp).sort((a,b)=>distTo(a)-distTo(b))
 for(let e of order)points.push({x:mapX(e.x),y:mapY(e.z),name:e.f.name,col:e===foe&&autoFocus?'#ffd491':'#ff785f',kind:'foe'})
 for(let {x,y} of points)occupied.push([x-unit*.83,y-unit*.83,x+unit*.83,y+unit*.83])
 for(let q of points){
   let {x,y,name,col,active,kind}=q
   let relic=kind==='relic',s=font*(relic?.992:.957),label=active?'✓ '+name:name
   c.font='600 '+s+'px "Segoe UI",sans-serif'
   const l=c.measureText(label).width+8,r=unit*1.264
   let chosen
   for(let offset of [0,1,-1,2,-2,3,-3]){
     for(let side of [x>w*.5?-1:1,x>w*.5?1:-1]){
       let left=x+side*r-(side===-1?l:0),right=left+l,m=y+offset*font*1.293,t=m-s*.59,b=m+s*.59
       if(left<unit*1.593||right>w-1.593*unit||t<unit*8.15||b>h-unit*6.491)continue
       if(occupied.some(a=>left<a[2]&&right>a[0]&&t<a[3]&&b>a[1]))continue
       occupied.push([left,t,right,b]);chosen={left,right,m,t,b,side};break
     }
     if(chosen)break
   }
   if(chosen){
     const {left,right,t,b,m,side}=chosen
     if(abs(m-y)>1)line(x,y,side===1?left:right,m,col+'bb')
     c.fillStyle='#08111dd1';c.fillRect(left,t,l,b-t)
     words(label,(left+right)*.5,m-.58,active?'#dac28c':relic?col:cloud,s)
   }
   c.save();c.translate(x,y)
   if(relic){
     c.rotate(.7854);c.fillStyle=dim;c.fillRect(-unit,-unit,2*unit,2*unit)
     c.strokeStyle=col;c.lineWidth=1.5;c.strokeRect(-.67*unit,-.67*unit,1.34*unit,1.34*unit)
     if(!active)dot(0,0,.341*unit,col)
   }else{
     dot(0,0,.887*unit,dim);dot(0,0,.617*unit,col)
   }
   c.restore()
 }
 c.save();c.translate(px,py);c.rotate(p.yaw)
 c.fillStyle=blue;c.strokeStyle='#07161d';c.lineWidth=1.41
 c.beginPath();c.moveTo(0,-unit*1.926);c.lineTo(unit*1.29,unit*1.43);c.lineTo(0,unit*.72);c.lineTo(-unit*1.29,unit*1.43);c.closePath();c.fill();c.stroke();c.restore()
 line(3.21*unit,h-6.02*unit,w-3.21*unit,h-6.02*unit,'#a97d474f')
 let nearest=order[0]
 words(nearest?'Closest   /   '+nearest.f.name+'   ·   '+Math.ceil(distTo(nearest))+' m':'All eleven defeated',w*.5,h-3.586*unit,cloud,font)
 c.restore()
}

