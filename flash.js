// Adapted revision prompts, ordered by the original course checkpoints.
// User tracking is separate from scores, station notes and timers.
const deckIds=Object.keys(decks)
const totalCards=deckIds.reduce((n,k)=>n+decks[k].data.length,0)
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const memorized=(k,i)=>!!state['f:'+k+':'+i]
const countLearned=k=>decks[k].data.reduce((n,_,i)=>n+Number(memorized(k,i)),0)
let order=[],showAll=false
const visuals={
 'jalon-50:8': ['Carte schématique',`<path d="M23 18L246 10L389 39L461 156L346 174L43 134Z" fill="#dbe9df"/><path d="M18 45L451 122M190 13L258 162M45 124L382 40" stroke="white" stroke-width="13"/><circle cx="221" cy="82" r="13" fill="#ef5620"/><text x="243" y="73">Parcelle</text><text x="52" y="89">Bourg</text><text x="315" y="157">1 km</text><path d="M362 152h60" stroke="currentColor"/>`],
 'jalon-50:11':['Comparer les courbes A et B',`<path d="M32 10V157M32 96H464" stroke="currentColor"/><text x="9" y="20">U</text><text x="456" y="118">t</text><path d="M32 41H420" stroke="#146b65" stroke-width="4"/><text x="429" y="46">A</text><path d="M32 96 q24 -74 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0" fill="none" stroke="#d14419" stroke-width="4"/><text x="425" y="85">B</text>`],
 'quiz-evaluation:30':['Chambre, deux accès et un point lumineux',`<path d="M60 140V18H415V140H370M310 140H160M100 140H60" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="238" cy="75" r="17" fill="none" stroke="currentColor"/><path d="M226 63L250 87M250 63L226 87" stroke="currentColor"/><text x="91" y="166">Entrée</text><text x="300" y="166">Dressing</text><text x="162" y="125">?</text><text x="296" y="125">?</text>`],
 'quiz-evaluation:43':['Identifier le composant',`<path d="M92 28H210q-50 16 0 32q-50 16 0 32q-50 16 0 32q-50 16 0 32H92 M390 28H270q50 16 0 32q50 16 0 32q50 16 0 32q50 16 0 32H390 M233 18V164M247 18V164" stroke="currentColor" stroke-width="4" fill="none"/>`],
 'jalon-80:7':['Repérer la protection souple',`<path d="M75 41L308 18L400 128L165 158Z" fill="#b9dbe1" stroke="#317388"/><path d="M94 61L321 38M113 84L340 61M130 105L361 83M147 130L380 105M120 37L209 151M165 33L258 144M210 29L301 139M255 23L350 133" fill="none" stroke="#6397a4"/><path d="M75 41Q54 22 76 16L307 1Q336 8 308 18Z" fill="#7cacbb"/>`],
 'jalon-80:19':['Identifier le couplage des enroulements',`<path d="M240 24L116 152H364Z" stroke="currentColor" stroke-width="4" fill="none"/>${[[178,88,-46],[302,88,46],[240,152,0]].map(([x,y,a])=>`<rect transform="translate(${x} ${y}) rotate(${a})" x="-35" y="-10" width="70" height="20" stroke="#17465a" fill="#badfd8" stroke-width="2"/>`).join('')}<text x="230" y="17">L1</text><text x="83" y="159">L2</text><text x="375" y="159">L3</text>`]
}
function flashPage(k){
 const selected=deckIds.includes(k)?[k]:deckIds
 showAll=false
 order=selected.flatMap(s=>decks[s].data.map((_,i)=>[s,i]))
 const done=selected.reduce((sum,key)=>sum+countLearned(key),0)
 if(!k)return title('7 séries · '+totalCards+' fiches','Flashcards')+`
 <p>French recall practice adapted from the earlier guide. The same concept can appear at several checkpoints. Each card is tracked separately from your timed QCM.</p>
 <div class="bar"><strong>${done} / ${totalCards} mémorisées</strong><progress value="${done}" max="${totalCards}"></progress><a href="#cards/all">Search all cards →</a></div>
 <div class="grid">${deckIds.map((slug,i)=>card('cards/'+slug,'Série 0'+(i+1),decks[slug].title,countLearned(slug)+' / '+decks[slug].data.length+' mémorisées','Réviser')).join('')}</div>
 <h2>Safety references</h2><p>Use your current training procedures and equipment manuals for practical work. Review <a href="https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6313.pdf">INRS • habilitation</a>, <a href="https://www.inrs.fr/risques/electriques/prevention-risque-electrique.html">INRS • prévention</a> and <a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000022765093">Code du travail • domaines de tension</a>.</p>`
 return `<div lang="fr"><a href="#cards">← Les sept séries</a>${title('Révision libre',selected.length===1?decks[k].title:'Toutes les fiches')}
 <div class="bar"><strong id="scoreF"></strong><progress id="progressF" max="${order.length}"></progress></div>
 <input id="findF" type="search" aria-label="Recherche dans les fiches" placeholder="Chercher une question ou une réponse…" oninput="refreshCards()">
 <div class="row"><label><input id="reviewF" type="checkbox" onchange="refreshCards()"> À revoir uniquement</label>
 <div><button onclick="shuffle(order);refreshCards()">Mélanger</button><button id="openF" onclick="showAll=!showAll;refreshCards()">Tout afficher</button></div></div>
 <p id="matchF" aria-live="polite"></p><div id="listF"></div>
 <button onclick="clearDeck()">Réinitialiser la mémorisation de cette sélection</button></div>`
}
function updateF(){
 const n=order.filter(([s,i])=>memorized(s,i)).length
 document.getElementById('scoreF').textContent=n+' / '+order.length+' mémorisées'
 document.getElementById('progressF').value=n
}
function refreshCards(){
 const term=normalize(document.getElementById('findF').value.trim())
 const pending=document.getElementById('reviewF').checked
 const visible=order.filter(([s,i])=>(!pending||!memorized(s,i))&&normalize(decks[s].data[i].join(' ')).includes(term))
 document.getElementById('openF').textContent=showAll?'Tout masquer':'Tout afficher'
 document.getElementById('matchF').textContent=visible.length?visible.length+' fiche(s) affichée(s)':'Aucune fiche pour cette sélection.'
 document.getElementById('listF').innerHTML=visible.map(([s,i])=>{
 const [q,a]=decks[s].data[i], fig=visuals[s+':'+i],yes=memorized(s,i)
 return `<article><small>${decks[s].title} · ${i+1}</small><h3>${q}</h3>
 ${fig?`<svg class="flashFig" role="img" aria-label="${fig[0]}" viewBox="0 0 480 180">${fig[1]}</svg>`:''}
 <details ${showAll?'open':''}><summary>Réponse</summary><p>${a}</p></details>
 <button aria-pressed="${yes}" onclick="markF(this,'${s}',${i})">${yes?'✓ Mémorisée':'Marquer mémorisée'}</button></article>`
 }).join('')
 updateF()
}
function markF(btn,s,i){
 const yes=!memorized(s,i)
 state['f:'+s+':'+i]=yes; save()
 if(document.getElementById('reviewF').checked)return refreshCards()
 btn.setAttribute('aria-pressed',String(yes));btn.textContent=yes?'✓ Mémorisée':'Marquer mémorisée';updateF()
}
function clearDeck(){
 if(!confirm('Effacer la mémorisation des '+order.length+' fiches de cette série, même celles masquées ?'))return
 order.forEach(([s,i])=>delete state['f:'+s+':'+i]); save();showAll=false;refreshCards()
}
