const $=s=>document.querySelector(s)
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('wb.'+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem('wb.'+k,JSON.stringify(v))}catch{alert('Trình duyệt không cho lưu dữ liệu.')}}
const sets={
'Đời sống':'house=ngôi nhà|water=nước|bread=bánh mì|rice=cơm|milk=sữa|coffee=cà phê|window=cửa sổ|door=cửa ra vào|kitchen=nhà bếp|chair=ghế tựa|table=cái bàn|bed=giường|garden=khu vườn|family=gia đình|friend=bạn bè|school=trường học|book=sách|phone=điện thoại|market=chợ|breakfast=bữa sáng',
'Thiên nhiên':'shark=cá mập|ocean=đại dương|star=ngôi sao|moon=mặt trăng|sun=mặt trời|sky=bầu trời|forest=rừng|river=sông|lake=hồ nước|mountain=núi|cloud=đám mây|rain=mưa|wind=gió|snow=tuyết|island=đảo|beach=bãi biển|tree=cây|flower=hoa|planet=hành tinh|storm=bão',
'Động từ':'learn=học|teach=dạy|read=đọc|write=viết|listen=lắng nghe|speak=nói|run=chạy|walk=đi bộ|swim=bơi|sleep=ngủ|drink=uống|eat=ăn|travel=du lịch|buy=mua|sell=bán|remember=nhớ|forget=quên|choose=chọn|build=xây dựng|help=giúp đỡ'}
for(const k in sets)sets[k]=sets[k].split('|').map(x=>x.split('='))
sets['Từ riêng']=read('custom',[])
let mode,queue,miss,points,hp,current,locked,start,paused,timer,frame
const deck=$('#deck'),input=$('input'),modal=$('dialog'),target=$('#target')
const levels={'A1':Object.keys(sets).slice(0,3)}
for(const line of topics){
 const [level,name,...rows]=line.split('|')
 if(rows.length!==20)throw Error(name)
 sets[name]=rows.map(r=>r.split('='))
 ;(levels[level]??=[]).push(name)
}
const unit=$('#unit'),level=$('#level'),progress=read('progress',{})
const unitWords=()=>sets[deck.value].slice(+unit.value*10,+unit.value*10+10)
const key=(i,n=unit.value)=>JSON.stringify([deck.value,n+'',i,deck.value==='Từ riêng'?sets[deck.value].slice(n*10,n*10+10):null])
const learned=(i,n)=>progress[key(i,n)]||[]
const count=(i,n)=>learned(i,n).length
function options(){
 const last=read('last',[])
 if(sets['Từ riêng'].length)levels['Cá nhân']=['Từ riêng']
 else delete levels['Cá nhân']
 level.replaceChildren(...Object.keys(levels).map(k=>new Option(k,k)))
 if(levels[last[0]])level.value=last[0]
 changeLevel(last[1],last[2])
}
function changeLevel(name,n){
 deck.replaceChildren(...levels[level.value].map(k=>new Option(k,k)))
 if(levels[level.value].includes(name))deck.value=name
 units(n)
}
function units(n=0){
 unit.replaceChildren()
 for(let j=0;j<sets[deck.value].length/10;j++){
 const size=Math.min(10,sets[deck.value].length-j*10)
 unit.add(new Option('Unit '+(j+1)+' · '+size+' từ'+([0,1].every(i=>count(i,j)===size)?' ✓':''),j))
 }
 unit.value=String(n);stats()
}
function stats(){
 write('last',[level.value,deck.value,unit.value])
 const size=unitWords().length
 document.querySelectorAll('article').forEach((card,i)=>{
 const num=count(i)
 card.querySelector('.meter').textContent='Unit '+(+unit.value+1)+'　·　'+num+'/'+size+' từ đã học'
 card.querySelector('progress').value=num/size
 card.querySelector('button').textContent=num===size?'↻　Ôn lại':num?'▶　Học tiếp':'▶　Chơi ngay'
 })
 let sum=0
 for(let j=0;j<sets[deck.value].length/10;j++)sum+=count(0,j)+count(1,j)
 $('#stats').textContent=deck.value+' · '+sum+'/'+sets[deck.value].length*2+' lượt từ ở hai trò · Lưu trên trình duyệt này'
}
level.onchange=()=>changeLevel()
deck.onchange=()=>units()
unit.onchange=stats
function record(t){
 const known=learned(mode)
 if(!known.includes(t.pair[0])){
 progress[key(mode)]=[...known,t.pair[0]]
 write('progress',progress)
 }
}
function wrong(t){
 t.errors=(t.errors||0)+1
 if(mode&&translate&&t.errors>=5)render(t)
 if(muted)return
 if(window.speechSynthesis){
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance('Wrong')
 u.lang='en-US';u.rate=1.25;speechSynthesis.speak(u)
 }
 fx(false,true)
}

