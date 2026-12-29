const $=q=>document.querySelector(q), main=$('main'),dlg=$('dialog'), day=86400000
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const icon=i=>`<i data-lucide="${i}"></i>`, draw=()=>lucide.createIcons(), btn=(label,action,cl='',i='')=>`<button class="${cl}" onclick="${action.replaceAll('"','&quot;')}">${i?icon(i):''}${label}</button>`
const tile=(i,t,b,f,c=0)=>btn(`<span class="badge" style="--tone:${tones[c]}">${icon(i)}</span><span><b>${esc(t)}</b><small>${esc(b)}</small></span>${icon('chevron-right')}`,f,'tile')
const tones=['#ffb492','#c4abff','#f99fbe','#ffd182','#9ab7fa','#efbaf7','#ffcf9e'],symbols=['chart-no-axes-combined','landmark','feather','calculator','shapes','files','notebook-pen']
const tabs=[['Accueil','house','home()'],['Réviser','book-open','library()'],['Annales','scroll-text','historyPage()'],['Concours','timer','mocks()'],['Carnet','notebook-tabs','notes()']]
for(let [id,o] of Object.entries(oral))if(!cards.some(c=>c.id===id))cards.push({id,s:o.s,q:o.qa[0][0],a:o.qa[0][1],why:o.qa.map(x=>x[0]+' '+x[1]).join('\n')})
let audio=new Audio()
let db=JSON.parse(localStorage.mnemosyne||'{"stats":{},"custom":[],"log":[],"mins":15,"exams":[]}'),toutes=()=>cards.concat(db.custom),stat=c=>db.stats[c.id]||{},time,run,recog,active=0,epoch=0
function save(){try{localStorage.mnemosyne=JSON.stringify(db)}catch{alert('Stockage saturé. Cette modification risque de disparaître. Pense à exporter ton carnet.')} }
function pop(html){dlg.innerHTML=`<div class="spread"><b>Mnémosyne</b>${btn('Fermer','dlg.close()','mini','x')}</div>${html}`;dlg.showModal();draw()}
function page(html,n=0,small=false){
 leaveC();clearInterval(time);epoch++;recog?.abort();window.speechSynthesis?.cancel();audio.pause();active=n;dlg.close()
 $('nav').innerHTML=tabs.map(([t,i,f],k)=>btn(t,f,k===n?'active':'',i)).join('')
 main.innerHTML=navC(n)+(small?`<section class="narrow">${html}</section>`:html);draw();scrollTo(0,0)
}
const back=(f='home()',l='Accueil')=>btn(l,f,'back','arrow-left'), label=(t,i='sparkles')=>`<div class="tag">${icon(i)}${t}</div>`
const today=(d=new Date)=>d.toLocaleDateString('sv-SE'),left=()=>Math.round((Date.parse('2027-01-11')-Date.parse(today()))/day)
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const due=c=>stat(c).next<=Date.now(),weak=c=>stat(c).weak,known=c=>(db.known||[]).includes(c.id),master=c=>known(c)||stat(c).level>=2&&!due(c)
const bar=(x,n,c=0)=>`<div class="bar" style="--tone:${tones[c]}"><div style="width:${100*x/(n||1)}%"></div></div>`
function seed(c){return [...today().split("-").reverse().join("")+c.id].reduce((n,s)=>Math.imul(n^s.charCodeAt(0),16777619),2166136261)} function plan(a=toutes()){a=a.filter(c=>!known(c))

 let priority=c=>due(c)?(stat(c).blind?0:1):!stat(c).n?2:weak(c)?3:4
 return [...a].sort((a,b)=>seed(a)-seed(b)).sort((a,b)=>priority(a)-priority(b)||((stat(a).next||0)-(stat(b).next||0)))
}
function daily(){return plan(toutes().filter(c=>!stat(c).n||due(c)||weak(c)))}
function greeting(){
 let h=new Date().getHours(),hello=h<5?'Belle nuit':h<18?'Bonjour':'Bonsoir'
 let list=[hello,'On s’y met ?','Bienvenue','Un instant à toi','On reprend ?','Coucou','À ton rythme','Une petite pause ?','Te revoilà','On fait équipe ?','Un pas de plus ?','On ouvre le carnet ?']
 if(h<5)list.push('La nuit est calme','Sous les étoiles')
 let lines=['On commence doucement, une question à la fois.','Tu peux commencer par ce qui te fait envie.','Même cinq minutes, ça compte.','On prend le temps de comprendre, ensemble.','Une question, un essai, et on voit pour la suite.','Ici, tu as le droit de tâtonner.','Ton carnet est ouvert. On part de là où tu en es.','Un peu de curiosité, et c’est parti.','Une hésitation, c’est déjà une bonne piste de révision.','Le temps d’un thé, on revoit quelques idées ?','Tu peux faire court aujourd’hui.','On a le temps de se tromper et de recommencer.']
 let k=Math.floor(Date.now()/3600000)
 return db.log.length?[list[k%list.length],lines[Math.floor(k/3)%lines.length]]:[hello,lines[0]]
}
function homeB(){
 let [t,l]=greeting(),a=daily(),n=toutes().filter(due).length,L=left()
 page(`<div class="hero">${label(L>=0?'Contrôleur · 11 janvier · '+(L?'J−'+L:'Jour J'):'Session 2027 · DGFiP','calendar-days')}<h1>${t}</h1><p>${l}</p><div class="row">${btn('Réviser','start(daily().length?daily():plan())','primary','play')}${btn('Quiz à voix haute','start(plan(toutes().filter(c=>oral[c.id])).slice(0,10),true)','bare','audio-lines')}</div></div>
 <div class="dash"><section><h2>À toi de choisir</h2><div class="grid">
 ${tile('layers','Les notions',toutes().length+' notions · '+(cards.filter(c=>c.choices).length+Object.values(oral).reduce((n,o)=>n+o.qa.length,0))+' exercices','library()',1)}
 ${tile('hand','Manipuler','Jouer avec une notion qui résiste','labs()',0)}
 ${tile('audio-lines','Quiz à voix haute','Une voix te pose des questions','start(plan(toutes().filter(c=>oral[c.id])).slice(0,10),true)',2)}
 ${tile('timer','Concours blanc','En conditions réelles','mocks()',4)}
 ${tile('sparkles','Mes acquis',toutes().filter(master).length?toutes().filter(master).length+' notion(s) qui tiennent':'Elles apparaîtront ici','acquis()',3)}${matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':tile('smartphone','Sur ton écran d’accueil','L’ouvrir comme une app','installer()',4)}
 ${tile('chart-no-axes-combined','Les tendances','Annales 2013 à 2026','historyPage()',5)}</div></section>
 <section><div class="spread"><h2>Mon parcours</h2>${btn('Planning','planning()','bare mini','calendar-range')}</div><div class="panel"><div class="spread"><b>${toutes().filter(master).length} notions consolidées</b><small>sur ${toutes().length}</small></div>${bar(toutes().filter(master).length,toutes().length)}
 <p class="muted">${n?n+' rappels à faire aujourd’hui.':db.log.length?'Tes rappels sont à jour.':'Deux réussites espacées et assurées pour consolider une notion.'}</p>
 ${tile('bookmark','Carnet des erreurs',toutes().filter(weak).length+' à retravailler','notes()',2)}</div></section></div>`)
}
function planning(){
 let list=daily(),n=toutes().filter(c=>!stat(c).n&&!known(c)).length
 page(back()+`<h1>Mon planning</h1><div class="panel"><div class="week">${Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()+i);return `<span class="${i?'':'active'}">${d.toLocaleDateString('fr',{weekday:'short'})}<b>${d.getDate()}</b>${toutes().filter(c=>i?stat(c).next&&today(new Date(stat(c).next))===today(d):due(c)).length}</span>`}).join('')}</div><p>Rappels prévus par jour, selon tes réponses actuelles.</p>
 <p>${left()>0?'Il reste '+n+' notions à découvrir en '+left()+' jours. Vise au moins '+Math.ceil(n/left())+' nouvelles notions par jour.':'Écrits du 11 janvier 2027.'} </p>${btn('Démarrer · '+list.length+' notions','start(daily())','primary','play')}</div><h2 class="space">Aujourd’hui</h2>${cardList(list)}`,0,true)
}
function cardList(a){return '<div class="stack">'+a.map(c=>tile(symbols[c.s],c.title||c.id,known(c)?'Je maîtrise':stat(c).blind?'Fausse certitude':weak(c)?'À revoir':master(c)?'Consolidée':stat(c).n?'En cours':'À découvrir',`single(${toutes().indexOf(c)})`,c.s)).join('')+'</div>'}
function single(i){start([toutes()[i]])}
function library(s=-1){
 let a=toutes().filter(c=>c.s===s)
 page((s<0?'':back('library()','Les matières'))+`<h1>${subjects[s]||'Les matières'}</h1>${s<0?`<div class="grid">${subjects.slice(0,db.custom.length?7:6).map((v,i)=>tile(symbols[i],v,toutes().filter(c=>c.s===i&&master(c)).length+' / '+toutes().filter(c=>c.s===i).length+' consolidées',i===6&&!db.custom.length?'imports()':'library('+i+')',i)).join('')}${tile('hand','Manipuler',manips.length+' expériences à toucher du doigt','labs()',0)}${tile('sparkles','Mes acquis','Ce qui tient déjà','acquis()',3)}</div>`:`<div class="row">${btn('Série de '+Math.min(10,a.length),`start(plan(toutes().filter(c=>c.s===${s})).slice(0,10))`,'primary','play')}${s===6?btn('Importer','imports()'):''}</div>`}<input type="search" placeholder="Rechercher une notion…" aria-label="Rechercher" class="space" oninput="search(this.value,${s})"><div id="results">${s<0?'':cardList(a)}</div>`,1,true)
}
function search(v,s){let a=toutes().filter(c=>(s<0||c.s===s)&&norm([c.title||c.id,c.q,c.why].join(' ')).includes(norm(v)));$('#results').innerHTML=!v&&s<0?'':a.length?cardList(a):'Aucun résultat';draw()}
function record(c,ok,confidence){
 let prev=stat(c),now=Date.now(),solid=ok&&confidence===2,level=solid?Math.min(6,(prev.level||0)+(!prev.level||now-(prev.credit||prev.last)>=day*.75?1:0)):0
 let blind=!ok&&confidence===2,delay=solid?[1,1,3,7,14,24,40][level]*day:blind?300000:!ok?600000:confidence===1?day*.5:3600000
 db.stats[c.id]={x:c.x,n:(prev.n||0)+1,level,credit:level!==prev.level?now:prev.credit||prev.last,last:now,next:now+delay,weak:!solid,blind,ok}
 db.log.unshift({t:now,id:c.id,ok,confidence});db.log=db.log.slice(0,3000);save()
}
const orig=c=>toutes().find(x=>x.id===c.id)||c
function exercise(c,voice){
 let o=oral[c.id],opts=c.choices&&!voice?[-1]:[]
 if(o)o.qa.forEach((_,i)=>opts.push(i))
 if(!opts.length)return variant(c)
 let pool=opts.length>1?opts.filter(x=>x!==stat(c).x):opts,k=pool[rand(pool.length)]
 if(k<0)return {...variant(c),x:-1}
 let [q,a,hq,ha]=o.qa[k];return {...c,q,a,choices:null,recall:true,hq,ha,x:k}
}
function play(h,t){audio.pause();audio=new Audio('voix/'+h+'.mp3');audio.play().catch(()=>speak(t))}
const source=id=>oral[id]?`<small class="src">Source · ${link(oral[id].u,oral[id].t)}</small>`:''
const manipBtn=c=>manipFor(c.id)?btn('Manipuler',"labBack='ask()';"+manipFor(c.id)[2],'mini','hand'):''
function start(a,voice=false){if(!a.length)return pop('<p>Tout est déjà marqué comme acquis. Tu peux remettre une notion en révision dans Mes acquis.</p>');run={a:a.map(c=>exercise(c,voice)),voice,i:0,correct:0,retry:[],tab:active};ask()}
function speak(t){if(!window.speechSynthesis)return alert('Lecture vocale indisponible sur cet appareil.');speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=.95;speechSynthesis.speak(u)}
function ask(){
 let r=run,c=r.a[r.i]
 if(!c)return page(`<div class="panel">${label('Séance terminée')}<h1 class="space">Bravo !</h1><p>${r.correct} bonne(s) réponse(s) sur ${r.a.length}. ${r.retry.length?'On garde les hésitations dans ton carnet.':'Tu peux laisser ces notions reposer.'}</p><div class="row">${r.retry.length?btn('Revoir les hésitations','start(run.retry,run.voice)','primary'):''}${btn('Accueil','home()')}${btn('Mon carnet','notes()')}</div></div>`,r.tab,true)
 r.c=c;r.help=false;r.choice=null;r.conf=null;r.options=shuffle(c.choices||[]);r.done=false
 if(c.recall){
  page(`<div class="spread">${back(tabs[r.tab][2],'Quitter')}<b>${r.i+1} / ${r.a.length}</b></div>${bar(r.i,r.a.length,c.s)}<div class="panel space">${label(esc(subjects[c.s])+' · '+esc(c.id),symbols[c.s])}<h2 class="space">${esc(c.q)}</h2>
  <div class="row">${btn('Écouter','play(run.c.hq,run.c.q)','mini','volume-2')}${manipBtn(c)}${btn('Voir la fiche','hint()','mini','book-open')}${btn('Je maîtrise déjà','iKnow()','mini','check')}</div>
  <div id="feedback" class="space"><p class="muted">${r.voice?'Réponds à voix haute, puis découvre la réponse.':'Cherche la réponse de tête, puis découvre-la.'}</p><button class="primary" onclick="reveal()">${icon('eye')}Voir la réponse</button></div></div>`,r.tab,true)
  if(r.voice)play(c.hq,c.q)
  return
 }
 page(`<div class="spread">${back(tabs[r.tab][2],'Quitter')}<b>${r.i+1} / ${r.a.length}</b></div>${bar(r.i,r.a.length,c.s)}<div class="panel space">${label(esc(subjects[c.s]),symbols[c.s])}<h2 class="space">${esc(c.q)}</h2>
 <div class="row">${btn('Écouter','readQ()','mini','volume-2')}${r.voice&&r.options.length?btn('Répondre au micro','listen()','mini','mic'):''}${manipBtn(c)}${btn('Voir la fiche','hint()','mini','book-open')}${btn('Je maîtrise déjà','iKnow()','mini','check')}</div><small id="heard"></small>
 <div class="stack space" id="opts">${r.options.length?r.options.map((x,i)=>btn('<small>'+(i+1)+'</small>'+esc(x),`pick(${i})`,'choice')).join(''):'<input id="typed" placeholder="Ta réponse" oninput="run.choice=this.value;if(!run.done)ready()">'}</div>
 <div id="feedback" class="space"><b>Tu as répondu…</b><div class="row" style="margin-top:10px">${['Au hasard','Avec un doute','Sans hésiter'].map((t,i)=>btn(t,`conf(${i})`,'mini confidence')).join('')}</div><div class="space"><button id="submit" class="primary" onclick="judge()" disabled>Valider</button></div></div></div>`,r.tab,true)
 if(r.voice)readQ()
}
function readQ(){speak(run.c.q+'. '+run.options.map((x,i)=>(i+1)+'. '+x).join('. '))}
function hint(){run.help=true;pop(`<h2 class="space">${esc(run.c.title||run.c.id)}</h2><p class="answer">${esc(orig(run.c).why)}</p>${source(run.c.id)}<small>Avec cette aide, la carte reviendra en révision.</small>`)}
function pick(i){if(run.done)return;run.choice=run.options[i];document.querySelectorAll('.choice').forEach((el,k)=>el.classList.toggle('selected',k===i));ready()}
function conf(i){run.conf=i;document.querySelectorAll('.confidence').forEach((el,k)=>el.classList.toggle('selected',k===i));ready()}
function ready(){$('#submit').disabled=!String(run.choice??'').trim()||run.conf===null}
const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
function listen(){
 let Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!Speech)return alert('Reconnaissance vocale indisponible. Tu peux écouter puis toucher ta réponse.')
 speechSynthesis.cancel();let e=epoch;recog=new Speech;recog.lang='fr-FR';$('#heard').textContent='Dis le numéro de ta réponse. Le navigateur peut utiliser un service en ligne.'
 recog.onresult=v=>{if(e!==epoch||run.done)return;let t=norm(v.results[0][0].transcript).replace(/[.!?]/g,'');$('#heard').textContent='Entendu : '+t;let i=['un','deux','trois','quatre'].indexOf(t);if(i<0)i=Number(t)-1;if(run.options[i])pick(i);else $('#heard').textContent+=' · Réessaie ou touche une réponse.'}
 recog.onerror=()=>{if(e===epoch)$('#heard').textContent='Micro indisponible. Tu peux toucher une réponse.'};recog.start()
}
function judge(){
 let r=run,c=r.c,ok=c.choices?r.choice===c.a:norm(r.choice)===norm(c.a)
 if(r.done)return;r.done=true;if($('#typed'))$('#typed').disabled=true;if(r.help)r.conf=Math.min(1,r.conf);r.help=false
 record(c,ok,r.conf);if(ok)r.correct++;if(!ok||r.conf!==2)r.retry.push(orig(c))
 document.querySelectorAll('.choice').forEach((el,k)=>{if(r.options[k]===c.a)el.classList.add('good');else if(r.options[k]===r.choice)el.classList.add('bad')})
 let msg=ok?r.conf===2?'Bien joué !':'Juste, on la reverra ensemble.':r.conf===2?'Une fausse certitude à revoir en priorité.':'Tu as le droit de tâtonner.'
 $('#feedback').innerHTML=`<div class="answer"><b>${msg}</b><p>${esc(c.a)}</p>${esc(c.why)}${source(c.id)}</div><div class="row space">${ok&&r.conf===2&&stat(c).n===1?btn('Facile, je la retire','iKnow()','mini','check'):''}${btn(r.i===r.a.length-1?'Bilan':'Continuer','run.i++;ask()','primary','arrow-right')}${btn('Écouter','speak(run.c.a+\'. \'+run.c.why)','mini','volume-2')}</div>`;draw();$('#feedback').scrollIntoView({block:'nearest'});if(r.voice)speak(msg+'. '+c.a+'. '+c.why)
}
function notes(){
 let a=toutes().filter(weak).sort((x,y)=>+stat(y).blind- +stat(x).blind)
 page(`<h1>Mon carnet</h1><div class="panel"><h3>${a.length} à retravailler</h3><p>${a.filter(c=>stat(c).blind).length} erreur(s) avec certitude. Les réponses incertaines reviennent aussi, même justes.</p>${a.length?btn('Reprendre','start(toutes().filter(weak))','primary','play'):btn('Réviser','library()')}</div><div class="space">${cardList(a)}</div><h2 class="space">Derniers essais</h2>${db.log.slice(0,25).map(v=>`<div class="spread question"><b>${esc(toutes().find(c=>c.id===v.id)?.title||v.id)}</b><small>${new Date(v.t).toLocaleDateString('fr')} · ${v.ok?'Juste':'Erreur'} · ${['Hasard','Hésitation','Certitude'][v.confidence]}</small></div>`).join('')||'Tes essais apparaîtront ici.'}`,4,true)
}
function reveal(){let c=run.c;$('#feedback').innerHTML=`<div class="answer"><b>Réponse</b><p>${esc(c.a)}</p>${source(c.id)}</div><b class="space" style="display:block">Tu l’avais ?</b><div class="row" style="margin-top:10px">${btn('Pas trouvé','grade(0)','mini')}${btn('À peu près','grade(1)','mini')}${btn('Je l’avais','grade(2)','mini primary')}</div>`;draw();if(run.voice)play(c.ha,c.a)}
function grade(g){let r=run,c=r.c;if(r.done)return;r.done=true;if(r.help)g=Math.min(g,1);record(c,g>0,g||1);if(g)r.correct++;if(g<2)r.retry.push(orig(c));r.i++;ask()}
function setKnown(id,on){let k=new Set(db.known||[]);on?k.add(id):k.delete(id);db.known=[...k];save()}
function iKnow(){setKnown(run.c.id,true);run.i++;ask()}
function maitrise(first=false){
 page((first?'':back())+`<h1>Ce que je maîtrise déjà</h1><p class="blurb">Coche les notions que tu connais bien : elles sortent de tes révisions. Tu peux aussi le faire en révisant, avec « Je maîtrise déjà », et décocher à tout moment.</p>
 ${subjects.slice(0,6).map((v,i)=>{let a=toutes().filter(c=>c.s===i);return `<details class="space" ${first&&i?'':'open'}><summary>${esc(v)} <small id="k${i}">${a.filter(known).length} / ${a.length}</small></summary><div class="row">${btn('Tout cocher',`toutes().filter(c=>c.s===${i}).forEach(c=>setKnown(c.id,1));maitrise(${first})`,'mini')}${btn('Tout décocher',`toutes().filter(c=>c.s===${i}).forEach(c=>setKnown(c.id,0));maitrise(${first})`,'mini')}</div><div class="checks">${a.map(c=>`<label><input type="checkbox" ${known(c)?'checked':''} onchange="setKnown(${esc(JSON.stringify(c.id))},this.checked);$('#k${i}').textContent=toutes().filter(c=>c.s===${i}&&known(c)).length+' / ${a.length}'">${esc(c.title||c.id)}</label>`).join('')}</div></details>`}).join('')}
 <div class="row space">${btn(first?'C’est noté, on commence':'Enregistrer','home()','primary','check')}${first?btn('Je ferai ça plus tard','home()','bare'):''}</div>`,0,true)
}
function acquis(){
 let k=toutes().filter(known),m=toutes().filter(c=>master(c)&&!known(c))
 page(back()+`<h1>Mes acquis</h1><p class="blurb">Ce qui tient déjà. Les notions que tu as retirées ne reviennent plus en révision. Si l’une te paraît moins sûre, remets-la.</p>
 ${k.length||m.length?'':'<div class="panel">Rien encore, et c’est normal. En révisant, touche « Je maîtrise déjà » quand une notion te paraît évidente.</div>'}
 ${k.length?`<h2 class="space">Retirées par toi</h2><div class="stack">${k.map(c=>`<div class="spread question"><b>${esc(c.title||c.id)}</b>${btn('La remettre',`setKnown(${esc(JSON.stringify(c.id))},0);acquis()`,'mini','rotate-ccw')}</div>`).join('')}</div>`:''}
 ${m.length?`<h2 class="space">Consolidées en révisant</h2>${cardList(m)}`:''}`,0,true)
}
let installEvt;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e})
function installer(){
 if(installEvt)return installEvt.prompt(),installEvt.userChoice.then(()=>{installEvt=null;home()})
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)
 pop(`<h2 class="space">Sur ton écran d’accueil</h2>${ios?'<p>Dans Safari, touche le bouton <b>Partager</b> (le carré avec une flèche), puis <b>Sur l’écran d’accueil</b>.</p>':'<p>Dans Chrome, ouvre le menu <b>⋮</b> en haut à droite, puis <b>Ajouter à l’écran d’accueil</b> ou <b>Installer l’application</b>.</p>'}<p>Mnémosyne s’ouvrira alors comme une vraie app, même sans réseau.</p>`)
}
