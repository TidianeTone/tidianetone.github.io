// Manipuler : petites expériences rattachées aux notions. Une entrée = un jeu, ids = notions qui l'affichent.
const fr=(v,d=2)=>(+v).toLocaleString('fr-FR',{maximumFractionDigits:d}),wiki=t=>'https://fr.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))
let labBack=null
const sliders={
 taux:{t:'Hausses et baisses successives',p:[['Première variation',-50,50,20,'%'],['Seconde variation',-50,50,-20,'%']],f:([a,b])=>{let k=(1+a/100)*(1+b/100);return `Coefficients : ${fr(1+a/100)} × ${fr(1+b/100)} = <b>${fr(k,4)}</b><br>Variation globale : <b>${fr((k-1)*100)} %</b>${a&&a===-b?'<br>Une hausse puis une baisse du même taux ne s’annulent jamais.':''}`}},
 reel:{t:'Valeur et volume',p:[['Hausse du PIB en valeur',-5,15,6,'%'],['Hausse des prix',-3,12,4,'%']],f:([v,p])=>`Volume : ${fr(1+v/100,3)} ÷ ${fr(1+p/100,3)} = ${fr((1+v/100)/(1+p/100),4)}<br>Croissance réelle : <b>${fr(((1+v/100)/(1+p/100)-1)*100)} %</b><br>L’approximation ${fr(v)} − ${fr(p)} = ${fr(v-p)} % n’est valable que pour de petits taux.`},
 indice:{t:'Construire un indice',p:[['Valeur de l’année de base',50,200,80,''],['Valeur de l’année étudiée',50,200,100,'']],f:([b,c])=>`Indice = ${c} ÷ ${b} × 100 = <b>${fr(100*c/b,1)}</b><br>Variation depuis la base : <b>${fr(100*c/b-100,1)} %</b>. L’année de base vaut toujours 100.`},
 chomage:{t:'Actifs, chômeurs, inactifs',p:[['Personnes en emploi',0,100,60,' M'],['Chômeurs',0,20,5,' M'],['Inactifs',0,100,35,' M']],f:([e,c,i])=>e+c?`Population active : ${e} + ${c} = ${e+c} M<br>Taux de chômage : ${c} ÷ ${e+c} = <b>${fr(100*c/(e+c),1)} %</b><br>Taux d’activité : ${e+c} ÷ ${e+c+i} = <b>${fr(100*(e+c)/(e+c+i||1),1)} %</b><br>Les inactifs ne comptent pas dans le taux de chômage.`:'Ajoute des actifs.'},
 pmc:{t:'Consommer ou épargner',p:[['Revenu disponible',1000,4000,2000,' €'],['Consommation',500,4000,1700,' €'],['Hausse du revenu',10,500,100,' €'],['Dont consommée',0,500,70,' €']],f:([r,c,dr,dc])=>c>r?'La consommation dépasse le revenu : il faut désépargner.':`Propension moyenne à consommer : <b>${fr(c/r)}</b> · taux d’épargne : <b>${fr(100*(r-c)/r,1)} %</b><br>${dc>dr?'Le supplément consommé ne peut dépasser la hausse du revenu.':`Propension marginale : ${dc} ÷ ${dr} = <b>${fr(dc/dr)}</b> · le reste, ${dr-dc} €, est épargné.`}`},
 interets:{t:'Placer à intérêts simples',p:[['Capital',100,10000,2000,' €'],['Taux annuel',0,10,3,' %'],['Durée',1,10,4,' ans']],f:([C,t,n])=>`i = C × t × n = ${C} × ${fr(t/100)} × ${n} = <b>${fr(C*t/100*n)} €</b><br>Valeur acquise : <b>${fr(C+C*t/100*n)} €</b>. Les intérêts ne produisent pas d’intérêts.`},
 masse:{t:'Masse volumique',p:[['Masse',1,50,9,' kg'],['Volume',1,50,10,' L']],f:([m,V])=>`ρ = m ÷ V = <b>${fr(m/V,3)} kg/L</b>, soit <b>${fr(1000*m/V,0)} kg/m³</b><br>${m/V<1?'Moins dense que l’eau (1 kg/L) : ça flotte.':m/V>1?'Plus dense que l’eau : ça coule.':'Comme l’eau.'}`},
 vitesse:{t:'Distance, durée, vitesse',p:[['Distance',5,300,50,' km'],['Durée',5,240,96,' min']],f:([d,t])=>`Durée en heures : ${t} ÷ 60 = ${fr(t/60,3)} h<br>Vitesse : ${d} ÷ ${fr(t/60,3)} = <b>${fr(d/(t/60))} km/h</b>`},
 echelle:{t:'Lire une échelle',p:[['Échelle 1/…',100,100000,25000,''],['Longueur sur le plan',1,30,4,' cm']],f:([e,l])=>`Réel : ${l} × ${fr(e)} = ${fr(l*e)} cm = <b>${fr(l*e/100)} m</b> = <b>${fr(l*e/100000,3)} km</b>`},
 elasticite:{t:'L’élasticité-prix',p:[['Variation du prix',-30,30,10,' %'],['Variation de la quantité demandée',-40,40,-15,' %']],f:([p,q])=>p?`e = ${fr(q)} ÷ ${fr(p)} = <b>${fr(q/p)}</b><br>${Math.abs(q/p)>1?'Demande élastique : la quantité réagit plus que le prix.':Math.abs(q/p)<1?'Demande peu élastique : la quantité réagit moins que le prix.':'Élasticité unitaire.'}${q/p>0?'<br>Un signe positif est inhabituel pour une demande.':''}`:'Le prix doit varier.'},
 va:{t:'Valeur ajoutée et productivité',p:[['Production',50,500,200,' k€'],['Consommations intermédiaires',0,400,80,' k€'],['Heures travaillées',10,200,40,' h']],f:([p,ci,h])=>ci>p?'Les consommations dépassent la production.':`Valeur ajoutée : ${p} − ${ci} = <b>${p-ci} k€</b><br>Productivité horaire : ${p-ci} ÷ ${h} = <b>${fr((p-ci)/h)} k€ par heure</b>`},
 notation:{t:'Notation scientifique',p:[['Mantisse × 10',10,99,32,''],['Exposant',-6,9,4,'']],f:([m,e])=>`${fr(m/10,1)} × 10<sup>${e}</sup> = <b>${(m/10*10**e).toLocaleString('fr-FR',{maximumSignificantDigits:3})}</b><br>La mantisse reste entre 1 inclus et 10 exclu.`},
 revient:{t:'Achat, revient, vente',p:[['Prix d’achat unitaire',1,50,3,' €'],['Frais par unité',0,20,1,' €'],['Prix de vente',1,80,6,' €'],['Quantité vendue',1,200,80,'']],f:([a,f,v,n])=>`Coût de revient : ${a} + ${f} = ${a+f} €<br>${v>a+f?'Bénéfice':v<a+f?'Perte':'Équilibre'} : (${v} − ${a+f}) × ${n} = <b>${fr((v-a-f)*n)} €</b>`},
}
function slideLab(k){let s=sliders[k];lab(s.t,s.p.map(([l,a,b,v,u],i)=>`<label>${l} · <b id="v${i}">${fr(v)}${u}</b><input type="range" min="${a}" max="${b}" value="${v}" step="${b-a>1000?50:1}" oninput="slideCalc('${k}')"></label>`).join('')+`<div class="answer" id="out"></div>`);slideCalc(k)}
function slideCalc(k){let s=sliders[k],v=[...document.querySelectorAll('input[type=range]')].map(x=>+x.value);v.forEach((x,i)=>$('#v'+i).textContent=fr(x)+s.p[i][4]);$('#out').innerHTML=s.f(v)}

