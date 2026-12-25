const areas=['Logement','Parties communes','Tertiaire']
const hardware=s=>s.parts.split(';').map(v=>v.split(' '))
function layout(s){
 const items=hardware(s)
 return `<div class="drawing"><svg viewBox="-65 -50 720 1095" role="img" aria-label="Élévation cotée du panneau de travail">
 <defs><pattern id="grid${items[0][0]}" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" stroke="#bfd3da" stroke-width="2" fill="none"/></pattern></defs>
 <rect width="600" height="1000" fill="url(#grid${items[0][0]})" stroke="#142d40" stroke-width="3"/>
 <g text-anchor="middle" fill="#294258" font-size="21">${Array.from({length:7},(_,i)=>`<text x="${100*i}" y="1034">${i*200}</text>`).join('')}
 ${Array.from({length:11},(_,i)=>`<text x="-33" y="${1008-100*i}">${i*200}</text>`).join('')}</g>
 ${items.map(([k,x,y])=>`<g transform="translate(${x/2} ${1000-y/2})"><rect x="-37" y="-19" width="74" height="38" rx="6" fill="#14374b"/><text y="8" text-anchor="middle" font-size="23" font-weight="bold" fill="white">${k}</text><circle cx="0" cy="-19" r="0"/></g>`).join('')}</svg>
 <div><h3>Nomenclature</h3><table><thead><tr><th>Rep.</th><th>Matériel</th><th>X / Y (mm)</th></tr></thead><tbody>${items.map(([k,x,y,...name])=>`<tr><td><b>${k}</b></td><td>${name.join(' ')}</td><td>${x} / ${y}</td></tr>`).join('')}</tbody></table><p>${s.extra}</p></div></div>`
}
function diagram(s){
 return `<div class="scroll"><svg class="paths" viewBox="0 0 900 ${75*s.paths.length}" role="img" aria-label="Schéma fonctionnel, lecture de gauche à droite">
 ${s.paths.map((p,i)=>{const [key,...nodes]=p.split('|')
 return `<g transform="translate(0 ${i*75+36})"><text x="5" y="6" fill="#99320c" font-weight="700">${key}</text>
 ${nodes.map((label,j)=>`<g transform="translate(${150+j*255} 0)">${j?'<path d="M-39 0H-6M-14 -7L-5 0L-14 7" fill="none" stroke="#137366" stroke-width="3"/>':''}<rect x="0" y="-26" width="216" height="52" rx="7" fill="${j===2?'#d9eee8':'#eaf0f4'}"/><text text-anchor="middle" x="108" y="6" fill="#13364a" font-size="${label.length>19?15:17}">${label}</text></g>`).join('')}</g>`
 }).join('')}</svg></div>`
}
function noteBox(k,label){
 return `<div class="written"><b>${label}</b><textarea aria-label="${label}" rows="3" oninput="state['${k}']=this.value;save();this.nextElementSibling.textContent=this.value">${(state[k]||'').replaceAll('&','&amp;').replaceAll('<','&lt;')}</textarea><div class="paper"></div></div>`
}
function station(id,s,i){
 const [brief,tasks,answer]=workshops[id][2+i],key='notes'+id+i
 return `<article lang="fr" class="station" id="area${i}">
 <small>Sujet 0${id+1} · Espace 0${i+1} · Durée indicative ${[7,3,4][i]} h</small><h2>${areas[i]}</h2>
 <div class="candidate"><p><b>Mission.</b> ${brief}</p><p>${s.job}</p><h3>Plan d’implantation · élévation</h3>
 <p class="muted">Panneau fictif de 1 200 × 2 000 mm. Origine en bas à gauche. Cotes aux centres, quadrillage de 100 mm. Les symboles sont hors échelle. Ces cotes servent uniquement à l’exercice.</p>
 ${layout(s)}
 <div class="worksheet"><h3>Travail demandé · E${i+1}</h3>
 ${tasks.split('|').map((t,j)=>check('task'+id+i+j,t)).join('')}
 ${noteBox(key+'a','Départs, cheminements, matériel et points à clarifier')}
 <p><b>Schéma à compléter</b> · Relier chaque fonction à sa commande et à son récepteur. Dessiner les liaisons sur papier ou saisir les repères.</p>
 ${noteBox(key+'b',s.paths.map(p=>p.split('|')[0]).join(' · '))}
 ${noteBox(key+'c','Contrôles prévus, résultat attendu, constat réel ou simulé, décision et réserves')}
 </div></div>
 <details class="solution"><summary>Corrigé E${i+1} · schéma et essais</summary>
 <h3>Schéma fonctionnel</h3><p class="muted">→ relation fonctionnelle ou ordre, ∥ contacts en parallèle. Les lignes ne représentent pas les conducteurs. Neutres, PE et protections ne sont pas détaillés. Utiliser les notices et le dossier du centre pour le câblage.</p>
 ${diagram(s)}${i===0?developed(id):""}<p>${s.work}</p><h3>Table des résultats attendus</h3>
 <table><thead><tr><th>Cas étudié</th><th>Réponse attendue</th></tr></thead><tbody>${s.tests.map(t=>'<tr><td>'+t.split('|').join('</td><td>')+'</td></tr>').join('')}</tbody></table>
 <h3>À expliquer au jury</h3><p>${answer}</p></details></article>`
}
function printPack(solved){
 document.body.classList.toggle('answers',solved)
 document.querySelectorAll('.solution').forEach(el=>{el.dataset.wasOpen=String(el.open);el.open=solved})
 document.querySelectorAll('.written textarea').forEach(t=>t.nextElementSibling.textContent=t.value)
 window.print()
}
window.addEventListener('afterprint',()=>{
 document.body.classList.remove('answers')
 document.querySelectorAll('.solution[data-was-open]').forEach(el=>{el.open=el.dataset.wasOpen==='true';delete el.dataset.wasOpen})
})
function dossier(id){
 return `<div lang="fr"><a class="noprint" href="#practice">← Tous les sujets</a>
 <div class="tag">TP EEB · EXAMEN BLANC 0${id+1} · Simulation indépendante</div>
 <h1>${workshops[id][0]}</h1>
 <div class="noprint"><button onclick="printPack(false)">Imprimer le sujet</button><button onclick="printPack(true)">Imprimer les corrigés</button>
 <p class="muted">Notes et cases enregistrées sur ce navigateur. Les corrigés restent fermés jusqu’à votre demande. Imprimez sur ordinateur ou choisissez « Enregistrer au format PDF ».</p>
 ${clock('work'+id,900)}
 ${areas.map((a,i)=>`<button onclick="document.getElementById('area${i}').scrollIntoView()">0${i+1} · ${a} ↓</button>`).join('')}</div>
 <div class="candidate"><h2>Consignes candidat</h2>
 <p>Partie 1 · 15 h sous surveillance sur les trois espaces. Le jury examine la production sans le candidat. Partie 2 · 30 min de mise en service de l’espace 1 en présence du jury et du surveillant sécurité électrique. Le QCM peut intervenir entre les deux parties.</p>
 <p class="note">En autonomie, travail sur papier uniquement. Sur plateau, suivre les procédures de sécurité, les autorisations et les consignes du formateur. Aucun essai sous tension en autonomie. Signaler toute situation dangereuse ou information manquante.</p>
 <ol><li>Lire les trois missions. Distinguer les attentes existantes des éléments à poser. Prévoir le matériel et les cheminements. Réserver la dernière heure pour la réception.</li>
 <li>E1 sur plaque de plâtre en encastré, tableau et simulation tarifaire fournis. E2 et E3 en apparent, arrivées en attente dans les boîtes des tableaux collectifs. Les armoires communes restent hors du périmètre.</li>
 <li>Pour chaque espace, produire un tracé, un schéma repéré et une fiche de contrôle. Préciser la fonction de chaque protection et vérifier les références avec le formateur. Aucun résultat de mesure ne doit être inventé.</li></ol>
 <p class="muted">Le format et les supports suivent le <a href="https://www.francecompetences.fr/wp-json/api/v1/activity/export/23941/572421#page=54">référentiel, p. 54–55, 62 et 74–82</a>. Missions, dimensions, pannes et découpage horaire sont proposés pour l’entraînement. <a href="https://www.inrs.fr/risques/electriques/prevention-risque-electrique.html">Prévention INRS</a>.</p></div>
 ${dossiers[id].map((s,i)=>station(id,s,i)).join('')}
 <article class="candidate"><h2>Réception · 1 h réservée dans les 15 h</h2>
 ${['Concordance des repères et des plans, pose et fixations.','Finitions, supports, capots, propreté et tri.','Fiche des autocontrôles avec appareil, référence, résultat et décision.','Écarts et réserves transmis au responsable.'].map((t,j)=>check('final'+id+j,t)).join('')}
 <h3>Partie 2 · 30 min chronométrées séparément</h3><p>Présenter le périmètre et les contrôles de l’espace 1. Justifier chaque décision avant les essais autorisés. Démontrer les fonctions demandées, expliquer l’utilisation au client puis signaler les réserves. Si la sécurité n’est pas établie, arrêter et en informer le jury.</p>
 <a href="#oral">Ouvrir les chronomètres et la préparation orale →</a></article></div>`
}
// Simplified developed circuits. Supply and return labelled per circuit.
// These illustrate contact states, not product-specific terminal numbers.
function developed(id){
 const drawing=[
 `<path d="M75 64H175M175 64V184M175 124H230M175 64H230M175 184H230
 M295 64H365V184H295M295 124H365M365 124H490M590 124H820
 M75 274H230M295 274H506M574 274H820"/>
 <path stroke="#b53f18" d="M230 64l60 -23M230 124l60 -23M230 184l60 -23M230 274l60 -23"/>
 <rect x="490" y="98" width="100" height="52"/><circle cx="540" cy="274" r="34"/><path d="M516 250l48 48M516 298l48 -48"/>
 <g fill="#17394d" stroke="none"><circle cx="175" cy="124" r="6"/><circle cx="365" cy="124" r="6"/></g>
 <g class="letters"><text x="34" y="70">L</text><text x="832" y="130">N</text><text x="34" y="280">L</text><text x="832" y="280">N</text>
 <text x="236" y="30">BP1</text><text x="236" y="92">BP2</text><text x="236" y="152">BP3</text>
 <text x="500" y="131">Bobine T</text><text x="215" y="235">Contact T</text><text x="600" y="255">L1</text></g>`,
 `<path d="M75 168H180M250 104H480M250 232H480M550 168H646M714 168H820"/>
 <path stroke="#b53f18" d="M180 168L250 104M550 168L480 104"/>
 <circle cx="680" cy="168" r="34"/><path d="M656 144l48 48M656 192l48 -48"/>
 <g fill="#17394d"><circle cx="250" cy="232" r="5"/><circle cx="480" cy="232" r="5"/><circle cx="180" cy="168" r="5"/><circle cx="550" cy="168" r="5"/></g>
 <g class="letters"><text x="34" y="174">L</text><text x="832" y="174">N</text><text x="160" y="212">V1</text><text x="536" y="212">V2</text><text x="667" y="110">L1</text><text x="298" y="87">Navette 1</text><text x="298" y="268">Navette 2</text><text x="552" y="146">Retour</text></g>`,
 `<path d="M95 70H245M315 70H490M590 70H800M95 198H245M315 198H500V217M95 281H245M315 281H500V262"/>
 <rect x="490" y="45" width="100" height="50"/><rect x="445" y="217" width="110" height="45"/>
 <path stroke="#b53f18" d="M245 70l62 -25M245 198l62 -25M245 281l62 -25"/>
 <path stroke-dasharray="6 6" d="M277 187V268"/>
 <g class="letters"><text x="12" y="76">L cmd</text><text x="807" y="76">N cmd</text><text x="10" y="204">L puiss.</text><text x="10" y="287">N puiss.</text>
 <text x="195" y="32">Contact HC</text><text x="499" y="77">Bobine K</text><text x="202" y="148">Pôles de K</text><text x="480" y="247">CE</text><text x="580" y="240">Voyant de simulation</text></g>`
 ][id]
 return `<h3>Schéma développé · ${['Télérupteur','Va-et-vient','Contacteur en mode automatique'][id]}</h3>
 <div class="scroll"><svg class="paths" viewBox="0 0 900 325" role="img" aria-label="Circuit simplifié de commande"><g fill="none" stroke="#17394d" stroke-width="3">${drawing}</g></svg></div>
 <p>${['Le même départ protégé est représenté deux fois. Chaque BP ferme momentanément le chemin vers la bobine T. Le contact T est représenté ouvert, sur un seul pôle pour la lecture.','Les deux communs sélectionnent ici la navette 1. L1 est allumé. Changer une seule position ouvre le trajet.','Les deux circuits sont représentés en aval de leurs protections respectives. En automatique, le contact HC ouvert laisse K au repos. Les pointillés indiquent une liaison mécanique, sans connexion électrique.'][id]}</p><p class="muted">Principe simplifié, hypothèse de commande phase/neutre. PE, protections amont et autres pôles éventuels non représentés. Ce dessin ne constitue pas un plan de raccordement.</p>`
}
