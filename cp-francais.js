/* Français du CP (programme officiel, BO n° 41 du 31 octobre 2024, annexe 3).
   Thèmes lv:['CP'] : visibles seulement pour un enfant inscrit en CP. Tous VERROUILLÉS au départ
   (Espace parents → 🔓 Programme). L'ordre des sons dépend de la méthode de la classe : le parent
   ouvre les thèmes au fur et à mesure.
   La voix lit des MOTS ENTIERS et des phrases (jamais un son seul, mal prononcé par les tablettes).
   q.say = nom lu pour chaque image proposée ; q.nosay = ne pas lire les réponses (cela donnerait la solution). */
(function(){
const R=(a,b)=>rand(a,b),P=a=>pick(a),MIX=a=>shuffle(a);
const uniq=a=>[...new Set(a)];
const T=(id,label,ic,gen,d)=>({id:'cp-'+id,label,ic,gen,n:5,lock:1,lv:['CP'],d}); /* n:5 = sessions de 5 questions au CP */
const big=e=>`<div style="font-size:84px;line-height:1.1;margin:10px 0">${e}</div>`;
const sayMap=ws=>Object.fromEntries(ws.map(w=>[w[1],w[0]]));

/* ---------- Banque de mots : [mot, image, sons entendus, syllabes] ---------- */
const W=[
 ['loup','🐺','l ou','loup'],['poule','🐔','p ou l','pou-le'],['hibou','🦉','i b ou','hi-bou'],['bouche','👄','b ou ch','bou-che'],
 ['mouton','🐑','m ou t on','mou-ton'],['souris','🐭','s ou r i','sou-ris'],['ours','🐻','ou r s','ours'],
 ['ballon','🎈','b a l on','bal-lon'],['cochon','🐷','k o ch on','co-chon'],['poisson','🐟','p oi s on','pois-son'],['lion','🦁','l i on','li-on'],
 ['citron','🍋','s i t r on','ci-tron'],['bonbon','🍬','b on','bon-bon'],['maison','🏠','m è z on','mai-son'],['camion','🚚','k a m i on','ca-mion'],['avion','✈️','a v i on','a-vion'],
 ['éléphant','🐘','é l f an','é-lé-phant'],['dent','🦷','d an','dent'],['serpent','🐍','s è r p an','ser-pent'],['banane','🍌','b a n','ba-na-ne'],
 ['orange','🍊','o r an j','o-ran-ge'],['enfant','🧒','an f','en-fant'],['tente','⛺','t an','ten-te'],
 ['lapin','🐰','l a p in','la-pin'],['sapin','🎄','s a p in','sa-pin'],['pain','🍞','p in','pain'],['train','🚆','t r in','train'],['raisin','🍇','r è z in','rai-sin'],
 ['poussin','🐤','p ou s in','pous-sin'],['dauphin','🐬','d o f in','dau-phin'],['main','✋','m in','main'],
 ['chat','🐱','ch a','chat'],['chien','🐶','ch i in','chien'],['cheval','🐴','ch v a l','che-val'],['vache','🐮','v a ch','va-che'],
 ['chaussure','👟','ch o s u r','chaus-su-re'],['chapeau','🎩','ch a p o','cha-peau'],
 ['roi','🤴','r oi','roi'],['étoile','⭐','é t oi l','é-toi-le'],['oiseau','🐦','oi z o','oi-seau'],['voiture','🚗','v oi t u r','voi-tu-re'],['poire','🍐','p oi r','poi-re'],
 ['bateau','⛵','b a t o','ba-teau'],['gâteau','🎂','g a t o','gâ-teau'],['moto','🏍️','m o t','mo-to'],['robot','🤖','r o b','ro-bot'],['vélo','🚲','v é l o','vé-lo'],
 ['piano','🎹','p i a n o','pi-a-no'],['escargot','🐌','è s k a r g o','es-car-got'],['crocodile','🐊','k r o d i l','cro-co-di-le'],
 ['bébé','👶','b é','bé-bé'],['fusée','🚀','f u z é','fu-sée'],['clé','🔑','k l é','clé'],['café','☕','k a f é','ca-fé'],['nez','👃','n é','nez'],
 ['fraise','🍓','f r è z','frai-se'],['chèvre','🐐','ch è v r','chè-vre'],['baleine','🐋','b a l è n','ba-lei-ne'],['lait','🥛','l è','lait'],['neige','❄️','n è j','nei-ge'],
 ['feu','🔥','f eu','feu'],['fleur','🌸','f l eu r','fleur'],['cœur','❤️','k eu r','cœur'],
 ['lune','🌙','l u n','lu-ne'],['tortue','🐢','t o r u','tor-tue'],['lit','🛏️','l i','lit'],['tigre','🐯','t i g r','ti-gre'],['girafe','🦒','j i r a f','gi-ra-fe'],
 ['pizza','🍕','p i z a','piz-za'],['pomme','🍎','p o m','pom-me'],['soleil','☀️','s o l è','so-leil'],['renard','🦊','r n a','re-nard'],['arbre','🌳','a r b','ar-bre'],
 ['riz','🍚','r i','riz'],['tomate','🍅','t o m a','to-ma-te'],['panda','🐼','p an d a','pan-da'],['kiwi','🥝','k i w','ki-wi'],['lama','🦙','l a m','la-ma'],
 ['domino','🁫','d o m i n','do-mi-no']
].filter(w=>w[1]!=='🁫');
const has=(w,s)=>w[2].split(' ').includes(s);
/* Pour ne pas piéger l'enfant, un « mauvais » choix ne contient même pas les lettres du son (ex. « chat » ne sert pas d'intrus pour le son t) */
const LETTRES={a:['a'],i:['i','y'],o:['o','au'],u:['u'],'é':['é','è','ê','ai','ei','ez','er','et'],'è':['é','è','ê','ai','ei','ez','er','et'],ou:['ou'],on:['on','om'],an:['an','en','am','em'],
 in:['in','ain','ein','im'],oi:['oi'],eu:['eu','œu','e'],ch:['ch','sh'],l:['l'],r:['r'],m:['m'],s:['s','c','ç','z','x'],f:['f','ph'],v:['v','w'],p:['p'],t:['t']};
const sansLettres=(w,s)=>!(LETTRES[s]||[s]).some(x=>w[0].includes(x));
/* Sons travaillés : [code, ce qui est affiché, ce que dit la voix] */
const SONS=[['a','a','a'],['i','i','i'],['o','o','o'],['u','u','u'],['é','é','é'],['è','è','è'],
 ['ou','ou','ou'],['on','on','on'],['an','an / en','an'],['in','in / ain','in'],['oi','oi','oi'],['eu','eu','eu'],['ch','ch','che'],
 ['l','l','l'],['r','r','r'],['m','m','m'],['s','s','s'],['f','f','f'],['v','v','v'],['p','p','p'],['t','t','t']];

/* ================= 1. Les sons : dans quel mot entends-tu… ? ================= */
function genSons(){let s,yes,no,g=0;do{s=P(SONS);yes=W.filter(w=>has(w,s[0]));no=W.filter(w=>!has(w,s[0])&&sansLettres(w,s[0]))}while((yes.length<2||no.length<2)&&g++<50);
  const [ans,ex]=MIX(yes),others=MIX(no).slice(0,QLV===0?1:2),ch=MIX([ans,...others]);
  return{title:'Les sons',html:`Dans quel mot entends-tu le son <b style="font-size:1.3em;background:#fff3bf;padding:0 10px;border-radius:10px">${s[1]}</b> comme dans ${ex[1]} <b>${ex[0]}</b> ?`,
   speak:`Dans quel mot entends-tu le son ${s[2]}, comme dans ${ex[0]} ?`,kind:'choice',choices:ch.map(w=>w[1]),say:sayMap(ch),answer:ans[1],
   hints:[`Dis chaque mot à voix haute, lentement : ${ch.map(w=>w[0]).join(', ')}.`,`Écoute bien : dans « ${ex[0]} », on entend le son ${s[2]}. Lequel des autres mots a ce son ?`]}}

/* ================= 2. Les syllabes : compléter le mot ================= */
function genSyllabes(){const ws=W.filter(w=>w[3].includes('-')),w=P(ws),sy=w[3].split('-'),k=R(0,sy.length-1),ans=sy[k];
  const pool=uniq(ws.flatMap(x=>x[3].split('-'))).filter(x=>x!==ans&&x.length<=ans.length+2);
  const close=pool.filter(x=>x[0]===ans[0]||x.slice(-1)===ans.slice(-1));const ds=MIX(close.length>=2?close:pool).slice(0,QLV===0?1:2);
  const shown=sy.map((x,i)=>i===k?'<b style="color:#ff5fa2">?</b>':x).join(' – ');
  return{title:'Les syllabes',html:`${big(w[1])}Écoute 🔊 et complète le mot :<div style="font-size:34px;margin:8px 0">${shown}</div>`,speak:`Complète le mot ${w[0]}. Quelle syllabe manque ?`,nosay:1,
   kind:'choice',choices:MIX([ans,...ds]),answer:ans,
   hints:[`Dis le mot « ${w[0]} » en tapant dans tes mains à chaque syllabe : il y en a ${sy.length}.`,`Il manque la syllabe numéro ${k+1}.`]}}

/* ================= 3. Lire des mots (image ↔ mot) ================= */
const near=(w,n)=>{const c=W.filter(x=>x!==w&&(x[0][0]===w[0][0]||x[0].slice(-2)===w[0].slice(-2)||Math.abs(x[0].length-w[0].length)<=1));return MIX(c.length>=n?c:W.filter(x=>x!==w)).slice(0,n)};
function genMots(){const pool=QLV===0?W.filter(w=>w[0].length<=5):W,w=P(pool),ds=near(w,QLV===0?1:2);
  if(Math.random()<0.5)return{title:'Lire des mots',html:`${big(w[1])}Quel est le mot de cette image ?`,speak:'Quel est le mot de cette image ? Lis bien chaque mot.',nosay:1,
   kind:'choice',choices:MIX([w[0],...ds.map(x=>x[0])]),answer:w[0],hints:['Lis chaque mot lettre par lettre, puis syllabe par syllabe.',`Le mot commence par la lettre « ${w[0][0]} ».`]};
  const ch=MIX([w,...ds]);
  return{title:'Lire des mots',html:`Lis le mot, puis choisis la bonne image :<div style="font-size:42px;font-weight:800;margin:12px 0">${w[0]}</div>`,speak:'Lis le mot, puis choisis la bonne image.',nosay:1,
   kind:'choice',choices:ch.map(x=>x[1]),answer:w[1],hints:['Lis le mot syllabe par syllabe, doucement.',`Le mot a ${w[3].split('-').length} syllabe${w[3].includes('-')?'s':''} : ${w[3].replace(/-/g,' – ')}.`]}}

/* ================= 4. Écrire des mots (la voix dit le mot, on choisit la bonne écriture) ================= */
/* Fautes plausibles (le mot se prononce pareil) ; les règles ne cassent pas les sons à deux lettres (ou, oi, ain…) */
const V='[aeiouéèêy]';
const FAUTES=[[/ain/,'in'],[/(?<![aeo])in/,'ain'],[/ei/,'è'],[/an(?![aeiouéèn])/,'en'],[/(?<!i)en(?![aeiouéèn])/,'an'],[/eau/,'o'],[/(?<!e)au/,'o'],[/(?<![aeo])o(?![uinm])/,'au'],
 [/é$/,'er'],[/é$/,'ai'],[/ai(?!n)/,'é'],[/è/,'ai'],[/ss/,'s'],[new RegExp('(?<='+V+')s(?='+V+')'),'z'],[/ll/,'l'],[new RegExp('(?<='+V+')l(?='+V+')'),'ll'],
 [/mm/,'m'],[new RegExp('(?<='+V+')m(?='+V+')'),'mm'],[/tt/,'t'],[/c(?=[aou])/,'k'],[/qu/,'k'],[/ph/,'f'],[/(?<!p)f/,'ph'],[/oi/,'oa'],[/on(?![aeiou])/,'om'],[/g(?=[ei])/,'j']];
function fautes(m){const out=new Set();for(const[re,b]of FAUTES){const g=new RegExp(re.source,'g');let x;while((x=g.exec(m))){out.add(m.slice(0,x.index)+b+m.slice(x.index+x[0].length));if(!x[0].length)g.lastIndex++}}
  if(/[tdszx]$/.test(m))out.add(m.slice(0,-1));else if(/[^aeiouéèy]$/.test(m))out.add(m+'e');else if(/e$/.test(m))out.add(m.slice(0,-1));
  out.delete(m);return MIX([...out])}
function genDictee(){const ok=W.filter(w=>fautes(w[0]).length),pool=QLV===0?ok.filter(w=>w[0].length<=5):ok,w=P(pool),f=fautes(w[0]).slice(0,QLV===0?1:2);
  return{title:'Écrire des mots',html:`${big(w[1])}Écoute 🔊 et choisis la bonne façon d’écrire ce mot.`,speak:`Comment s’écrit le mot : ${w[0]} ?`,nosay:1,
   kind:'choice',choices:MIX([w[0],...f]),answer:w[0],hints:[`Dis le mot lentement en tapant dans tes mains : il a ${w[3].split('-').length} syllabe${w[3].includes('-')?'s':''}.`,'Pense aux mots que tu connais déjà et qui ont le même son.']}}

/* ================= 5. Les petits mots (mots-outils) ================= */
const OUTILS=[['Le poisson nage ___ l’eau.','dans',['avec','pour']],['Je joue ___ mon copain.','avec',['dans','sous']],['Ce cadeau est ___ toi.','pour',['dans','sous']],
 ['Ce soir, je dors ___ mamie.','chez',['sur','pour']],['Il pleut, ___ je n’ai pas de parapluie.','mais',['dans','sous']],['L’oiseau vole ___ le ciel.','dans',['chez','pour']],
 ['Je mets mon bonnet ___ ma tête.','sur',['chez','pour']],['La souris se cache ___ le lit.','sous',['chez','pour']],['J’ai un chat ___ un chien.','et',['sous','dans']],
 ['Le matin, je bois ___ lait.','du',['la','une']],['Je lis ___ livre.','un',['une','des']],['Tom mange ___ pomme.','une',['un','des']],
 ['Les enfants jouent ___ la cour.','dans',['chez','pour']],['Je pars à l’école ___ mon sac.','avec',['sous','chez']],['Où est ___ trousse ?','ma',['mon','mes']],
 ['Voici ___ vélo.','mon',['ma','mes']],['J’ai froid, ___ je mets mon manteau.','alors',['sous','dans']],['Le chat dort ___ le canapé.','sur',['pour','chez']],
 ['Mila ___ Léo vont au parc.','et',['sur','sous']],['Je range mes jouets ___ le coffre.','dans',['avec','pour']]];
function genOutils(){const o=P(OUTILS),ch=MIX([o[1],...o[2]]);
  return{title:'Les petits mots',html:`Quel petit mot manque ?<div style="font-size:28px;margin:10px 0">${o[0].replace('___','<b style="color:#ff5fa2">…</b>')}</div>`,
   speak:`Quel petit mot manque ? ${o[0].replace('___','…')}`,kind:'choice',choices:ch,answer:o[1],
   hints:['Lis la phrase en essayant chaque petit mot à la place des points.','Garde celui qui fait une phrase qui veut dire quelque chose.']}}

/* ================= 6. La phrase ================= */
const PHR=['Le chat dort','Léo mange une pomme','Le soleil brille','Maman lit un livre','Le chien court vite','La fusée part','Papa fait un gâteau','Nina joue au ballon',
 'Le bébé pleure','La vache mange','Le loup a faim','Tom a un vélo rouge','La poule pond un œuf','Le train roule','Zoé dessine une maison','Le lapin saute','Mon ami chante'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
function genPhrase(){const p=P(PHR),v=R(0,2);
  if(v===0){const ch=MIX([p+'.',p[0].toLowerCase()+p.slice(1)+'.',p]);return{title:'La phrase',html:'Quelle phrase est bien écrite ?',speak:'Quelle phrase est bien écrite ? Regarde le début et la fin de chaque phrase.',nosay:1,
   kind:'choice',choices:ch,answer:p+'.',hints:['Une phrase commence par une majuscule.','Une phrase se termine par un point.']}}
  if(v===1){const m=p.split(' '),bad=new Set();let g=0;while(bad.size<2&&g++<60){const s=MIX(m).join(' ');if(s!==p)bad.add(cap(s.toLowerCase().replace(/\b(léo|nina|tom|zoé|maman|papa)\b/g,x=>cap(x)))+'.')}
   const ch=MIX([p+'.',...bad]);return{title:'La phrase',html:'Quelle phrase veut dire quelque chose ?',kind:'choice',choices:ch,answer:p+'.',
    hints:['Lis chaque phrase à voix haute.','Garde celle qui sonne bien et qu’on comprend.']}}
  const n=p.split(' ').length;return{title:'La phrase',html:`Combien de mots y a-t-il dans cette phrase ?<div style="font-size:30px;margin:10px 0">${p}.</div>`,speak:`Combien de mots y a-t-il dans cette phrase ? ${p}.`,
   kind:'number',answer:n,hints:['Les mots sont séparés par des espaces (des petits trous).','Pose un doigt sous chaque mot et compte.']}}

/* ================= 7. Un ou une ? Le ou la ? (masculin, féminin) ================= */
const MASC=['chat','chien','lapin','ballon','gâteau','bateau','train','vélo','poisson','robot','camion','citron','bonbon','loup','cochon','lit'];
const FEM=['pomme','poule','vache','fraise','voiture','maison','fusée','tortue','banane','girafe','poire','souris','chèvre','lune','baleine','dent'];
const IMG=Object.fromEntries(W.map(w=>[w[0],w[1]]));
const ADJ=[['petit','petite',0],['grand','grande',0],['gros','grosse',0],['vert','verte',1],['blanc','blanche',1]];
function genGenre(){const f=Math.random()<0.5,n=P(f?FEM:MASC),v=R(0,2);
  if(v<2){const[a,b]=v===0?['un','une']:['le','la'],ans=f?b:a;return{title:'Masculin, féminin',html:`${big(IMG[n]||'')}Choisis : <b>${a}</b> ou <b>${b}</b> ?<div style="font-size:32px;margin:8px 0">… ${n}</div>`,
   speak:`${a} ou ${b} : ${n} ?`,kind:'choice',choices:[a,b],answer:ans,hints:['Dis les deux à voix haute et écoute ce qui sonne juste.',`Essaie : « ${a} ${n} », « ${b} ${n} ».`]}}
  const[m,fe,apres]=P(ADJ),ans=f?fe:m,gn=apres?`${f?'une':'un'} ${n} …`:`${f?'une':'un'} … ${n}`;return{title:'Masculin, féminin',html:`Choisis le bon mot :<div style="font-size:30px;margin:8px 0">${gn.replace('…','<b style="color:#ff5fa2">…</b>')}</div>`,
   speak:`Choisis le bon mot : ${gn}.`,kind:'choice',choices:MIX([m,fe]),answer:ans,
   hints:[`« ${f?'une':'un'} » : le mot ${n} est ${f?'féminin':'masculin'}.`,f?'Au féminin, on ajoute souvent un e à la fin.':'Au masculin, pas de e à la fin.']}}

/* ================= 8. Un, des : le pluriel ================= */
const VB=[['chat','miaule','miaulent'],['chien','aboie','aboient'],['oiseau','chante','chantent'],['poisson','nage','nagent'],['lapin','saute','sautent'],['bébé','pleure','pleurent'],['cheval','galope','galopent']];
const PL=w=>w==='cheval'?'chevaux':w==='oiseau'?'oiseaux':w==='gâteau'?'gâteaux':w==='bateau'?'bateaux':w+'s';
function genPluriel(){const v=R(0,2);
  if(v===0){const n=P(MASC.concat(FEM)),f=FEM.includes(n),ch=MIX([`les ${PL(n)}`,`${f?'la':'le'} ${n}`,`${f?'une':'un'} ${n}`]);
   return{title:'Le pluriel',html:'Quel groupe de mots est au <b>pluriel</b> (il y en a plusieurs) ?',kind:'choice',choices:ch,answer:`les ${PL(n)}`,hints:['Pluriel = plusieurs.','Regarde le petit mot devant : le, la, un, une, ou les ?']}}
  if(v===1){const n=P(MASC.concat(FEM).filter(x=>!/[sxz]$/.test(x))),k=R(2,5),NB=['','','deux','trois','quatre','cinq'];
   return{title:'Le pluriel',html:`${big(((IMG[n]||'')+' ').repeat(k))}Comment écrire ?<div style="font-size:30px;margin:8px 0">${NB[k]} <b style="color:#ff5fa2">…</b></div>`,speak:`Comment écrire : ${NB[k]} ${PL(n)} ?`,nosay:1,
    kind:'choice',choices:MIX([n,PL(n)]),answer:PL(n),hints:[`${NB[k]}, c’est plusieurs.`,'Au pluriel, on ajoute souvent un s (ou un x) à la fin… même si on ne l’entend pas !']}}
  const[a,s1,s2]=P(VB),pl=Math.random()<0.5;
  return{title:'Le pluriel',html:`Choisis la bonne fin :<div style="font-size:30px;margin:8px 0">${pl?'Les '+PL(a):(a==='oiseau'?'L’oiseau':'Le '+a)} <b style="color:#ff5fa2">…</b></div>`,speak:`Comment écrire : ${pl?'les '+PL(a):(a==='oiseau'?'l’oiseau':'le '+a)} ${s1} ?`,nosay:1,
   kind:'choice',choices:MIX([s1,s2]),answer:pl?s2:s1,hints:[pl?'Ils sont plusieurs : le verbe prend « nt » à la fin.':'Il est tout seul : pas de « nt » à la fin.','On ne l’entend pas, mais ça s’écrit !']}}

/* ================= 9. Être et avoir au présent ================= */
const PRN=['Je','Tu','Il','Elle','Nous','Vous','Ils','Elles'],ETRE=['suis','es','est','est','sommes','êtes','sont','sont'],AVOIR=['ai','as','a','a','avons','avez','ont','ont'];
const CE=['à l’école','dans le jardin','en retard','à la maison','au parc'],CA=['un chat','faim','froid','un vélo','une idée','soif'];
function genEtreAvoir(){const i=R(0,7),e=Math.random()<0.5,L=e?ETRE:AVOIR,ans=L[i],c=P(e?CE:CA),pr=(i===0&&!e)?'J’':PRN[i]+' ';
  const ch=MIX([ans,...MIX(uniq(L).filter(x=>x!==ans)).slice(0,2)]);
  return{title:e?'Le verbe être':'Le verbe avoir',html:`Complète avec le verbe <b>${e?'être':'avoir'}</b> :<div style="font-size:30px;margin:8px 0">${pr}<b style="color:#ff5fa2">…</b> ${c}.</div>`,
   speak:`Complète avec le verbe ${e?'être':'avoir'} : ${pr.trim()} … ${c}.`,kind:'choice',choices:ch,answer:ans,
   hints:[e?'Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont.':'Avoir : j’ai, tu as, il a, nous avons, vous avez, ils ont.',`Qui fait l’action ? « ${pr.trim()} ».`]}}

/* ================= 10. Les mots (vocabulaire) ================= */
const CAT={fruit:[['pomme','🍎'],['banane','🍌'],['fraise','🍓'],['poire','🍐'],['raisin','🍇'],['orange','🍊'],['cerise','🍒']],
 animal:[['chat','🐱'],['chien','🐶'],['lapin','🐰'],['vache','🐮'],['cochon','🐷'],['lion','🦁'],['éléphant','🐘']],
 véhicule:[['voiture','🚗'],['bus','🚌'],['vélo','🚲'],['train','🚆'],['avion','✈️'],['fusée','🚀'],['bateau','⛵']],
 vêtement:[['tee-shirt','👕'],['pantalon','👖'],['chaussettes','🧦'],['gants','🧤'],['chapeau','🎩'],['chaussures','👟'],['écharpe','🧣']]};
const CNOM={fruit:'un fruit',animal:'un animal',véhicule:'un véhicule',vêtement:'un vêtement'};
const CONTR=[['grand','petit'],['chaud','froid'],['jour','nuit'],['haut','bas'],['lourd','léger'],['ouvert','fermé'],['plein','vide'],['rapide','lent'],['propre','sale'],
 ['triste','content'],['monter','descendre'],['entrer','sortir'],['devant','derrière'],['allumer','éteindre'],['gentil','méchant'],['vieux','jeune'],['dur','mou']];
function genVocab(){const v=R(0,2);
  if(v<2){const ks=Object.keys(CAT),k=P(ks),o=P(ks.filter(x=>x!==k)),inG=MIX(CAT[k]).slice(0,3),out=P(CAT[o]);
   if(v===0){const ch=MIX([...inG,out]);return{title:'Les mots',html:`Lequel n’est <b>pas</b> ${CNOM[k]} ?`,kind:'choice',choices:ch.map(x=>x[1]),say:sayMap(ch),answer:out[1],
    hints:[`Trois de ces images sont des ${{fruit:'fruits',animal:'animaux',véhicule:'véhicules',vêtement:'vêtements'}[k]}.`,'Cherche l’intrus : celui qui ne va pas avec les autres.']}}
   const ch=MIX([inG[0],...MIX(ks.filter(x=>x!==k)).slice(0,2).map(x=>P(CAT[x]))]);
   return{title:'Les mots',html:`Lequel est ${CNOM[k]} ?`,kind:'choice',choices:ch.map(x=>x[1]),say:sayMap(ch),answer:inG[0][1],hints:['Dis le nom de chaque image.',`Lequel est ${CNOM[k]} ?`]}}
  const p=P(CONTR),r=Math.random()<0.5,w=r?p[1]:p[0],ans=r?p[0]:p[1];
  return{title:'Les contraires',html:`Quel est le contraire de <b>${w}</b> ?`,kind:'choice',choices:MIX([ans,...MIX(CONTR.filter(x=>x!==p).flat()).slice(0,2)]),answer:ans,
   hints:['Le contraire, c’est le mot qui veut dire tout l’inverse.',`Si ce n’est pas ${w}, c’est…`]}}

/* ================= 11. Comprendre une phrase ================= */
const ANI=[['le chat','🐱','chat'],['le chien','🐶','chien'],['le lapin','🐰','lapin'],['la poule','🐔','poule'],['la souris','🐭','souris'],['le cochon','🐷','cochon']];
const ACT=[['dort','il dort'],['mange','il mange'],['joue','il joue']],LIEUX=['sous la table','sur le lit','dans le jardin','près de la maison'];
const COUL=['rouge','bleu','vert','jaune'],OBJ=[['un ballon','🎈','Le ballon'],['un vélo','🚲','Le vélo'],['un chapeau','🎩','Le chapeau']];
function genComprendre(){const v=R(0,3);
  if(v<3){const a=P(ANI),act=P(ACT),l=P(LIEUX),phr=`${cap(a[0])} ${act[0]} ${l}.`;
   if(v===0){const ch=MIX([a,...MIX(ANI.filter(x=>x!==a)).slice(0,2)]);return{title:'Comprendre',html:`Lis la phrase :<div style="font-size:28px;margin:8px 0">${phr}</div>Qui ${act[0]} ${l} ?`,speak:`Lis la phrase : ${phr} Qui ${act[0]} ${l} ?`,
    kind:'choice',choices:ch.map(x=>x[1]),say:Object.fromEntries(ch.map(x=>[x[1],x[2]])),answer:a[1],hints:['Relis le début de la phrase : c’est lui qui fait l’action.','Cherche le nom de l’animal dans la phrase.']}}
   if(v===1)return{title:'Comprendre',html:`Lis la phrase :<div style="font-size:28px;margin:8px 0">${phr}</div>Où ${act[0]} ${a[0]} ?`,speak:`Lis la phrase : ${phr} Où ${act[0]} ${a[0]} ?`,
    kind:'choice',choices:MIX([l,...MIX(LIEUX.filter(x=>x!==l)).slice(0,2)]),answer:l,hints:['« Où » : on cherche un endroit.','Relis la fin de la phrase.']};
   const fe=a[0].startsWith('la'),fa=x=>fe?x.replace('il ','elle '):x;
   return{title:'Comprendre',html:`Lis la phrase :<div style="font-size:28px;margin:8px 0">${phr}</div>Que fait ${a[0]} ?`,speak:`Lis la phrase : ${phr} Que fait ${a[0]} ?`,
    kind:'choice',choices:MIX(ACT.map(x=>fa(x[1]))),answer:fa(act[1]),hints:['« Que fait… ? » : on cherche l’action.','L’action est juste après le nom de l’animal.']}}
  const[n,il]=P([['Léo','Il'],['Nina','Elle'],['Tom','Il'],['Zoé','Elle']]),o=P(OBJ),c=P(COUL),phr=`${n} a ${o[0]} ${c}. ${il} joue dans la cour.`;
  return{title:'Comprendre',html:`Lis :<div style="font-size:26px;margin:8px 0">${phr}</div>De quelle couleur est ${o[2].toLowerCase()} ?`,speak:`Lis : ${phr} De quelle couleur est ${o[2].toLowerCase()} ?`,
   kind:'choice',choices:MIX([c,...MIX(COUL.filter(x=>x!==c)).slice(0,2)]),answer:c,hints:['Relis la première phrase.','La couleur est écrite juste après l’objet.']}}

/* ================= 12. L'alphabet ================= */
const ABC='abcdefghijklmnopqrstuvwxyz';
function genAlphabet(){const i=R(1,24),apres=Math.random()<0.5,l=ABC[i],ans=apres?ABC[i+1]:ABC[i-1];
  const ds=MIX(uniq([ABC[i+2],ABC[i-2],ABC[i+3],ABC[i-3]].filter(x=>x&&x!==ans&&x!==l)));
  return{title:'L’alphabet',html:`Quelle lettre vient juste <b>${apres?'après':'avant'}</b> la lettre <b style="font-size:1.4em">${l}</b> ?`,speak:`Quelle lettre vient juste ${apres?'après':'avant'} la lettre ${l} ?`,
   kind:'choice',choices:MIX([ans,...ds.slice(0,2)]),answer:ans,hints:['Récite l’alphabet en chantant : a, b, c, d…',`Arrête-toi sur ${l}.`]}}

/* ================= 13. Lire avec un adulte (l'enfant lit à voix haute, l'adulte valide) ================= */
const lire=t=>`<div class="lire">${t}</div>`;
const AD=(title,html,hints)=>({title,html,kind:'adult',answer:'ok',mute:1,hints});
function genLSyll(){const C=['l','m','r','s','p','t'].concat(QLV>=1?['v','f','n','d','ch','b','j']:[],QLV>=2?['tr','pl','br','gr','cr','fl']:[]),
  V=['a','i','o','u','é'].concat(QLV>=1?['e','ou','on']:[],QLV>=2?['an','in','oi','eu']:[]);
  const sy=[];while(sy.length<4){const x=Math.random()<(QLV>=1?0.2:0)?P(['a','i','o','u'])+P(['l','r','s']):P(C)+P(V);if(!sy.includes(x))sy.push(x)}
  return AD('Lire des syllabes',`Lis ces syllabes à voix haute :${lire(sy.join('&nbsp;&nbsp;&nbsp; '))}`,['Pour chaque syllabe : dis le son de la consonne, puis celui de la voyelle, et colle-les.','Montre chaque lettre avec ton doigt.'])}
const MOUT=['le','la','les','un','une','et','il','elle','dans','sur','avec','pour','mais','qui','je','tu','nous','papa','maman','ami','moi','toi','lui','sous','chez'];
function genLMots(){const pool=(QLV===0?W.filter(w=>w[0].length<=5):W).map(w=>w[0]).concat(MOUT),ws=MIX(uniq(pool)).slice(0,3);
  return AD('Lire des mots',`Lis ces mots à voix haute :${lire(ws.join('&nbsp;&nbsp;&nbsp; '))}`,['Découpe chaque mot en syllabes, puis dis-le d’un seul coup.','Attention aux lettres muettes à la fin des mots (on ne les dit pas).'])}
const PHR2=PHR.concat(['Le chat joue avec une balle','Il fait beau ce matin','Mon frère a un vélo bleu','La lune brille dans le ciel','Nous allons à la piscine','Le poisson rouge nage vite','Ma sœur dessine un dragon','Le petit lapin mange une carotte','Papi lit le journal','Il y a un oiseau sur le toit']);
function genLPhr(){const n=QLV===0?4:QLV===2?99:6,pool=PHR2.filter(p=>p.split(' ').length<=n),p=P(pool.length?pool:PHR2);
  return AD('Lire des phrases',`Lis cette phrase à voix haute :${lire(p+'.')}`,['Lis mot par mot, puis relis toute la phrase d’un coup.','Au point, on fait une petite pause.'])}
function genFluence(){const src=MIX(QLV===0?PHR2.filter(p=>p.split(' ').length<=4):PHR2),out=[];let k=0;while(out.length<95){out.push(...(src[k%src.length]+'.').split(' '));k++}
  return{title:'Défi lecture 1 minute',html:'Lis le texte à voix haute pendant 1 minute, le mieux possible. 👤 L’adulte démarre le chrono.',kind:'fluence',words:out,answer:'ok',mute:1,hints:[]}}
const TA=(id,label,ic,gen,d,x)=>Object.assign(T(id,label,ic,gen,d),{adult:1},x||{});

window.CP=window.CP||{};
window.CP.francais=[
 T('sons','Les sons','👂',genSons,'Entendre un son dans un mot (a, i, o, ou, on, an, in, oi, ch, l, r, m…)'),
 T('syllabes','Les syllabes','🧩',genSyllabes,'Retrouver la syllabe qui manque dans un mot'),
 T('mots','Lire des mots','📖',genMots,'Associer un mot écrit et son image'),
 T('dictee','Écrire des mots','✏️',genDictee,'Choisir la bonne écriture d’un mot entendu (lettres muettes, an/en, in/ain…)'),
 T('outils','Les petits mots','🔗',genOutils,'Mots-outils fréquents : dans, avec, pour, sur, sous, chez, mais…'),
 T('phrase','La phrase','✍️',genPhrase,'Majuscule et point, ordre des mots, compter les mots'),
 T('genre','Un ou une ?','👫',genGenre,'Masculin et féminin : un/une, le/la, petit/petite'),
 T('pluriel','Un ou plusieurs ?','👯',genPluriel,'Singulier et pluriel : les, -s, -nt (le chat miaule / les chats miaulent)'),
 T('etreavoir','Être et avoir','📝',genEtreAvoir,'Conjuguer être et avoir au présent'),
 T('vocab','Les mots','🗂️',genVocab,'Ranger les mots par familles (fruits, animaux…), les contraires'),
 T('comprendre','Comprendre','💭',genComprendre,'Lire une phrase et répondre à une question'),
 T('alphabet','L’alphabet','🔤',genAlphabet,'La lettre avant, la lettre après'),
 TA('lsyll','👤 Lire des syllabes','🗣️',genLSyll,'AVEC UN ADULTE : l’enfant lit à voix haute, l’adulte valide'),
 TA('lmots','👤 Lire des mots','🗣️',genLMots,'AVEC UN ADULTE : lire des mots à voix haute'),
 TA('lphr','👤 Lire des phrases','🗣️',genLPhr,'AVEC UN ADULTE : lire une phrase à voix haute'),
 TA('flu','👤 Défi lecture 1 minute','⏱️',genFluence,'AVEC UN ADULTE : mots lus en 1 minute (objectif fin de CP : 30)',{n:1,fixN:1})
];
})();