const frises={
 europe:{t:'La construction européenne',src:'Histoire de l’Union européenne',e:[[1951,'Traité de Paris : la CECA'],[1957,'Traités de Rome : la CEE'],[1986,'Acte unique européen'],[1992,'Traité de Maastricht : l’Union européenne'],[2002,'Pièces et billets en euros'],[2007,'Traité de Lisbonne']]},
 elargis:{t:'Les élargissements',src:'Élargissement de l’Union européenne',e:[[1973,'Royaume-Uni, Irlande, Danemark'],[1981,'Grèce'],[1986,'Espagne et Portugal'],[1995,'Autriche, Finlande, Suède'],[2004,'Dix pays, dont la Pologne'],[2007,'Bulgarie et Roumanie'],[2013,'Croatie']]},
 regimes:{t:'Les régimes de la France',src:'Chronologie de la France',e:[[1792,'Première République'],[1804,'Premier Empire'],[1848,'Deuxième République'],[1852,'Second Empire'],[1870,'Troisième République'],[1946,'Quatrième République'],[1958,'Cinquième République']]},
 revolution:{t:'De la Révolution à l’Empire',src:'Révolution française',e:[[1789,'Prise de la Bastille'],[1791,'Première Constitution écrite'],[1792,'Proclamation de la République'],[1793,'Exécution de Louis XVI'],[1799,'Coup d’État de Bonaparte'],[1804,'Sacre de Napoléon']]},
 siecle:{t:'Le XXe siècle en crises',src:'Seconde Guerre mondiale',e:[[1914,'Début de la Première Guerre mondiale'],[1918,'Armistice du 11 novembre'],[1929,'Krach de Wall Street'],[1939,'Début de la Seconde Guerre mondiale'],[1944,'Libération de Paris'],[1945,'Capitulation allemande du 8 mai']]},
}
let fz
function frise(k){fz={k,left:shuffle(frises[k].e),done:[]};drawFrise()}
function drawFrise(){let f=frises[fz.k],end=!fz.left.length
 lab(f.t,`<p>${end?'Bravo, la frise est en ordre !':'Touche les événements du plus ancien au plus récent.'}</p><div class="frise">${fz.done.map(([y,t])=>`<div><b>${y}</b>${esc(t)}</div>`).join('')}</div><div class="stack space">${fz.left.map(([y,t],i)=>btn(esc(t),`pickFrise(${i})`,'choice')).join('')}</div><p id="msg" aria-live="polite"></p><div class="row">${btn('Mélanger à nouveau',`frise('${fz.k}')`)}${link(wiki(f.src),'Source : '+f.src)}</div>`)}
