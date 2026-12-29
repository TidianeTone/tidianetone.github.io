const link=(url,t)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(t)} ${icon('arrow-up-right')}</a>`
const portal='https://rejoindrelesfinancespubliques.economie.gouv.fr/index.php/rejoindre-les-finances-publiquesdes-concours-pour-tous-les-niveaux-detudes/devenez-controleur-des'
function historyPage(){
 let topics=['BCE, croissance et chômage','Exportations, précarité et mobilité sociale','Croissance verte et mobilité sociale','Productivité et protectionnisme','Investissements directs et déflation','Croissance des économies avancées et émergentes','Consommation, inflation et dette publique','Rendements, défaillances de marché et chômage','Utilité marginale, épargne et croissance','Capital culturel, bien collectif et environnement','Destruction créatrice, protectionnisme et inflation','Mouvements sociaux, banques centrales et commerce','QCM reconstitué et jury. Dossier et sujet d’économie non retrouvés.','Sécurité routière • Mondialisation, Gini et monnaie internationale']
 page(`<h1>Les annales</h1><p class="blurb">Le concours a changé en 2026. Commence par cette session et le sujet zéro pour travailler le format actuel. Les années antérieures servent à varier les exercices.</p>
 <div class="two"><div class="panel">${label('Maths · 14 sessions','calculator')}<h2 class="space">Ce qui revient</h2>${[['Pourcentages',13,'Toutes sauf 2016'],['Vitesse ou km/h',11,'Toutes sauf 2016, 2018 et 2019'],['Nombres premiers',5,'2015, 2019, 2021, 2025 et 2026'],['Médiane',1,'2026']].map(([t,n,y],i)=>`<div class="spread"><b>${t}</b>${n}/14</div>${bar(n,14,i)}<small>${y}</small><br><br>`).join('')}${btn('Travailler ces quatre thèmes',"start(cards.filter(c=>['Pourcentages','Vitesse','Nombres premiers','Médiane'].includes(c.id)))",'primary')}</div>
 <div class="panel">${label('Économie · 13 sujets','feather')}<h2 class="space">Relier les notions</h2><p>En 2013 et 2024, la banque centrale. En 2017, 2019 et 2023, les prix. En 2026, la monnaie internationale. Entraîne-toi à expliquer le mécanisme reliant taux, crédit et demande.</p><p>Le protectionnisme de 2016 et 2023 rejoint le commerce de 2024 et la mondialisation de 2026. Prépare un argument, une limite et un exemple.</p><p>Les inégalités reviennent sous différentes formes. Passe de la mobilité sociale de 2015 au capital culturel de 2022, puis à l’interprétation du Gini de 2026.</p>${btn('Écrire une réponse courte','shortPractice()','primary')}</div></div>
 <details class="space"><summary>Comment lire ces résultats ?</summary>Comptage par session, de 2013 à 2026, sur les pages Maths de Devenez fonctionnaire liées ci-dessous. Recherche insensible à la casse de « % », « vitesse » ou « km/h », « nombre(s) premier(s) » et « médiane », corrigés compris. Une mention dans une solution peut compter, une figure peut échapper au relevé. Pour l’économie, regroupement thématique manuel des sujets disponibles hors 2025, exemples non exhaustifs. Une seule session rénovée ne suffit pas à prévoir 2027. Le sujet zéro est exclu des comptages.</details>
 <h2 class="space">Bibliothèque des sujets</h2><p>Les PDF et corrigés s’ouvrent en ligne. Les liens QCM par matière mènent à des corrections indépendantes. Les archives anciennes peuvent être incomplètes.</p><div class="stack">${['2026','Sujet zéro',...Array.from({length:13},(_,i)=>2025-i)].map(y=>`<details ${y=='2026'?'open':''}><summary>${y}　<small>${topics[y-2013]||'Exemples officiels et pistes de correction'}</small></summary><div class="row">${Object.entries(archives[y]).map(([t,u])=>link(u,t)).join('')}</div></details>`).join('')}</div>
 <div class="space">${link(portal,'Calendrier et programme DGFiP')}${link('https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049861689','Arrêté du concours')}${link('https://supconcours.com/annales/annales-controleur-finances-publiques/','SupConcours')}${link('https://www.devenez-fonctionnaire.fr/index.php?Itemid=1488','Devenez fonctionnaire')}${link('https://economy-finance.ec.europa.eu/euro/enlargement-euro-area/convergence-criteria-joining_en','Critères de convergence')}</div>`,2)
}
const lab=(t,h)=>page(back(labBack||'labs()',labBack?'Reprendre la série':'Manipuler')+'<h1>'+t+'</h1><div class="panel">'+h+'</div>',1,true)
let step,removed
function sieve(init=true){
 if(init){step=0;removed=new Set([1])}
 let p=[2,3,5,7][step]
 lab('Le crible d’Ératosthène',`<p>${p?'Touche les multiples de '+p+' encore visibles, sauf '+p+' lui-même. Le 1 est déjà exclu.':'Bravo ! Les 25 nombres restants sont premiers. Au-delà de 7, le prochain premier est 11 et son carré dépasse 100.'}</p><div class="nums">${Array.from({length:100},(_,i)=>`<button id="n${i+1}" class="${removed.has(i+1)?'cross':i+1===p?'selected':''}" onclick="strike(${i+1})">${i+1}</button>`).join('')}</div><p id="msg" aria-live="polite"></p><div class="row">${p?btn('Barrer les multiples de '+p,'strike(0)','primary'):btn('Tester mes acquis',"start(cards.filter(c=>c.id==='Nombres premiers'))",'primary')}${btn('Recommencer','sieve()')}</div>`)
}
function strike(n){
 let p=[2,3,5,7][step];if(!p)return
 if(n&&(n===p||n%p||removed.has(n))){$('#msg').textContent=n===p?'Garde le nombre premier lui-même.':removed.has(n)?'Déjà barré.':'Ce nombre ne se divise pas par '+p+'.';return}
 for(let k=2*p;k<=100;k+=p)if(!n||k===n){removed.add(k);$('#n'+k).className='cross'}
 let rest=Array.from({length:100},(_,i)=>i+1).filter(x=>x>p&&x%p===0&&!removed.has(x)).length
 if(!rest){step++;sieve(false)}else $('#msg').textContent=rest+' à barrer.'
}
const rand=n=>Math.floor(Math.random()*n)
function maas(){
 let d=rand(65)/10,m=35+rand(56),expected=+(d>3)+2*(m>60)
 lab('Mission Maastricht',`<p>En Arcadie, le PIB vaut 100 milliards. Le déficit atteint <b>${d.toLocaleString('fr')} milliards</b>, la dette <b>${m} milliards</b>. Quelles références budgétaires sont strictement dépassées ?</p><div class="grid">${['Aucune','Déficit seul','Dette seule','Les deux'].map((x,i)=>btn(x,`checkMaas(${i},${expected},${d},${m})`)).join('')}</div><div id="msg" aria-live="polite"></div>`)
}
function checkMaas(i,j,d,m){$('#msg').innerHTML=`<p class="answer">${i===j?'Bien vu !':'Reprenons les deux rapports.'} Déficit de ${d.toLocaleString('fr')} % du PIB (référence 3 %), dette de ${m} % (60 %). La trajectoire de dette et les autres critères comptent aussi pour une décision réelle.</p>${btn('Autre cas','maas()','primary')} ${btn('Les repères','start(cards.slice(1,6))')}`}
let quarter,xport,importsValue,total
function trade(k=1){
 quarter=k;if(k===1){total=0;xport=80+rand(31);importsValue=90+rand(21)}
 let event=['Nouveau contrat à l’étranger','Hausse des achats d’énergie','Repli des ventes à l’étranger'][k-1],v=rand(15)+5
 if(k===2)importsValue+=v;else xport+=k===1?v:-v
 lab('Balance commerciale',`<b>Trimestre ${k} / 3</b><p>${event} (${k===3?'−':'+'}${v} Md€). Les montants ci-dessous tiennent déjà compte du changement.</p>Exportations de biens · ${xport} Md€${bar(xport,150)}Importations de biens · ${importsValue} Md€${bar(importsValue,150,1)}<form onsubmit="event.preventDefault();balance()"><label>Solde commercial en milliards d’euros<input id="num" type="number" required></label><button class="primary">Vérifier</button></form><div id="msg"></div>`)
}
function balance(){let s=xport-importsValue,ok=+$('#num').value===s;total+=s;$('#num').closest('form').hidden=true;$('#msg').innerHTML=`<p class="answer">${ok?'Exact !':'Attention au signe.'} ${xport} − ${importsValue} = ${s} Md€. ${s>0?'Excédent':s<0?'Déficit':'Équilibre'}.<br>Cumul sur ${quarter} trimestre(s) : ${total} Md€.</p>${btn(quarter===3?'Rejouer':'Trimestre suivant',quarter===3?'trade()':'trade(quarter+1)','primary')}`}
