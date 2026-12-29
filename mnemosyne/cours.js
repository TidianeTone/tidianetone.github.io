const subjects=['Économie & société','Culture générale','Français','Mathématiques','Logique','Dossier & oral','Mes fiches']
const syllabus=`
#0
Balance commerciale|La France exporte 92 Md€ de biens et en importe 108. Quel solde ?|−16 Md€|+16 Md€|200 Md€|−8 Md€|Exportations de biens moins importations de biens. Le déficit commercial se distingue du déficit public.
Maastricht|Quel couple donne les références du déficit et de la dette publics, en part du PIB ?|3 % et 60 %|2 % et 60 %|3 % et 90 %|5 % et 50 %|Le déficit est un flux annuel, la dette un stock. Le dépassement du ratio de dette s’apprécie aussi selon sa trajectoire.
Convergence des prix|Pour adopter l’euro, de combien l’inflation moyenne sur un an peut-elle dépasser celle des pays de référence ?|1,5 point|1 point|2 points|3 points|On retient au plus trois États membres les plus performants en matière de stabilité des prix.
Taux longs|Quel écart maximal au taux long moyen des États de référence, sur un an ?|2 points|1 point|1,5 point|3 points|Distingue le critère de taux d’intérêt à long terme de celui des prix, fixé à 1,5 point.
Stabilité des changes|Combien de temps faut-il participer au MCE II sans tensions graves avant l’examen de convergence ?|Au moins deux ans|Six mois|Un an|Cinq ans|Pas de dévaluation à l’initiative du pays face à l’euro pendant cette période.
PIB|Une entreprise vend toute sa production pour 120 et consomme 45 de biens intermédiaires. Valeur ajoutée ?|75|165|45|120|Production moins consommations intermédiaires. Le PIB agrège les valeurs ajoutées et les impôts nets de subventions sur les produits.
Croissance réelle|PIB en valeur +10 %, prix du PIB +10 %. Variation en volume ?|0 %|+10 %|+20 %|−10 %|Divise les indices. 1,10 ÷ 1,10 = 1. La hausse nominale tient entièrement aux prix.
Limites du PIB|Quel phénomène peut accroître le PIB sans améliorer le bien-être ?|La dépollution après une marée noire|Le bénévolat non comptabilisé|Une baisse des nuisances sans production|Du repos supplémentaire|La production de services de dépollution est comptée, tandis que le dommage initial n’est pas directement déduit.
Productivité|Même production en 80 heures au lieu de 100. Gain de productivité horaire ?|25 %|20 %|80 %|5 %|Production par heure travaillée. Le rapport 100/80 donne 1,25.
Croissance endogène|Quel exemple illustre une externalité positive de la recherche ?|Un savoir diffusé profite à d’autres entreprises|Un brevet interdit toute imitation|Le prix du pétrole monte|Le capital s’use|L’accumulation de connaissances peut entretenir la croissance par diffusion des innovations.
Innovation|Une technique nouvelle fait disparaître un secteur et crée un métier. Quel concept chez Schumpeter ?|Destruction créatrice|Trappe à liquidité|Sélection adverse|Déflation|L’innovation renouvelle l’activité, avec des coûts de reconversion pour les salariés.
Marché|À offre inchangée et croissante, la demande se déplace vers la droite. Quel effet à l’équilibre ?|Prix et quantité augmentent|Les deux diminuent|Seul le prix baisse|Rien ne change|Au prix initial, la demande excède l’offre. Le prix monte et la production suit.
Choc d’offre|Le coût de l’énergie chute pour tous les producteurs. À demande décroissante inchangée, que prévoir ?|Prix en baisse, quantité en hausse|Prix en hausse, quantité en baisse|Tout augmente|Tout diminue|Une baisse des coûts déplace l’offre vers la droite.
Biens collectifs|Un éclairage de rue accessible à tous et sans congestion est…|Non rival et non excluable|Rival et excluable|Rival uniquement|Excluable uniquement|Un passant supplémentaire ne réduit pas l’éclairage des autres et l’accès est difficile à réserver aux payeurs.
Externalités|Une usine pollue sans indemniser les riverains. Quel outil internalise le coût ?|Une taxe sur les émissions|Une prime par tonne émise|Une baisse générale des salaires|Un quota d’importations|Une taxe rapproche le coût privé du coût social.
Consommation|Le revenu disponible augmente de 100 €, la consommation de 75 €. Propension marginale à consommer ?|0,75|1,33|0,25|75|Variation de consommation divisée par la variation du revenu. Le reste est épargné.
Épargne|Dans une économie fermée sans État, à quoi correspond l’épargne globale réalisée ?|À l’investissement réalisé|Aux exportations|Aux seules dépenses courantes|Au déficit public|Le revenu se répartit entre consommation et épargne, la production entre consommation et investissement, stocks inclus.
Inflation|L’inflation passe de 6 % à 2 %. Comment nommer ce mouvement ?|Désinflation|Déflation|Récession certaine|Dévaluation|Les prix augmentent plus lentement. Une baisse durable du niveau général des prix serait une déflation.
Création monétaire|Une banque crédite le compte de son client lors d’un nouveau prêt. Quel effet immédiat ?|Création de monnaie scripturale|Destruction monétaire|Impression de billets|Hausse mécanique des impôts|Un dépôt apparaît en contrepartie d’une créance. Le remboursement du principal détruit de la monnaie.
Politique monétaire|Quel effet une hausse des taux directeurs cherche-t-elle généralement à produire en période de forte inflation ?|Freiner la demande par le crédit|Accroître directement les salaires|Effacer la dette|Baisser les impôts|Le crédit plus coûteux peut limiter l’investissement et la consommation, avec un délai de transmission.
Politique budgétaire|Quel mécanisme amortit spontanément une récession ?|La hausse des prestations chômage|Une nouvelle loi de relance|Une hausse des taux directeurs|Un droit de douane|Les stabilisateurs automatiques soutiennent le revenu disponible sans nouvelle décision.
Chômage|90 personnes travaillent, 10 sont au chômage et 20 sont inactives. Taux de chômage ?|10 %|8,33 %|11,11 %|20 %|Le dénominateur est la population active, ici 90 + 10.
Emploi précaire|Quel contrat a par définition une durée limitée ?|CDD|CDI à temps partiel|CDI à temps plein|CDI en télétravail|Temps partiel et durée déterminée sont deux dimensions différentes.
Gini|À définition identique, quel indice traduit la répartition la moins inégale ?|0,232|0,32|0,41|0,82|Zéro représente l’égalité parfaite. Cet indice ne mesure ni la pauvreté absolue ni le revenu moyen.
Redistribution|Quel mécanisme réduit directement l’écart de revenus disponibles ?|Transfert financé par un impôt progressif vers les ménages modestes|Hausse uniforme de 10 % des revenus|Suppression de toutes les aides|Hausse du taux directeur|Comparer les revenus avant et après prélèvements directs et prestations monétaires.
Mobilité sociale|Une fille d’ouvriers devient cadre. Quelle mobilité observe-t-on ?|Intergénérationnelle ascendante|Géographique seulement|Intragénérationnelle uniquement|Immobilité sociale|On compare la position sociale à celle des parents. Un déménagement ne suffit pas.
Capital culturel|Chez Bourdieu, un diplôme représente quelle forme de capital culturel ?|Institutionnalisée|Objectivée|Incorporée uniquement|Financière|Le diplôme certifie une compétence. Un livre est un bien objectivé, une disposition acquise est incorporée.
Socialisation|Par quel processus un enfant apprend-il des normes familiales ?|Socialisation primaire|Mobilité horizontale|Segmentation|Tertiarisation|La famille et l’école participent aux apprentissages précoces. La socialisation se poursuit à l’âge adulte.
Action collective|Un individu profite d’une mobilisation sans y contribuer. Quel comportement ?|Passager clandestin|Entrepreneur innovateur|Arbitragiste|Créancier|Le bénéfice collectif peut décourager la participation individuelle lorsque les coûts sont privés.
Mondialisation|Quel événement montre que l’intégration mondiale peut reculer ?|Le repli du commerce dans les années 1930|L’essor des conteneurs|La baisse des droits de douane|La diffusion du numérique|Les flux de biens, de capitaux et d’informations s’intensifient sur le temps long avec des ruptures.
Avantage comparatif|A sacrifie 2 tissus pour un vin, B en sacrifie 5. Qui a l’avantage comparatif en vin ?|A|B|Les deux à égalité|Impossible à déterminer|Compare les coûts d’opportunité, même si un pays est plus productif partout.
Protectionnisme|Quel est un obstacle tarifaire ?|Un droit de douane|Un quota|Une norme sanitaire|Une licence d’importation|Une taxe à la frontière peut protéger les producteurs locaux, renchérir les biens et provoquer des représailles.
Investissement direct|Une société acquiert 30 % des droits de vote d’une firme étrangère. Comment classer ce flux ?|IDE|Simple exportation|Transfert courant|Aide publique|Le seuil statistique usuel de l’investissement direct est de 10 % des droits de vote.
Monnaie internationale|Un contrat pétrolier fixe un prix en dollars. Quelle fonction illustre la fixation du prix ?|Unité de compte|Réserve de valeur|Prélèvement fiscal|Émission obligataire|Distingue la monnaie qui exprime le prix, celle qui règle la transaction et celle qui conserve le pouvoir d’achat.
Marché unique|Une entreprise vend davantage et répartit ses coûts fixes sur plus d’unités. Quel effet ?|Économies d’échelle|Désépargne|Déficit commercial automatique|Rendements nécessairement décroissants|Un marché élargi permet de réduire le coût moyen, ce qui peut améliorer la compétitivité.
Développement durable|Quel indicateur associe santé, éducation et niveau de vie ?|IDH|PIB nominal|Taux de marge|Solde primaire|L’indice de développement humain complète le revenu mais n’intègre pas directement toute la pression écologique.
#1
Institutions européennes|Qui adopte habituellement les textes avec le Parlement européen en procédure législative ordinaire ?|Le Conseil de l’UE|Le Conseil européen|La BCE|Le Conseil de l’Europe|Le Conseil de l’UE réunit les ministres. Le Conseil européen fixe les grandes orientations.
Traités|Quelle signature en 1992 prépare l’Union économique et monétaire ?|Maastricht|Rome|Lisbonne|Nice|Maastricht est signé en 1992 et entre en vigueur en 1993.
Zone euro|Quel est l’objectif principal de la BCE ?|La stabilité des prix|Le plein emploi à tout prix|Le financement direct des États|Le contrôle des frontières|La cible est une inflation de 2 % à moyen terme, distincte du critère de convergence.
Constitution|Qui peut renverser le gouvernement par une motion de censure ?|L’Assemblée nationale|Le Sénat seul|Le Conseil d’État|La Cour des comptes|La responsabilité politique du gouvernement est engagée devant les députés.
Conseil constitutionnel|Combien de membres nommés sont renouvelés tous les trois ans ?|3|5|6|9|Neuf membres nommés pour neuf ans, renouvelés par tiers.
Décentralisation|Qui représente l’État dans le département ?|Le préfet|Le maire uniquement|Le président du conseil départemental|Le président de région|Le préfet relève de la déconcentration. Les collectivités disposent d’élus.
Géographie française|Combien de régions compte la France métropolitaine depuis 2016, Corse comprise ?|13|12|18|22|Le découpage est passé de 22 à 13 en métropole.
Fleuves|Quel fleuve traverse Orléans et Nantes ?|La Loire|La Garonne|La Seine|Le Rhône|La Loire rejoint l’Atlantique près de Saint-Nazaire.
Renaissance|Quel souverain remporte la bataille de Marignan en 1515 ?|François Ier|Henri IV|Louis XIV|Louis XI|Victoire française en Italie, au début du règne de François Ier.
Républiques|Qui est élu président de la République en 1848 ?|Louis-Napoléon Bonaparte|Adolphe Thiers|Napoléon Ier|Jules Ferry|Élu sous la Deuxième République, il devient Napoléon III en 1852.
Cinquième République|En quelle année est promulguée la Constitution de la Ve République ?|1958|1946|1962|1968|1962 marque la réforme du mode d’élection présidentielle.
Données personnelles|Quelle opération est un traitement de données personnelles ?|Trier des noms de clients|Classer des roches|Convertir des euros fictifs|Mesurer un bâtiment vide|La collecte, le classement et la suppression de données identifiantes sont des traitements.
Culture numérique|Dans un tableur, quelle référence reste fixe en recopiant la formule ?|$A$1|A1|A$1|$A1|Le symbole dollar fige la colonne et la ligne lorsqu’il précède chacune.
#2
Participe passé|Les pièces que j’ai … sont complètes.|reçues|reçu|reçus|reçue|Avec avoir, le COD « que », mis pour les pièces, précède le participe.
Verbes pronominaux|Elles se sont … hier au téléphone.|parlé|parlées|parlés|parlée|On parle à quelqu’un. Le pronom est indirect, sans accord.
Nombres en lettres|Quelle écriture convient pour 3 540 ?|trois mille cinq cent quarante|trois milles cinq cents quarante|trois mille cinq cents quarante|trois milles cinq cent quarante|Mille est invariable. Cent multiplié perd son s quand un autre nombre suit.
Orthographe|Choisis la graphie correcte.|environnemental|environemental|environnementtal|environnemmental|Le radical environnement est suivi de -al.
Antonymes|Quel est l’antonyme de prolifique au sens de fécond ?|Stérile|Abondant|Productif|Fertile|Un antonyme porte le sens opposé.
Lexique|Quel mot désigne un ensemble de devoirs professionnels ?|Déontologie|Étymologie|Ontologie|Anthologie|La déontologie encadre la conduite au sein d’une profession.
Fonctions grammaticales|Dans « Elle révise chaque soir », quelle est la fonction de « chaque soir » ?|Complément circonstanciel de temps|COD|Sujet|Attribut|Le groupe répond à « quand ? » et peut être déplacé.
Conjugaison|Il faut que tu … ce document.|voies|vois|voit|verras|Il faut que appelle le subjonctif présent.
Homophones|… que soient tes notes, garde tes brouillons.|Quelles|Quelque|Quels|Qu’elles|Quel que s’accorde avec le sujet de soient, ici tes notes.
Conditionnel|Si je disposais de plus de temps, je … le texte.|relirais|relirai|relis|relise|Après si + imparfait, la conséquence hypothétique se met au conditionnel présent.
Ponctuation|Quelle phrase est correctement ponctuée ?|Paul, viens ici !|Paul viens, ici !|Paul, viens, ici !|Paul viens ici, !|On détache par une virgule le prénom en apostrophe.
#3
Nombres premiers|Lequel de ces nombres est premier ?|61|51|57|63|Teste 2, 3, 5 et 7, les nombres premiers jusqu’à la racine de 61. Aucun ne divise 61.
Pourcentages|Un prix monte de 10 % puis baisse de 10 %. Variation globale ?|−1 %|0 %|+1 %|−10 %|Multiplie les coefficients. 1,10 × 0,90 = 0,99.
Vitesse|On parcourt 45 km en 36 minutes. Vitesse moyenne ?|75 km/h|60 km/h|81 km/h|70 km/h|36 minutes correspondent à 0,6 heure. Divise 45 par 0,6.
Échelles|À l’échelle 1/500, que représentent 6 cm sur le plan ?|30 m|3 m|300 m|0,3 m|6 × 500 = 3 000 cm. Divise par 100 pour passer en mètres.
Médiane|Trouve la médiane de 2, 4, 9, 10, 11, 12.|9,5|9|10|8|Pour six valeurs ordonnées, prends la moyenne des troisième et quatrième.
Fonctions|Quelle fonction est strictement croissante sur ℝ ?|3x − 2|−2x + 3|x²|4|Une fonction affine de pente positive est strictement croissante.
Équations|Un artisan facture 35 € de déplacement et 30 € par heure. Le total est 125 €. Durée ?|3 h|4 h|2 h 30|5 h|Soustrais le forfait puis divise le reste par 30.
Fractions|Combien font 2/3 + 5/6 ?|3/2|7/9|7/6|5/9|Mets au même dénominateur. 4/6 + 5/6 = 9/6.
Factorisation|Factorise 9x² − 16.|(3x − 4)(3x + 4)|(3x − 4)²|(9x − 4)(x + 4)|(3x + 4)²|Identité remarquable a² − b² = (a − b)(a + b).
Puissances|10³ × 10⁻⁵ vaut…|0,01|100|0,001|10⁸|Additionne les exposants. 3 − 5 = −2.
Divisibilité|Quel est le PGCD de 36 et 48 ?|12|6|24|144|48 − 36 = 12 et 12 divise 36.
Géométrie|Triangle rectangle de côtés perpendiculaires 6 et 8. Hypoténuse ?|10|14|12|7|Le théorème de Pythagore donne √(36 + 64).
Probabilités|Un dé équilibré à six faces est lancé. Probabilité d’obtenir un multiple de 3 ?|1/3|1/2|1/6|2/3|Deux issues favorables sur six, 3 et 6.
Volumes|Combien de litres contient 0,035 m³ ?|35|350|3,5|0,35|Un mètre cube vaut mille litres.
#4
Suites|Complète 4, 7, 13, 25, …|49|48|50|37|Double le terme et retranche 1, ou double les écarts.
Ordre|Lou finit avant Sam. Jo finit après Sam et après Kim. Qui finit en dernier ?|Jo|Lou|Kim|Sam|Lou précède Sam qui précède Jo. Kim précède Jo aussi.
Parenté|La sœur de la mère de mon père est ma…|grand-tante|tante|cousine|belle-mère|La mère du père est la grand-mère. Sa sœur est la grand-tante.
Dominos|Complète [1/6] [2/5] [3/4] …|[4/3]|[3/5]|[5/4]|[4/4]|Le haut augmente de 1 et le bas diminue de 1.
Déduction|Tous les A sont B. Aucun B n’est C. Que déduire ?|Aucun A n’est C|Tous les C sont A|Tout B est A|Certains A sont C|L’ensemble A est inclus dans B, disjoint de C.
Placement|Trois livres différents. Le rouge est à gauche du vert, le bleu est entre eux. Ordre ?|Rouge, bleu, vert|Vert, bleu, rouge|Bleu, rouge, vert|Rouge, vert, bleu|Le bleu est au centre et le rouge précède le vert.
Alphabet|Complète B, E, I, N, …|T|R|S|U|Les rangs progressent de 3, 4, 5 puis 6.
Âges|Camille a 30 ans, Lise 10. Dans combien d’années Camille aura-t-elle le double de l’âge de Lise ?|10 ans|5 ans|15 ans|20 ans|Résous 30 + x = 2(10 + x).
#5
Consigne|« À partir du dossier, présentez les causes. » Que privilégier ?|Regrouper les facteurs en citant les pièces|Donner seulement son opinion|Résumer chaque texte dans l’ordre|Énumérer les solutions|Repère le verbe, le périmètre et la longueur attendue avant de rédiger.
Argumentation|« Selon vous, quelles actions proposer ? » Quel plan sert le mieux la réponse ?|Constat, mesures justifiées et limites|Recopie des titres|Définitions seules|Opinion sans preuve|Relie chaque mesure à un constat, à un public et à une condition de réussite.
Lecture de données|Une proportion passe de 12 % à 15 %. Comment décrire les deux variations ?|+3 points et +25 %|+3 % et +25 points|+15 % et +3 points|+27 % et +3 points|La différence est de 3 points et la variation relative vaut 3/12.
Missions de la DGFiP|Quelle mission relève de la DGFiP ?|Recouvrer les impôts|Fixer les taux de la BCE|Voter le budget de l’État|Juger les délits|Les services de la DGFiP assurent aussi la gestion comptable du secteur public local.
Mise en situation|Un proche demande des données fiscales sur un voisin. Que faire ?|Refuser et rappeler le secret professionnel|Vérifier discrètement|Communiquer le seul revenu|Demander son avis à un ami|Aucune consultation hors mission. En cas de doute sur une démarche, se rapprocher de sa hiérarchie.
`
let section
const cards=syllabus.trim().split('\n').flatMap(line=>{
 if(line.startsWith('#')){section=+line.slice(1);return []}
 const [id,q,a,b,c,d,why]=line.split('|')
 return [{id,q,a,choices:[a,b,c,d],why,s:section}]
})
 
