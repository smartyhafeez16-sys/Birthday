
const app=document.getElementById('app');
const CODE='1818'; // Change this to her secret 4-digit code.
let page=0, pin='', error='', opened=new Set(), photo=0, flavor='Berry', lit=7, extinguished=new Set(), served=false, timer=null;
const photos=[
 {src:'images/memory1.jpg',title:'The Birthday Star',desc:'Today is all about you, Maryam.',icon:'🌸'},
 {src:'images/memory2.jpg',title:'The Yapper Legend',desc:'Never run out of stories, please!',icon:'🗣️'},
 {src:'images/memory3.jpg',title:'A Special Memory',desc:'Here is to more beautiful memories.',icon:'📸'},
 {src:'images/memory4.jpg',title:'Chapter 18',desc:'A brand-new chapter begins.',icon:'✨'},
 {src:'images/memory5.jpg',title:'Keep Shining',desc:'The world is brighter with your smile.',icon:'💖'}
];
const gifts=[
 {icon:'💗',title:'A little compliment',text:'You have a wonderful way of making ordinary conversations memorable.'},
 {icon:'🏆',title:'Yapper of the Year',text:'Official award: 18 years old, 50 years of professional talking experience!'},
 {icon:'🌟',title:'A birthday wish',text:'May your 18th year bring happiness, success and endless reasons to smile.'}
];
const letter=`Dear Maryam,\n\nHappy 18th birthday! 💗\n\nI hope this new chapter brings you happiness, success, beautiful memories and everything you have been hoping for.\n\nThank you for all the laughs, stories and unforgettable conversations. Never stop being your wonderfully expressive self (our professional yapper!).\n\nMay your smile always stay bright and your dreams come true.\n\nHappy birthday once again! 🎂\n\n— Your friend`;
const bunny=`<svg viewBox="0 0 160 170" width="145" role="img" aria-label="Cute birthday bunny"><g stroke="#70435a" stroke-width="4" stroke-linejoin="round"><ellipse cx="54" cy="43" rx="17" ry="38" fill="#fff8fb" transform="rotate(-15 54 43)"/><ellipse cx="105" cy="43" rx="17" ry="38" fill="#fff8fb" transform="rotate(15 105 43)"/><ellipse cx="54" cy="42" rx="7" ry="23" fill="#f5a5c3" stroke="none"/><ellipse cx="105" cy="42" rx="7" ry="23" fill="#f5a5c3" stroke="none"/><ellipse cx="80" cy="126" rx="39" ry="32" fill="#fff8fb"/><ellipse cx="80" cy="91" rx="53" ry="43" fill="#fff8fb"/><path d="M64 129 L80 140 L96 129 L96 149 L80 144 L64 149Z" fill="#f277a4"/><ellipse cx="59" cy="154" rx="15" ry="8" fill="#fff8fb"/><ellipse cx="101" cy="154" rx="15" ry="8" fill="#fff8fb"/><path d="M65 48 L80 13 L95 48Z" fill="#ffcc6e"/><circle cx="80" cy="12" r="6" fill="#f67fa9"/></g><g fill="#563447"><circle cx="61" cy="88" r="5"/><circle cx="99" cy="88" r="5"/></g><g fill="#f4a2ba"><ellipse cx="48" cy="100" rx="9" ry="5"/><ellipse cx="112" cy="100" rx="9" ry="5"/></g><path d="M74 99 Q80 108 86 99" fill="none" stroke="#70435a" stroke-width="3" stroke-linecap="round"/></svg>`;
function windowUI(name,body){app.innerHTML=`<section class="window"><header class="bar"><span class="dots"><i></i><i></i><i></i></span><span>${name}</span><span>💗</span></header><div class="body">${body}</div></section>`;}
function btn(text,action,cls=''){return `<button class="${cls}" onclick="${action}">${text}</button>`}
function nav(back,next,label='Next →'){return `<div class="nav">${back?btn('← Back',`go(${back})`,'secondary'):''}${next?btn(label,`go(${next})`):''}</div>`}
function go(n){clearInterval(timer);page=n;render();window.scrollTo(0,0)}
function render(){
 if(page===0) windowUI('birthday_invite.exe',`<span class="tag">✿ SPECIAL INVITATION ✿</span><div class="hero">💌</div><h1>Hey Maryam!</h1><p>A little birthday surprise is waiting for you.</p>${btn('Open Surprise 💗','go(1)')}`);
 if(page===1) windowUI('secret_access.exe',`<div class="split"><div class="frame">${bunny}<p class="muted">✨ Mochi guards your gift ✨</p></div><div><span class="tag">🔒 SECRET ACCESS</span><h1>Unlock Your Surprise</h1><p>Enter the 4-digit secret code</p><div class="digits">${Array.from({length:4},(_,i)=>`<span>${pin[i]?'●':'·'}</span>`).join('')}</div><div class="keypad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>btn(k,`key('${k}')`)).join('')}</div><p class="muted" role="status">${error||'Hint: Your birthday chapter, twice!'}</p></div></div>`);
 if(page===2) windowUI('special_delivery.exe',`<span class="tag">💌 SPECIAL DELIVERY</span><h1>I made a little surprise for you</h1><div class="hero">🥺</div><p>Aww, pretty please? Say YES!</p>${btn('✨ YES, SHOW ME!','go(3)')}${btn('🙈 Nope','nope()','secondary')}<p id="reply" role="status"></p>`);
 if(page===3) windowUI('chapter_18.exe',`<span class="tag">🎉 BIRTHDAY MODE</span><div class="hero">🎂</div><h1>Happy 18th Birthday, Maryam!</h1><p>Welcome to Chapter 18, our professional yapper! 💕</p>${btn("Let's celebrate! 🎊","celebrate();go(4)")}`);
 if(page===4) windowUI('mystery_gifts.app',`<span class="tag">🎁 ${opened.size} / 3 OPENED</span><h1>Mystery Gift Boxes</h1><p>Tap each box to unwrap your surprise.</p><div class="gifts">${gifts.map((g,i)=>btn(`<b>${opened.has(i)?g.icon:'🎁'}</b><small>${opened.has(i)?g.title:'Mystery #'+(i+1)}</small>`,`gift(${i})`,'gift')).join('')}</div><div id="giftText" aria-live="polite"></div>${nav(3,5,'Photo gallery →')}`);
 if(page===5) gallery();
 if(page===6) cake();
 if(page===7) letterPage();
}
function key(k){if(k==='⌫'){pin=pin.slice(0,-1);error='';}else if(k==='✓'){if(pin===CODE){pin='';error='';celebrate();go(2);return;}error='Oops! Wrong code. Try again 💗';pin='';}else if(pin.length<4){pin+=k;error='';}render();}
document.addEventListener('keydown',e=>{if(page!==1)return;if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key==='Backspace'){e.preventDefault();key('⌫')}else if(e.key==='Enter'){e.preventDefault();key('✓')}});
function nope(){document.getElementById('reply').textContent='Mochi says: Come on, just one little surprise! 🥺'}
function gift(i){opened.add(i);render();document.getElementById('giftText').innerHTML=`<div class="frame"><h2>${gifts[i].title}</h2><p>${gifts[i].text}</p></div>`;celebrate()}
function gallery(){let p=photos[photo];windowUI('favorite_moments.exe',`<span class="tag">📸 ${photo+1} / ${photos.length}</span><h1>Favorite Moments</h1><div class="split"><div class="frame"><img class="photo" src="${p.src}" alt="${p.title}" onerror="this.style.display='none';this.nextElementSibling.hidden=false'"><div class="hero" hidden>${p.icon}</div></div><div><h2>${p.title}</h2><p>${p.desc}</p>${btn('‹','photoMove(-1)','secondary')}${btn('›','photoMove(1)','secondary')}</div></div><div>${photos.map((_,i)=>btn('0'+(i+1),`photo=${i};render()`,i===photo?'yellow':'secondary')).join('')}</div>${nav(4,6,'Cake time →')}`)}
function photoMove(d){photo=(photo+d+photos.length)%photos.length;render()}
function cake(){
const colors={Berry:'#f6a4be',Choco:'#b77b68',Lemon:'#f6d979'};
let candles=Array.from({length:7},(_,i)=>`<g transform="translate(${91+i*23} 35)" onclick="blow(${i})" style="cursor:pointer"><rect x="-4" y="13" width="8" height="27" rx="3" fill="#f47ca5" stroke="#82445d"/><path d="M-4 19l8 5m-8 3l8 5" stroke="white" stroke-width="2"/>${!extinguished.has(i)?'<path class="flame" d="M0 11 Q-9 5 0 -4 Q9 5 0 11" fill="#ffb82f"/>':''}<rect x="-10" y="-8" width="20" height="49" fill="transparent"/></g>`).join('');
windowUI('birthday_cake.app',`<span class="tag">🎂 ${lit} / 7 LIT</span><h1>Blow the Candles!</h1><div class="flavors">${Object.keys(colors).map(f=>btn(f,`flavor='${f}';render()`,f===flavor?'yellow':'secondary')).join('')}</div><svg class="cake" viewBox="0 0 320 220" aria-label="Birthday cake"><ellipse cx="160" cy="202" rx="133" ry="12" fill="#d9c9ee" stroke="#82445d" stroke-width="3"/>${candles}<g stroke="#82445d" stroke-width="3" fill="${colors[flavor]}"><rect x="85" y="73" width="150" height="65" rx="13"/><rect x="45" y="132" width="230" height="65" rx="15"/><path d="M85 83 Q85 65 160 69 Q235 65 235 83 L235 91 Q220 105 205 91 Q190 106 175 91 Q160 106 145 91 Q130 106 115 91 Q100 106 85 91Z" fill="#fff5fa"/><path d="M45 143 Q45 125 160 128 Q275 125 275 143 L275 151 Q255 165 235 151 Q215 165 195 151 Q175 165 155 151 Q135 165 115 151 Q95 165 75 151 Q55 165 45 151Z" fill="#fff5fa"/></g><text x="160" y="184" text-anchor="middle" font-size="22" fill="#82445d">♥ 18 ♥</text></svg><p>${served?'🍰 A sweet birthday slice just for you!':lit?'Tap the candles to blow them out, then make a wish.':'✨ Your wish is ready!'}</p>${btn('✨ Make a wish','wish()')}${btn('Relight','relight()','secondary')}${nav(5,7,'Read your letter →')}`);
}
function blow(i){if(!extinguished.has(i)){extinguished.add(i);lit=7-extinguished.size;if(!lit)celebrate();render()}}
function wish(){extinguished=new Set([0,1,2,3,4,5,6]);lit=0;served=true;celebrate();render()}
function relight(){extinguished.clear();lit=7;served=false;render()}
function letterPage(){windowUI('birthday_letter.txt',`<span class="tag">💌 PERSONAL LETTER</span><h1>Dear Maryam</h1><div class="split"><div class="frame">${bunny}</div><div class="letter" id="letter" onclick="reveal()" role="button" tabindex="0" onkeydown="if(event.key==='Enter')reveal()" aria-label="Reveal full letter"></div></div><p class="muted">Tap the letter to reveal it instantly.</p>${btn('🎉 Celebrate','celebrate()')}${nav(6,0)}${btn('↻ Replay','reset()','secondary')}`);let i=0;const el=document.getElementById('letter');timer=setInterval(()=>{el.textContent=letter.slice(0,++i);if(i>=letter.length)clearInterval(timer)},20)}
function reveal(){clearInterval(timer);document.getElementById('letter').textContent=letter}
function reset(){opened.clear();extinguished.clear();photo=0;lit=7;served=false;flavor='Berry';pin='';error='';go(0)}
function celebrate(){const symbols=['🎉','💗','✨','🌸','🎊'];for(let i=0;i<65;i++){let el=document.createElement('span');el.className='conf';el.textContent=symbols[Math.floor(Math.random()*symbols.length)];el.style.left=Math.random()*100+'vw';el.style.fontSize=14+Math.random()*18+'px';el.style.animationDelay=Math.random()*.7+'s';document.body.append(el);setTimeout(()=>el.remove(),4000)}}
setInterval(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let el=document.createElement('span');el.className='particle';el.textContent=['💗','✨','🌸','💕'][Math.floor(Math.random()*4)];el.style.left=Math.random()*100+'vw';el.style.fontSize=14+Math.random()*15+'px';document.getElementById('float').append(el);setTimeout(()=>el.remove(),8500)},650);
render();
