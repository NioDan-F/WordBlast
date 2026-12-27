const $=s=>document.querySelector(s)
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('wb.'+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem('wb.'+k,JSON.stringify(v))}catch{alert('Trình duyệt không cho lưu dữ liệu.')}}
const sets={
'Đời sống':'house=ngôi nhà|water=nước|bread=bánh mì|rice=cơm|milk=sữa|coffee=cà phê|window=cửa sổ|door=cửa ra vào|kitchen=nhà bếp|chair=ghế tựa|table=cái bàn|bed=giường|garden=khu vườn|family=gia đình|friend=bạn bè|school=trường học|book=sách|phone=điện thoại|market=chợ|breakfast=bữa sáng',
'Thiên nhiên':'shark=cá mập|ocean=đại dương|star=ngôi sao|moon=mặt trăng|sun=mặt trời|sky=bầu trời|forest=rừng|river=sông|lake=hồ nước|mountain=núi|cloud=đám mây|rain=mưa|wind=gió|snow=tuyết|island=đảo|beach=bãi biển|tree=cây|flower=hoa|planet=hành tinh|storm=bão',
'Động từ':'learn=học|teach=dạy|read=đọc|write=viết|listen=lắng nghe|speak=nói|run=chạy|walk=đi bộ|swim=bơi|sleep=ngủ|drink=uống|eat=ăn|travel=du lịch|buy=mua|sell=bán|remember=nhớ|forget=quên|choose=chọn|build=xây dựng|help=giúp đỡ'}
for(const k in sets)sets[k]=sets[k].split('|').map(x=>x.split('='))
sets['Từ riêng']=read('custom',[])
let best=read('xpBest',[0,0]),mode,queue,miss,points,hp,current,locked,start,paused,timer,frame
const deck=$('#deck'),input=$('input'),modal=$('dialog'),target=$('#target')
function options(){
 deck.replaceChildren()
 for(const [k,v] of Object.entries(sets))if(v.length)deck.add(new Option(k+' · '+v.length+' từ',k))
}
options()
;['Bắn cá mập','Bắn thiên thạch'].forEach((name,i)=>{
 $('.grid').insertAdjacentHTML('beforeend',`<article>${scene(i,true)}<div><h2>${name}</h2><p>${i?'Gõ đúng từ trước khi thiên thạch rơi.':'Gõ đúng từ để đẩy lùi cá mập.'}</p><button class="play">▶　Chơi ngay</button></div></article>`)
 document.querySelectorAll('article button')[i].onclick=()=>play(i)
})
function stats(){$('#stats').textContent='Kỷ lục　 •　 Cá mập '+best[0]+' XP　 •　 Thiên thạch '+best[1]+' XP'}
stats()
function show(title,words,edit){
 $('#title').textContent=title;$('#edit').hidden=!edit;$('#again').hidden=edit
 $('#review').textContent=edit?deck.value:words.length?'Ôn lại các từ sau':'Bạn chưa bỏ lỡ từ nào.'
 for(const pair of words){const row=document.createElement('div');row.textContent=pair.join(' = ');$('#review').append(row)}
 modal.showModal()
}
$('#again').onclick=()=>play(mode)
$('#close').onclick=()=>modal.close()
$('#book').onclick=()=>{
 $('textarea').value=sets['Từ riêng'].map(p=>p.join(' = ')).join('\n')
 $('#error').textContent='';show('Sổ từ vựng',sets[deck.value],true)
}
$('#save').onclick=()=>{
 const rows=$('textarea').value.split(/\r?\n/).filter(x=>x.trim()).map(x=>x.split('=').map(v=>v.trim()))
 if(rows.some(r=>r.length!==2||!r[0]||!r[1]||r.some(s=>s.length>24)))return $('#error').textContent='Mỗi dòng cần một cặp Anh = Việt, tối đa 24 ký tự mỗi bên.'
 sets['Từ riêng']=rows;write('custom',rows);options();if(rows.length)deck.value='Từ riêng';modal.close()
}

