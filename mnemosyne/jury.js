const cThemes=['Présentation','Motivations','Missions','Déontologie','Accueil','Équipe'],cIcons=['mic','heart','landmark','shield-check','messages-square','users']
const cLinks=[
 ['Fiche du concours','https://www.economie.gouv.fr/rejoignez-nous/agent-administratif-principal-des-finances-publiques-de-2eme-classe-externe-dgfip'],
 ['Réforme de mars 2026','https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053723391'],
 ['Guide ENFiP · présentation, p. 6','https://rejoindrelesfinancespubliques.economie.gouv.fr/files/files/rejoindre/concours_c_guide_preparation_concours_externe_commun.pdf#page=6'],
 ['Missions de la DGFiP','https://www.economie.gouv.fr/dgfip/comprendre-la-dgfip/nos-missions'],
 ['Obligations · L121-1 à 11','https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000044416551/LEGISCTA000044420673/'],
 ['Contribution commune · art. 13','https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006527439/'],
 ['Remise gracieuse','https://www.impots.gouv.fr/particulier/questions/comment-faire-une-demande-de-remise-gracieuse'],
 ['Recueil de préparation','https://devenez-fonctionnaire.fr/media/com_easysocial/files/conversations/7754/agentDGFIPOral.pdf'],
 ['Rapport 2025 · ancien format','https://www.economie.gouv.fr/files/files/directions_services/rejoignez-nous/DGFiP/recrutement-par-concours/categorie-C_brevet/Concours_Commun_C/2026_05_ccc_rapport_jury_2025_administratif.pdf']]
