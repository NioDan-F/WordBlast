const sprites=[
`<path fill="#2572b3" d="M110 97Q124 60 91 17Q155 27 172 87M74 100L9 50L25 103L6 145L78 120"/>
<path fill="#58bcfa" d="M40 103Q165 1 276 89Q299 111 258 137Q160 194 40 103"/>
<path fill="#defaff" d="M71 119Q155 145 282 96Q294 127 228 150Q140 172 71 119"/>
<path fill="#092449" d="M182 116L277 100Q250 163 182 116"/><path fill="white" d="M194 115l13 13 6-16 12 13 6-16 12 12 6-15 11 9 7-13"/>
<circle cx="198" cy="86" r="18" fill="white"/><circle cx="203" cy="87" r="13" fill="#0c204a"/><circle cx="207" cy="83" r="5" fill="white"/>
<path fill="#287bc0" d="M157 117Q132 155 83 158L119 116"/><path stroke="#215e9c" fill="none" stroke-width="4" d="M153 81q-9 10 0 21m-11-18q-8 10 0 18"/>`,
`<path fill="#ff4766" d="M50 61L256 3L199 40L290 19L131 150Z"/><path fill="#ffb02e" d="M49 79L203 26L160 58L240 37L105 148Z"/>
<path fill="#ffe598" d="M41 98L181 49L116 135Z"/><path fill="#ff8759" d="M21 91L57 57L111 52L150 91L134 141L83 165L34 144Z"/>
<path fill="#994973" d="M21 91L72 69L119 83L134 141L83 165L34 144Z"/><path fill="#502e62" d="M21 91L62 115L101 109L134 141L83 165L34 144Z"/>
<g fill="#32234c" stroke="#c46279" stroke-width="4"><circle cx="64" cy="98" r="18"/><circle cx="100" cy="133" r="12"/><circle cx="105" cy="91" r="7"/></g>`
]
function scene(space,cover=false){
 const dots=Array.from({length:85},(_,i)=>`<circle cx="${i*137%600}" cy="${i*i*31%279}" r="${space?1+i%3*.5:2+i%7}" fill="${space?'white':'none'}" stroke="white" opacity="${.13+i%5*.1}"/>`).join('')
 return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280"><defs><linearGradient id="g${space}" x2="0" y2="1"><stop stop-color="${space?'#241752':'#1ed6e5'}"/><stop offset="1" stop-color="${space?'#8742bc':'#073371'}"/></linearGradient></defs><path fill="url(#g${space})" d="M0 0H600V280H0Z"/>${dots}
 ${space?`<circle cx="492" cy="92" r="54" fill="#bd8bff"/><path d="M439 82Q486 123 541 70Q564 130 493 146Q440 140 439 82" fill="#8160cf"/><ellipse cx="492" cy="97" rx="90" ry="12" transform="rotate(-23 492 97)" stroke="#ffc5fe" stroke-width="5" fill="none"/><path fill="#372468" d="M0 248Q147 185 312 280H0Z"/>`:`<path fill="#fff" opacity=".13" d="M90 0H200L0 253ZM240 0H285L117 280ZM348 0H504L330 280H269Z"/><path fill="#072759" d="M0 135Q60 255 178 252L237 280H0ZM600 164L537 216L470 229L411 280H600Z"/>${[20,42,70,523,555,580].map((x,i)=>`<path stroke="#1398aa" stroke-width="11" fill="none" d="M${x} 280q35 -48 0 -70t8 -${23+i*7}"/>`).join('')}`}
 ${cover?`<g transform="translate(105 19) scale(1.35)">${sprites[space]}</g>`:''}</svg>`
}
function poster(i){
 const tint=i?'#ff906a':'#55f3c5',ink='#091b28'
 const stars=Array.from({length:75},(_,n)=>`<circle cx="${n*231%598}" cy="${n*n*31%258}" r="${1+n%3}" fill="${tint}" opacity=".48"/>`).join('')
 const grid=Array.from({length:18},(_,n)=>`<path d="M300 122L${n*100-550} 280M0 ${130+n*n*.7}h600" stroke="${tint}" opacity=".22"/>`).join('')
 return `<svg class="art" viewBox="0 0 600 280" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="p${i}" x2="0" y2="1"><stop stop-color="${i?'#3c1c40':'#08364a'}"/><stop offset="1" stop-color="#08141e"/></linearGradient></defs>
 <path fill="url(#p${i})" d="M0 0h600v280H0z"/>${stars}${grid}
 <g fill="none" stroke="${tint}" opacity=".6"><circle cx="305" cy="133" r="105" stroke-dasharray="2 8" stroke-width="5"/><circle cx="305" cy="133" r="121" stroke-dasharray="86 14 20 12"/></g>
 <circle cx="305" cy="133" r="91" fill="${tint}"/>
 <path fill="${ink}" opacity=".46" d="M215 159h180v5H215zm7 15h166v8H222zm14 16h138v12H236zm20 18h98v14h-98z"/>
 ${i?`<g transform="translate(97 20) scale(1.37)">${sprites[1]}</g><g transform="translate(433 144) scale(.44)">${sprites[1]}</g>`:`<g transform="translate(107 22) rotate(-9 190 110) scale(1.23)">${shark().replace('<svg ','<svg width="320" height="169" ')}</g>`}
 <g fill="${tint}" font-family="monospace" font-weight="bold"><text x="24" y="38" font-size="18">[ 0${i+1} ]</text><text x="576" text-anchor="end" y="256" font-size="16" letter-spacing="3">${i?'ORBIT':'SONAR'}</text></g></svg>`
}