function pickFrise(i){let min=Math.min(...fz.left.map(e=>e[0])),e=fz.left[i];if(e[0]!==min){$('#msg').textContent='Pas encore : un événement est plus ancien.';document.querySelectorAll('.choice')[i].classList.add('bad');return}fz.done.push(e);fz.left.splice(i,1);drawFrise()}

const paires={
 ue:{t:'Qui fait quoi en Europe ?',src:'Institutions de l’Union européenne',p:[['Commission européenne','Propose les textes et veille aux traités'],['Parlement européen','Élu au suffrage universel direct'],['Conseil de l’UE','Réunit les ministres des États membres'],['Conseil européen','Réunit les chefs d’État ou de gouvernement'],['Cour de justice de l’UE','Interprète le droit de l’Union'],['Banque centrale européenne','Conduit la politique monétaire de la zone euro'],['Cour des comptes européenne','Contrôle les finances de l’Union']]},
 vrep:{t:'Les institutions de la Ve République',src:'Constitution française du 4 octobre 1958',p:[['Président de la République','Élu pour cinq ans au suffrage universel direct'],['Premier ministre','Dirige l’action du Gouvernement'],['Assemblée nationale','Peut renverser le Gouvernement par une motion de censure'],['Sénat','Assure la représentation des collectivités territoriales'],['Conseil constitutionnel','Contrôle la conformité des lois à la Constitution'],['Conseil d’État','Conseille le Gouvernement et juge l’administration'],['CESE','Donne des avis sur les questions économiques, sociales et environnementales']]},
 capital:{t:'Les trois états du capital culturel',src:'Capital culturel',p:[['Incorporé','Dispositions durables : langage, manières, goûts'],['Objectivé','Biens culturels : livres, tableaux, instruments'],['Institutionnalisé','Titres scolaires : les diplômes']]},
 homo:{t:'Les homophones grammaticaux',src:'Homophonie',p:[['a','Se remplace par « avait »'],['à','Préposition : ne se remplace pas par « avait »'],['est','Se remplace par « était »'],['et','Se remplace par « et puis »'],['où','Indique un lieu ou un moment'],['ou','Se remplace par « ou bien »'],['son','Se remplace par « mon »'],['sont','Se remplace par « étaient »']]},
}
let pz
function paire(k){pz={k,l:shuffle(paires[k].p.map(x=>x[0])),r:shuffle(paires[k].p.map(x=>x[1])),sel:null,ok:[]};drawPaire()}
function drawPaire(){let p=paires[pz.k],end=pz.ok.length===p.p.length
 lab(p.t,`<p>${end?'Tout est relié, bien joué !':'Touche un élément à gauche, puis son rôle à droite.'}</p><div class="two pairs"><div class="stack">${pz.l.map((x,i)=>btn(esc(x),`pairL(${i})`,'choice'+(pz.ok.includes(x)?' good':pz.sel===i?' selected':''))).join('')}</div><div class="stack">${pz.r.map((x,i)=>btn(esc(x),`pairR(${i})`,'choice'+(pz.ok.includes(p.p.find(q=>q[1]===x)[0])?' good':''))).join('')}</div></div><p id="msg" aria-live="polite"></p><div class="row">${btn('Recommencer',`paire('${pz.k}')`)}${link(wiki(p.src),'Source : '+p.src)}</div>`)}
