(() => {
const canvas=document.querySelector('.scene canvas')
const id=canvas.dataset.scene, ctx=canvas.getContext('2d')
const button=canvas.nextElementSibling, ko=document.documentElement.lang==='ko'
if(ko)canvas.setAttribute("aria-label",canvas.dataset.labelKo)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const {sin,cos,PI,floor}=Math, tau=2*PI
const ink='#102e39',mint='#75efd0',white='#fffdf5',gold='#ffb645'
const images={}
const assets={coegent:['stand'],teleoperation:['step','stand','stride']}
function rect(x,y,w,h,r,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
}
function oval(x,y,w,h,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,tau);ctx.fill()
}
function dot(x,y,r,color){oval(x,y,r,r,color)}
function line(x,y,X,Y,color,w=2){
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()
}
function text(s,x,y,size,color){
 ctx.fillStyle=color;ctx.font='650 '+size+'px Instrument,Korean,"Tai Korean",sans-serif'
 ctx.textAlign='center';ctx.fillText(s,x,y)
}
function layer(x,y,angle,draw){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);draw();ctx.restore()
}
function sprite(name,x,y,h,dir=1){
 const img=images[name],w=h*img.width/img.height
 layer(x,y,0,()=>{ctx.scale(dir,1);ctx.drawImage(img,-w/2,-h,w,h)})
}
function sky(a,b){
 const g=ctx.createLinearGradient(0,0,0,360);g.addColorStop(0,a);g.addColorStop(1,b)
 rect(0,0,900,360,0,g)
}
function grid(color){
 for(let x=-400;x<1300;x+=60)line(x,0,x-360,360,color,1)
 for(let y=0;y<360;y+=36)line(0,y,900,y,color,1)
}
function robot(t,x,y,h,dir){
 oval(x,y,h*.66,h*.078,'#12253830')
 sprite(['step','stand','stride','stand'][floor(t*9)%4],x,y+2*sin(27*t),h,dir)
}
function coegent(t){
 sky('#9adad7','#fff2ce')
 rect(0,258,900,102,0,'#daece2')
 for(let i=0;i<14;i++)line(i*90-80,258,i*120-260,360,'#bfd9cf')
 for(let i=0;i<4;i++)line(0,265+i*i*10,900,265+i*i*10,'#bfd9cf')
 const u=t%8
 const ease=(a,b)=>.5-.5*cos(PI*Math.max(0,Math.min(1,(u-a)/(b-a))))
 const reach=ease(.3,1.6),lift=ease(2,3),move=ease(3,4.5),back=ease(5.4,7.6)
 const x=468+47*reach+137*move-184*back,y=100+68*reach-85*lift+17*back
 oval(276,310,165,17,'#12253830');sprite('stand',276,310,214,-1)
 rect(222,116,88,16,6,ink)
 rect(243,83,46,36,8,'#31617a')
 const elbow=359+move*82-back*82
 function joint(a,b){dot(a,b,18,ink);dot(a,b,11,gold);dot(a,b,5,ink)}
 function link(a,b,c,d){line(a,b,c,d,ink,26);line(a,b,c,d,'#f7bb55',16)}
 link(266,93,elbow,39);link(elbow,39,x,y-28)
 joint(266,93);joint(elbow,39);joint(x,y-28)
 rect(463,216,326,21,6,'#396377')
 for(const leg of [478,754])rect(leg,237,18,77,3,ink)
 rect(585,153,134,63,9,'#185258')
 const gap=34-11*ease(1.6,2)+11*ease(4.5,4.9)
 line(x-gap,y,x+gap,y,ink,9);line(x,y-26,x,y,ink,11)
 for(const side of [-1,1])line(x+gap*side,y,x+gap*side,y+32,ink,8)
 ctx.globalAlpha=1-ease(6,6.5)
 rect(515+137*move-19,178-85*lift+84*ease(4.9,5.55),38,38,7,'#ee633a')
 ctx.globalAlpha=ease(7,7.6);rect(496,178,38,38,7,'#ee633a');ctx.globalAlpha=1
 rect(585,170,134,46,8,'#27847a');rect(577,161,150,15,6,'#47ab96')
 if(u>5.5&&u<7){line(638,190,648,200,white,5);line(648,200,666,182,white,5)}
 text(ko?'구상도':'Concept',124,54,25,ink)
}
function slam(t){
 sky('#091e2d','#124a50');grid('#ffffff0f')
 const a=t*.8
 layer(450,199,0,()=>{
  ctx.scale(1,.47)
  for(let r=60;r<420;r+=60){ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.strokeStyle='#9bffe433';ctx.lineWidth=2;ctx.stroke()}
  for(let j=0;j<65;j++)line(0,0,420*cos(a-j*.012),420*sin(a-j*.012),'rgba(63,255,209,'+(.32-j*.0049)+')',6)
 })
 for(const [x,y,w,h] of [[-262,-154,110,80],[-96,-178,80,40],[132,-136,124,90],[266,48,97,65],[-350,50,145,57],[-172,200,90,40],[92,210,106,58]]){
  for(let i=0;i<w;i+=6)for(let j=0;j<=h;j+=6){
   let X=x+i,Y=y+i*.32,age=(a-Math.atan2(Y,X)+tau)%tau
   dot(450+X,199+Y*.47-j,2,age<.6?white:j>h*.7?gold:mint)
   if(i<65)dot(450+x+w+i,199+(y+w*.32-i*.7)*.47-j,1.8,'#55acbc')
  }
 }
 oval(450,199,45,20,'#092535');rect(418,159,64,40,9,'#c4dcdf');oval(450,160,32,13,white)
 rect(423,144,54,19,7,ink);oval(450,144,27,10,'#66f7cf');dot(450,143,6,white)
}
function patrol(t){
 sky('#182039','#484c78')
 for(let i=0;i<15;i++)line(60*i,0,60*i,360,'#ffffff09')
 const y=91+178*(.5-.5*cos(t*1.45))
 for(let i=0;i<2;i++){
  let k=i*173+17
  rect(475,k,425,143,9,'#151e34')
  for(let j=0;j<3;j++){
   let x=488+j*145
   rect(x,k+10,135,124,6,'#c58054');rect(x,k+10,129,114,6,'#f8be77')
   rect(x+49,k+10,33,41,0,'#ffe0a8');rect(x+30,k+51,71,44,3,white)
   for(let n=0;n<15;n++)line(x+39+n*3.7,k+60,x+39+n*3.7,k+85,ink,n%3?1:3)
  }
  if(Math.abs(y-k-73)<28){
   ctx.strokeStyle=mint;ctx.lineWidth=5;ctx.strokeRect(505,k+42,96,63)
   line(509,y,597,y,'#ff634d',3)
  }
 }
 ctx.beginPath();ctx.moveTo(230,183);ctx.lineTo(600,y-56);ctx.lineTo(600,y+56);ctx.fillStyle='#69ffdc36';ctx.fill()
 line(240,180,553,y,'#8affda99')
 rect(0,0,224,29,7,'#7b89ab');rect(151,18,45,120,10,'#9daac8')
 rect(86,84,178,86,35,white);oval(175,164,87,88,'#7784a4')
 layer(175,164,Math.atan2(y-164,378),()=>{
  rect(-55,-62,157,124,47,'#101b32');oval(91,0,43,61,'#344563')
  oval(94,0,34,49,'#081129');oval(99,0,21,34,'#237981');oval(102,0,14,23,'#10233c');dot(109,-14,7,white);dot(-18,0,7,mint)
 })
}
function teleoperation(t){
 sky('#c7bbfe','#f5dbe9');grid('#ffffff55')
 let p=sin(t*1.4),x=662+55*p
 oval(x,278,186,46,'#ffffff6e')
 for(let i=0;i<3;i++){
  let u=(t*.84+i/3)%1
  ctx.globalAlpha=1-u;ctx.beginPath();ctx.arc(265,172,60+190*u,-.58,.58);ctx.strokeStyle='#6d49d3';ctx.lineWidth=7;ctx.stroke();ctx.globalAlpha=1
 }
 robot(t,x,272,203,cos(t*1.4)>0?-1:1)
 layer(190,180,-.12,()=>{
  rect(-84,-154,177,317,30,'#695998');rect(-88,-158,176,316,30,'#151833');rect(-78,-148,156,296,23,'#f5f1ff')
  rect(-29,-141,58,12,6,ink);rect(-68,-115,136,110,14,'#b6d6f2')
  rect(-68,-52,136,47,12,'#d5e4df');sprite('stand',0,-22,68)
  dot(0,65,53,'#ded6f6');dot(0,65,39,'#c4b6ed');dot(24*cos(t*1.4),65-9*p,22,'#6846c4')
  rect(-26,135,52,4,2,ink);dot(-52,-99,6,'#fc6268')
 })
}
function flower(x,y,r){
 for(let i=0;i<8;i++)layer(x,y,i*PI/4,()=>oval(0,-r*.53,r*.24,r*.49,'#ff785b'))
 dot(x,y,r*.35,'#682f48');dot(x,y,r*.24,'#ffcb58')
}
function vision(t){
 sky('#ffe3c8','#fac2a5')
 const target=floor(t/3)%2?8:16
 for(const x of [207,691]){
  const bits=x===207?32:target
  rect(x-135,28,270,302,26,'#fff9eb')
  flower(x,118,78)
  for(let i=0;i<32;i++){
   const bright=i<bits && i===floor(t*12)%bits
   rect(x-110+i%16*14,212+floor(i/16)*17,10,13,2,i>=bits?'#f1e2cd':bright?gold:x===207?ink:'#167f75')
  }
  text((bits===32?'FP':'INT')+bits,x,299,31,ink)
 }
 for(let i=0;i<3;i++){
  const x=393+44*i
  ctx.globalAlpha=.2+.8*(.5+.5*sin(t*5-i*1.8))
  line(x,150,x+22,176,ink,9);line(x+22,176,x,202,ink,9)
 }
 ctx.globalAlpha=1
}
function memcab(t){
 sky('#ffcf83','#ff9877')
 for(let i=0;i<4;i++)dot(451,400,423-i*65,'#ffeda82d')
 layer(452,178,-.13,()=>rect(-207,-119,414,238,25,'#ec735e'))
 layer(450,180,.09,()=>rect(-206,-115,412,230,25,'#553b77'))
 layer(450,176+5*sin(t*2),0,()=>{
  rect(-203,-117,406,234,24,white)
  const words=['orbit','bloom','echo'],k=floor(t/4)%3
  text(words[k],0,-4,78,ink)
  for(let i=-17;i<=17;i++){
   const h=6+Math.abs(46*cos(i*.085)*sin(i*.52+t*5)*cos(i*.24-t*2))
   rect(i*8-2.5,54-h/2,5,h,3,i<34*(t%4)/4-17?'#db5547':'#e9d8be')
  }
 })
 layer(175,128+12*cos(t*2),-.23,()=>{
  dot(0,0,69,'#593d88');rect(-36,-13,26,29,5,white)
  line(-9,0,8,-14,white,21);line(-9,0,8,14,white,21);line(9,-21,9,21,white,12)
  for(let r of [30,44]){ctx.beginPath();ctx.arc(-2,0,r,-.6,.6);ctx.strokeStyle=white;ctx.lineWidth=5;ctx.stroke()}
 })
 layer(724,228+11*sin(t*2),.2,()=>{dot(0,0,72,'#187d71');text('Aa',0,20,61,white)})
}
const draw={slam,patrol,teleoperation,memcab,vision,coegent}[id]
let time=1.7,last=0,raf=0,visible=false,paused=motion.matches,ready=false
function frame(now){
 raf=0
 if(!ready)return
 if(last)time+=Math.min(.08,(now-last)/1000)
 last=now
 ctx.setTransform(2,0,0,2,0,0);ctx.lineCap='round'
 draw(time)
 if(visible&&!paused&&!document.hidden)raf=requestAnimationFrame(frame)
}
function update(){
 cancelAnimationFrame(raf);last=0
 button.textContent=paused?'▶':'Ⅱ'
 button.setAttribute('aria-label',paused?(ko?'애니메이션 재생':'Play animation'):(ko?'애니메이션 일시 정지':'Pause animation'))
 document.body.classList.toggle('scene-paused',paused)
 frame(performance.now())
}
button.onclick=()=>{paused=!paused;update()}
motion.onchange=()=>{paused=motion.matches;update()}
document.addEventListener('visibilitychange',update)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
Promise.all((assets[id]||[]).map(async name=>{
 const img=images[name]=new Image();img.src='/tai/'+name+'.webp';await img.decode()
})).then(()=>{ready=true;update()})
})()
