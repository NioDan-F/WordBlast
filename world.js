const cockpit=`<svg viewBox="0 0 160 134">
<defs>
<radialGradient id="glass" cx=".35" cy=".23" r=".76"><stop stop-color="#e7ffff"/><stop offset=".45" stop-color="#56e7ff"/><stop offset="1" stop-color="#185289"/></radialGradient>
<linearGradient id="metal" x2="0" y2="1"><stop stop-color="#fffac7"/><stop offset=".33" stop-color="#ffbc48"/><stop offset=".78" stop-color="#e35c19"/><stop offset="1" stop-color="#773656"/></linearGradient></defs>
<g fill="url(#metal)" stroke="#563357" stroke-width="3">
<path d="M48 68Q13 60 6 108L56 99M112 68Q147 60 154 108L104 99"/>
<rect x="44" y="96" width="72" height="28" rx="14"/>
<ellipse cx="80" cy="81" rx="59" ry="36"/>
<circle cx="80" cy="56" r="46"/><circle cx="80" cy="56" r="40" fill="url(#glass)"/>
</g>
<path fill="#fff2de" stroke="#773656" stroke-width="2" d="M52 62L55 31L70 43Q80 40 90 43L105 31L108 62C118 99 42 99 52 62"/>
<path fill="#ff9951" d="M56 36L73 45L64 56L54 55M104 36L89 45L98 56L106 55"/>
<g fill="#272040"><ellipse cx="67" cy="63" rx="4" ry="6"/><ellipse cx="93" cy="63" rx="4" ry="6"/></g>
<path d="M75 71q5 6 10 0" stroke="#553355" fill="none" stroke-width="3"/>
<path d="M51 37Q64 18 85 22" stroke="white" stroke-linecap="round" opacity=".8" stroke-width="6" fill="none"/>
<g fill="#9fffff" stroke="#494472" stroke-width="4"><circle cx="40" cy="91" r="7"/><circle cx="120" cy="91" r="7"/><rect x="63" y="100" width="34" height="10" rx="5"/></g></svg>`
function backdrop(space){
 const c=$('#sky'),ctx=c.getContext('2d'),w=c.width=c.clientWidth*1.5,h=c.height=c.clientHeight*1.5
 const g=ctx.createLinearGradient(0,0,0,h)
 const colors=space?['#100c35','#100e3b','#282066','#9d63dd']:['#157c96','#0c486b','#092945','#104159']
 colors.forEach((v,i)=>g.addColorStop([0,.37,.82,1][i],v))
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 function oval(x,y,a,b,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fill()}
 for(let i=0;i<(space?320:70);i++){
 let x=Math.random()*w,y=Math.random()*h,r=Math.random()*(space?2:6)
 oval(x,y,r,r,space?'#ebdeff99':'#8eefff30')
 if(!space)oval(x,y,r*.8,r*.8,'#093a5544')
 }
 if(space){
 ctx.shadowColor='#e8adff';ctx.shadowBlur=45
 oval(w*.5,h*1.28,w*.83,h*.42,'#efd4ff')
 ctx.shadowBlur=0
 oval(w*.5,h*1.29,w*.83,h*.42,'#8766cf')
 for(let i=0;i<24;i++)oval(Math.random()*w,h*(.93+Math.random()*.1),Math.random()*w*.055,h*.015,'#37258566')
 }else{
 for(let i=0;i<8;i++){
 let x=Math.random()*w
 ctx.fillStyle='#9efeff09';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w*.04,0);ctx.lineTo(x-w*.21,h);ctx.lineTo(x-w*.4,h);ctx.fill()
 }
 for(let i=0;i<3;i++)oval(w*i*.5,h*1.07,w*.44,h*(i===1?.13:.17),['#135062','#116172','#114557'][i])
 for(let i=0;i<52;i++){
 let x=Math.random()*w,y=h*(.95+Math.random()*.06),a=Math.random()*h*.14
 ctx.strokeStyle=i%2?'#0c334b':'#207081';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-20,y-a*.4,x+26,y-a*.7,x,y-a);ctx.stroke()
 }
 }
 decorate(ctx,w,h,space)
}
function decorate(ctx,w,h,space){
 const glow=(x,y,r,color)=>{
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,'transparent')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 ctx.save()
 ctx.globalCompositeOperation='screen'
 if(space){
 for(let i=0;i<32;i++){
 const x=Math.random()*w,y=h*(.78-.62*x/w+Math.random()*.18)
 glow(x,y,h*.26,i%2?'#ae38ff12':'#2f79ee13')
 }
 for(let i=0;i<50;i++){
 const x=Math.random()*w,y=Math.random()*h*.84
 glow(x,y,17,'#aeccff63')
 ctx.fillStyle='#e8f4ffbb';ctx.fillRect(x-4,y,9,1);ctx.fillRect(x,y-5,1,11)
 }
 ctx.restore();ctx.save()
 const r=Math.min(w,h)*.062
 ctx.translate(w*.84,h*.265);ctx.rotate(-.31)
 glow(0,0,r*2,'#cc68ff61')
 const p=ctx.createRadialGradient(-r*.45,-r*.5,1,0,0,r)
 p.addColorStop(0,'#ffceb8');p.addColorStop(.5,'#cf7be4');p.addColorStop(.93,'#513c9d');p.addColorStop(1,'#a679fc')
 ctx.fillStyle=p;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill()
 ctx.strokeStyle='#f4b5ffb0';ctx.lineWidth=r*.13;ctx.beginPath();ctx.ellipse(0,0,r*1.65,r*.27,0,-.92,Math.PI+.92);ctx.stroke()
 }else{
 glow(w*.46,0,h*.65,'#36ffe257')
 for(let i=0;i<150;i++){
 const x=Math.random()*w,y=Math.random()*h*.2
 ctx.fillStyle='#c1fff914';ctx.beginPath();ctx.ellipse(x,y,w*.032,1.8,-.1,0,7);ctx.fill()
 }
 ctx.restore();ctx.save()
 function branch(len,depth){
 ctx.lineWidth=depth*1.9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-len);ctx.stroke()
 if(depth>1)for(const angle of [-.53,.43]){
 ctx.save();ctx.translate(0,-len);ctx.rotate(angle+Math.random()*.37);branch(len*.71,depth-1);ctx.restore()
 }
 }
 for(let i=0;i<16;i++){
 ctx.save();ctx.translate((i%2?1-Math.random()*.25:Math.random()*.25)*w,h*(.95+Math.random()*.07))
 ctx.strokeStyle=['#164568','#0c344c','#af5880','#208394'][i%4];branch(h*(.014+Math.random()*.042),5);ctx.restore()
 }
 }
 ctx.restore()
}