function pairL(i){if(pz.ok.includes(pz.l[i]))return;pz.sel=i;drawPaire()}
function pairR(i){if(pz.sel===null)return $('#msg').textContent='Choisis d’abord un élément à gauche.';let a=pz.l[pz.sel],good=paires[pz.k].p.find(q=>q[0]===a)[1]===pz.r[i];if(good){pz.ok.push(a);pz.sel=null;drawPaire()}else{$('#msg').textContent='Ce n’est pas son rôle. Essaie un autre.';document.querySelectorAll('.pairs .stack:last-child .choice')[i].classList.add('bad')}}

function euclide(a=24+rand(200),b=12+rand(90)){
 let x=Math.max(a,b),y=Math.min(a,b),steps=[]
 while(y){steps.push(`${x} = ${y} × ${Math.floor(x/y)} + <b>${x%y}</b>`);[x,y]=[y,x%y]}
 lab('L’algorithme d’Euclide',`<form class="row" onsubmit="event.preventDefault();euclide(+$('#ea').value,+$('#eb').value)"><input id="ea" type="number" min="1" max="99999" value="${a}" style="flex:1"><input id="eb" type="number" min="1" max="99999" value="${b}" style="flex:1"><button class="primary">Calculer</button></form><div class="answer">${steps.join('\n')}\n\nLe dernier reste non nul est le PGCD : <b>${x}</b>.\nPPCM = ${a} × ${b} ÷ ${x} = <b>${a*b/x}</b>.\nFraction simplifiée : ${a}/${b} = <b>${a/x}/${b/x}</b>${x===1?'\nPGCD égal à 1 : ces nombres sont premiers entre eux.':''}</div>${btn('Autres nombres','euclide()')} ${link(wiki('Algorithme d’Euclide'),'Source')}`)
}
let serie
function mediane(){serie={v:shuffle(Array.from({length:6+rand(3)},()=>2+rand(30))),done:[]};drawMed()}
function drawMed(){let n=serie.v.length,s=serie.done,end=s.length===n,m=end?(n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2):0
 lab('Ranger pour trouver la médiane',`<p>${end?'Série rangée.':'Touche les nombres du plus petit au plus grand.'}</p><div class="frise">${s.map(x=>`<div><b>${x}</b></div>`).join('')}</div><div class="row space">${serie.v.map((x,i)=>btn(String(x),`medPick(${i})`,'mini'+(serie.used?.includes(i)?' cross':''))).join('')}</div><p id="msg"></p>${end?`<div class="answer">Effectif ${n} : ${n%2?'la médiane est la valeur du milieu':'la médiane est la moyenne des deux valeurs centrales'}, soit <b>${fr(m)}</b>.\nMoyenne : ${s.join(' + ')} = ${s.reduce((a,b)=>a+b)} ÷ ${n} = <b>${fr(s.reduce((a,b)=>a+b)/n)}</b>\nÉtendue : ${s[n-1]} − ${s[0]} = <b>${s[n-1]-s[0]}</b></div>`:''}${btn('Nouvelle série','mediane()')}`)}
function medPick(i){serie.used??=[];if(serie.used.includes(i))return;let rest=serie.v.filter((_,k)=>!serie.used.includes(k));if(serie.v[i]!==Math.min(...rest)){$('#msg').textContent='Il reste un nombre plus petit.';return}serie.used.push(i);serie.done.push(serie.v[i]);drawMed()}
let eq
function equation(){let a=2+rand(8),x=1+rand(12),b=1+rand(30);eq={a,b,c:a*x+b,step:0};drawEq()}
function drawEq(){let {a,b,c,step}=eq,lines=[`${a}x + ${b} = ${c}`,`${a}x = ${c-b}`,`x = ${(c-b)/a}`]
 lab('Isoler l’inconnue',`<p>On fait la même opération des deux côtés pour garder l’égalité.</p><div class="answer">${lines.slice(0,step+1).join('\n')}</div><div class="grid space">${step<2?[['Retirer '+b,0],['Ajouter '+b,-1],['Diviser par '+a,1],['Multiplier par '+a,-1]].map(([t,k])=>btn(t,`eqOp(${k})`)).join(''):''}</div><p id="msg">${step===2?'x vaut '+(c-b)/a+'. Vérifie : '+a+' × '+(c-b)/a+' + '+b+' = '+c+'.':''}</p>${btn('Autre équation','equation()')}<p class="muted">Pour une inéquation, multiplier ou diviser par un nombre négatif change le sens de l’inégalité.</p>`)}
