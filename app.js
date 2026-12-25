const app=document.querySelector('#app')
const topics=['','Logement','Contrôles','Parties communes','Mise en sécurité','Tertiaire','Réseaux','Sûreté','Automatismes','Énergie']
let state={}
try{state=JSON.parse(localStorage.getItem('atelier-v1'))||{}}catch{}
function save(){try{localStorage.setItem('atelier-v1',JSON.stringify(state))}catch{document.querySelector('footer').textContent='Storage unavailable • session only'}}
const checked=k=>state[k]?'checked':''
const check=(k,t)=>`<label><input type="checkbox" ${checked(k)} onchange="state['${k}']=this.checked;save()">${t}</label>`
const section=(i,title,open=false)=>`<details ${open?'open':''}><summary>${title}</summary>${chapters[i]}</details>`
const card=(url,label,title,desc,action)=>`<a class="card" href="#${url}"><small>${label}</small><h3>${title}</h3><p>${desc}</p><b>${action} →</b></a>`
const title=(label,h)=>`<div class="tag">${label}</div><h1>${h}</h1>`
const panel=`<svg viewBox="0 0 450 330" role="img" aria-label="Illustration of a two-row consumer unit">
<defs><g id="breaker"><rect width="34" height="73" rx="3" fill="#eef1e8" stroke="#688088"/><circle cx="17" cy="10" r="4" fill="#76929d"/><path stroke="#203b4d" d="M14 10h6"/><rect x="5" y="23" width="24" height="27" rx="3" fill="#243f50"/><rect x="6" y="24" width="22" height="12" rx="2" fill="currentColor"/><path stroke="#78969b" stroke-width="2" d="M8 58h18M8 63h10"/></g></defs>
<g fill="none" stroke="#ff865b" stroke-width="4"><path d="M0 64h58q20 0 20 20v20h50M450 260h-33q-18 0-18-18v-24h-57"/><path stroke="#70d4c3" d="M0 84h40q18 0 18 18v103h68M450 240h-17q-16 0-16-16V98h-80"/></g>
<rect x="105" y="36" width="280" height="270" rx="14" fill="#071d2a"/><rect x="95" y="26" width="280" height="270" rx="14" fill="#b9ced1" stroke="#fff" stroke-width="2"/>
${[68,181].map((y,r)=>`<rect x="110" y="${y-6}" width="250" height="84" rx="5" fill="#18374a"/>${Array.from({length:7},(_,i)=>`<use href="#breaker" x="${116+i*34}" y="${y}" color="${i===0||i===4+r?'#ff6333':'#83d8c6'}"/>`).join('')}`).join('')}
<g font-family="monospace" font-size="12" font-weight="bold" fill="#163445"><text x="116" y="52">01  /  LOGEMENT</text><text x="116" y="165">02  /  COMMANDES</text><text x="278" y="281">TP • EEB</text></g></svg>`
function home(){
 const n=Object.keys(state).filter(k=>k.startsWith('task')&&state[k]).length
 return `<div class="hero"><div class="copy"><div class="tag">TP EEB &nbsp; / &nbsp; RNCP 37442</div><h1>Électricien<br>d’équipement<br>du bâtiment</h1><p>Study the nine competencies in English, then practise the exam in French.</p><a class="btn bright" href="#guide">Start revising →</a><a class="btn" href="#quiz">Take the QCM</a></div>${panel}</div>
 <div class="bar"><strong>Workshop progress</strong><progress max="27" value="${n}"></progress>${n} / 27 checks <strong>Last QCM &nbsp; ${state.last||'—'}</strong></div>
 <h2>Practise by exam stage</h2><div class="grid">
 ${card('practice','01 / 15 h','Installation','Three mock exams, each with a home, communal area and commercial space.','Choose a workshop')}
 ${card('oral','02 / 30 + 20 min','Commissioning & jury','Rehearse the supervised checks and your professional interview.','Practise aloud')}
 ${card('quiz','03 / 60 min','Questionnaire','36 French questions with explanations and targeted retries.','Test yourself')}</div>
 <p class="muted">The QCM can fall between installation and commissioning. Total examination time is 16 h 50.</p>`
}
function practical(id){
 if(!workshops[id])return title('15 h each · Original simulations','Practical workshops')+`<p>Work from the French brief. Draw your plan first, then use the checks and open the correction. Suggested split includes one hour for inspection.</p><div class="grid">${workshops.map(([h,d],i)=>card('practice/'+i,'Sujet 0'+(i+1),h,d,'Open brief')).join('')}</div>`+section(5,'Detailed walkthrough • Sujet 01')
 let [h,d,...cases]=workshops[id]
 return `<a href="#practice">← All workshops</a><h1>${h}</h1><p class="note">Simulation sur papier ou sur plateau encadré. Aucune mise sous tension autonome. Respectez les instructions du centre.</p>${clock('work'+id,900)}
 ${cases.map(([brief,tasks,answer],i)=>`<article lang="fr"><small>Espace 0${i+1} · ${[7,3,4][i]} h</small><h3>${['Logement','Parties communes','Tertiaire'][i]}</h3><p>${brief}</p>${tasks.split('|').map((t,j)=>check('task'+id+i+j,t)).join('')}<details><summary>Correction proposée</summary>${answer}</details></article>`).join('')}
 <article><small>Inspection · 1 h</small><p>Vérifiez le repérage, la tenue mécanique, les finitions, la concordance avec le plan et la propreté. Notez les réserves et les contrôles restant à effectuer.</p><a href="#oral">Commissioning rehearsal →</a></article>`
}
function clock(key,minutes){
 state[key]??={left:minutes*60}
 return `<div class="bar" data-clock="${key}" data-minutes="${minutes}"><time></time><button onclick="toggleClock(this)">Start</button><button onclick="toggleClock(this,true)">Reset timer</button></div>`
}
const remaining=t=>t.end?Math.max(0,Math.ceil((t.end-Date.now())/1000)):t.left
function toggleClock(btn,reset){
 let {clock:k,minutes}=btn.parentElement.dataset,t=state[k]
 if(reset)state[k]={left:minutes*60}
 else if(t.end)state[k]={left:remaining(t)}
 else if(t.left)t.end=Date.now()+1000*t.left
 save();tick()
}
function tick(){
 document.querySelectorAll('[data-clock]').forEach(box=>{
 let t=state[box.dataset.clock],s=remaining(t)
 box.querySelector('time').textContent=s?[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':'):'Time up'
 box.querySelector('button').textContent=s&&t.end?'Pause':'Start'
 box.querySelector('button').disabled=!s
 })
}
setInterval(tick,500)
function shuffle(list){
 for(let i=list.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list
}
function startQuiz(retry=false){
 let ids=retry?state.quiz.ids.filter(i=>state.quiz.answers[i]!==2):questions.map((_,i)=>i)
 state.quiz={ids:shuffle(ids),answers:{},order:ids.map(()=>shuffle([2,3,4])),pos:0}
 state.qtime={left:3600};save();render()
}
function move(step){state.quiz.pos+=step;save();render()}
function finish(){
 let q=state.quiz,miss=q.ids.filter(i=>!q.answers[i]).length
 if(miss&&!confirm('Submit with '+miss+' unanswered?'))return
 q.done=true;q.score=q.ids.filter(i=>q.answers[i]===2).length
 state.last=q.score+' / '+q.ids.length;save();render()
}
function quiz(){
 let q=state.quiz
 if(!q)return title('Practice · 60 minutes','Questionnaire')+`<article>36 original questions across nine competencies. One best answer per question. Start the optional timer when ready. It is a reminder only. Your choices are saved until submission.<p><button onclick="startQuiz()">Start QCM →</button></p></article>`
 if(q.done)return title('Practice score',state.last)+`<button onclick="startQuiz()">New full QCM</button>${q.score<q.ids.length?'<button onclick="startQuiz(true)">Retry missed questions</button>':''}<p>Incorrect and unanswered items appear first.</p>`+[...q.ids].sort((a,b)=>Number(q.answers[a]===2)-Number(q.answers[b]===2)).map(i=>{
 let x=questions[i],ok=q.answers[i]===2
 return `<article lang="fr"><small class="${ok?'ok':'bad'}">${topics[x[0]]} · ${ok?'Correct':'À revoir'}</small><h3>${x[1]}</h3>${ok?'':'Votre réponse — '+(x[q.answers[i]]||'Sans réponse')+'<br>'}<b>${x[2]}</b><p>${x[5]}</p></article>`
 }).join('')
 let p=q.pos,i=q.ids[p],x=questions[i]
 return `<div class="narrow">${clock('qtime',60)}<article lang="fr"><small>${p+1} / ${q.ids.length} · ${topics[x[0]]}</small><h2>${x[1]}</h2>${q.order[p].map(k=>`<label><input type="radio" name="choice" ${q.answers[i]===k?'checked':''} onchange="state.quiz.answers[${i}]=${k};save()">${x[k]}</label>`).join('')}<div class="row"><button ${p?'':'disabled'} onclick="move(-1)">Précédent</button>${p===q.ids.length-1?'<button class="bright" onclick="finish()">Corriger</button>':'<button onclick="move(1)">Suivant →</button>'}</div></article></div>`
}
function render(){
 let [route,id]=location.hash.slice(1).split('/')
 let views={home,quiz,practice:()=>practical(id),guide:()=>title('CCP 1 + CCP 2','Study guide')+section(2,'Exam day & registration',true)+section(4,'Nine competency checks',true)+section(3,'Historical question map')+section(7,'12-minute written drill')+section(1,'How to read the evidence'),oral:()=>title('Two individual stages','Commissioning & jury')+clock('service',30)+section(6,'Mise en service · 30 min',true)+clock('interview',20)+section(8,'Entretien final · 20 min',true),sources:()=>title('Evidence & exercises','Source library')+section(9,'National framework and historical ECFs',true)+section(10,'Supplementary exercises',true)}
 if(!Object.hasOwn(views,route))route='home'
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+route?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 app.innerHTML=views[route]();tick();window.scrollTo(0,0)
}
window.onhashchange=render
render()
