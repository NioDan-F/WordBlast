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
}