function eqOp(k){if(k===eq.step){eq.step++;drawEq()}else $('#msg').textContent=k<0?'Cela éloigne x de la solution.':'D’abord, débarrasse-toi du terme constant.'}

function gini(){lab('Courbe de Lorenz et Gini',`<p>Répartis le revenu entre cinq groupes de même taille. On les range du plus modeste au plus aisé.</p>${[1,2,3,4,5].map(i=>`<label>Groupe ${i} · <b id="g${i}"></b><input type="range" min="1" max="60" value="${[8,13,17,23,39][i-1]}" oninput="giniDraw()"></label>`).join('')}<svg viewBox="-8 -8 216 216" class="chart" id="lorenz"></svg><div class="answer" id="out"></div>${link(wiki('Courbe de Lorenz'),'Source : Courbe de Lorenz')} ${link(wiki('Coefficient de Gini'),'Coefficient de Gini')}`);giniDraw()}
function giniDraw(){let v=[...document.querySelectorAll('input[type=range]')].map(x=>+x.value),t=v.reduce((a,b)=>a+b),s=v.map(x=>x/t).sort((a,b)=>a-b),y=[0],g=1
 s.forEach((x,i)=>{y.push(y[i]+x);g-=.2*(y[i]+y[i+1]);$('#g'+(i+1)).textContent=fr(100*v[i]/t,1)+' %'})
 let pts=y.map((v,i)=>`${i*40},${200-200*v}`).join(' ')
 $('#lorenz').innerHTML=`<rect width="200" height="200" fill="none" stroke="#ffffff22"/><polygon points="0,200 200,0 ${y.map((v,i)=>`${i*40},${200-200*v}`).reverse().join(' ')}" fill="#ffcc9133"/><line x1="0" y1="200" x2="200" y2="0" stroke="#ffffff66" stroke-dasharray="4"/><polyline points="${pts}" fill="none" stroke="var(--gold)" stroke-width="3"/>`
 $('#out').innerHTML=`Gini ≈ <b>${fr(g,3)}</b>. ${g<.1?'Presque égalitaire.':g<.3?'Répartition plutôt égalitaire, comme la Slovaquie (0,232) citée au concours 2026.':g<.45?'Inégalités marquées.':'Très inégalitaire.'}<br>Plus la courbe s’éloigne de la diagonale, plus l’aire ombrée et le Gini augmentent.`}
function marche(){lab('Offre, demande, équilibre',`<p>Déplace les courbes. Demande : P = 100 − Q + d. Offre : P = 20 + Q + o.</p><label>Déplacement de la demande · <b id="v0"></b><input type="range" min="-30" max="30" value="0" oninput="marcheDraw()"></label><label>Déplacement de l’offre (coûts) · <b id="v1"></b><input type="range" min="-30" max="30" value="0" oninput="marcheDraw()"></label><svg viewBox="-8 -8 216 216" class="chart" id="mk"></svg><div class="answer" id="out"></div>${link(wiki('Offre et demande'),'Source : Offre et demande')}`);marcheDraw()}
function marcheDraw(){let [d,o]=[...document.querySelectorAll('input[type=range]')].map(x=>+x.value),q=(80+d-o)/2,p=20+q+o,Y=v=>200-1.6*v,X=v=>2*v
 $('#v0').textContent=(d>0?'+':'')+d;$('#v1').textContent=(o>0?'+':'')+o
 $('#mk').innerHTML=`<rect width="200" height="200" fill="none" stroke="#ffffff22"/><line x1="${X(0)}" y1="${Y(100+d)}" x2="${X(100)}" y2="${Y(d)}" stroke="#9ab7fa" stroke-width="3"/><line x1="${X(0)}" y1="${Y(20+o)}" x2="${X(100)}" y2="${Y(120+o)}" stroke="#f99fbe" stroke-width="3"/><circle cx="${X(q)}" cy="${Y(p)}" r="5" fill="var(--gold)"/><text x="4" y="12" fill="#9ab7fa" font-size="10">Demande</text><text x="150" y="12" fill="#f99fbe" font-size="10">Offre</text>`
 $('#out').innerHTML=`Équilibre : quantité <b>${fr(q)}</b>, prix <b>${fr(p)}</b> (au départ 40 et 60).<br>${d>0?'Demande plus forte : prix et quantité montent. ':d<0?'Demande plus faible : prix et quantité baissent. ':''}${o<0?'Baisse des coûts : le prix baisse, la quantité monte.':o>0?'Hausse des coûts : le prix monte, la quantité baisse.':''}`}

