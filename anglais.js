/* Exercices d'anglais (CE2, puis CP plus bas ; ex. CP : ids « cp-… ») : vocabulaire, puis thèmes du programme officiel (langues vivantes, cycle 2), verrouillés au départ.
   Surtout de l'oral : la voix anglaise dit le mot, l'enfant reconnaît.
   Chaque question a :
   - en    : le mot ou la phrase en anglais (redit quand la réponse est juste) ;
   - voix  : ce qui est lu, dans l'ordre : ['fr',texte], ['en',texte] ou ['ch'] (les réponses proposées, en anglais) ;
   - ecoute: 1 si on ne peut répondre qu'en écoutant (lu même si la lecture automatique est coupée) ;
   - mem   : la traduction affichée après une bonne réponse.
   Les indices restent en français (ils sont lus par la voix française). */
(function(){
const R=(a,b)=>rand(a,b),P=a=>pick(a),MIX=a=>shuffle(a);
const three=(L,x)=>MIX(L.filter(y=>y!==x)).slice(0,3);
const LENT='Réécoute le mot très lentement avec la tortue 🐢.';
/* J'écoute → je touche la bonne réponse (image ou chiffre) */
const listen=(title,en,a,wrong,mem,h)=>({title,html:'👂 Écoute bien, puis touche ce que tu entends.',speak:en,kind:'choice',choices:MIX([a,...wrong]),answer:a,hints:[LENT,h],
  en,mem,ecoute:1,voix:[['fr','Touche ce que tu entends.'],['en',en]]});
/* Français → anglais */
const toEn=(title,ic,fr,en,wrong)=>({title,html:`${ic}<br>Comment dit-on <b>${fr}</b> en anglais ?`,speak:`Comment dit-on ${fr} en anglais ?`,kind:'choice',choices:MIX([en,...wrong]),answer:en,
  hints:['Écoute chaque réponse très lentement avec la tortue 🐢.',`Le mot que tu cherches commence par la lettre « ${en[0]} ».`],en,mem:`${en} = ${fr}`,voix:[['fr',`Comment dit-on : ${fr}, en anglais ?`],['ch']]});
/* Anglais → français */
const toFr=(title,en,fr,wrong,h)=>({title,html:`Que veut dire <b>${en}</b> ?`,speak:en,kind:'choice',choices:MIX([fr,...wrong]),answer:fr,hints:[LENT,h],en,mem:`${en} = ${fr}`,voix:[['fr','Que veut dire :'],['en',en]]});

/* ================= LES COULEURS ================= */
const COUL=[['red','rouge','🔴','❤️','🟥','C’est une couleur chaude, comme le feu.'],['blue','bleu','🔵','💙','🟦','Ce mot ressemble beaucoup au mot français.'],
 ['green','vert','🟢','💚','🟩','C’est une couleur qu’on voit partout dans la nature.'],['yellow','jaune','🟡','💛','🟨','C’est une couleur claire, comme le soleil.'],
 ['orange','orange','🟠','🧡','🟧','C’est une couleur chaude.'],['purple','violet','🟣','💜','🟪','On obtient cette couleur en mélangeant deux autres couleurs.'],
 ['brown','marron','🟤','🤎','🟫','C’est la couleur du bois et de la terre.'],['black','noir','⚫','🖤','⬛','C’est une couleur très sombre.'],['white','blanc','⚪','🤍','⬜','C’est la plus claire de toutes.']];
const FORME=[['circle','le rond',2],['heart','le cœur',3],['square','le carré',4]];
function genCoul(){const T='Les couleurs',c=P(COUL),v=R(0,QLV>=2?5:4);
  if(v<2)return listen(T,c[0],c[2],three(COUL,c).map(x=>x[2]),`${c[0]} = ${c[1]}`,c[5]);
  if(v===2&&c[0]!=='orange')return toEn(T,c[2],c[1],c[0],three(COUL,c).map(x=>x[0]));
  if(v===3&&c[0]!=='orange')return toFr(T,c[0],c[1],three(COUL,c).map(x=>x[1]),c[5]);
  /* « Touch the blue heart. » : il faut reconnaître la couleur ET la forme */
  const f=P(FORME),f2=P(FORME.filter(x=>x!==f)),c2=P(COUL.filter(x=>x!==c));
  return listen(T,`Touch the ${c[0]} ${f[0]}.`,c[f[2]],[c2[f[2]],c[f2[2]],c2[f2[2]]],`${c[0]} = ${c[1]}, ${f[0]} = ${f[1]}`,'La couleur se dit avant la forme. Écoute d’abord la couleur, puis la forme.')}

/* ================= LES NOMBRES ================= */
const NB=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const near=(n,max)=>{const L=[];for(let d=1;L.length<6;d++){if(n-d>=1)L.push(n-d);if(n+d<=max)L.push(n+d)}if(n>12&&n<20)L.unshift(n-10);return MIX([...new Set(L)].slice(0,5)).slice(0,3)};
const hN=n=>n>12&&n<20?'La fin de ce mot est la même pour tous les nombres de 13 à 19. Écoute bien le début.':'Compte dans ta tête en anglais, en partant de 1, jusqu’à entendre ce mot.';
function genNb(){const T='Les nombres',max=QLV>=2?20:QLV===1?12:10,n=R(1,max),v=R(0,4),w=near(n,max);
  if(v===0)return listen(T,NB[n],String(n),w.map(String),`${NB[n]} = ${n}`,hN(n));
  if(v===1)return {title:T,html:'👂 Écoute bien, puis écris le nombre en chiffres.',speak:NB[n],kind:'number',answer:n,hints:[LENT,hN(n)],en:NB[n],mem:`${NB[n]} = ${n}`,ecoute:1,voix:[['fr','Écris le nombre que tu entends.'],['en',NB[n]]]};
  if(v===2)return {title:T,html:`Comment dit-on <b>${n}</b> en anglais ?`,speak:`Comment dit-on ${n} en anglais ?`,kind:'choice',choices:MIX([n,...w]).map(x=>NB[x]),answer:NB[n],
    hints:['Écoute chaque réponse très lentement avec la tortue 🐢.',`Le mot que tu cherches commence par la lettre « ${NB[n][0]} ».`],en:NB[n],mem:`${NB[n]} = ${n}`,voix:[['fr',`Comment dit-on ${n} en anglais ?`],['ch']]};
  if(v===3){const k=R(2,10),a=P(ANIM.slice(0,10).filter(x=>x[3])),w2=near(k,10);
    return {title:T,html:`<b>How many ${a[3]}?</b> <span class="small">(Combien ?)</span><br>${a[2].repeat(k)}`,speak:`How many ${a[3]}?`,kind:'choice',choices:MIX([k,...w2]).map(x=>NB[x]),answer:NB[k],
      hints:['Compte d’abord les animaux, puis cherche le mot anglais.',`Le mot que tu cherches commence par la lettre « ${NB[k][0]} ».`],en:`${NB[k]} ${a[3]}`,mem:`${NB[k]} = ${k}`,voix:[['en',`How many ${a[3]}?`],['ch']]}}
  const a=R(1,QLV>=2?9:5),b=R(1,QLV>=2?9:5),s=a+b;
  return {title:T,html:`<b>${NB[a]} + ${NB[b]}</b> = ?<br><span class="small">Écris le résultat en chiffres.</span>`,speak:`${NB[a]} plus ${NB[b]}`,kind:'number',answer:s,
    hints:['Écris d’abord les deux nombres en chiffres sur une feuille.','Ajoute ensuite les deux nombres, comme en maths.'],en:`${NB[a]} plus ${NB[b]} equals ${NB[s]}`,mem:`${NB[a]} + ${NB[b]} = ${NB[s]}`,voix:[['fr','Combien font :'],['en',`${NB[a]} plus ${NB[b]}`]]}}

/* ================= LES ANIMAUX ================= */
/* anglais, français, image, pluriel (s'il est régulier), indice */
const ANIM=[['cat','le chat','🐱','cats','Cet animal vit souvent à la maison.'],['dog','le chien','🐶','dogs','Cet animal vit souvent à la maison.'],['bird','l’oiseau','🐦','birds','Cet animal a des plumes.'],
 ['rabbit','le lapin','🐰','rabbits','Cet animal est très doux et il a quatre pattes.'],['horse','le cheval','🐴','horses','Cet animal est grand et court très vite.'],['cow','la vache','🐮','cows','Cet animal vit à la ferme.'],
 ['pig','le cochon','🐷','pigs','Cet animal vit à la ferme.'],['duck','le canard','🦆','ducks','Cet animal a des plumes.'],['frog','la grenouille','🐸','frogs','Cet animal aime l’eau.'],['fish','le poisson','🐟','','Cet animal aime l’eau.'],
 ['mouse','la souris','🐭','','Ce mot ressemble un peu au mot français : écoute la première lettre.'],['sheep','le mouton','🐑','','Cet animal vit à la ferme.'],
 ['lion','le lion','🦁','lions','C’est un animal sauvage.'],['monkey','le singe','🐵','monkeys','C’est un animal sauvage.'],['bear','l’ours','🐻','bears','C’est un animal sauvage.'],['snake','le serpent','🐍','snakes','C’est un animal sauvage.'],['tiger','le tigre','🐯','tigers','C’est un animal sauvage.'],['elephant','l’éléphant','🐘','elephants','C’est un animal sauvage.']];
const art=w=>(/^[aeiou]/.test(w)?'an ':'a ')+w;
function genAnim(){const T='Les animaux',L=QLV>=2?ANIM:ANIM.slice(0,12),a=P(L),v=R(0,QLV>=2?5:4);
  if(v<2)return listen(T,a[0],a[2],three(L,a).map(x=>x[2]),`${a[0]} = ${a[1]}`,a[4]);
  if(v===2)return toEn(T,a[2],a[1],a[0],three(L,a).map(x=>x[0]));
  if(v===3&&a[0]!=='lion')return toFr(T,a[0],a[1],three(L,a).map(x=>x[1]),a[4]);
  /* « I can see a cat and a dog. » : il faut reconnaître les deux animaux */
  const [b,c,d]=three(L,a),duo=(x,y)=>x[2]+' '+y[2];
  return listen(T,`I can see ${art(a[0])} and ${art(b[0])}.`,duo(a,b),[duo(a,c),duo(d,b),duo(c,d)],`${a[0]} = ${a[1]}, ${b[0]} = ${b[1]}`,'Il y a deux animaux dans la phrase. Cherche d’abord le premier, puis le second.')}

/* ================= THÈMES DE VOCABULAIRE (moteur commun) =================
   Un mot = [anglais, français, image]. Options : n (nombre de mots hors Défi), both (image + mot français), duo (question « phrase »). */
const lettres=w=>w.replace(/[^a-z]/gi,'').length;
const debut=w=>`Cette réponse commence par « ${w[0].toUpperCase()} » et s’écrit avec ${lettres(w)} lettres.`;
const ELIM='Élimine d’abord les réponses que tu sais déjà dire en anglais.';
function vocab(T,L,o={}){if(o.n&&QLV<2)L=L.slice(0,o.n);const a=P(L),w=three(L,a),v=R(0,o.duo?(QLV>=2?6:5):3);
  const img=[a,...w].every(x=>x[2]),show=x=>o.both&&x[2]?x[2]+' '+x[1]:img&&!o.both?x[2]:x[1];
  if(v>=4)return o.duo(a,w,L);
  if(v<2)return listen(T,a[0],show(a),w.map(show),`${a[0]} = ${a[1]}`,`En anglais, cette réponse s’écrit avec ${lettres(a[0])} lettres. ${ELIM}`);
  if(v===2)return Object.assign(toEn(T,a[2]||'💬',a[1],a[0],w.map(x=>x[0])),{hints:['Écoute chaque réponse très lentement avec la tortue 🐢.',debut(a[0])]});
  return toFr(T,a[0],a[1],w.map(x=>x[1]),ELIM)}

/* ================= LA FAMILLE ================= */
const FAM=[['mother','la mère','👩'],['father','le père','👨'],['sister','la sœur','👧'],['brother','le frère','👦'],['grandmother','la grand-mère','👵'],['grandfather','le grand-père','👴'],['baby','le bébé','👶'],['parents','les parents',''],['family','la famille',''],
 ['aunt','la tante',''],['uncle','l’oncle',''],['cousin','le cousin',''],['daughter','la fille (de ses parents)',''],['son','le fils','']];
const genFam=()=>vocab('La famille',FAM,{n:9,both:1,duo:()=>{const s=R(1,3),b=R(1,3),f=(x,y)=>`${x} sœur${x>1?'s':''} et ${y} frère${y>1?'s':''}`,s2=s%3+1,b2=b%3+1;
  return listen('La famille',`I have got ${NB[s]} sister${s>1?'s':''} and ${NB[b]} brother${b>1?'s':''}.`,f(s,b),[f(s2,b),f(s,b2),f(s2,b2)],'I have got = j’ai','Écoute le nombre qui vient juste avant chaque personne : d’abord les sœurs, puis les frères.')}});

/* ================= LE CORPS ================= */
const CORPS=[['eye','l’œil','👁️'],['ear','l’oreille','👂'],['nose','le nez','👃'],['mouth','la bouche','👄'],['hand','la main','✋'],['foot','le pied','🦶'],['leg','la jambe','🦵'],['arm','le bras','💪'],['head','la tête',''],['hair','les cheveux',''],
 ['tooth','la dent','🦷'],['tongue','la langue','👅'],['finger','le doigt',''],['shoulder','l’épaule',''],['knee','le genou',''],['toe','l’orteil',''],['face','le visage',''],['back','le dos','']];
const genCorps=()=>vocab('Le corps',CORPS,{n:10,duo:(a,[b,c,d])=>{const f=(x,y)=>x[1]+' et '+y[1];
  return listen('Le corps',`Touch your ${a[0]} and your ${b[0]}.`,f(a,b),[f(a,c),f(d,b),f(c,d)],`${a[0]} = ${a[1]}, ${b[0]} = ${b[1]}`,'La phrase te demande de toucher deux parties du corps. Cherche d’abord la première.')}});

/* ================= LA NOURRITURE ================= 4e case : la forme utilisée après « I like » */
const FOOD=[['apple','la pomme','🍎','apples'],['banana','la banane','🍌','bananas'],['pear','la poire','🍐','pears'],['strawberry','la fraise','🍓','strawberries'],['carrot','la carotte','🥕','carrots'],['bread','le pain','🍞','bread'],['cheese','le fromage','🧀','cheese'],['milk','le lait','🥛','milk'],
 ['water','l’eau','💧','water'],['egg','l’œuf','🥚','eggs'],['chocolate','le chocolat','🍫','chocolate'],['cake','le gâteau','🍰','cake'],
 ['tomato','la tomate','🍅','tomatoes'],['potato','la pomme de terre','🥔','potatoes'],['chicken','le poulet','🍗','chicken'],['rice','le riz','🍚','rice'],['pasta','les pâtes','🍝','pasta'],['ice cream','la glace','🍦','ice cream'],['grapes','le raisin','🍇','grapes'],['cherry','la cerise','🍒','cherries']];
const genFood=()=>vocab('La nourriture',FOOD,{n:12,duo:(a,[b,c,d])=>{const oui=Math.random()<0.5,r=oui?a:b,en=`I like ${a[3]}, but I don't like ${b[3]}.`;
  return Object.assign(listen('La nourriture',en,r[2],[(oui?b:a)[2],c[2],d[2]],'I like = j’aime, I don’t like = je n’aime pas','Dans la phrase, il y a un aliment aimé et un aliment pas aimé. Entre les deux, le petit mot anglais veut dire « mais ».'),
    {html:`👂 Écoute bien. Qu’est-ce que cet enfant <b>${oui?'aime':'n’aime pas'}</b> ?`,img:1,voix:[['fr',`Qu’est-ce que cet enfant ${oui?'aime':'n’aime pas'} ?`],['en',en]]})}});

/* ================= PROGRAMME OFFICIEL DU CE2 (cycle 2, langues vivantes) ================= */
/* Saluer, être poli, se présenter, dire qu'on n'a pas compris */
const SALUT=[['Hello!','Salut !',''],['Goodbye!','Au revoir !',''],['Good morning!','Bonjour ! (le matin)',''],['Good night!','Bonne nuit !',''],['Thank you!','Merci !',''],['Please.','S’il te plaît.',''],['You\'re welcome.','De rien.',''],['How are you?','Comment vas-tu ?',''],
 ['I\'m fine.','Je vais bien.',''],['What\'s your name?','Comment t’appelles-tu ?',''],['Well done!','Bravo !',''],['I don\'t understand.','Je ne comprends pas.',''],['Can you repeat, please?','Peux-tu répéter, s’il te plaît ?',''],['Excuse me.','Excuse-moi.',''],['See you tomorrow!','À demain !',''],['Happy birthday!','Joyeux anniversaire !','']];
const DIAL=[['What\'s your name?','My name is Tom.','Comment t’appelles-tu ?'],['How old are you?','I\'m eight years old.','Quel âge as-tu ?'],['How are you?','I\'m fine, thank you.','Comment vas-tu ?'],['Where do you live?','I live in France.','Où habites-tu ?'],['What\'s your favourite colour?','It\'s blue.','Quelle est ta couleur préférée ?'],
 ['What day is it?','It\'s Monday.','Quel jour sommes-nous ?'],['What\'s the time?','It\'s two o\'clock.','Quelle heure est-il ?'],['Do you like apples?','Yes, I do.','Aimes-tu les pommes ?'],['When is your birthday?','It\'s in May.','Quand est ton anniversaire ?'],['Who is this?','This is my sister.','Qui est-ce ?']];
function genSalut(){const T='Dire bonjour et se présenter';if(R(0,1))return vocab(T,SALUT,{n:11});
  const a=P(DIAL);return {title:T,html:`On te demande : <b>${a[0]}</b><br>Que peux-tu répondre ?`,speak:a[0],kind:'choice',choices:MIX([a[1],...three(DIAL,a).map(x=>x[1])]),answer:a[1],
    hints:['Réécoute la question et les réponses très lentement avec la tortue 🐢.',`La question veut dire : « ${a[2]} »`],en:a[0]+' '+a[1],mem:`${a[0]} = ${a[2]}`,voix:[['fr','On te demande :'],['en',a[0]],['fr','Que peux-tu répondre ?'],['ch']]}}

/* Les consignes de la classe */
const CONS=[['Open your book.','Ouvre ton livre.'],['Close your book.','Ferme ton livre.'],['Sit down.','Assieds-toi.'],['Stand up.','Lève-toi.'],['Listen.','Écoute.'],['Look.','Regarde.'],['Take a pen.','Prends un stylo.'],['Be quiet.','Ne fais pas de bruit.'],['Raise your hand.','Lève la main.'],['Come here.','Viens ici.'],
 ['Clap your hands.','Tape dans tes mains.'],['Turn around.','Tourne sur toi-même.'],['Jump!','Saute !'],['Write your name.','Écris ton prénom.'],['Draw a cat.','Dessine un chat.'],['Let\'s play!','Jouons !']].map(x=>[...x,'']);
const genCons=()=>vocab('Les consignes de la classe',CONS,{n:10});

/* Les jours et les mois */
const JRS=[['Monday','lundi',''],['Tuesday','mardi',''],['Wednesday','mercredi',''],['Thursday','jeudi',''],['Friday','vendredi',''],['Saturday','samedi',''],['Sunday','dimanche','']];
const MOISA=[['January','janvier',''],['February','février',''],['March','mars',''],['April','avril',''],['May','mai',''],['June','juin',''],['July','juillet',''],['August','août',''],['September','septembre',''],['October','octobre',''],['November','novembre',''],['December','décembre','']];
function genJours(){const T='Les jours et les mois',m=QLV>=2&&R(0,1),L=m?MOISA:JRS;if(R(0,3))return vocab(T,L);
  const i=R(0,L.length-1),n=L.length,ap=R(0,1),b=L[(i+(ap?1:n-1))%n],u=L[i],o=L[(i+(ap?n-1:1))%n],w=MIX(L.filter(x=>x!==b&&x!==u&&x!==o)).slice(0,2);
  return {title:T,html:`Quel ${m?'mois':'jour'} vient juste <b>${ap?'après':'avant'} ${u[0]}</b> ?`,speak:`${ap} ${u[0]}`,kind:'choice',choices:MIX([b,o,...w]).map(x=>x[0]),answer:b[0],hints:['Réécoute très lentement avec la tortue 🐢.',`Traduis d’abord en français, puis récite les ${m?'mois':'jours'} dans l’ordre.`],
    en:ap?`${u[0]}, ${b[0]}`:`${b[0]}, ${u[0]}`,mem:`${b[0]} = ${b[1]}`,voix:[['fr',`Quel ${m?'mois':'jour'} vient juste ${ap?'après':'avant'} :`],['en',u[0]],['ch']]}}

/* La météo */
const METEO=[['sunny','ensoleillé','☀️'],['rainy','pluvieux','🌧️'],['cloudy','nuageux','☁️'],['snowy','neigeux','❄️'],['stormy','orageux','⛈️'],['windy','venteux','🌬️'],['hot','très chaud','🥵'],['cold','froid','🥶']];
const genMeteo=()=>vocab('La météo',METEO,{duo:(a,[b])=>{const j=P(JRS),k=P(JRS.filter(x=>x!==j)),f=(x,y)=>`${x[1]} ${y[2]}`;
  return listen('La météo',`Today is ${j[0]}. It's ${a[0]}.`,f(j,a),[f(k,a),f(j,b),f(k,b)],`${j[0]} = ${j[1]}, ${a[0]} = ${a[1]}`,'La première phrase donne le jour. La deuxième phrase donne le temps qu’il fait.')}});

/* Les émotions */
const EMO=[['happy','content','😀'],['sad','triste','😢'],['angry','en colère','😠'],['scared','effrayé','😨'],['tired','fatigué','😴'],['surprised','surpris','😮'],['sick','malade','🤒'],['hungry','affamé (qui a faim)',''],['thirsty','assoiffé (qui a soif)',''],['shy','timide','']];
const genEmo=()=>vocab('Les émotions',EMO,{n:7,duo:(a,w,L)=>{const I=L.filter(x=>x[2]),x=P(I),y=P(I.filter(t=>t!==x)),z=P(I.filter(t=>t!==x&&t!==y)),f=(s,t)=>`👧${s[2]} 👦${t[2]}`;
  return listen('Les émotions',`She is ${x[0]}, but he is ${y[0]}.`,f(x,y),[f(y,x),f(x,z),f(z,y)],`${x[0]} = ${x[1]}, ${y[0]} = ${y[1]}`,'La phrase parle d’abord de la fille, puis du garçon. Cherche d’abord l’émotion de la fille.')}});

/* L'heure : heures justes, et demi-heures au Défi */
const clk=(h,d)=>String.fromCodePoint((d?0x1F55C:0x1F550)+h-1),hEn=(h,d)=>d?`It's half past ${NB[h]}.`:`It's ${NB[h]} o'clock.`,hFr=(h,d)=>`${h} heure${h>1?'s':''}${d?' et demie':''}`;
function genHeureA(){const T='L’heure',d=!!(QLV>=2&&R(0,1)),h=R(1,12),o=MIX([1,2,3,4,5,6,7,8,9,10,11,12].filter(x=>x!==h)),w=QLV>=2?[[h,!d],[o[0],d],[o[1],!d]]:[[o[0],d],[o[1],d],[o[2],d]],en=hEn(h,d),m=`${en} = Il est ${hFr(h,d)}.`,v=R(0,2);
  const hi=QLV>=2?'Si tu entends « half », c’est une heure et demie. Écoute ensuite le nombre.':'Écoute bien le nombre : c’est lui qui donne l’heure.';
  if(v===0)return listen(T,en,clk(h,d),w.map(x=>clk(...x)),m,hi);
  if(v===1)return listen(T,en,hFr(h,d),w.map(x=>hFr(...x)),m,hi);
  return {title:T,html:`<span style="font-size:64px">${clk(h,d)}</span><br><b>What's the time?</b> <span class="small">(Quelle heure est-il ?)</span>`,speak:hFr(h,d),kind:'choice',choices:MIX([en,...w.map(x=>hEn(...x))]),answer:en,hints:['Regarde d’abord la petite aiguille : c’est celle des heures.',QLV>=2?'Quand la grande aiguille est sur le 6, c’est « et demie » : en anglais, on dit « half past ».':'Cherche ensuite le nombre anglais qui va avec l’heure.'],en,mem:m,voix:[['en','What\'s the time?'],['ch']]}}

/* L'alphabet et épeler. Les lettres que l'on confond entre le français et l'anglais sont mises ensemble. */
const CONF=['AEIR','GJHA','BPVT','CSZX','DTBG','MNLF','UWYQ','KQAO'];
const EPEL=[['cat','le chat'],['dog','le chien'],['pig','le cochon'],['red','rouge'],['blue','bleu'],['bird','l’oiseau'],['fish','le poisson'],['milk','le lait'],['cake','le gâteau'],['duck','le canard'],['frog','la grenouille'],['book','le livre'],['nose','le nez'],['hand','la main'],['green','vert'],['horse','le cheval']];
function genAlpha(){const T='L’alphabet et épeler';
  if(R(0,1)){const g=P(CONF).split(''),l=P(g);return listen(T,l,l,g.filter(x=>x!==l),`la lettre ${l}`,'Attention : en anglais, certaines lettres ne se disent pas comme en français. Réécoute plusieurs fois.')}
  const a=P(EPEL),w=MIX(EPEL.filter(x=>x!==a)).sort((x,y)=>(y[0].length===a[0].length)-(x[0].length===a[0].length)).slice(0,3),sp=a[0].toUpperCase().split('').join(', ');
  return Object.assign(listen(T,sp,a[0],w.map(x=>x[0]),`${a[0]} = ${a[1]}`,'Écris les lettres une par une sur une feuille, au fur et à mesure.'),{html:'👂 On t’épelle un mot. Lequel ?',voix:[['fr','On t’épelle un mot. Lequel ?'],['en',sp+'.']]})}

/* Les affaires d'école, et où elles sont */
const ECOLE=[['book','le livre','📕'],['pen','le stylo','🖊️'],['pencil','le crayon','✏️'],['ruler','la règle','📏'],['scissors','les ciseaux','✂️'],['school bag','le cartable','🎒'],['school','l’école','🏫'],['chair','la chaise','🪑'],['teacher','l’enseignant',''],['rubber','la gomme',''],['glue','la colle',''],['notebook','le cahier',''],['friend','l’ami','']];
const genEcole=()=>vocab('Les affaires d’école',ECOLE,{n:8});
const PREP=[['in','dans',[60,72]],['on','sur',[60,30]],['under','sous',[60,118]],['next to','à côté de',[116,76]]];
const boite=([x,y],ic,dans)=>{const b=dans?'<path d="M34 52v46h52V52" fill="#f3dcb5" stroke="#8a5a1f" stroke-width="4"/>':'<rect x="34" y="50" width="52" height="48" rx="4" fill="#e3b778" stroke="#8a5a1f" stroke-width="4"/>';
  return `<svg viewBox="0 0 160 144" style="width:200px;max-width:60%;display:block;margin:4px auto" aria-hidden="true">${b}<text x="${x}" y="${y}" font-size="34" text-anchor="middle" dominant-baseline="central">${ic}</text></svg>`};
function genOu(){const T='Où est-il ?',p=P(PREP),a=P([['cat','🐱'],['dog','🐶'],['mouse','🐭'],['rabbit','🐰'],['bird','🐦'],['frog','🐸']]),en=`The ${a[0]} is ${p[0]} the box.`,m=`${p[0]} = ${p[1]}`;
  if(R(0,1))return listen(T,en,p[1]+' la boîte',PREP.filter(x=>x!==p).map(x=>x[1]+' la boîte'),m,'La phrase donne d’abord l’animal, puis l’endroit. La boîte est nommée à la fin.');
  return {title:T,html:`${boite(p[2],a[1],p[0]==='in')}<b>Where is the ${a[0]}?</b> <span class="small">(Où est-il ?)</span>`,speak:en,kind:'choice',choices:MIX(PREP.map(x=>`It's ${x[0]} the box.`)),answer:`It's ${p[0]} the box.`,hints:['Dis d’abord la réponse en français en regardant le dessin.','Écoute chaque réponse avec la tortue 🐢 et cherche le petit mot qui dit l’endroit.'],en,mem:m,voix:[['en',`Where is the ${a[0]}?`],['ch']]}}

/* La maison et ma journée */
const PIECE=[['kitchen','la cuisine',''],['bedroom','la chambre',''],['bathroom','la salle de bains',''],['living room','le salon',''],['garden','le jardin',''],['house','la maison','']];
const JOURNEE=[['I wake up.','Je me réveille.',''],['I have breakfast.','Je prends mon petit-déjeuner.',''],['I go to school.','Je vais à l’école.',''],['I have lunch.','Je déjeune (le midi).',''],['I do my homework.','Je fais mes devoirs.',''],['I have dinner.','Je dîne (le soir).',''],['I brush my teeth.','Je me brosse les dents.',''],['I go to bed.','Je vais me coucher.','']];
const ACT=[['I\'m sleeping.','bedroom','Je dors.'],['I\'m cooking dinner.','kitchen','Je prépare le dîner.'],['I\'m having a shower.','bathroom','Je prends une douche.'],['I\'m watching TV.','living room','Je regarde la télé.'],['I\'m watering the flowers.','garden','J’arrose les fleurs.']];
function genMaison(){const T='La maison et ma journée',v=R(0,2);if(v<2)return vocab(T,v?PIECE:JOURNEE);
  const a=P(ACT),r=x=>`In the ${x[1]}.`;return {title:T,html:`<b>${a[0]} Where am I?</b><br><span class="small">Dans quelle pièce est cette personne ?</span>`,speak:a[0],kind:'choice',choices:MIX([a,...three(ACT,a)]).map(r),answer:r(a),hints:['Réécoute la phrase très lentement avec la tortue 🐢.',`La phrase veut dire : « ${a[2]} »`],en:`${a[0]} I'm in the ${a[1]}.`,mem:`${a[1]} = ${PIECE.find(x=>x[0]===a[1])[1]}`,voix:[['en',a[0]+' Where am I?'],['ch']]}}

/* Les nombres jusqu'à 100 */
const DIZ=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'],nb=n=>n<=20?NB[n]:n===100?'one hundred':DIZ[Math.floor(n/10)]+(n%10?'-'+NB[n%10]:'');
function genNb100(){const T='Les nombres jusqu’à 100',v=R(0,3),piege=R(0,2)===0,n=piege?P([13,14,15,16,17,18,19,30,40,50,60,70,80,90]):R(QLV>=2?21:13,100),mem=`${nb(n)} = ${n}`,h='Écoute bien la fin du mot : elle n’est pas la même pour les nombres de 13 à 19 et pour les dizaines.';
  const W=[],add=x=>{if(x>0&&x<=100&&x!==n&&!W.includes(x))W.push(x)};if(n>12&&n<20)add((n-10)*10);if(n%10===0&&n>=30&&n<100)add(n/10+10);if(n>20&&n<100&&n%10)add((n%10)*10+Math.floor(n/10));MIX([n+10,n-10,n+1,n-1,n-2]).forEach(add);[n-20,n+2].forEach(add);const w=W.slice(0,3);
  if(v===0)return listen(T,nb(n),String(n),w.map(String),mem,h);
  if(v===1)return {title:T,html:'👂 Écoute bien, puis écris le nombre en chiffres.',speak:nb(n),kind:'number',answer:n,hints:[LENT,h],en:nb(n),mem,ecoute:1,voix:[['fr','Écris le nombre que tu entends.'],['en',nb(n)]]};
  if(v===2)return {title:T,html:`Comment dit-on <b>${n}</b> en anglais ?`,speak:`Comment dit-on ${n} en anglais ?`,kind:'choice',choices:MIX([n,...w]).map(nb),answer:nb(n),hints:['Écoute chaque réponse très lentement avec la tortue 🐢.','Cherche d’abord la bonne dizaine, puis le chiffre des unités.'],en:nb(n),mem,voix:[['fr',`Comment dit-on ${n} en anglais ?`],['ch']]};
  const a=R(11,QLV>=2?80:40),b=R(1,9);return {title:T,html:`<b>${nb(a)} + ${nb(b)}</b> = ?<br><span class="small">Écris le résultat en chiffres.</span>`,speak:`${nb(a)} plus ${nb(b)}`,kind:'number',answer:a+b,hints:['Écris d’abord les deux nombres en chiffres sur une feuille.','Ajoute ensuite les deux nombres, comme en maths.'],en:`${nb(a)} plus ${nb(b)} equals ${nb(a+b)}`,mem:`${nb(a)} + ${nb(b)} = ${nb(a+b)}`,voix:[['fr','Combien font :'],['en',`${nb(a)} plus ${nb(b)}`]]}}

/* Écrire des mots déjà connus à l'oral */
const ECR=[...COUL.map(x=>[x[0],x[1],x[2]]),...ANIM.slice(0,12),...FOOD.slice(0,12),...CORPS.slice(0,8)].filter(x=>x[0]!=='orange');
function genEcrire(){const a=P(ECR.filter(x=>x[0].length<=(QLV>=2?9:5))),A=a[0].split('');let m,g=0;do{m=MIX(A).join(' ')}while(m===A.join(' ')&&g++<30);
  return {title:'J’écris en anglais',html:`${a[2]}<br>Écris <b>${a[1]}</b> en anglais.`,speak:a[0],kind:'text',answer:a[0],hints:[`Ce mot commence par « ${A[0].toUpperCase()} » et s’écrit avec ${A.length} lettres.`,`Voici ses lettres dans le désordre : ${m}`],en:a[0],mem:`${a[0]} = ${a[1]}`,voix:[['fr','Écris le mot que tu entends.'],['en',a[0]]]}}

/* Les pays où l'on parle anglais : repères culturels (questions en français) */
const CULT=[['Quelle est la capitale de l’Angleterre ?','Londres',['New York','Dublin','Sydney'],'C’est une très grande ville traversée par la Tamise.'],['Comment s’appelle la célèbre cloche de Londres ?','Big Ben',['La tour Eiffel','Le Colisée','Le Kremlin'],'Son nom est court, en deux mots.'],
 ['De quelle couleur sont les célèbres bus à étage de Londres ?','rouges',['verts','jaunes','bleus'],'C’est aussi la couleur des anciennes cabines téléphoniques anglaises.'],['Au Royaume-Uni, de quel côté de la route roulent les voitures ?','à gauche',['à droite','au milieu','du côté qu’on veut'],'Ce n’est pas comme en France.'],
 ['Dans quel pays peut-on voir des kangourous sauvages ?','en Australie',['en Irlande','au Canada','en Angleterre'],'C’est une immense île, de l’autre côté de la Terre.'],['Dans quelle ville se trouve la célèbre statue de la Liberté ?','à New York',['à Londres','à Dublin','à Sydney'],'Cette ville est aux États-Unis.'],
 ['Quelle fête a lieu le 31 octobre, avec des déguisements et des citrouilles ?','Halloween',['Pâques','Noël','la Saint-Valentin'],'Les enfants vont de porte en porte demander des bonbons.'],['Que disent les enfants en demandant des bonbons à Halloween ?','Trick or treat!',['Happy birthday!','Good night!','Thank you!'],'Cela veut dire à peu près « Une farce ou une friandise ! ».'],
 ['Que mange-t-on au Royaume-Uni pour fêter Mardi gras ?','des pancakes',['de la dinde','des œufs en chocolat','de la soupe'],'Cela ressemble à nos crêpes.'],['En Irlande, quelle couleur porte-t-on pour la Saint-Patrick ?','le vert',['le rouge','le bleu','le noir'],'C’est la couleur du trèfle.'],
 ['Quel animal figure parmi les symboles de l’Australie ?','le kangourou',['le lion','le coq','l’ours'],'Il se déplace en faisant de grands bonds.'],['Quelle monnaie utilise-t-on au Royaume-Uni ?','la livre sterling',['l’euro','le dollar','le yen'],'Ce n’est pas la même monnaie qu’en France.'],
 ['Quelle monnaie utilise-t-on aux États-Unis ?','le dollar',['l’euro','la livre sterling','le yen'],'Son signe est un S barré.'],['Combien y a-t-il d’étoiles sur le drapeau des États-Unis ?','50',['10','13','100'],'Il y en a une pour chaque État du pays.'],
 ['Dans lequel de ces pays parle-t-on surtout anglais ?','en Irlande',['en Espagne','en Italie','au Portugal'],'C’est une île voisine du Royaume-Uni.'],['Quel plat mange-t-on souvent à Thanksgiving, aux États-Unis ?','de la dinde',['des crêpes','du poisson','une galette des rois'],'C’est une grosse volaille.']];
const buildCult=x=>[{title:'Les pays où l’on parle anglais',html:x[0],speak:x[0],kind:'choice',choices:MIX([x[1],...x[2]]),answer:x[1],hints:[x[3],'Élimine d’abord les réponses qui te paraissent impossibles.']}];

/* ================= ANGLAIS DU CP (programme du cycle 2 : à l'oral seulement) =================
   Rien à lire : on répond avec des images ou des chiffres, ou bien la voix lit les réponses en français (['chf']).
   3 réponses proposées, 4 au Défi ; le mot anglais est dit deux fois. Dans une question « vrai ou faux », « fin » est la phrase juste, redite à la fin. */
const AUTRES=(L,x)=>MIX(L.filter(y=>y!==x)).slice(0,QLV>=2?3:2);
const REGARDE='Regarde bien chaque réponse. Commence par enlever celles que tu sais déjà dire en anglais.';
const ecoute=(T,dit,bon,faux,mem,lu)=>({title:T,html:'👂 Écoute bien, puis touche la bonne réponse.',speak:dit,kind:'choice',choices:MIX([bon,...faux]),answer:bon,hints:[LENT,REGARDE],en:dit,mem,ecoute:1,
  voix:[['fr','Écoute bien.'],['en',dit],['en',dit],...(lu?[['chf']]:[])]});
const OUI='👍 Oui',NON='👎 Non';
const vraiFaux=(T,image,dit,juste,vrai,mem)=>({title:T,html:`${image}<br>👂 Est-ce que c’est vrai ?`,speak:dit,kind:'choice',choices:[OUI,NON],answer:vrai?OUI:NON,hints:[LENT,'Dis d’abord en français ce que tu vois sur l’image, puis réécoute.'],en:dit,fin:juste,mem,ecoute:1,img:1,
  voix:[['fr','Regarde l’image. Est-ce que c’est vrai ?'],['en',dit],['en',dit]]});
const gros=ic=>`<span style="font-size:72px;line-height:1.15">${ic}</span>`;
/* Moteur commun : L = [anglais, français, image] ; dire(mot) = la phrase entendue ; montre(mot) = la phrase du « vrai ou faux » */
function jeuCP(T,L,n,dire,montre){if(QLV<2)L=L.slice(0,n);const a=P(L),m=`${a[0]} = ${a[1]}`;
  if(montre&&R(0,3)===0){const vrai=R(0,1)===1,b=vrai?a:P(L.filter(x=>x!==a));return vraiFaux(T,gros(a[2]),montre(b),montre(a),vrai,m)}
  return ecoute(T,dire&&R(0,1)?dire(a):a[0],a[2],AUTRES(L,a).map(x=>x[2]),m)}
const cpTrouve=(L,...mots)=>mots.map(m=>L.find(x=>x[0]===m));
const cEst=x=>`It's ${art(x[0])}.`;

const CP_COUL=cpTrouve(COUL,'red','blue','yellow','green','orange','black','white','brown','purple');
const CP_ANIM=[...cpTrouve(ANIM,'cat','dog','bird','fish','rabbit','horse','cow','duck','frog','elephant','pig','mouse','lion','monkey'),['koala','le koala','🐨'],['kangaroo','le kangourou','🦘']];
const CP_CORPS=cpTrouve(CORPS,'nose','mouth','eye','ear','hand','foot','leg','arm','tooth');
const CP_FAM=FAM.slice(0,7);
const CP_FOOD=cpTrouve(FOOD,'apple','banana','carrot','egg','cake','bread','cheese','milk','pear','strawberry','tomato','chocolate');
const CP_EMO=cpTrouve(EMO,'happy','sad','angry','tired','scared','surprised','sick');
const CP_ECOLE=cpTrouve(ECOLE,'book','pen','pencil','ruler','scissors','school bag','chair');
const CP_CONS=[['Clap your hands.','Tape dans tes mains.','👏'],['Listen.','Écoute.','👂'],['Look.','Regarde.','👀'],['Be quiet.','Ne fais pas de bruit.','🤫'],['Write.','Écris.','✍️'],['Run.','Cours.','🏃'],['Open your book.','Ouvre ton livre.','📖'],['Dance.','Danse.','💃'],['Swim.','Nage.','🏊'],['Wash your hands.','Lave-toi les mains.','🧼']];
const CP_MOTS=[['Hello!','Bonjour !'],['Goodbye!','Au revoir !'],['Thank you!','Merci !'],['Yes!','Oui !'],['No!','Non !'],['Please.','S’il te plaît.'],['Happy birthday!','Joyeux anniversaire !'],['Good night!','Bonne nuit !'],['Well done!','Bravo !'],['Let\'s play!','On joue !']];

const cpCoul=()=>jeuCP('Les couleurs',CP_COUL,6,null,x=>`It's ${x[0]}.`);
const cpAnim=()=>jeuCP('Les animaux',CP_ANIM,10,x=>`This is ${art(x[0])}.`,cEst);
const cpCorps=()=>jeuCP('Le corps',CP_CORPS,6,x=>`Touch your ${x[0]}.`);
const cpFam=()=>jeuCP('La famille',CP_FAM,7,x=>`This is my ${x[0]}.`);
const cpEmo=()=>jeuCP('Les émotions',CP_EMO,5,x=>`I'm ${x[0]}.`,x=>`I'm ${x[0]}.`);
const cpEcole=()=>jeuCP('Les affaires d’école',CP_ECOLE,6,x=>`Take your ${x[0]}, please.`);
const cpCons=()=>jeuCP('Écoute et agis',CP_CONS,7);
function cpFood(){const T='La nourriture';if(R(0,2))return jeuCP(T,CP_FOOD,8,x=>`In my lunch box, I have ${['bread','cheese','milk','chocolate'].includes(x[0])?'some '+x[0]:art(x[0])}.`);
  /* I like / I don't like : le visage dit si on aime */
  const L=CP_FOOD.slice(0,QLV>=2?12:8),a=P(L),b=P(L.filter(x=>x!==a)),aime=R(0,1),f=(o,x)=>(o?'😋':'🤢')+x[2];
  return ecoute(T,`I ${aime?'like':'don\'t like'} ${a[3]}.`,f(aime,a),[f(!aime,a),f(aime,b),...(QLV>=2?[f(!aime,b)]:[])],aime?'I like = j’aime':'I don’t like = je n’aime pas')}
function cpNb(){const T='Les nombres jusqu’à 10',max=QLV===0?5:10,n=R(1,max),mem=`${NB[n]} = ${n}`,w=MIX([...Array(max)].map((_,i)=>i+1).filter(x=>x!==n)).sort((x,y)=>Math.abs(x-n)-Math.abs(y-n)).slice(0,QLV>=2?3:2).map(String);
  const v=R(0,3);if(v<2)return ecoute(T,NB[n],String(n),w,mem);
  const a=P(ANIM.slice(0,9).filter(x=>x[3])),k=R(1,QLV===0?5:8),u=R(0,1)===1,d=u?k:Math.max(1,k+(R(0,1)?1:-1)),dit=x=>`${NB[x]} ${x>1?a[3]:a[0]}`;
  if(v===2)return vraiFaux(T,`<span style="font-size:40px;line-height:1.25">${a[2].repeat(k)}</span>`,dit(d),dit(k),d===k,`${NB[k]} = ${k}`);
  return {title:T,html:'👂 Écoute bien, puis écris le nombre.',speak:NB[n],kind:'number',answer:n,hints:[LENT,'Compte sur tes doigts en anglais, en partant de 1.'],en:NB[n],mem,ecoute:1,voix:[['fr','Écris le nombre que tu entends.'],['en',NB[n]],['en',NB[n]]]}}
const luCP=(T,L)=>{const a=P(L);return ecoute(T,a[0],a[1],AUTRES(L,a).map(x=>x[1]),`${a[0]} = ${a[1]}`,1)};
const cpMots=()=>luCP('Bonjour, merci, au revoir',QLV>=2?CP_MOTS:CP_MOTS.slice(0,7));
const cpJours=()=>luCP('Les jours de la semaine',JRS);
function cpOu(){const T='Où est-il ?',p=P(PREP),a=P([['cat','🐱'],['dog','🐶'],['mouse','🐭'],['rabbit','🐰'],['bird','🐦'],['frog','🐸']]),dit=x=>`The ${a[0]} is ${x[0]} the box.`,m=`${p[0]} = ${p[1]}`;
  if(R(0,1)){const u=R(0,1)===1,q=u?p:P(PREP.filter(x=>x!==p));return vraiFaux(T,boite(p[2],a[1],p[0]==='in'),dit(q),dit(p),u,m)}
  return ecoute(T,dit(p),p[1]+' la boîte',AUTRES(PREP,p).map(x=>x[1]+' la boîte'),m,1)}

const TCP=(id,label,ic,gen,d)=>({id:'cp-'+id,label,ic,gen,n:5,lock:1,lv:['CP'],d});
window.CP=window.CP||{};
window.CP.anglais=[
 TCP('mots','Bonjour, merci, au revoir','👋',cpMots,'Hello, Goodbye, Thank you, Yes, No… Les réponses sont lues en français'),
 TCP('coul','Les couleurs','🎨',cpCoul,'6 couleurs, 9 au Défi'),
 TCP('nb','Les nombres jusqu’à 10','🔢',cpNb,'Reconnaître un nombre entendu, compter des animaux'),
 TCP('anim','Les animaux','🐶',cpAnim,'10 animaux, 16 au Défi'),
 TCP('corps','Le corps','👃',cpCorps,'Touch your nose… comme dans le jeu « Simon says »'),
 TCP('fam','La famille','👪',cpFam,'This is my mother…'),
 TCP('emo','Les émotions','😀',cpEmo,'I’m happy, I’m sad…'),
 TCP('food','La nourriture','🍎',cpFood,'In my lunch box, I have an apple ; I like / I don’t like'),
 TCP('ecole','Les affaires d’école','✏️',cpEcole,'Take your scissors, please'),
 TCP('cons','Écoute et agis','👏',cpCons,'Clap your hands, Be quiet, Open your book…'),
 TCP('ou','Où est-il ?','📦',cpOu,'In, on, under, next to'),
 TCP('jours','Les jours de la semaine','📅',cpJours,'Reconnaître les 7 jours. Les réponses sont lues en français')];

window.CE2=window.CE2||{};
window.CE2.anglais=[
 {id:'coul',label:'Les couleurs',ic:'🎨',gen:genCoul},
 {id:'nb',label:'Les nombres',ic:'🔢',gen:genNb},
 {id:'anim',label:'Les animaux',ic:'🐶',gen:genAnim},
 {id:'fam',label:'La famille',ic:'👪',gen:genFam},
 {id:'corps',label:'Le corps',ic:'👃',gen:genCorps},
 {id:'food',label:'La nourriture',ic:'🍎',gen:genFood},
 {id:'salut',label:'Dire bonjour et se présenter',ic:'👋',gen:genSalut,lock:1,d:'Saluer, remercier, dire son nom et son âge, répondre à une question simple, dire qu’on n’a pas compris'},
 {id:'cons',label:'Les consignes de la classe',ic:'🙋',gen:genCons,lock:1,d:'Open your book, Sit down, Listen… : comprendre une consigne'},
 {id:'jours',label:'Les jours et les mois',ic:'📅',gen:genJours,lock:1,d:'Les 7 jours, avant / après ; les mois au Défi'},
 {id:'meteo',label:'La météo',ic:'⛅',gen:genMeteo,lock:1,d:'Today is Thursday. It’s sunny.'},
 {id:'emo',label:'Les émotions',ic:'😀',gen:genEmo,lock:1,d:'Content, triste, en colère… et « she / he »'},
 {id:'ecole',label:'Les affaires d’école',ic:'✏️',gen:genEcole,lock:1,d:'Livre, stylo, règle, cartable…'},
 {id:'ou',label:'Où est-il ?',ic:'📦',gen:genOu,lock:1,d:'In, on, under, next to : dire où se trouve quelque chose'},
 {id:'heure',label:'L’heure',ic:'🕒',gen:genHeureA,lock:1,d:'What’s the time? Les heures justes ; les demi-heures au Défi'},
 {id:'maison',label:'La maison et ma journée',ic:'🏠',gen:genMaison,lock:1,d:'Les pièces de la maison et les moments de la journée'},
 {id:'alpha',label:'L’alphabet et épeler',ic:'🔤',gen:genAlpha,lock:1,d:'Reconnaître les lettres en anglais et un mot épelé'},
 {id:'nb100',label:'Les nombres jusqu’à 100',ic:'💯',gen:genNb100,lock:1,d:'Comprendre et dire les nombres jusqu’à 100 (la partie la plus difficile du programme)'},
 {id:'ecrire',label:'J’écris en anglais',ic:'✍️',gen:genEcrire,lock:1,d:'Écrire des mots déjà connus à l’oral : couleurs, animaux, nourriture, corps'},
 {id:'cult',label:'Les pays où l’on parle anglais',ic:'🌍',bank:CULT,build:buildCult,lock:1,d:'Villes, fêtes, monnaies et traditions (repères culturels)'}];
})();