const cLink=i=>link(cLinks[i][1],cLinks[i][0])
const cTabs=[['Accueil','house','home()'],['Parcours','notebook-pen','pitch()'],['Jury','mic','setup()'],['Cas','messages-square','themes()'],['Bilans','book-marked','scores()']]
let route=today()<='2027-01-07'?'C':'B',live=false,stream,recorder,clips={},session,sessionIndex,changing=false
const bankIds=juryBank.map((_,i)=>i),byTheme=n=>bankIds.filter(i=>+juryBank[i][0]===n)
const cData=JSON.parse(localStorage.mnemosyneJury||'null')||{draft:null,pitch:['','',''],history:[],favorites:[],voice:true,hidden:true,follow:true}
function storeC(){try{localStorage.mnemosyneJury=JSON.stringify(cData)}catch{alert('Stockage local indisponible. Garde une copie de tes notes avant de fermer.')}}
const clockC=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')
function switchRoute(v){route=v;home()}
function navC(n){
 $('nav').innerHTML=(route==='C'?cTabs:tabs).map(([t,i,f],k)=>btn(t,f,k===n?'active':'',i)).join('')
 $('footer').textContent=route==='C'?'Agent administratif · Catégorie C · 7 janvier 2027':'Contrôleur · Catégorie B · 11 janvier 2027 · Option SES'
 return `<div class="tracks" aria-label="Choisir le concours">${['C','B'].map((x,i)=>`<button aria-pressed="${route===x}" onclick="switchRoute('${x}')">${icon(i?'pen-line':'mic')}${i?'Écrit B · 11 janv.':'Oral C · 7 janv.'}</button>`).join('')}</div>`
}
function home(){
 if(route==='B')return homeB()
 const t=greeting()[0],last=cData.history[0]
 page(`<div class="hero heroC">${label('Agent des Finances publiques · 7 janvier','mic')}<h1>${t}</h1><p>${cData.draft?'Ta séance est toujours là. Tu peux reprendre le fil.':last?'On reprend un passage ou on essaie un autre sujet ?':'On peut commencer par quelques mots sur toi, tout simplement.'}</p><div class="row">${btn(cData.draft?'Reprendre':'Face au jury',cData.draft?'resumeC()':'setup()','primary','play')}${btn('Ma présentation','pitch()','bare','feather')}</div></div>
 <div class="dash"><section><h2>À voix haute</h2><div class="grid">
 ${tile('messages-square','Mises en situation','Accueil, collègues, imprévus','themes(4)',2)}
 ${tile('heart','Mes motivations','Trouver les mots justes','themes(1)',0)}
 ${tile('landmark','Connaître la DGFiP','Missions et service public','themes(2)',1)}
 ${tile('shield-check','Déontologie','Les bons réflexes','themes(3)',4)}
 ${tile('users','Travail en équipe','S’entraider et décider','themes(5)',3)}
 ${tile('bookmark','À retravailler','Mes questions mises de côté','themes(6)',5)}</div></section>
 <section><h2>Mon prochain pas</h2><div class="panel">${last?`<h3>${esc(last.focus||'Revenir sur mon dernier oral')}</h3>${btn('Relire mon bilan','reviewC(0)','mini','book-open')}`:`<h3>Deux minutes pour te présenter</h3><p>Une expérience, ce que tu as appris et ce que tu veux apporter à l’équipe.</p>${btn('Préparer mon fil conducteur','pitch()','mini','arrow-right')}`}<div class="space">${tile('headphones','Essai libre','Une question, sans chrono','launchC("libre")',1)}</div></div></section></div>
 <details class="space"><summary>Le 7 janvier · Repères et sources</summary><p>Branche administrative du concours commun C, session 2026. Épreuve le 7 janvier 2027. Entretien de 20 minutes, coefficient 3, dont 2 minutes maximum de présentation puis un échange avec mises en situation. Les anciens guides servent pour les conseils de préparation. Le coefficient a changé en 2026.</p><p>Questions reformulées à partir des thèmes du recueil et de l’ENFiP. Relances et pistes de travail pédagogiques, sans barème officiel. Voix locale Piper, SIWIS.</p>${cLinks.map((_,i)=>cLink(i)).join('')}</details>`)
}
function pitch(){
 page(`<h1>Ma présentation</h1><p>Garde quelques mots qui te ressemblent. Le jour venu, raconte ton parcours sans le réciter.</p>
 <div class="panel">${['D’où je viens · ma situation et mon projet','Une expérience · ce que j’ai fait, le résultat et ce que j’ai appris','Pourquoi ce métier · le lien avec une mission de la DGFiP'].map((l,i)=>`<label><b>${l}</b><textarea maxlength="1800" oninput="cData.pitch[${i}]=this.value;storeC();pitchCount()">${esc(cData.pitch[i])}</textarea></label>`).join('')}<small id="words"></small>
 <div class="row space">${btn('Répéter sans limite','launchC("pitch")','primary','play')}${btn('Essayer en 2 min','launchC("deux")','','timer')}</div><p>Ton brouillon est enregistré sur cet appareil. En répétition libre, tu peux le consulter à tout moment.</p>${cLink(2)}</div>`,1,true);pitchCount()
}
function pitchCount(){$('#words').textContent=(cData.pitch.join(' ').match(/\S+/g)||[]).length+' mots · Seule une répétition à voix haute permet de vérifier la durée.'}
function checkC(k,t){return `<label class="opt"><input type="checkbox" ${cData[k]?'checked':''} onchange="cData['${k}']=this.checked;storeC()">${t}</label>`}
function setup(){
 page(`<h1>Face au jury</h1>${cData.draft?`<div class="panel"><h3>Un entretien est en cours</h3>${btn('Reprendre','resumeC()','primary')} ${btn('Terminer et garder le bilan','closeDraft()')}</div>`:''}
 <div class="panel space">${label('Concours commun C · Coefficient 3','landmark')}<h2 class="space">Un oral blanc complet</h2><p>Présente-toi en deux minutes maximum. Ensuite, réponds à voix haute et touche « J’ai répondu » pour donner la parole au jury. Les relances alternent avec les nouveaux sujets.</p><p>La simulation dure 20 minutes, même si tu quittes cet écran. Tu peux la terminer plus tôt. Les conseils seront disponibles après l’entretien.</p>
 ${checkC('voice','Écouter les questions') }${checkC('hidden','Masquer le temps pendant la simulation')}${checkC('follow','Inclure des relances en entraînement libre')}
 <p><small>Micro facultatif. Pour t’enregistrer, active-le pendant l’entretien. Les prises restent en mémoire sur cet appareil jusqu’au rechargement ou à leur suppression. Aucune transcription automatique.</small></p>
 <div class="row">${btn('Lancer les 20 minutes','launchC("blanc")','primary','mic')}${btn('Mode libre','launchC("libre")','','play')}</div></div>
 <div class="row space">${btn('Précharger les voix hors ligne','cacheVoices(this)','mini','download')}<small id="loadedC" aria-live="polite"></small></div>
 <div class="grid space">${tile('timer','Ma présentation','Répétition de 2 minutes','launchC("deux")',0)}${tile('messages-square','Cas pratiques','Une situation et sa relance','launchC("cas")',1)}</div><p>${cLink(0)} ${cLink(1)}</p>`,2,true)
}
function favorite(i){let a=cData.favorites;cData.favorites=a.includes(i)?a.filter(x=>x!==i):[...a,i];storeC();suggestC()}
function themes(n=4){
 let ids=n===6?cData.favorites:byTheme(n)
 page(`<h1>Questions du jury</h1><div class="row">${[1,2,3,4,5,6].map(i=>btn(cThemes[i]||'À revoir',`themes(${i})`,i===n?'selected mini':'mini')).join('')}</div><div class="space stack">${ids.length?btn('Tirer une question',`launchC('libre',${shuffle(ids)[0]})`,'primary','shuffle'):'Tu peux garder une question ici depuis le bilan ou avec le marque-page.'}
 ${ids.map(i=>`<div class="panel"><div class="spread">${label(cThemes[juryBank[i][0]],cIcons[juryBank[i][0]])}${btn(cData.favorites.includes(i)?'Retirer':'À revoir',`favorite(${i});themes(${n})`,'mini','bookmark')}</div><h3 class="space">${juryBank[i][2]}</h3>${btn('Répondre',`launchC('libre',${i})`,'mini','mic')}${tips(i)}</div>`).join('')}</div>`,3,true)
}
function tips(i){
 let r=juryBank[i]
 return `<details class="space"><summary>Comment aborder la question ?</summary><p>${r[4]}</p><b>Piège à éviter</b><p>${r[7]}</p><small>Question adaptée et relance pédagogique. Repères de préparation, sans corrigé officiel.</small><div class="row">${+r[1]?link(cLinks[7][1]+'#page='+r[1],'Recueil · p. '+r[1]):cLink(2)}${cLink([2,2,3,4,4,4][r[0]])}${i===13?cLink(5):i===25?cLink(6):''}</div></details>`
}
const cModes={blanc:'Oral blanc',pitch:'Présentation libre',deux:'Présentation chronométrée',libre:'Question libre',cas:'Cas pratique',retry:'Deuxième essai'}
function launchC(mode,id){
 if(cData.draft)return setup()
 let order=[],recent=new Set(cData.history.slice(0,3).flatMap(h=>h.items.map(v=>v.i)))
 let pool=n=>shuffle(byTheme(n)).sort((a,b)=>recent.has(a)-recent.has(b))
 if(mode==='retry')order=id;else if(mode==='blanc'){
 let decks=[1,2,4,3,5].map(pool);order=[0]
 while(decks.some(d=>d.length))for(let d of decks)if(d.length)order.push(d.shift())
 }else order=[id??(['pitch','deux'].includes(mode)?0:pool(shuffle(mode==='cas'?[3,4,5]:[1,2,3,4,5])[0])[0])]
 let t=Date.now()
 session=cData.draft={t,mode,order,items:[],until:mode==='blanc'?t+1200000:mode==='deux'?t+120000:0}
 newTurn(0,false)
}
function newTurn(k,follow){
 let i=session.order[k]
 if(i===undefined)return finishC()
 session.items.push({k,i,follow,at:Date.now(),notes:'',rating:[]})
 storeC();showTurn()
}
function resumeC(){if(!cData.draft)return setup();session=cData.draft;showTurn()}
function closeDraft(){session=cData.draft;finishC()}
function currentC(){return session.items.at(-1)}
function showTurn(){
 let v=currentC(),r=juryBank[v.i],real=session.mode==='blanc',canFollow=!v.follow&&(v.i!==0||session.mode==='libre')&&(real||cData.follow)
 page(`<div class="spread"><b>${cModes[session.mode]}</b><span id="ct"></span></div>
 <div class="panel stageC space"><div class="row">${label(v.follow?'Jury · Relance':cThemes[r[0]],v.follow?'messages-square':cIcons[r[0]])}</div>
 <button class="waveC" aria-label="Relire la question" onclick="playC()">${Array.from({length:27},(_,i)=>`<i style="height:${10+Math.abs(Math.sin(i*1.83))*Math.sin(i/26*Math.PI)*56}px;animation-delay:-${i*.115}s"></i>`).join('')}</button>
 <h2 tabindex="-1">${r[v.follow?3:2]}</h2><div class="row">${btn('Réécouter','playC()','mini','volume-2')}${btn('M’enregistrer','captureC()','mini recC','mic')}</div><small id="statusC" aria-live="polite"></small><div id="listenC"></div>
 <div class="row space">${btn(canFollow||real||v.k+1<session.order.length?'J’ai répondu':'Voir mon bilan','advanceC()','primary','arrow-right')}${real&&v.i?btn('Passer','advanceC(true)','mini'):''}</div></div>
 ${real?'':v.i===0?`<details class="space"><summary>Mon fil conducteur</summary><p class="answer">${esc(cData.pitch.filter(Boolean).join('\n\n')||'Ton brouillon se prépare dans Parcours.')}</p></details>`:tips(v.i)}
 <details class="space"><summary>Prendre une note</summary><textarea maxlength="1200" oninput="currentC().notes=this.value;storeC()">${esc(v.notes)}</textarea></details>
 <div class="spread space">${btn('Terminer ici','finishC()','mini','square')}${btn('Quitter et reprendre','home()','mini','log-out')}</div>`,2,true)
 live=true;changing=false;showClip(v);if(session.until){time=setInterval(tickC,300);if(tickC())return}
 if(cData.voice)playC()
}
function tickC(){
 if(!live||changing)return
 let now=Date.now(),v=currentC()
 if(now>=session.until){finishC(true);return true}
 if(!v.i&&now>=session.t+120000){advanceC();return true}
 let seconds=Math.ceil(((v.i?session.until:session.t+120000)-now)/1000)
 $('#ct').innerHTML=btn(cData.hidden?'Afficher le temps':clockC(seconds),'cData.hidden=!cData.hidden;storeC();tickC()','mini','clock')
}
function playC(){
 if(recorder?.state==='recording')return
 let v=currentC(),r=juryBank[v.i],wave=$('.waveC')
 audio.pause();audio.src='voix/'+r[v.follow?9:8]+'.mp3'
 audio.onplaying=()=>wave.classList.add('speaking')
 audio.onended=audio.onpause=()=>wave.classList.remove('speaking')
 audio.play().catch(()=>{if(v===currentC()&&live)$('#statusC').textContent='Touche Réécouter pour lancer la voix. La première écoute nécessite une connexion.'})
}
function stopC(){
 if(recorder?.state==='recording')recorder.stop()
 stream?.getTracks().forEach(t=>t.stop());stream=null
}
function leaveC(){live=false;stopC();audio.onplaying=audio.onpause=audio.onended=null}
function clipKey(v){return session.t+'-'+v.at}
function showClip(v){
 let u=clips[clipKey(v)]
 if(u&&$('#listenC'))$('#listenC').innerHTML=`<audio controls src="${u}"></audio>`
}
async function captureC(){
 if(recorder?.state==='recording'){stopC();return}
 let v=currentC(),k=clipKey(v),el=$('#statusC'),button=$('.recC')
 audio.pause();button.disabled=true
 try{
 let s=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!button.isConnected||!live||v!==currentC()){s.getTracks().forEach(t=>t.stop());return}
 stream=s;let m=recorder=new MediaRecorder(stream),chunks=[]
 m.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 m.onstop=()=>{
 s.getTracks().forEach(t=>t.stop())
 if(chunks.length&&(cData.draft?.items.includes(v)||cData.history.some(h=>h.items.includes(v)))){if(clips[k])URL.revokeObjectURL(clips[k]);clips[k]=URL.createObjectURL(new Blob(chunks,{type:m.mimeType}))}
 if(button.isConnected){button.textContent='Réenregistrer';el.textContent='Prise locale · disponible jusqu’au rechargement';showClip(v)}
 else if($('#reviewC')&&session.items.includes(v))reviewC(sessionIndex)
 }
 m.start();button.textContent='Arrêter le micro';el.textContent='Enregistrement en cours sur cet appareil.'
 }catch{stopC();el.textContent='Micro indisponible. Tu peux continuer à voix haute sans enregistrement.'}
 finally{button.disabled=false}
}
function endTurn(){let v=currentC();v.duration=Math.max(0,Math.round((Date.now()-v.at)/1000));stopC()}
function advanceC(skip=false){
 if(changing||!live)return
 changing=true;let v=currentC();endTurn();v.skip=skip
 if(session.until&&Date.now()>=session.until)return finishC(true)
 if(!skip&&!v.follow&&(v.i||session.mode==='libre')&&(session.mode==='blanc'||cData.follow))newTurn(v.k,true)
 else newTurn(v.k+1,false)
}
function finishC(expired=false){
 if(!cData.draft)return
 changing=true;endTurn();session.end=Date.now();session.expired=expired
 cData.history.unshift(session);cData.draft=null
 for(let h of cData.history.splice(20))dropClips(h)
 storeC();reviewC(0)
}
function retriesC(){
 return [...new Set(session.items.filter(v=>v.skip||cData.favorites.includes(v.i)||v.rated&&v.rating.filter(Boolean).length<3).map(v=>v.i))]
}
function suggestC(){
 let a=retriesC()
 if(!$('#again'))return
 $('#again').innerHTML=a.length?'<p>Reprends les passages mis de côté, passés ou partiellement cochés.</p>'+btn('Rejouer les passages ciblés', "launchC('retry',retriesC())",'mini','rotate-ccw'):'<p>Marque une question « À revoir » ou coche les points présents dans ta réponse pour préparer une nouvelle série.</p>'
}
function dropClips(h){for(let k in clips)if(k.startsWith(h.t+'-')){URL.revokeObjectURL(clips[k]);delete clips[k]}}
function scores(){
 page(`<h1>Mes bilans</h1><p>Relis tes notes et choisis ce que tu veux essayer autrement. Les vingt dernières séances restent sur cet appareil.</p>
 <div class="stack">${cData.draft?tile('mic','Entretien en cours','Reprendre','resumeC()'):''}${cData.history.map((h,k)=>tile('book-marked',cModes[h.mode],new Date(h.t).toLocaleString('fr-FR')+' · '+(h.focus||'Relire ma séance'),'reviewC('+k+')',1)).join('')||tile('messages-square','Faire un essai','Une question sans chrono','launchC("libre")',1)}</div>`,4,true)
}
function reviewC(k){
 sessionIndex=k;session=cData.history[k];let h=session
 page(back('scores()','Mes bilans')+`<div id="reviewC"><h1>Ton retour</h1><p>${cModes[h.mode]} · ${new Date(h.t).toLocaleDateString('fr')} ${h.expired?'· Temps écoulé':''}</p>
 <div class="panel"><h3>Pour la prochaine fois</h3><p>${h.items[0].i===0?('Présentation, question et réflexion comprises · '+clockC(Math.min(h.until?120:Infinity,h.items[0].duration))+'. '):''}Les cases servent à ton autoévaluation. Les durées incluent l’écoute et les pauses.</p>
 <div id="again"></div><label>Mon objectif personnel<input maxlength="150" value="${esc(h.focus)}" oninput="session.focus=this.value;storeC()" placeholder="Un point que je veux améliorer"></label>
 ${btn('Nouvelle séance','setup()','primary','mic')}</div></div>
 ${h.items.map((v,j)=>{let r=juryBank[v.i],url=clips[clipKey(v)]
 return `<div class="panel space">${label((v.follow?'Relance':cThemes[r[0]])+' · '+(v.skip?'Passée':clockC(v.duration)),cIcons[r[0]])}<h3 class="space">${r[v.follow?3:2]}</h3>${url?`<audio controls src="${url}"></audio>`:''}
 ${v.notes?`<p class="answer">${esc(v.notes)}</p>`:''}
 ${[r[5],r[6],v.follow?'J’ai répondu à la précision demandée':'J’ai formulé une réponse claire'].map((t,i)=>`<label class="opt"><input type="checkbox" ${v.rating[i]?'checked':''} onchange="session.items[${j}].rated=true;session.items[${j}].rating[${i}]=this.checked;storeC();suggestC()">${t}</label>`).join('')}
 ${tips(v.i)}<div class="row space">${btn('Réessayer',`launchC('${v.i?'libre':'pitch'}',${v.i})`,'mini','rotate-ccw')}${btn(cData.favorites.includes(v.i)?'Retirer':'À revoir',`favorite(${v.i});this.textContent=cData.favorites.includes(${v.i})?'Retirer':'À revoir'`,'mini','bookmark')}</div></div>`}).join('')}
 <div class="row space">${btn('Effacer les prises','dropClips(session);reviewC(sessionIndex)','mini')}${btn('Supprimer ce bilan',"if(confirm('Supprimer ce bilan et ses prises ?')){dropClips(session);cData.history.splice(sessionIndex,1);storeC();scores()}",'mini','trash-2')}</div>`,4,true);suggestC()
}
window.addEventListener('pagehide',stopC)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopC();else if(live&&session.until)tickC()})

async function cacheVoices(b){
 b.disabled=true
 let info=$('#loadedC')
 try{
  if(!navigator.serviceWorker?.controller)throw Error()
  let registration=await navigator.serviceWorker.ready
  let keys=(await caches.keys()).filter(k=>k.startsWith('mnemosyne-'))
  if(!keys.length)throw Error()
  let cache=await caches.open(keys.at(-1)),loaded=0
  for(let row of juryBank){
   await Promise.all(row.slice(8).map(async v=>{
    let url='voix/'+v+'.mp3'
    if(!await cache.match(url)){
     let r=await fetch(url)
     if(!r.ok||!r.headers.get('content-type')?.includes('audio'))throw Error()
     await cache.put(url,r)
    }
    loaded++;info.textContent=loaded+' / '+juryBank.length*2+' voix en mémoire'
   }))
  }
  info.textContent='Questions et relances disponibles hors ligne.'
 }catch{info.textContent='Vérifie la connexion et recharge la page avant de réessayer.'}
 finally{b.disabled=false}
}