function craft(space){
 return `<svg viewBox="0 0 160 126">
 <g stroke="#061624" stroke-width="4" stroke-linejoin="round">
 ${space?`<path fill="#ff775e" d="M54 44L9 87L3 110L63 96H97L157 110L151 87L106 44Z"/>
 <path fill="#ece6d3" d="M80 4L51 54L40 110L120 110L109 54Z"/>
 <path fill="#325575" d="M80 28L64 58L65 75L95 75L96 58Z"/>
 <path fill="#ff9856" d="M65 89H95L102 117H58Z"/><path stroke="#8ffaff" d="M78 42L71 60M12 99L41 92M148 99L119 92"/>`:
 `<path fill="#39cdac" d="M44 57L19 32H6L15 66L6 104H20L47 80Z"/>
 <path fill="#167c82" d="M47 46L63 20H87L95 45M60 75L38 106H69L92 74"/>
 <path fill="#d4f9e8" d="M24 63L59 38H111L147 55L154 74L119 85H50L24 74Z"/>
 <path fill="#239b9f" d="M42 75H149L119 90H55Z"/>
 <path fill="#0b415b" d="M90 41L103 65H145L135 51L110 41Z"/>
 <path stroke="#6fffd7" d="M104 48L112 59M115 48L123 59M38 64H65"/><circle cx="78" cy="61" r="9" fill="#ffac4a"/>`}
 </g></svg>`
}
