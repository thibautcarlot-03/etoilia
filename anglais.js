/* Exercices d'anglais (CE2) : couleurs, nombres, animaux.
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

window.CE2=window.CE2||{};
window.CE2.anglais=[
 {id:'coul',label:'Les couleurs',ic:'🎨',gen:genCoul},
 {id:'nb',label:'Les nombres',ic:'🔢',gen:genNb},
 {id:'anim',label:'Les animaux',ic:'🐶',gen:genAnim}];
})();