options()
;['Bắn cá mập','Bắn thiên thạch'].forEach((name,i)=>{
 $('.grid').insertAdjacentHTML('beforeend',`<article>${scene(i,true)}<div><h2>${name}</h2><p>${i?'Gõ đúng từ trước khi thiên thạch rơi.':'Gõ đúng từ để đẩy lùi cá mập.'}</p><div class="meter"></div><progress max="1"></progress><button class="play">▶　Chơi ngay</button></div></article>`)
 document.querySelectorAll('article button')[i].onclick=()=>play(i)
})
stats()
function show(title,words,edit){
 $('#advance').hidden=edit||count(mode)!==unitWords().length||unit.selectedIndex===unit.length-1
 $('#again').textContent=count(mode)===unitWords().length?'Ôn lại':count(mode)?'Học tiếp':'Chơi lại'
 $('#title').textContent=title;$('#edit').hidden=!edit;$('#again').hidden=edit
 $('#review').textContent=edit?deck.value:words.length?'Ôn lại các từ sau':'Bạn chưa bỏ lỡ từ nào.'
 for(const pair of words){const row=document.createElement('div');row.textContent=pair.join(' = ');$('#review').append(row)}
 modal.showModal()
}
$('#advance').onclick=()=>{unit.selectedIndex++;stats();play(mode)}
$('#again').onclick=()=>play(mode)
$('#close').onclick=()=>modal.close()
$('#book').onclick=()=>{
 $('textarea').value=sets['Từ riêng'].map(p=>p.join(' = ')).join('\n')
 $('#error').textContent='';show('Sổ từ · Unit '+(+unit.value+1),unitWords(),true)
}
$('#save').onclick=()=>{
 const rows=$('textarea').value.split(/\r?\n/).filter(x=>x.trim()).map(x=>x.split('=').map(v=>v.trim()))
 if(new Set(rows.map(r=>r[0].toLowerCase())).size!==rows.length)return $('#error').textContent='Mỗi từ tiếng Anh chỉ nên có một dòng.'; if(rows.some(r=>r.length!==2||!r[0]||!r[1]||r.some(s=>s.length>24)))return $('#error').textContent='Mỗi dòng cần một cặp Anh = Việt, tối đa 24 ký tự mỗi bên.'
 sets['Từ riêng']=rows;write('custom',rows);if(rows.length)write('last',['Cá nhân','Từ riêng','0']);options();modal.close()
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
 queue=unitWords().filter(pair=>!learned(i).includes(pair[0]))
 if(!queue.length)queue=unitWords()
 for(let n=queue.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[queue[n],queue[j]]=[queue[j],queue[n]]}
 queue=queue.slice(0,10);total=queue.length
 translate=$('#practice').value==='auto'?!!mode:$('#practice').value==='translate'
 objects.replaceChildren();atmosphere();game.hidden=false;game.classList.toggle('space',!!mode)
 document.body.classList.add('flying');$('#break').hidden=true
 $('#name').textContent=(mode?'Thiên thạch':'Cá mập')+' · U'+(+unit.value+1)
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
 label.append(done)
 if(translate){
 for(const c of rest){
 const slot=document.createElement('span')
 slot.className=c===' '?'gap':'slot'
 slot.textContent=mode&&t.errors>=5?c:' '
 label.append(slot)
 }
 }else label.append(rest)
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
 el.innerHTML=(mode?fireball():shark())+'<label></label>'
 const t={el,lane,pair:queue.pop(),n:0,born:elapsed}
 active.push(t);objects.append(el);render(t)
 el.onclick=()=>{if(!paused&&active.includes(t)){selectTarget(t);speak(t);input.focus()}}
 due=elapsed+Number($('#speed').value)*.35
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
 t.y=mode?b+(.6*f+.4*f*f)*Math.max(0,h*.88-2*b):h*t.lane+Math.sin(elapsed*1.65+t.lane*8)*Math.min(17,h*.035)
 t.el.style.left=t.x+'px';t.el.style.top=t.y+'px'
 if(f>=1)resolveTarget(t,false)
 }
 $('#health').textContent='♥'.repeat(hp)+'♡'.repeat(3-hp)
 $('#rate').textContent=Math.round(letters*12/Math.max(1,elapsed))+' WPM'
 $('#count').textContent=completed+' / '+total
 $('.track i').style.width=completed*100/total+'%'
 if(elapsed>=noticeUntil)message((translate?'Dịch sang tiếng Anh':'Gõ từ trên mục tiêu')+' · ↑ Nghe từ · Esc Tạm dừng',0)
 if(!ending)frame=requestAnimationFrame(tick)
}
function resolveTarget(t,ok){
 completed++;active=active.filter(v=>v!==t)
 if(current===t)current=null
 t.el.style.pointerEvents='none'
 if(ok){
 points++;record(t);speak(t)
 }else{hp--;miss.push(t.pair);game.animate([{opacity:.55},{opacity:1}],260)}
 noticeUntil=0;feedback(t,ok)
 t.el.animate([{opacity:1},{opacity:0,translate:mode?'0 -20px':'18px 0',scale:mode?1.4:.82}],{duration:420,delay:ok?(mode?180:1050):350,fill:'forwards'}).onfinish=()=>t.el.remove()
 if(!active.length)due=elapsed+.58;else due=Math.min(due,elapsed+1.3)
 if(!hp||completed===total){ending=true;timer=setTimeout(finish,2170)}
}
function typeLetter(c){
 if(paused||ending||game.hidden||!active.length)return
 const match=t=>t.pair[0][t.n]?.toLowerCase()===c.toLowerCase()
 const t=current||active.find(match)
 if(!t||!match(t)){
 wrong(t||active[0]);message('Sai chữ cái · Thử lại',.65)
 ;(t||active[0]).el.animate([{translate:'-6px'},{translate:'6px'},{translate:'0'}],150)
 return
 }
 if(current!==t)selectTarget(t)
 t.n++;letters++;render(t);fire(t,t.n===t.pair[0].length)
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
 if(paused){cancelAnimationFrame(frame);input.blur();objects.getAnimations({subtree:true}).forEach(a=>a.pause())}
 else{objects.getAnimations({subtree:true}).forEach(a=>a.play());input.focus();start=performance.now();tick(start)}
}
$('#pause').onclick=$('#resume').onclick=togglePause
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)togglePause()})
function finish(){
 cancelAnimationFrame(frame);clearTimeout(timer);game.hidden=true;document.body.classList.remove('flying')
 input.blur();units(unit.value)
 show('Unit '+(+unit.value+1)+' · '+count(mode)+'/'+unitWords().length+' từ đã học',miss,false)
}
$('#back').onclick=finish




