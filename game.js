const $=s=>document.querySelector(s)
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('wb.'+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem('wb.'+k,JSON.stringify(v))}catch{alert('Trình duyệt không cho lưu dữ liệu.')}}
const sets={
'Đời sống':'house=ngôi nhà|water=nước|bread=bánh mì|rice=cơm|milk=sữa|coffee=cà phê|window=cửa sổ|door=cửa ra vào|kitchen=nhà bếp|chair=ghế tựa|table=cái bàn|bed=giường|garden=khu vườn|family=gia đình|friend=bạn bè|school=trường học|book=sách|phone=điện thoại|market=chợ|breakfast=bữa sáng',
'Thiên nhiên':'shark=cá mập|ocean=đại dương|star=ngôi sao|moon=mặt trăng|sun=mặt trời|sky=bầu trời|forest=rừng|river=sông|lake=hồ nước|mountain=núi|cloud=đám mây|rain=mưa|wind=gió|snow=tuyết|island=đảo|beach=bãi biển|tree=cây|flower=hoa|planet=hành tinh|storm=bão',
'Động từ':'learn=học|teach=dạy|read=đọc|write=viết|listen=lắng nghe|speak=nói|run=chạy|walk=đi bộ|swim=bơi|sleep=ngủ|drink=uống|eat=ăn|travel=du lịch|buy=mua|sell=bán|remember=nhớ|forget=quên|choose=chọn|build=xây dựng|help=giúp đỡ'}
for(const k in sets)sets[k]=sets[k].split('|').map(x=>x.split('='))
sets['Từ riêng']=read('custom',[])
let best=read('best',[0,0]),mode,queue,miss,points,hp,current,locked,start,paused,timer,frame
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
function stats(){$('#stats').textContent='Kỷ lục　 •　 Cá mập '+best[0]+' điểm　 •　 Thiên thạch '+best[1]+' điểm'}
stats()
function play(i){
 modal.close();mode=i;points=0;hp=3;miss=[];paused=0
 queue=[...sets[deck.value]]
 for(let n=queue.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[queue[n],queue[j]]=[queue[j],queue[n]]}
 queue=queue.slice(0,10)
 $('#home').hidden=true;$('#game').hidden=false
 $('#arena').style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(scene(i))+'")'
 $('#pause').textContent='Ⅱ Dừng'
 next()
}
function next(){
 if(!queue.length||!hp)return finish()
 current=queue.pop();locked=false;input.disabled=false;input.value='';input.style.color='';input.focus()
 $('#pause').disabled=false;$('#beam').hidden=true
 $('#score').textContent='♥'.repeat(hp)+'　'+points+' điểm　•　Còn '+(queue.length+1)
 target.innerHTML='<svg viewBox="0 0 300 175">'+sprites[mode]+'</svg><span></span>'
 target.lastChild.textContent=$('#practice').value==='type'?current[0]:current[1]
 $('#status').textContent=current[1]+' • Gõ đúng để tự bắn'
 start=performance.now();tick()
}
function tick(){
 const t=(performance.now()-start)/($('#speed').value*1000)
 if(t>=1)return resolveShot(false)
 target.style.top=(mode?t*.86:.15+.68*t)*Math.max(0,$('#arena').clientHeight-target.offsetHeight-12)+'px'
 target.style.left=(mode?50:34+32*t)+'%'
 frame=requestAnimationFrame(tick)
}
function resolveShot(ok){
 locked=true;cancelAnimationFrame(frame);$('#pause').disabled=true
 if(ok){
 points+=10
 const beam=$('#beam'),dx=target.offsetLeft-$('#arena').clientWidth/2,dy=$('#arena').clientHeight-target.offsetTop-40
 beam.hidden=false;beam.style.cssText='transform-origin:bottom;height:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(dx,dy)+'rad)'
 target.animate([{opacity:1},{opacity:0,transform:mode?'translateX(-50%) scale(1.6)':'translate(-140%,-60%) rotate(-20deg)'}],500)
 if('speechSynthesis' in window){const voice=new SpeechSynthesisUtterance(current[0]);voice.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(voice)}
 }else{hp--;miss.push(current)}
 $('#status').textContent=(ok?'✓ Đúng! ':'Hết giờ! ')+current.join(' = ')
 timer=setTimeout(next,ok?600:1800)
}
$('form').onsubmit=e=>{
 e.preventDefault()
 if(locked||paused)return
 if(input.value.trim().toLowerCase()===current[0].toLowerCase())resolveShot(true)
 else{$('#status').textContent='Thử lại • '+current[1]+' • '+current[0][0]+'…';input.select()}
}
$('#pause').onclick=()=>{
 if(paused){start+=performance.now()-paused;paused=0;input.disabled=false;input.focus();tick()}
 else{paused=performance.now();cancelAnimationFrame(frame);input.disabled=true}
 $('#pause').textContent=paused?'▶ Tiếp tục':'Ⅱ Dừng'
}
function finish(){
 clearTimeout(timer);cancelAnimationFrame(frame);locked=true
 best[mode]=Math.max(best[mode],points);write('best',best);stats()
 $('#home').hidden=false;$('#game').hidden=true
 show(points+' điểm • '+points/10+' từ đúng',miss,false)
}
$('#back').onclick=finish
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

input.oninput=()=>{
 if(locked||paused)return
 const value=input.value.trimStart().toLowerCase(),word=current[0]
 const valid=word.toLowerCase().startsWith(value)
 input.style.color=valid?'#30234e':'#c22249'
 if($('#practice').value==='type'){
 const mark=document.createElement('mark')
 mark.textContent=valid?word.slice(0,value.length):''
 target.lastChild.replaceChildren(mark,word.slice(mark.textContent.length))
 }
 if(value===word.toLowerCase())resolveShot(true)
}