const game=$('#game'),field=$('#field'),ship=$('#ship'),objects=$('#objects')
let active=[],elapsed,due,total,completed,letters,muted=false,translate,noticeUntil,ending
ship.innerHTML=cockpit
function layout(){
 if(game.hidden)return
 game.style.height=(window.visualViewport?.height||innerHeight)+'px'
 backdrop(mode)
}
window.addEventListener('resize',layout)
window.visualViewport?.addEventListener('resize',layout)
function play(i){
 modal.close();mode=i;hp=3;points=elapsed=due=letters=completed=noticeUntil=0
 active=[];miss=[];paused=ending=false;current=null
 queue=[...sets[deck.value]]
 for(let n=queue.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[queue[n],queue[j]]=[queue[j],queue[n]]}
 queue=queue.slice(0,10);total=queue.length
 translate=$('#practice').value==='auto'?!!mode:$('#practice').value==='translate'
 objects.replaceChildren();game.hidden=false;game.classList.toggle('space',!!mode)
 document.body.classList.add('flying');$('#break').hidden=true
 $('#name').textContent=mode?'Bắn thiên thạch':'Bắn cá mập'
 ship.style.left=mode?'50%':'11%';ship.style.top=mode?'92%':'50%'
 layout();input.focus({preventScroll:true});start=performance.now();tick(start)
}
function render(t){
 const [word,meaning]=t.pair
 const label=t.el.querySelector('label'),done=document.createElement('em')
 label.replaceChildren()
 if(translate){
 const clue=document.createElement('small');clue.textContent=meaning+' ♫';label.append(clue)
 }
 done.textContent=word.slice(0,t.n)
 const rest=word.slice(t.n)
 label.append(done,translate?rest.replace(/[^ ]/g,'＿'):rest)
 label.style.fontSize=word.length>9?'13px':''
 t.el.classList.toggle('selected',t===current)
}
function spawn(){
 const narrow=field.clientWidth<620||field.clientHeight<310
 const lanes=narrow?[.25,.75]:[.19,.5,.81]
 const free=lanes.filter(l=>active.every(t=>Math.abs(t.lane-l)>.2))
 if(!free.length||active.length>=lanes.length)return
 const lane=free[Math.floor(Math.random()*free.length)]
 const el=document.createElement('button')
 el.className='enemy'
 el.innerHTML=(mode?'<i class="rock"></i>':'<svg viewBox="0 0 300 175">'+sprites[0]+'</svg>')+'<label></label>'
 const t={el,lane,pair:queue.pop(),n:0,born:elapsed}
 active.push(t);objects.append(el);render(t)
 el.onclick=()=>{if(!paused&&active.includes(t)){selectTarget(t);speak(t);input.focus()}}
 due=elapsed+Number($('#speed').value)*.32
}
function speak(t){
 if(!t||muted||!window.speechSynthesis)return
 const u=new SpeechSynthesisUtterance(t.pair[0]);u.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(u)
}
function selectTarget(t){
 current=t;active.forEach(render)
 if(mode)ship.style.left=t.lane*100+'%'
 else ship.style.top=t.lane*100+'%'
}
function message(text,duration=1.4){
 $('#status').textContent=text;noticeUntil=elapsed+duration
}
function tick(now){
 if(paused||game.hidden)return
 elapsed+=Math.min(.1,(now-start)/1000);start=now
 if(queue.length&&elapsed>=due&&!ending)spawn()
 const w=field.clientWidth,h=field.clientHeight
 for(const t of [...active]){
 if(ending)break
 const f=Math.min(1,(elapsed-t.born)/Number($('#speed').value))
 const a=t.el.offsetWidth/2,b=t.el.offsetHeight/2
 t.x=mode?Math.max(a,Math.min(w-a,w*t.lane)):w-a-f*(w-a-w*.14)
 t.y=mode?b+f*Math.max(0,h*.88-2*b):h*t.lane+Math.sin(elapsed*2+t.lane)*6
 t.el.style.left=t.x+'px';t.el.style.top=t.y+'px'
 if(f>=1)resolveTarget(t,false)
 }
 $('#health').textContent='♥'.repeat(hp)+'♡'.repeat(3-hp)
 $('#rate').textContent=Math.round(letters*12/Math.max(1,elapsed))+' WPM'
 $('#xp').textContent=points+' XP'
 $('#count').textContent=completed+' / '+total
 $('.track i').style.width=completed*100/total+'%'
 if(elapsed>=noticeUntil)message((translate?'Dịch sang tiếng Anh':'Gõ từ trên mục tiêu')+' · ↑ Nghe từ · Esc Tạm dừng',0)
 if(!ending)frame=requestAnimationFrame(tick)
}
function particle(cls,x,y,dx,dy,time,delay=0){
 const dot=document.createElement('i');dot.className=cls
 dot.style.left=x+'px';dot.style.top=y+'px';objects.append(dot)
 dot.animate([{translate:'0 0'},{translate:dx+'px '+dy+'px',opacity:cls==='shot'?1:0}],{duration:time,delay,fill:'both'}).onfinish=()=>dot.remove()
}
function resolveTarget(t,ok){
 completed++;active=active.filter(v=>v!==t)
 if(current===t)current=null
 t.el.style.pointerEvents='none'
 if(ok){
 points+=5;speak(t)
 const x=ship.offsetLeft,y=ship.offsetTop
 particle('shot',x,y,t.x-x,t.y-y,190)
 for(let i=0;i<16;i++)particle('spark',t.x,t.y,Math.cos(i*2.4)*70,Math.sin(i*2.4)*70,440,180)
 }else{hp--;miss.push(t.pair);game.animate([{opacity:.55},{opacity:1}],260)}
 message((ok?'+5 XP　':'−1 ♥　')+t.pair.join(' = '),2)
 t.el.animate([{opacity:1},{opacity:0,translate:mode?'0 -30px':'70px 0',scale:mode?'1.35':'0.7'}],{duration:370,delay:ok?180:0,fill:'forwards'}).onfinish=()=>t.el.remove()
 if(!active.length)due=elapsed+.42;else due=Math.min(due,elapsed+.85)
 if(!hp||completed===total){ending=true;timer=setTimeout(finish,1100)}
}
function typeLetter(c){
 if(paused||ending||game.hidden||!active.length)return
 const match=t=>t.pair[0][t.n]?.toLowerCase()===c.toLowerCase()
 const t=current||active.find(match)
 if(!t||!match(t)){
 message('Sai chữ cái · Thử lại',.65)
 ;(t||active[0]).el.animate([{translate:'-6px'},{translate:'6px'},{translate:'0'}],150)
 return
 }
 if(current!==t)selectTarget(t)
 t.n++;letters++;render(t)
 if(t.n===t.pair[0].length)resolveTarget(t,true)
}
document.addEventListener('keydown',e=>{
 if(game.hidden||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return
 if(e.key==='Escape'){e.preventDefault();togglePause();return}
 if(paused||ending)return
 if(e.key==='ArrowUp'){e.preventDefault();speak(current||active[0])}
 if(e.key==='Backspace'&&current){e.preventDefault();current.n=Math.max(0,current.n-1);if(!current.n){current=null;active.forEach(render)}else render(current)}
 if(e.key.length===1){e.preventDefault();typeLetter(e.key)}
})
input.oninput=e=>{if(!e.isComposing){for(const c of input.value)typeLetter(c);input.value=''}}
$('#status').onclick=()=>input.focus()
$('#sound').onclick=()=>{muted=!muted;$('#sound').textContent=muted?'×♫':'♫';if(muted)window.speechSynthesis?.cancel();input.focus()}
function togglePause(){
 if(ending||game.hidden)return
 paused=!paused;$('#break').hidden=!paused
 if(paused){cancelAnimationFrame(frame);input.blur()}
 else{input.focus();start=performance.now();tick(start)}
}
$('#pause').onclick=$('#resume').onclick=togglePause
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)togglePause()})
function finish(){
 cancelAnimationFrame(frame);clearTimeout(timer);game.hidden=true;document.body.classList.remove('flying')
 input.blur();best[mode]=Math.max(best[mode],points);write('xpBest',best);stats()
 show(points+' XP · '+points/5+'/'+total+' từ đúng',miss,false)
}
$('#back').onclick=finish


