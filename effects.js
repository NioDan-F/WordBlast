let fishId=0
function shark(){
 const id='fin'+(++fishId)
 return `<svg viewBox="0 0 320 169" class="shark">
 <defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#c9ffff"/><stop offset=".18" stop-color="#52dafa"/><stop offset=".66" stop-color="#3696db"/><stop offset="1" stop-color="#1860ac"/></linearGradient></defs>
 <g fill="url(#${id})" stroke="#123762" stroke-width="3" stroke-linejoin="round">
 <path class="tail" d="M225 91Q270 69 305 19Q305 61 282 91Q299 110 308 149Q264 104 225 107Z"/>
 <path d="M110 57Q126 24 167 6Q156 27 178 58M149 121L206 157L185 116"/>
 <path d="M15 92C41 37 121 31 179 54Q222 75 257 89L257 101Q210 104 173 126C118 158 20 140 15 92Z"/>
 </g>
 <path fill="#e1fcff" d="M17 94Q79 114 131 100Q197 86 246 99Q210 101 170 126C110 157 26 134 17 94"/>
 <path fill="#122845" d="M31 100Q63 113 102 101Q67 153 31 100"/>
 <path fill="#fff" d="M40 104L52 115L55 106L66 118L71 107L79 114L91 104Q66 110 40 104"/>
 <path fill="#2885bb" d="M111 65l8 24 2-24M124 63l8 25 1-25M137 65l7 22 2-20"/>
 <path class="flipper" d="M139 104Q165 111 192 109Q178 129 120 156Q121 132 139 104" fill="url(#${id})" stroke="#215489" stroke-width="2"/>
 <path d="M39 72Q74 39 133 48" stroke="white" opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>
 <circle cx="78" cy="80" r="17" fill="#fff"/><circle cx="75" cy="81" r="13" fill="#0d2248"/><circle cx="71" cy="76" r="5" fill="white"/><circle cx="81" cy="85" r="2" fill="#8beaff"/>
 <ellipse cx="96" cy="97" rx="9" ry="4" fill="#fe9eaa" opacity=".8"/></svg>`
}
function fireball(){
 return '<div class="comet"><i class="plume"></i><i class="core"></i>'+Array.from({length:9},(_,i)=>`<i class="ember" style="left:${(i*33)%91}%;animation-delay:-${i*.13}s"></i>`).join('')+'</div>'
}
function atmosphere(){
 const layer=document.createElement('div')
 layer.className='drift'
 layer.innerHTML=Array.from({length:48},(_,i)=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;width:${(mode?1:3)+Math.random()*(mode?3:9)}px;animation-delay:-${i*.73}s;animation-duration:${(mode?2:7)+Math.random()*6}s"></i>`).join('')
 objects.append(layer)
}
let audioCtx
function fx(big,bad=false){
 if(muted||!window.AudioContext)return
 try{
 audioCtx??=new AudioContext()
 const a=audioCtx,o=a.createOscillator(),g=a.createGain(),s=a.currentTime,d=big?.32:.115
 o.type=bad?'triangle':big?'triangle':'sine'
 o.frequency.setValueAtTime(bad?170:big?186:920,s)
 o.frequency.exponentialRampToValueAtTime(bad?85:big?34:245,s+d)
 g.gain.setValueAtTime(bad?.19:big?.25:.17,s);g.gain.exponentialRampToValueAtTime(.0001,s+d)
 o.connect(g).connect(a.destination);o.start();o.stop(s+d)
 }catch{}
}
function effect(cls,x,y,frames,ms,delay=0){
 const e=document.createElement('i')
 e.className=cls;e.style.left=x+'px';e.style.top=y+'px';objects.append(e)
 e.animate(frames,{duration:ms,delay,fill:'both',easing:cls==='bolt'?'linear':'ease-out'}).onfinish=()=>e.remove()
 return e
}
function fire(t,last){
 const x=ship.offsetLeft+(mode?0:ship.offsetWidth*.39),y=ship.offsetTop-(mode?ship.offsetHeight*.34:0)
 const icon=t.el.firstElementChild.getBoundingClientRect(),bounds=field.getBoundingClientRect()
 const tx=icon.left+icon.width/2-bounds.left,ty=icon.top+icon.height/2-bounds.top
 const dx=tx-x,dy=ty-y,travel=175
 fx(false)
 const bolt=effect('bolt',x,y,[{translate:'0 0'},{translate:dx+'px '+dy+'px'}],travel)
 bolt.style.rotate=Math.atan2(dy,dx)+'rad'
 effect('flash',x,y,[{scale:.4},{scale:1,opacity:0}],135)
 effect('flash',tx,ty,[{scale:.2},{scale:last?2:1,opacity:0}],280,travel)
 if(last){
 effect('shock',tx,ty,[{scale:.2},{scale:2.8,opacity:0}],520,travel)
 setTimeout(()=>{if(t.el.isConnected&&!game.hidden)fx(true)},travel)
 }
 for(let i=0;i<(last?24:5);i++){
 const a=i*2.4+elapsed,r=(.35+Math.random()*.65)*(last?110:32)
 effect(i%3?'spark':'chip',tx,ty,[{translate:'0 0'},{translate:Math.cos(a)*r+'px '+Math.sin(a)*r+'px',rotate:'270deg',opacity:0}],last?580:245,travel)
 }
}
function feedback(t,ok){
 const bubble=document.createElement('div')
 bubble.className='gloss'+(ok?'':' missed')
 bubble.textContent=t.pair[1]
 objects.append(bubble)
 const w=bubble.offsetWidth/2,h=bubble.offsetHeight
 bubble.style.left=Math.min(field.clientWidth-w-4,Math.max(w+4,t.x))+'px'
 bubble.style.top=Math.max(0,t.y-t.el.offsetHeight/2-h-4)+'px'
 bubble.animate([{opacity:0,scale:.7},{opacity:1,scale:1,offset:.12},{opacity:1,offset:.85},{opacity:0}],{duration:1950,delay:ok?160:0,fill:'both'}).onfinish=()=>bubble.remove()
}

function errorTone(){
 if(!window.AudioContext)return
 try{
 audioCtx??=new AudioContext()
 if(audioCtx.state==='suspended')audioCtx.resume()
 const start=audioCtx.currentTime
 for(const [offset,hz] of [[0,225],[.095,142]]){
 const t=start+offset,o=audioCtx.createOscillator(),g=audioCtx.createGain()
 o.type='triangle'
 o.frequency.setValueAtTime(hz,t)
 o.frequency.exponentialRampToValueAtTime(hz*.78,t+.09)
 g.gain.setValueAtTime(0,t)
 g.gain.linearRampToValueAtTime(.22,t+.009)
 g.gain.exponentialRampToValueAtTime(.001,t+.102)
 o.connect(g).connect(audioCtx.destination)
 o.start(t);o.stop(t+.105)
 }
 }catch{}
}
