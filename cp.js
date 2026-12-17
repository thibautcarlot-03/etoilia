/* Exercices de maths du CP (programme officiel, BO n° 41 du 31 octobre 2024, annexe 4).
   Ces thèmes portent lv:['CP'] : ils n'apparaissent QUE pour un enfant inscrit en CP,
   et les thèmes du CE2 n'apparaissent pas pour lui. Tous sont VERROUILLÉS au départ :
   on les ouvre dans Espace parents → 🔓 Programme, au fil de l'année.
   Nombres jusqu'à 100 seulement ; QLV (0 plus facile, 1 normal, 2 Défi) règle la taille des nombres. */
(function(){
const R=(a,b)=>rand(a,b),P=a=>pick(a),MIX=a=>shuffle(a);
const uniq=a=>[...new Set(a)];
const four=(ans,pool)=>MIX([ans,...MIX(uniq(pool.map(String)).filter(x=>x!==String(ans))).slice(0,3)]);
const NAMES=[['Léo','il'],['Inès','elle'],['Adam','il'],['Lina','elle'],['Noah','il'],['Zoé','elle'],['Tom','il'],['Mila','elle'],['Yanis','il'],['Nina','elle'],['Hugo','il'],['Rose','elle']];
const EMO=[['🍎','pommes'],['🐟','poissons'],['⭐','étoiles'],['🎈','ballons'],['🌸','fleurs'],['🐞','coccinelles'],['🍓','fraises'],['🚗','voitures'],['🦋','papillons'],['🧸','nounours'],['🍪','biscuits'],['🐣','poussins']];
const de=w=>/^[aeéiou]/i.test(w)?'d’'+w:'de '+w;

/* ---------- Nombres en lettres (orthographe rectifiée : tous les traits d'union) ---------- */
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
const D=['','','vingt','trente','quarante','cinquante','soixante'];
function enLettres(n){if(n<20)return U[n];if(n===100)return 'cent';
  if(n<70){const d=Math.floor(n/10),u=n%10;return D[d]+(u===0?'':u===1?'-et-un':'-'+U[u])}
  if(n<80)return n===71?'soixante-et-onze':'soixante-'+U[n-60];
  return 'quatre-vingt'+(n===80?'s':'-'+U[n-80])}

/* ---------- Dessins ---------- */
const svg=(w,h,inner,mw)=>`<svg viewBox="0 0 ${w} ${h}" width="${mw||w}" style="max-width:100%;height:auto;display:block;margin:10px auto">${inner}</svg>`;
/* barres de dix cubes + cubes isolés */
function cubes(diz,un){const c=14,g=6;let s='',x=4;
  for(let i=0;i<diz;i++){for(let j=0;j<10;j++)s+=`<rect x="${x}" y="${4+j*c}" width="${c}" height="${c}" fill="#4dabf7" stroke="#1c6fb5" stroke-width="1.5" rx="2"/>`;x+=c+g}
  x+=8;for(let i=0;i<un;i++){const col=Math.floor(i/5),row=i%5;s+=`<rect x="${x+col*(c+4)}" y="${4+(9-row)*c}" width="${c}" height="${c}" fill="#ff8fc7" stroke="#c2386f" stroke-width="1.5" rx="2"/>`}
  const w=x+Math.ceil(Math.max(un,1)/5)*(c+4)+4;return svg(w,c*10+8,s,Math.min(360,w*1.6))}
/* collection d'objets, rangés par lignes de 5 (plus facile à compter) */
const collec=(n,e)=>`<div style="font-size:30px;line-height:1.35;max-width:260px;margin:8px auto;letter-spacing:4px">${Array.from({length:n},(_,i)=>e+((i+1)%5===0?'<br>':'')).join('')}</div>`;
/* règle graduée en cm avec un trait au-dessus */
function regle(len){const k=26,W=13*k+20;let s=`<rect x="10" y="40" width="${12*k+10}" height="36" fill="#fff3bf" stroke="#c9a227" rx="4"/>`;
  for(let i=0;i<=12;i++){s+=`<line x1="${15+i*k}" y1="40" x2="${15+i*k}" y2="56" stroke="#3b2f5c" stroke-width="2"/><text x="${15+i*k}" y="71" font-size="12" text-anchor="middle" fill="#3b2f5c">${i}</text>`}
  s+=`<line x1="15" y1="22" x2="${15+len*k}" y2="22" stroke="#ff5fa2" stroke-width="6" stroke-linecap="round"/>`;return svg(W,80,s,620)}
const FORMES={
 carré:'<rect x="30" y="20" width="80" height="80" fill="#4dabf7" stroke="#1c6fb5" stroke-width="3"/>',
 rectangle:'<rect x="10" y="35" width="120" height="55" fill="#69db7c" stroke="#2b8a3e" stroke-width="3"/>',
 triangle:'<polygon points="70,15 125,105 15,105" fill="#ffd43b" stroke="#c9a227" stroke-width="3"/>',
 disque:'<circle cx="70" cy="60" r="45" fill="#ff8fc7" stroke="#c2386f" stroke-width="3"/>'};

/* ================= 1. Compter ================= */
function genCompter(){const max=QLV===0?10:QLV===2?30:20,n=R(3,max),[e,w]=P(EMO),t=`Combien y a-t-il ${de(w)} ?`;
  return{title:'Compter',html:`${t}${collec(n,e)}`,speak:t,kind:'number',answer:n,
   hints:['Compte chaque ligne : il y en a 5 par ligne pleine.','Compte de 5 en 5 pour les lignes pleines, puis ajoute les autres un par un.']}}

/* ================= 2. Dizaines et unités ================= */
function genDizaines(){const max=QLV===0?5:9,v=R(0,4);let d=R(1,max),u=R(0,9);const n=d*10+u;
  if(v===0)return{title:'Dizaines et unités',html:`Combien y a-t-il de cubes ?${cubes(d,u)}<span class="small">Une barre bleue = 10 cubes.</span>`,speak:'Combien y a-t-il de cubes ? Une barre bleue égale 10 cubes.',kind:'number',answer:n,
   hints:['Une barre bleue, c’est une dizaine : 10 cubes.',`Compte de 10 en 10 pour les barres, puis ajoute les cubes roses.`]};
  if(v===1)return{title:'Dizaines et unités',html:`${d} dizaine${d>1?'s':''} et ${u} unité${u>1?'s':''}, c’est quel nombre ?`,kind:'number',answer:n,
   hints:['Le chiffre des dizaines s’écrit à gauche, celui des unités à droite.',`${d} dizaine${d>1?'s':''}, c’est ${d*10}.`]};
  if(v===2)return{title:'Dizaines et unités',html:`Dans le nombre <b>${n}</b>, combien y a-t-il de <b>dizaines</b> ?`,kind:'number',answer:d,
   hints:['Le chiffre des dizaines est celui de gauche.',`${n}, c’est ${d*10} + ${u}.`]};
  if(v===3)return{title:'Dizaines et unités',html:`Dans le nombre <b>${n}</b>, quel est le chiffre des <b>unités</b> ?`,kind:'number',answer:u,
   hints:['Le chiffre des unités est celui de droite.',`${n}, c’est ${d} dizaines et … unités.`]};
  if(u===0)u=R(1,9);const m=d*10+u;
  return{title:'Dizaines et unités',html:`${d*10} + ${u} = ?`,speak:`Combien font ${d*10} plus ${u} ?`,kind:'number',answer:m,
   hints:[`${d*10}, ce sont ${d} dizaines.`,`On écrit le chiffre des dizaines, puis ${u} pour les unités.`]}}

/* ================= 3. La suite des nombres ================= */
function genSuite(){const max=QLV===0?30:QLV===2?100:60,v=R(0,4);
  if(v===0){const n=R(1,max-1);return{title:'La suite des nombres',html:`Quel nombre vient <b>juste après</b> ${n} ?`,kind:'number',answer:n+1,hints:['Juste après, c’est le nombre suivant quand on compte.',`${n} + 1 = ?`]}}
  if(v===1){const n=R(2,max);return{title:'La suite des nombres',html:`Quel nombre vient <b>juste avant</b> ${n} ?`,kind:'number',answer:n-1,hints:['Juste avant, c’est le nombre qu’on dit avant quand on compte.',`${n} − 1 = ?`]}}
  const pas=v===2?2:v===3?10:1,rebours=v===4,len=5,start=rebours?R(len+2,max):R(0,Math.max(1,max-pas*len)),seq=[];
  for(let i=0;i<len;i++)seq.push(rebours?start-i:start+i*pas);const hole=R(1,len-1),ans=seq[hole];
  const txt=seq.map((x,i)=>i===hole?'<b>?</b>':x).join(' ; ');
  return{title:'La suite des nombres',html:`Quel nombre manque ?<div style="font-size:30px;margin:12px 0">${txt}</div>`,speak:`Quel nombre manque ? ${seq.map((x,i)=>i===hole?'…':x).join(', ')}`,kind:'number',answer:ans,
   hints:[rebours?'Ici on compte à rebours : chaque nombre a 1 de moins.':pas===1?'Chaque nombre a 1 de plus que le précédent.':`On avance de ${pas} en ${pas}.`,`Regarde le nombre juste avant le point d’interrogation.`]}}

/* ================= 4. Les nombres en lettres (jusqu'à 50) ================= */
function genLettres(){const max=QLV===0?20:QLV===2?69:50,n=R(QLV===0?1:11,max),w=enLettres(n);
  const near=[n+1,n-1,n+10,n-10,(n%10)*10+Math.floor(n/10),n+2].filter(x=>x>0&&x<=99&&x!==n);
  if(Math.random()<0.5)return{title:'Les nombres en lettres',html:`Comment s’écrit en chiffres : <b>${w}</b> ?`,speak:`Comment s’écrit en chiffres : ${w} ?`,kind:'number',answer:n,
   hints:['Cherche d’abord la dizaine : vingt, trente, quarante…','Puis écris le chiffre des unités.']};
  return{title:'Les nombres en lettres',html:`Comment s’écrit <b>${n}</b> en lettres ?`,speak:`Comment s’écrit ${n} en lettres ?`,nosay:1,kind:'choice',choices:four(w,near.map(enLettres)),answer:w,
   hints:[`${n}, c’est ${n<20?'un nombre spécial à connaître par cœur':Math.floor(n/10)*10+' + '+n%10}.`,'Attention à ne pas inverser les dizaines et les unités.']}}

/* ================= 5. Comparer et ranger ================= */
function genCompar(){const max=QLV===0?30:100,v=R(0,2);
  if(v===0){let a=R(1,max),b=Math.random()<0.15?a:R(1,max);if(Math.random()<0.4&&a>=10)b=(a%10)*10+Math.floor(a/10)||b;const s=a<b?'<':a>b?'>':'=';
   return{title:'Comparer',html:`Quel signe faut-il mettre ?<div style="font-size:36px;margin:10px 0">${a} … ${b}</div>`,speak:`Quel signe faut-il mettre entre ${a} et ${b} ?`,kind:'choice',choices:['<','>','='],answer:s,
    hints:['Regarde d’abord les dizaines : le nombre qui a le plus de dizaines est le plus grand.','La pointe du signe montre toujours le plus petit nombre.']}}
  const ns=[];while(ns.length<4){const x=R(1,max);if(!ns.includes(x))ns.push(x)}const big=v===1,ans=String(big?Math.max(...ns):Math.min(...ns));
  return{title:'Comparer',html:`Quel est le <b>plus ${big?'grand':'petit'}</b> nombre ?`,kind:'choice',choices:MIX(ns.map(String)),answer:ans,
   hints:['Compare d’abord les dizaines.','Si deux nombres ont les mêmes dizaines, compare les unités.']}}

/* ================= 6. Tables d'addition (égalités à trou) ================= */
function genTablesAdd(){const a=R(0,10),b=R(QLV===0?0:1,10),c=a+b,v=R(0,3);
  if(v===0)return{title:'Tables d’addition',html:`${a} + ${b} = ?`,speak:`Combien font ${a} plus ${b} ?`,kind:'number',answer:c,hints:['Pars du plus grand nombre et avance du plus petit.',b>=5&&a>=5?'Pense au 10 : complète jusqu’à 10, puis ajoute le reste.':'Tu peux t’aider de tes doigts.']};
  if(v===1)return{title:'Tables d’addition',html:`${a} + ? = ${c}`,speak:`${a} plus combien font ${c} ?`,kind:'number',answer:b,hints:[`Combien faut-il ajouter à ${a} pour arriver à ${c} ?`,`Compte à partir de ${a} jusqu’à ${c}.`]};
  if(v===2)return{title:'Tables d’addition',html:`${c} = ${a} + ?`,speak:`${c} égale ${a} plus combien ?`,kind:'number',answer:b,hints:['Le signe = veut dire « c’est pareil ».',`Combien faut-il ajouter à ${a} pour avoir ${c} ?`]};
  const x=R(1,9);return{title:'Compléments à 10',html:`${x} + ? = 10`,speak:`${x} plus combien font 10 ?`,kind:'number',answer:10-x,hints:['Les amoureux de 10 : 1 et 9, 2 et 8, 3 et 7, 4 et 6, 5 et 5.','Compte sur tes doigts ce qu’il manque pour arriver à 10.']}}

/* ================= 7. Doubles et moitiés (liste du programme de CP) ================= */
function genDoubleCP(){const v=R(0,3);
  if(v===0){const n=R(1,10);return{title:'Les doubles',html:`Quel est le double de ${n} ?`,kind:'number',answer:2*n,hints:['Le double, c’est le nombre ajouté à lui-même.',`${n} + ${n} = ?`]}}
  if(v===1&&QLV>0){const n=P([20,30,40,50]);return{title:'Les doubles',html:`Quel est le double de ${n} ?`,kind:'number',answer:2*n,hints:['Le double, c’est le nombre ajouté à lui-même.',`Le double de ${n/10} est ${n/5} : le double de ${n/10} dizaines, c’est ${n/5} dizaines.`]}}
  if(v===3&&QLV>0){const n=P([40,60,80,100]);return{title:'Les moitiés',html:`Quelle est la moitié de ${n} ?`,kind:'number',answer:n/2,hints:['La moitié, c’est partager en 2 parts égales.',`Quel nombre ajouté à lui-même donne ${n} ?`]}}
  const n=R(1,10)*2;return{title:'Les moitiés',html:`Quelle est la moitié de ${n} ?`,kind:'number',answer:n/2,hints:['La moitié, c’est partager en 2 parts égales.',`Quel nombre ajouté à lui-même donne ${n} ?`]}}

/* ================= 8. Calcul mental (procédures du programme de CP) ================= */
function genMentalCP(){const E=QLV===0,v=R(0,E?3:7);
  const q=(h,a,hints)=>({title:'Calcul mental',html:h,speak:/= \?$/.test(h)?'Combien font '+h.replace('= ?','').replace('+','plus').replace('−','moins').trim()+' ?':h,kind:'number',answer:a,hints});
  if(v===0){const n=R(3,E?30:97),k=R(1,2),s=Math.random()<0.5;return s?q(`${n} − ${k} = ?`,n-k,['Enlever 1, c’est dire le nombre juste avant.',k===2?'Enlève 1, puis encore 1.':'Quel nombre vient juste avant ?']):q(`${n} + ${k} = ?`,n+k,['Ajouter 1, c’est dire le nombre juste après.',k===2?'Ajoute 1, puis encore 1.':'Quel nombre vient juste après ?'])}
  if(v===1){const n=R(12,E?50:89),s=Math.random()<0.5;return s?q(`${n} − 10 = ?`,n-10,['Enlever 10, c’est enlever une dizaine.','Le chiffre des dizaines baisse de 1, les unités ne changent pas.']):q(`${n} + 10 = ?`,n+10,['Ajouter 10, c’est ajouter une dizaine.','Le chiffre des dizaines augmente de 1, les unités ne changent pas.'])}
  if(v===2){const n=R(1,8)*10+R(1,9),k=R(1,9-Math.floor(n/10))*10;return k>0?q(`${n} + ${k} = ?`,n+k,[`${k}, c’est ${k/10} dizaine${k>10?'s':''}.`,'Ajoute aux dizaines, les unités ne changent pas.']):q(`${n} + 10 = ?`,n+10,['Ajouter 10, c’est ajouter une dizaine.','Les unités ne changent pas.'])}
  if(v===3){const a=R(1,8)*10+R(1,4),b=R(1,9-a%10);return q(`${a} + ${b} = ?`,a+b,['On ne change pas de dizaine ici.',`Calcule seulement les unités : ${a%10} + ${b}.`])}
  if(v===4){const n=R(1,9)*10+R(1,9);return{title:'Calcul mental',html:`Combien faut-il ajouter à <b>${n}</b> pour arriver à la dizaine suivante ?`,kind:'number',answer:10-n%10,hints:[`La dizaine suivante, c’est ${Math.ceil(n/10)*10}.`,`Pense aux compléments à 10 : ${n%10} + ? = 10.`]}}
  if(v===5){const n=R(1,8)*10+R(2,8);return q(`${n} + 9 = ?`,n+9,['Ajouter 9, c’est ajouter 10 puis enlever 1.',`${n} + 10 = ${n+10}, puis enlève 1.`])}
  if(v===6){const a=R(1,8)*10+R(5,9),b=R(10-a%10+1,9);return q(`${a} + ${b} = ?`,a+b,[`Va d’abord jusqu’à ${Math.ceil(a/10)*10} : il faut ajouter ${10-a%10}.`,`Puis ajoute ce qu’il reste : ${b} − ${10-a%10} = ${b-(10-a%10)}.`])}
  const d=R(2,9)*10,k=R(1,9);return q(`${d} − ${k} = ?`,d-k,['Casse une dizaine : elle devient 10 unités.',`${d} − ${k} : il reste ${d/10-1} dizaines et ${10-k} unités.`])}

/* ================= 9. Petits problèmes (nombres jusqu'à 100 ; 2 étapes et partages jusqu'à 30) ================= */
const PBS=[
 ()=>{const[n,il]=P(NAMES),a=R(15,60),b=R(3,a-5);return[`${n} avait ${a} billes. ${il==='il'?'Il':'Elle'} en perd ${b}. Combien de billes lui reste-t-il ?`,a-b,'On enlève : le nombre doit diminuer.']},
 ()=>{const[n,il]=P(NAMES),a=R(10,50),b=R(5,40);return[`${n} a ${a} images. Un copain lui en donne ${b}. Combien d’images ${n} a-t-${il} maintenant ?`,a+b,'On ajoute : le nombre doit augmenter.']},
 ()=>{const a=R(20,60),b=R(5,a-5);return[`Dans le bus, il y a ${a} enfants. ${b} enfants descendent. Combien d’enfants reste-t-il dans le bus ?`,a-b,'Des enfants partent : on enlève.']},
 ()=>{const t=R(20,50),r=R(5,t-8);return[`Il y a ${t} fleurs dans le jardin : ${r} sont rouges et les autres sont jaunes. Combien y a-t-il de fleurs jaunes ?`,t-r,`On cherche la partie qui manque : ${r} + ? = ${t}.`]},
 ()=>{const a=R(25,60),b=R(5,a-10);return[`Il y avait ${a} oiseaux dans l’arbre. Il n’en reste plus que ${b}. Combien d’oiseaux se sont envolés ?`,a-b,`Le mot « plus » est un piège : on cherche ce qui manque entre ${b} et ${a}.`]},
 ()=>{const m=R(3,9),r=R(5,20);return[`Dans la boîte, il y avait des bonbons. J’en ai mangé ${m} et il en reste ${r}. Combien y avait-il de bonbons au début ?`,m+r,'Au début, il y en avait plus : ceux mangés + ceux qui restent.']},
 ()=>{const[n,il]=P(NAMES),p=R(3,15),a=R(20,50);return[`${n} a ${a} €. ${il==='il'?'Il':'Elle'} achète un livre à ${p} €. Combien d’argent lui reste-t-il ?`,a-p,'On dépense de l’argent : on enlève.']},
 ()=>{const a=R(10,30),b=R(10,30),c=R(5,20);return[`Dans un train, il y a ${a} passagers dans le premier wagon, ${b} dans le deuxième et ${c} dans le troisième. Combien y a-t-il de passagers en tout ?`,a+b+c,'On ajoute les trois wagons. Commence par les dizaines.']},
 ()=>{const a=R(15,29),d=R(3,9),m=R(2,8);return[`Il y avait ${a} enfants dans le bus. Au premier arrêt, ${d} enfants descendent. Au deuxième arrêt, ${m} enfants montent. Combien d’enfants y a-t-il dans le bus maintenant ?`,a-d+m,'Fais-le en deux étapes : d’abord ceux qui descendent, puis ceux qui montent.']},
 ()=>{const t=R(18,30),x=R(3,8),y=R(3,8);return[`Il y a ${t} livres : ${x} albums, ${y} bandes dessinées, et le reste sont des documentaires. Combien y a-t-il de documentaires ?`,t-x-y,`Calcule d’abord ${x} + ${y}, puis cherche ce qu’il manque pour aller à ${t}.`]},
 ()=>{const p=R(2,5),k=P([2,3,4,5,10]);return[`Paul apporte ${p} paquets de biscuits. Il y a ${k} biscuits dans chaque paquet. Combien y a-t-il de biscuits en tout ?`,p*k,`C’est ${p} fois ${k} : ${Array(p).fill(k).join(' + ')}. Tu peux dessiner des croix.`]},
 ()=>{const e=P([2,3,4,5]),n=R(2,6);return[`Il y a ${e*n} élèves. On fait des équipes de ${e} élèves. Combien y aura-t-il d’équipes ?`,n,`Dessine ${e*n} croix et entoure des groupes de ${e}.`]},
 ()=>{const k=P([2,3]),n=R(3,8);return[`${k===2?'Deux':'Trois'} enfants se partagent ${k*n} images. Chacun doit en avoir autant. Combien d’images aura chaque enfant ?`,n,`Distribue les images une par une à chaque enfant, comme aux cartes.`]},
];
const PBS_E=PBS.filter((_,i)=>[0,1,2,3,6,10].includes(i));
function genPbCP(){const r=P(QLV===0?PBS_E:PBS)();return{title:'Problème',html:r[0],kind:'number',answer:r[1],
  hints:['Raconte l’histoire avec tes mots : est-ce qu’on ajoute, on enlève, ou on partage ?',r[2]]}}

/* ================= 10. Les rangs (ordinaux, suites répétitives) ================= */
const ORD=['','premier','deuxième','troisième','quatrième','cinquième','sixième','septième','huitième','neuvième','dixième','onzième','douzième','treizième','quatorzième','quinzième','seizième','dix-septième','dix-huitième','dix-neuvième','vingtième'];
function genRangs(){const v=R(0,2);
  if(v===0){const F=MIX(['🚗','🚌','🚲','🚚','🚜','🛵','🚓','🚑']).slice(0,6),k=R(1,6);
   return{title:'Les rangs',html:`Dans la file, en partant de la gauche, quel est le <b>${ORD[k]}</b> véhicule ?<div style="font-size:44px;margin:10px 0;letter-spacing:6px">${F.join(' ')}</div>`,speak:`Dans la file, en partant de la gauche, quel est le ${ORD[k]} véhicule ?`,kind:'choice',choices:four(F[k-1],F),answer:F[k-1],
    hints:['Commence à compter par celui qui est tout à gauche : c’est le premier.',`Compte : premier, deuxième, troisième… jusqu’au ${ORD[k]}.`]}}
  if(v===1){const n=R(4,9),k=R(2,n);return{title:'Les rangs',html:`${n} personnes font la queue. Je suis le <b>${ORD[k]}</b> dans la file. Combien de personnes y a-t-il <b>devant moi</b> ?`,kind:'number',answer:k-1,
   hints:['Si je suis le premier, il n’y a personne devant moi.',`Le ${ORD[k]}, c’est la place n° ${k} : combien de places avant ?`]}}
  const motif=P([['A','B'],['🔴','🔵'],['A','B','C'],['⭐','🌙','☀️'],['1','2','3','4']]),k=R(QLV===0?6:10,20),seq=[];for(let i=0;i<8;i++)seq.push(motif[i%motif.length]);
  const ans=motif[(k-1)%motif.length];
  return{title:'Les rangs',html:`Voici une suite qui se répète :<div style="font-size:30px;margin:10px 0">${seq.join(' ')} …</div>Quel est le <b>${ORD[k]}</b> élément ?`,speak:`Voici une suite qui se répète. Quel est le ${ORD[k]} élément ?`,kind:'choice',choices:MIX(motif.slice()),answer:ans,
   hints:[`Le motif ${motif.join(' ')} revient tous les ${motif.length}.`,'Continue la suite sur ton ardoise en numérotant chaque élément.']}}

/* ================= 11. La monnaie (euros entiers jusqu'à 100) ================= */
const BI=v=>v>=5?`un billet de ${v} €`:`une pièce de ${v} €`;
function genMonnaieCP(){const v=R(0,2),E=QLV===0;
  if(v===0){const vals=E?[10,5,2,1]:[20,10,5,2,1],parts=[];let tot=0;for(const x of MIX(vals).slice(0,R(2,3))){const k=R(1,x>=10?3:2);tot+=k*x;parts.push(`${k} ${x>=5?'billet':'pièce'}${k>1?'s':''} de ${x} €`)}
   return{title:'La monnaie',html:`Dans ma tirelire, j’ai ${parts.slice(0,-1).join(', ')} et ${parts[parts.length-1]}. Combien d’euros ai-je ?`,kind:'number',answer:tot,
    hints:['Compte d’abord les billets, puis les pièces.','Deux billets de 10 €, c’est 20 €.']}}
  if(v===1){const a=R(3,E?20:60),b=a+R(1,E?8:25),o=P(['un ballon','une poupée','un livre','une petite voiture','un puzzle','un jeu']),o2=P(['une toupie','un dessin animé','des crayons','une peluche']);
   return{title:'La monnaie',html:`${o[0].toUpperCase()+o.slice(1)} coûte ${a} €, ${o2} coûte ${b} €. Quel est l’objet le <b>moins cher</b> ?`,kind:'choice',choices:MIX([o,o2]),answer:o,hints:['Le moins cher, c’est celui qui coûte le moins d’euros.',`Compare ${a} et ${b}.`]}}
  const p=R(11,E?30:89),b10=Math.floor(p/10),r=p%10;
  return{title:'La monnaie',html:`Je veux payer <b>${p} €</b> avec des billets de 10 € et des pièces de 1 €, en utilisant le moins possible de billets et de pièces. Combien de <b>billets de 10 €</b> me faut-il ?`,kind:'number',answer:b10,
   hints:['Un billet de 10 €, c’est une dizaine.',`${p}, c’est ${b10} dizaines et ${r} unités.`]}}

/* ================= 12. L'heure (heures entières) ================= */
function genHeureCP(){const h=R(1,12),ans=h+' h';
  if(Math.random()<0.6){const opts=new Set([ans]);for(const c of MIX([h%12+1,h===1?12:h-1,P([1,2,3,4,5,6,7,8,9,10,11,12]),12]))if(opts.size<3)opts.add(c+' h');
   return{title:'Lire l’heure',html:`Quelle heure est-il ? ${clockSVG(h,0)}<span class="small">La petite aiguille noire montre l’heure. La grande aiguille rose est sur le 12.</span>`,speak:'Quelle heure est-il ? La petite aiguille noire montre l’heure. La grande aiguille rose est sur le 12.',kind:'choice',choices:MIX([...opts]),answer:ans,
    hints:['Quand la grande aiguille est sur le 12, c’est une heure pile.','Regarde le chiffre montré par la petite aiguille.']}}
  const m=P([['Je me lève le matin à',7],['Je déjeune à la cantine à',12],['Je goûte à',16],['Je me couche à',20]]);
  return{title:'Lire l’heure',html:`${m[0]} quelle heure ?`,kind:'choice',choices:MIX([m[1]+' h',...MIX([2,3,10,14,18,23].filter(x=>Math.abs(x-m[1])>2)).slice(0,2).map(x=>x+' h')]),answer:m[1]+' h',
   hints:['Pense à ta journée : le matin, le midi, le soir.','La nuit, on dort : on ne se lève pas à 2 h !']}}

/* ================= 13. Formes et solides ================= */
const SOL=[['🎲','un cube'],['📦','un pavé'],['⚽','une boule'],['🥫','un cylindre'],['🍦','un cône']];
function genFormes(){if(Math.random()<0.6){const k=P(Object.keys(FORMES)),nm=k==='disque'?'un disque':k==='carré'?'un carré':k==='rectangle'?'un rectangle':'un triangle';
   return{title:'Les formes',html:`Comment s’appelle cette forme ?${svg(140,120,FORMES[k],170)}`,speak:'Comment s’appelle cette forme ?',kind:'choice',choices:MIX(['un carré','un rectangle','un triangle','un disque']),answer:nm,
    hints:['Compte les côtés : un triangle en a 3, un carré et un rectangle en ont 4.','Le carré a 4 côtés de la même longueur. Le disque est tout rond.']}}
  const s=P(SOL);return{title:'Les solides',html:`Quelle est la forme de cet objet ?<div style="font-size:64px;margin:10px 0">${s[0]}</div>`,speak:'Quelle est la forme de cet objet ?',kind:'choice',choices:four(s[1],SOL.map(x=>x[1])),answer:s[1],
   hints:['Une boule roule dans tous les sens. Un cube a 6 faces carrées.','Un pavé ressemble à une boîte à chaussures, un cylindre à une boîte de conserve.']}}

/* ================= 14. Longueurs et masses ================= */
const EST=[['une trousse','20 cm',['2 cm','1 m']],['une gomme','3 cm',['30 cm','1 m']],['une porte','2 m',['20 cm','2 cm']],['un crayon','15 cm',['1 cm','1 m']],['une table de classe','1 m',['10 cm','1 cm']],['un doigt','5 cm',['50 cm','1 m']]];
const LOURD=[['un éléphant','une souris'],['une valise pleine','une plume'],['un vélo','un crayon'],['une pastèque','une cerise'],['un dictionnaire','une feuille']];
function genLongueur(){const v=R(0,2);
  if(v===0){const n=R(2,QLV===0?8:12);return{title:'Mesurer',html:`Combien de centimètres mesure le trait rose ?${regle(n)}`,speak:'Combien de centimètres mesure le trait rose ?',kind:'number',answer:n,
   hints:['Le trait commence au 0 de la règle.','Lis le nombre écrit sous le bout du trait : ce sont des centimètres.']}}
  if(v===1){const e=P(EST);return{title:'Les longueurs',html:`Combien mesure plutôt <b>${e[0]}</b> ?`,kind:'choice',choices:MIX([e[1],...e[2]]),answer:e[1],
   hints:['1 cm, c’est à peu près la largeur d’un doigt. 1 m, c’est un grand pas.','Imagine l’objet à côté de ta règle de 20 cm.']}}
  const p=P(LOURD),heavy=Math.random()<0.5;return{title:'Les masses',html:`Lequel est le plus <b>${heavy?'lourd':'léger'}</b> ?`,kind:'choice',choices:MIX(p.slice()),answer:heavy?p[0]:p[1],
   hints:['Imagine que tu portes chaque objet dans tes bras.','Lourd = difficile à porter ; léger = facile à porter.']}}

/* Ordre : à peu près celui de l'année (périodes 1 à 5) */
const T=(id,label,ic,gen,d)=>({id:'cp-'+id,label,ic,gen,n:5,lock:1,lv:['CP'],d}); /* n:5 = sessions de 5 questions au CP */
window.CP={maths:[
 T('compter','Compter','🍎',genCompter,'Compter une collection (jusqu’à 20, puis 30)'),
 T('tables','Tables d’addition','➕',genTablesAdd,'Tables d’addition et compléments à 10, « égalités à trou »'),
 T('dizaines','Dizaines et unités','🧱',genDizaines,'Barres de dix et cubes, valeur des chiffres'),
 T('suite','La suite des nombres','🔢',genSuite,'Avant, après, de 2 en 2, de 10 en 10, à rebours'),
 T('compar','Comparer et ranger','⚖️',genCompar,'Signes <, >, = ; plus grand, plus petit'),
 T('double','Doubles et moitiés','🪞',genDoubleCP,'Doubles de 1 à 10 et de 20 à 50, moitiés jusqu’à 20 et de 40, 60, 80, 100'),
 T('mental','Calcul mental','⚡',genMentalCP,'+1, +2, ±10, + dizaines, complément à la dizaine, +9, 47 + 8, 50 − 6'),
 T('pb','Petits problèmes','🧩',genPbCP,'Ajouter, enlever, partager (nombres jusqu’à 100)'),
 T('lettres','Les nombres en lettres','🔤',genLettres,'Lire et écrire les nombres en lettres jusqu’à 50'),
 T('rangs','Premier, deuxième…','🥇',genRangs,'Les rangs (ordinaux) et les suites qui se répètent'),
 T('monnaie','La monnaie','💶',genMonnaieCP,'Euros jusqu’à 100 (période 2 ou 3)'),
 T('heure','Lire l’heure','🕒',genHeureCP,'Heures entières seulement'),
 T('formes','Formes et solides','🔺',genFormes,'Carré, rectangle, triangle, disque ; cube, pavé, boule…'),
 T('longueur','Longueurs et masses','📏',genLongueur,'Mesurer en cm avec la règle ; lourd, léger')
]};
})();
