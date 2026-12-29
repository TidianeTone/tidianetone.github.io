// Premiere ouverture : un « Bonjour » qui s'ecrit, puis la visite des onglets, puis le reglage du temps quotidien.
const tour=[
 ['house','#ffb492','Deux rendez-vous en janvier','Le 7, ton oral d’agent. Le 11, ton écrit de contrôleur. Change de parcours avec les deux boutons en haut.'],
 ['mic','#f99fbe','Face au jury','Prépare tes deux minutes dans Parcours. Dans Jury, choisis une répétition libre ou un oral blanc complet.'],
 ['messages-square','#ffd182','Cas et bilans','Travaille les mises en situation et les relances. Tu peux te réécouter et choisir une question à reprendre.'],
 ['book-open','#c4abff','Écrit B · Réviser','{n} notions. Chacune a plusieurs exercices, et chaque réponse a sa source.'],
 ['hand','#ffd182','Manipuler','Quand une notion résiste, joue avec : courbes, frises, curseurs, associations.'],
 ['audio-lines','#f99fbe','Quiz de l’écrit','Une voix te pose des questions. Tu réponds à voix haute, puis tu découvres la réponse.'],
 ['scroll-text','#9ab7fa','Annales et concours','Les sujets de 2013 à 2026, ce qui revient, et des concours blancs chronométrés.'],
 ['notebook-tabs','#efbaf7','Ton carnet','Tes erreurs et tes hésitations reviennent au bon moment, jusqu’à ce qu’elles tiennent.'],
]
let it=0
function intro(){
 home();it=0;document.body.insertAdjacentHTML('beforeend',`<div class="intro" role="dialog" aria-label="Bienvenue"><div class="blob a"></div><div class="blob b"></div><div class="blob c"></div><div class="stage"></div></div>`)
 hello()
}
function hello(){
 $('.intro .stage').innerHTML=`<button class="hello" onclick="slide(1)" aria-label="Commencer"><svg viewBox="0 0 600 200"><text x="300" y="130" text-anchor="middle">Bonjour</text></svg><span class="name">Mnémosyne</span><span class="pill">Touche pour commencer</span></button>`
}
function slide(k){
 it=k;let st=$('.intro .stage')
 if(k>tour.length)return st.innerHTML=card(`<span class="appicon" style="--tone:#ffcc91">${icon('sparkles')}</span><h2>On y va à ton rythme</h2><p>En révisant, si une notion te paraît évidente, touche « Je maîtrise déjà » : elle sortira de tes révisions.</p>`,`<button class="go" onclick="introDone()">C’est parti</button>`),draw()
 let [i,c,t,d]=tour[k-1]
 st.innerHTML=card(`<span class="appicon" style="--tone:${c}">${icon(i)}</span><h2>${t}</h2><p>${d.replace('{n}',toutes().length)}</p>`,`<div class="dots">${tour.map((_,j)=>`<i class="${j===k-1?'on':''}"></i>`).join('')}<i class="${k>tour.length?'on':''}"></i></div><button class="go" onclick="slide(${k+1})">Continuer</button><button class="skip" onclick="slide(${tour.length+1})">Passer</button>`);draw()
}
const card=(body,foot)=>`<div class="sheet">${body}<div class="foot">${foot}</div></div>`
function introDone(){db.intro=1;save();let el=$('.intro');el.classList.add('out');setTimeout(()=>el.remove(),600);home()}