function variant(c){
 const lv=logicVariant(c);if(lv)return lv
 const n=rand(8)+2,m=rand(9)+2
 function calc(q,value,unit,why){
   const fmt=v=>v.toLocaleString('fr-FR',{maximumFractionDigits:3})+unit
   return {...c,q,a:fmt(value),choices:[value,value+n,value-m,value+n+m].map(fmt),why}
 }
 switch(c.id){
 case 'Vitesse':return calc('On parcourt '+n*m+' km en '+m*6+' minutes. Quelle est la vitesse moyenne ?',10*n,' km/h','Divise la durée en minutes par 60, puis la distance par la durée en heures.')
 case 'Pourcentages':return calc('Un tarif monte de '+n*5+' % puis baisse de '+n*5+' %. Variation globale ?',-n*n/4,' %','Multiplie les deux coefficients. (1 + t)(1 − t) = 1 − t². Le taux t est exprimé en fraction.')
 case 'Médiane':{
 let a=[m,m+1,m+2,m+n+2,m+n+5,m+n+7]
 return calc('Quelle est la médiane de cette série ? '+shuffle(a).join(' • '),m+2+n/2,'','Ordonne les six nombres puis calcule la moyenne de '+a[2]+' et '+a[3]+'.')}
 case 'Échelles':return calc('Sur un plan au 1/'+n*100+', quelle distance réelle représentent '+m+' cm ?',m*n,' m','Multiplie la longueur par le dénominateur de l’échelle puis divise par 100 pour convertir les centimètres en mètres.')
 case 'Nombres premiers':{
 let a=String(shuffle([31,37,41,43,47,53,59,61,67,71,73,79,83,89,97])[0])
 return {...c,a,choices:[a,...shuffle(['33','39','49','51','57','63','69','77','81','87','91','93']).slice(0,3)],why:'Aucun nombre premier inférieur ou égal à la racine carrée de '+a+' ne le divise. Pour un nombre inférieur à 100, il suffit de tester 2, 3, 5 et 7.'}}
 case 'Balance commerciale':return calc('Un pays exporte pour '+(80+3*n)+' Md€ de biens et en importe pour '+(89+2*m)+' Md€. Quel solde ?',3*n-9-2*m,' Md€','Retranche les importations de biens des exportations. Un solde négatif indique un déficit commercial.')
 case 'Équations':return calc('Un artisan facture '+n*5+' € de forfait et 25 € par heure. Sa facture atteint '+(n*5+25*m)+' €. Combien d’heures a-t-il facturées ?',m,' h','Retire le forfait de '+n*5+' € puis divise par 25.')
 case 'Volumes':return calc('Combien de litres contient '+(n*m/1000).toLocaleString('fr')+' m³ ?',n*m,' L','Un mètre cube vaut 1 000 litres. Multiplie par 1 000.')
 case 'Suites':return calc('Complète la suite '+[0,1,3,7].map(x=>m+n*x).join(', ')+', …',m+15*n,'','Les écarts doublent à chaque étape. Le prochain est '+n*8+'.')
 case 'PIB':return calc('Une entreprise produit pour '+(100+5*n)+' € et utilise '+m*5+' € de consommations intermédiaires. Quelle valeur ajoutée ?',100+5*n-5*m,' €',c.why)
 default:return c
 }
}