const manips=[
 ['Hausses et baisses en chaîne','percent',"slideLab('taux')",3,['Pourcentages','Taux et coefficients']],
 ['Valeur et volume','trending-up',"slideLab('reel')",0,['Croissance réelle','Inflation']],
 ['Construire un indice','gauge',"slideLab('indice')",0,['Indices']],
 ['La courbe de Lorenz','chart-spline','gini()',0,['Gini','Courbe de Lorenz','Redistribution','Dispersion']],
 ['Offre et demande','chart-no-axes-combined','marche()',0,['Marché','Choc d’offre']],
 ['L’élasticité-prix','move-horizontal',"slideLab('elasticite')",0,['Élasticités']],
 ['Actifs et chômeurs','users',"slideLab('chomage')",0,['Chômage','Emploi précaire']],
 ['Consommer ou épargner','piggy-bank',"slideLab('pmc')",0,['Consommation','Épargne']],
 ['Valeur ajoutée et productivité','factory',"slideLab('va')",0,['PIB','Productivité','Limites du PIB']],
 ['Mission Maastricht','landmark','maas()',0,['Maastricht','Convergence des prix','Taux longs','Stabilité des changes','Zone euro']],
 ['La balance commerciale','ship','trade()',0,['Balance commerciale']],
 ['Qui fait quoi en Europe ?','flag',"paire('ue')",1,['Institutions européennes','Parlement européen','Conseil européen','Commission européenne','Justice européenne','Cour des comptes européenne']],
 ['Les institutions françaises','landmark',"paire('vrep')",1,['Constitution','Président de la République','Gouvernement','Parlement','Conseil constitutionnel','Conseil d’État','Conseil économique, social et environnemental','Cinquième République']],
 ['Frise de la construction européenne','milestone',"frise('europe')",1,['Traités','Intégration régionale','Marché unique']],
 ['Frise des élargissements','map',"frise('elargis')",1,['Élargissements']],
 ['Frise des régimes français','crown',"frise('regimes')",1,['Républiques','Révolution française']],
 ['De la Révolution à l’Empire','swords',"frise('revolution')",1,['Révolution française']],
 ['Le XXe siècle en crises','history',"frise('siecle')",1,['Guerres mondiales','Libération']],
 ['Les états du capital culturel','graduation-cap',"paire('capital')",0,['Capital culturel','Socialisation']],
 ['Les homophones','spell-check',"paire('homo')",2,['Homophones','Orthographe']],
 ['Le crible d’Ératosthène','grid-3x3','sieve()',3,['Nombres premiers','Divisibilité']],
 ['L’algorithme d’Euclide','divide','euclide()',3,['PGCD','PPCM','Division euclidienne','Fractions']],
 ['Isoler l’inconnue','scale','equation()',3,['Équations','Inéquations','Systèmes d’équations']],
 ['Ranger une série','list-ordered','mediane()',3,['Médiane','Moyenne']],
 ['Placer à intérêts simples','badge-euro',"slideLab('interets')",3,['Intérêts simples']],
 ['Achat, revient, vente','receipt-euro',"slideLab('revient')",3,['Prix de revient']],
 ['Masse volumique','droplet',"slideLab('masse')",3,['Masse volumique','Volumes']],
 ['Distance et vitesse','gauge',"slideLab('vitesse')",3,['Vitesse']],
 ['Lire une échelle','ruler',"slideLab('echelle')",3,['Échelles','Proportionnalité']],
 ['Notation scientifique','superscript',"slideLab('notation')",3,['Notation scientifique','Puissances']],
]
const manipFor=id=>manips.find(m=>m[4].includes(id))
function labs(){labBack=null;page(back('library()','Réviser')+`<h1>Manipuler</h1><p class="blurb">Quand une notion résiste, joue avec. Ces petites expériences se retrouvent aussi dans les séries, sous le bouton « Manipuler ».</p>${subjects.slice(0,4).map((s,k)=>manips.some(m=>m[3]===k)?`<h2 class="space">${s}</h2><div class="stack">${manips.filter(m=>m[3]===k).map(([t,i,f,s,ids])=>tile(i,t,ids.slice(0,3).join(' · '),f,s)).join('')}</div>`:'').join('')}`,1,true)}