// Logique : une nouvelle enigme a chaque passage, reponse calculee.
function logicVariant(c){
 const mk=(q,a,wrong,why)=>({...c,q,a,choices:[a,...[...new Set(wrong)].filter(w=>w!==a).slice(0,3)],why})
 switch(c.id){
 case 'Alphabet':{const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ',st=1+rand(2),p=[rand(4)];for(let i=0;i<4;i++)p.push(p[i]+st+i)
  return mk('Complète la suite '+p.slice(0,4).map(i=>L[i]).join(', ')+', …',L[p[4]],[L[p[4]-1],L[p[4]+1],L[p[4]+2]],'Compte les rangs : les écarts valent +'+st+', +'+(st+1)+', +'+(st+2)+', donc ensuite +'+(st+3)+'.')}
 case 'Âges':{const x=1+rand(15),b=2+rand(10),k=2+rand(2),a=k*(b+x)-x,f=['le double','le triple'][k-2]
  return mk('Paul a '+a+' ans, Léa '+b+' ans. Dans combien d’années Paul aura-t-il '+f+' de l’âge de Léa ?',x+' ans',[x+1+' ans',x+2+' ans',(x>1?x-1:x+3)+' ans'],'Résous '+a+' + x = '+k+'('+b+' + x). On trouve x = '+x+'.')}
 case 'Dominos':{const t=rand(3),u=4+rand(3),d=(a,b)=>'['+a+'/'+b+']'
  return mk('Complète '+[0,1,2].map(i=>d(t+i,u-i)).join(' ')+' …',d(t+3,u-3),[d(t+3,u-2),d(t+2,u-3),d(u-3,t+3),d(t+4,u-4)],'Le haut augmente de 1 et le bas diminue de 1.')}
 case 'Ordre':{const o=shuffle(['Mike','Paul','Brian','Liam','Inès','Sofia']).slice(0,4),cl=shuffle([0,1,2].map(i=>o[i]+' a fini avant '+o[i+1]+'.'))
  return mk(cl.join(' ')+' Qui a terminé en dernier ?',o[3],o.slice(0,3),'En enchaînant les indices : '+o.join(', ')+'.')}
 case 'Placement':{const p=shuffle(['rouge','vert','bleu']),[x,y]=shuffle([p[0],p[2]]),s=a=>a.map(v=>v[0].toUpperCase()+v.slice(1)).join(', '),ok=s(p),all=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(i=>s(i.map(k=>p[k])))
  return mk('Trois livres sont rangés. Le '+p[1]+' est au milieu. Le '+(x===p[0]?x+' est à gauche du '+y:y+' est à droite du '+x)+'. Quel ordre, de gauche à droite ?',ok,shuffle(all),'Le '+p[1]+' est au centre, il ne reste qu’une place pour chacun des deux autres.')}
 case 'Parenté':{const n=2+rand(3),g=Array.from({length:n},()=>rand(2)),w=['père','mère'],term=(k,s)=>k===1?w[s]:'arrière-'.repeat(Math.max(0,k-2))+'grand-'+w[s]
  const phrase=('Le '+g.map(s=>w[s]).join(' de la ')).replace(/de la père/g,'du père').replace(/^Le mère/,'La mère')+' de votre '+['père','mère'][rand(2)]
  return mk(phrase+' est votre…',term(n+1,g[0]),[term(n,g[0]),term(n+2,g[0]),term(n+1,1-g[0])],'Compte les générations : '+(n+1)+' au-dessus de toi. Au-delà de deux, on ajoute « arrière- ».')}
 case 'Déduction':{const [a,b,d]=shuffle(['zorbs','plins','krons','fiutes','malks','tosses']),t=rand(2)
  return t?mk('Tous les '+a+' sont des '+b+'. Aucun '+b.slice(0,-1)+' n’est un '+d.slice(0,-1)+'. Que déduire ?','Aucun '+a.slice(0,-1)+' n’est un '+d.slice(0,-1),['Certains '+a+' sont des '+d,'Tous les '+d+' sont des '+a,'Tous les '+b+' sont des '+a],'Les '+a+' sont inclus dans les '+b+', eux-mêmes séparés des '+d+'.')
   :mk('Tous les '+a+' sont des '+b+'. Tous les '+b+' sont des '+d+'. Que déduire ?','Tous les '+a+' sont des '+d,['Tous les '+d+' sont des '+a,'Aucun '+a.slice(0,-1)+' n’est un '+d.slice(0,-1),'Certains '+d+' ne sont pas des '+b],'L’inclusion se transmet : '+a+' ⊂ '+b+' ⊂ '+d+'.')}
 }
}
