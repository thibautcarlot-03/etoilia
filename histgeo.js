/* Exercices d'Histoire-Géographie (Questionner le monde : le temps et l'espace), programme de CE2.
   Comme programme.js : chaque thème est VERROUILLÉ au départ (Espace parents → 🔓 Programme).
   Les fonctions rand, pick, shuffle de l'application sont utilisées seulement quand une question est créée. */
(function(){
const R=(a,b)=>rand(a,b),P=a=>pick(a),MIX=a=>shuffle(a),uniq=a=>[...new Set(a)];
const ch=(title,q,a,c,h,extra)=>({title,html:(extra||'')+q,speak:q.replace(/<[^>]+>/g,''),kind:'choice',choices:MIX([a,...MIX(uniq(c).filter(x=>x!==a)).slice(0,3)]),answer:a,hints:h});
const num=(title,q,a,h)=>({title,html:q,speak:q.replace(/<[^>]+>/g,''),kind:'number',answer:a,hints:h});
const pickQ=(title,q,w,a,h)=>({title,html:q,speak:q.replace(/<[^>]+>/g,''),kind:'widget',w0:Object.assign({t:'pick',sel:null},w),answer:a,hints:h});
const fromBank=(title,B)=>()=>{const x=P(B);return ch(title,x[0],x[1],x[2],x[3])};

/* ================= LE CALENDRIER ================= */
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],JM=[31,28,31,30,31,30,31,31,30,31,30,31];
const JOURS=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const POING=['Utilise l’astuce des poings : les bosses = 31 jours, les creux = 30 jours (ou février).','Janvier sur la 1re bosse, février dans le creux, mars sur la bosse… Juillet et août sont deux bosses à la suite.'];
const CONV=[['Combien de jours y a-t-il dans une semaine ?',7],['Combien de mois y a-t-il dans une année ?',12],['Combien d’heures y a-t-il dans une journée ?',24],['Combien de minutes y a-t-il dans une heure ?',60],
 ['Combien d’années dure un siècle ?',100],['Combien d’années dure un millénaire ?',1000],['Combien de jours y a-t-il dans 2 semaines ?',14],['Combien de jours y a-t-il dans 3 semaines ?',21],
 ['Combien d’années durent 2 siècles ?',200],['Combien de jours a une année bissextile ?',366],['Combien de semaines y a-t-il environ dans une année ?',52]];
function genCal(){const v=R(0,9);
  if(v<3){const i=R(0,11),a=i===1?'28 ou 29':String(JM[i]);return ch('Le calendrier',`Combien de jours y a-t-il en <b>${MOIS[i]}</b> ?`,a,['28 ou 29','30','31'],POING)}
  if(v===3){const i=R(0,11),af=Math.random()<0.5,j=(i+(af?1:11))%12;return ch('Le calendrier',`Quel mois vient juste <b>${af?'après':'avant'}</b> ${MOIS[i]} ?`,MOIS[j],[MOIS[(j+1)%12],MOIS[(j+11)%12],MOIS[(i+6)%12]],['Récite les mois dans l’ordre : janvier, février, mars…','Après décembre, on recommence à janvier : c’est une nouvelle année.'])}
  if(v===4){const i=R(0,11),n=['1er','2e','3e','4e','5e','6e','7e','8e','9e','10e','11e','12e'][i];return ch('Le calendrier',`Quel est le <b>${n}</b> mois de l’année ?`,MOIS[i],[MOIS[(i+1)%12],MOIS[(i+11)%12],MOIS[(i+2)%12]],['Compte les mois sur tes doigts en commençant par janvier.','Janvier est le 1er mois, décembre le 12e.'])}
  if(v<7){const d=R(0,6),n=R(1,9),back=Math.random()<0.3,j=(d+(back?7-(n%7):n))%7;return ch('Les jours de la semaine',`Aujourd’hui, c’est <b>${JOURS[d]}</b>. Quel jour ${back?`était-ce il y a <b>${n} jour${n>1?'s':''}</b>`:`serons-nous dans <b>${n} jour${n>1?'s':''}</b>`} ?`,JOURS[j],[JOURS[(j+1)%7],JOURS[(j+6)%7],JOURS[(j+2)%7]],['Récite les jours de la semaine en comptant sur tes doigts.',back?'Recule d’un jour à chaque doigt. Avant lundi, il y a dimanche.':'Avance d’un jour à chaque doigt. Après dimanche, on revient à lundi.'])}
  const[q,a]=P(CONV);return num('Compter le temps',q,a,['Relis ta leçon « Le calendrier ».','1 semaine = 7 jours, 1 an = 12 mois, 1 siècle = 100 ans, 1 jour = 24 heures.'])}

/* ================= CHIFFRES ROMAINS ET SIÈCLES ================= */
const rom=n=>{let s='';for(const[v,r]of[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){s+=r;n-=v}return s};
const sie=c=>c===1?'Ier siècle':rom(c)+'e siècle';
const ROI=[['Louis XIV',14],['Louis XVI',16],['Henri IV',4],['Louis IX',9],['Louis XIII',13],['Charles VII',7]];
const HROM=['I = 1, V = 5, X = 10. On additionne : XII = 10 + 2.','Un I placé AVANT un V ou un X s’enlève : IV = 4, IX = 9.'];
const EVD=[['la prise de la Bastille',1789],['le couronnement d’Hugues Capet',987],['le baptême de Clovis',505],['la fin de la guerre de Cent Ans',1453],['l’arrivée des réfrigérateurs dans les familles',1952],['les premiers pas sur la Lune',1969]];
function genRom(){const v=R(0,9);
  if(v<2){const n=R(1,30);return num('Les chiffres romains',`Quel nombre s’écrit <b style="font-size:1.4em">${rom(n)}</b> en chiffres romains ?`,n,HROM)}
  if(v===2){const[k,n]=P(ROI);return num('Les chiffres romains',`Le roi <b>${k}</b> : quel nombre est écrit en chiffres romains ?`,n,HROM)}
  if(v<5){const n=R(2,30),bad=uniq([rom(n+1),rom(n-1),rom(n).includes('IV')?rom(n).replace('IV','VI'):rom(n).includes('IX')?rom(n).replace('IX','XI'):rom(n)+'I',n>10?rom(n-10):rom(n+10)]).filter(x=>x!==rom(n));
    return ch('Les chiffres romains',`Comment écrit-on <b style="font-size:1.3em">${n}</b> en chiffres romains ?`,rom(n),bad,HROM)}
  if(v<8){let y,lab='';if(Math.random()<0.4){const e=P(EVD);y=e[1];lab=`${e[0][0].toUpperCase()+e[0].slice(1)} a eu lieu en <b>${y}</b>. `}else{do y=R(101,2099);while(y%100===0);lab=`L’année <b>${y}</b> : `}
    const c=Math.floor(y/100)+1;return ch('Les siècles',`${lab}en quel siècle ?`,sie(c),[sie(c-1),sie(c+1),sie(c+2)],['Prends le nombre de centaines de l’année, puis ajoute 1.',`${y} : il y a ${Math.floor(y/100)} centaines. ${Math.floor(y/100)} + 1 = ?`])}
  if(v===8){const c=R(2,21),a=`de ${(c-1)*100+1} à ${c*100}`;return ch('Les siècles',`Le <b>${sie(c)}</b> va…`,a,[`de ${c*100+1} à ${(c+1)*100}`,`de ${(c-2)*100+1} à ${(c-1)*100}`],['Un siècle dure 100 ans. Le Ier siècle va de 1 à 100, le IIe de 101 à 200…','La dernière année du siècle, c’est le numéro du siècle suivi de deux zéros (le XVIIIe finit en 1800).'])}
  return ch('Les siècles','En quel siècle vivons-nous ?',sie(21),[sie(20),sie(19),sie(22)],['Nous sommes dans les années 2000.','Les années de 2001 à 2100 forment le XXIe siècle.'])}

/* ================= LA FRISE CHRONOLOGIQUE ================= */
const EVF=[[1,'la naissance de Jésus de Nazareth','an 1'],[505,'le baptême de Clovis','vers 505'],[987,'le couronnement d’Hugues Capet','987'],[1453,'la fin de la guerre de Cent Ans','1453'],[1789,'la prise de la Bastille','1789'],[1969,'les premiers pas sur la Lune','1969']];
const FX=y=>40+y/2100*500;
function friseW(evs){let bg=`<rect x="${FX(500)}" y="58" width="${FX(1500)-FX(500)}" height="22" rx="6" fill="#ffe8cc"/><text x="${(FX(500)+FX(1500))/2}" y="74" text-anchor="middle" font-size="13" fill="#d9480f" pointer-events="none">Moyen Âge</text>
  <line x1="30" y1="110" x2="555" y2="110" stroke="#6b4fa0" stroke-width="6"/><polygon points="552,100 572,110 552,120" fill="#6b4fa0"/>`;
  for(const y of[500,1000,1500,2000])bg+=`<line x1="${FX(y)}" y1="100" x2="${FX(y)}" y2="120" stroke="#6b4fa0" stroke-width="3"/><text x="${FX(y)}" y="145" text-anchor="middle" font-size="16" font-weight="bold" fill="#495057" pointer-events="none">${y}</text>`;
  bg+=`<text x="${FX(1)}" y="145" text-anchor="middle" font-size="14" fill="#495057" pointer-events="none">an 1</text><text x="30" y="30" font-size="14" fill="#868e96" pointer-events="none">⬅️ passé</text><text x="560" y="30" text-anchor="end" font-size="14" fill="#868e96" pointer-events="none">aujourd’hui ➡️</text>`;
  return{w:580,h:160,bg,fg:'',items:evs.map(e=>({k:String(e[0]),f:'#fff',s:`<circle cx="${FX(e[0])}" cy="110" r="24" fill="transparent"/><circle cx="${FX(e[0])}" cy="110" r="13" fill="{F}" stroke="#e8590c" stroke-width="4"/>`}))}}
function genFrise(){const v=R(0,9);
  if(v<6){const evs=MIX(EVF).slice(0,4).sort((a,b)=>a[0]-b[0]),e=P(evs);return pickQ('La frise chronologique',`Touche le point qui montre <b>${e[1]}</b> (${e[2]}).`,Object.assign(friseW(evs),{msg:'Touche un point de la frise, puis valide ✓'}),String(e[0]),
    ['Sur la frise, le passé est à gauche et aujourd’hui est à droite. Aide-toi des nombres sous la flèche.',`${e[2]} : cherche entre quels nombres se trouve cette date.`])}
  if(v<8){const evs=MIX(EVF).slice(0,3),old=Math.random()<0.6,a=evs.slice().sort((x,y)=>old?x[0]-y[0]:y[0]-x[0])[0];return ch('La frise chronologique',`Quel événement est le plus <b>${old?'ancien':'récent'}</b> ?`,`${a[1]} (${a[2]})`,evs.filter(x=>x!==a).map(x=>`${x[1]} (${x[2]})`),[old?'Le plus ancien, c’est celui qui s’est passé il y a le plus longtemps.':'Le plus récent, c’est celui qui est le plus proche d’aujourd’hui.',old?'Cherche la date la plus petite.':'Cherche la date la plus grande.'])}
  return fromBank('La frise chronologique',[
   ['Sur une frise chronologique, où se trouve le passé ?','à gauche',['à droite','en haut','au milieu'],['Pense au sens dans lequel tu lis.','On avance vers aujourd’hui en allant vers la droite.']],
   ['Pourquoi la frise se termine-t-elle par une flèche ?','parce que le temps n’est pas fini',['pour faire joli','parce que l’histoire est finie','pour montrer le passé'],['Est-ce que le temps s’arrête aujourd’hui ?','Demain, l’année prochaine… le temps continue.']],
   ['Le Moyen Âge va environ…','de 500 à 1500',['de 1500 à 2000','de l’an 1 à 500','de 1000 à 2000'],['Le Moyen Âge commence vers l’époque de Clovis.','Il dure environ 1 000 ans.']],
   ['Sur une frise, comment montre-t-on une période (qui dure longtemps) ?','avec une bande colorée',['avec un point','avec une croix','on ne peut pas'],['Une date, c’est un seul moment ; une période dure longtemps.','Une date se montre par un point.']],
   ['La guerre de Cent Ans a duré de 1337 à 1453. Sur une frise, c’est…','une période',['une date','un siècle exact','un millénaire'],['A-t-elle duré un seul jour ou plusieurs années ?','Plusieurs années de suite : on la montre avec une bande.']]])()}

/* ================= LES ÉPOQUES : traces du passé, se loger, se nourrir ================= */
const EPQ=[
 ['Un vieux pont, une église ancienne, un château : quel type de source pour découvrir le passé ?','un vestige',['une source orale','un texte d’époque'],['C’est quelque chose de construit autrefois, qui existe encore.','On peut le voir et le toucher : c’est un vestige.']],
 ['Grand-père raconte comment était son école quand il était petit. C’est…','une source orale',['un vestige','un texte d’époque'],['Est-ce qu’on lit, est-ce qu’on regarde un monument, ou est-ce qu’on écoute ?','« Oral » veut dire « qui se dit avec la bouche ».']],
 ['Une lettre écrite il y a 200 ans, c’est…','un texte d’époque',['un vestige','une source orale'],['Elle a été écrite à l’époque, il y a longtemps.','On la lit : c’est un texte.']],
 ['Un vieux journal de l’année 1900, c’est…','un texte d’époque',['un vestige','une source orale'],['On le lit.','Il a été écrit à l’époque.']],
 ['Les ruines d’un théâtre romain, c’est…','un vestige',['un texte d’époque','une source orale'],['Ce sont des restes d’un bâtiment très ancien.','On peut les visiter.']],
 ['À quoi servait un lavoir ?','à laver le linge',['à se laver','à faire la cuisine','à garder les vaches'],['Autrefois, il n’y avait pas de machine à laver.','On y allait avec le linge sale, au bord de l’eau.']],
 ['Il y a 30 000 ans, les hommes construisaient…','des huttes en branchages',['des immeubles en béton','des maisons à colombages','des maisons en pierre'],['C’est très, très ancien : les matériaux étaient ceux de la nature.','Rapides à construire, mais pas très solides.']],
 ['Il y a 2 000 ans, on construisait des maisons en…','pierre',['béton','métal','plastique'],['Aujourd’hui, il n’en reste souvent que des ruines.','C’est un matériau très solide qu’on trouve dans la nature.']],
 ['Les maisons à colombages ont un « squelette » en…','bois',['béton','métal','verre'],['Il y a 1 000 ans, on n’avait ni béton ni métal pour construire.','Le squelette est rempli de terre et de paille.']],
 ['Depuis combien de temps environ construit-on des immeubles avec de nombreux étages ?','200 ans',['2 000 ans','30 000 ans','10 ans'],['C’est assez récent dans l’histoire.','Les plus récents sont en métal et en béton.']],
 ['Quelle maison est la plus ancienne ?','la hutte en branchages',['la maison à colombages','la maison en pierre','l’immeuble'],['Range-les dans ta tête : 30 000 ans, 2 000 ans, 1 000 ans, 200 ans.','La plus ancienne date d’il y a 30 000 ans.']],
 ['Autrefois, comment s’éclairait-on le soir ?','à la bougie',['avec des lampes électriques','avec la télévision','avec une tablette'],['Autrefois, il n’y avait pas d’électricité.','Il faut une flamme.']],
 ['Autrefois, où allait-on chercher l’eau ?','au puits ou à la fontaine',['au robinet de la cuisine','au supermarché','dans le réfrigérateur'],['Il n’y avait pas d’eau courante dans les maisons.','Il fallait sortir de la maison avec un seau.']],
 ['Autrefois, comment se chauffait-on ?','avec un feu dans la cheminée',['avec des radiateurs électriques','avec une pompe à chaleur','on n’avait jamais froid'],['Il n’y avait pas d’électricité.','On brûlait du bois.']],
 ['Autrefois, dans beaucoup de maisons, une seule pièce servait de…','chambre, cuisine et salle à manger',['salle de bains','garage','bureau'],['Les familles vivaient souvent dans une seule pièce.','On y dormait, on y cuisinait et on y mangeait.']],
 ['Quel aliment vient d’Amérique ?','la pomme de terre',['le chou','la lentille','le navet'],['On ne le connaît en France qu’à partir du XVIe siècle.','Pense aussi à la tomate, au maïs, au chocolat…']],
 ['Quel aliment vient d’Amérique ?','la tomate',['la carotte','la fève','le pain'],['On ne la connaît en France qu’à partir du XVIe siècle.','Pense aussi à la pomme de terre, au maïs, au chocolat…']],
 ['Quel aliment vient d’Amérique ?','le chocolat',['le navet','les pois','la salade'],['On ne le connaît en France qu’à partir du XVIe siècle.','Pense aussi à la vanille, à la tomate…']],
 ['Avant le XVIe siècle, que mangeaient surtout les Français ?','du pain et des céréales',['des frites','du chocolat','des tomates'],['Les pommes de terre, les tomates et le chocolat sont venus d’Amérique plus tard.','On le fabrique avec du blé.']],
 ['Quel couvert a été inventé en dernier ?','la fourchette',['la cuillère','le couteau'],['L’ordre : d’abord la cuillère, puis le couteau…','Elle date du XVIe siècle.']],
 ['Quel couvert est le plus ancien ?','la cuillère',['la fourchette','le couteau'],['On en a trouvé une en os, vieille de plus de 15 000 ans.','On s’en sert pour la soupe.']],
 ['Avant l’invention de la fourchette, on mangeait…','avec les mains',['avec des baguettes en métal','avec une paille','avec une pince'],['La fourchette n’existait pas encore.','On utilisait ses doigts.']],
 ['En quelle année les familles françaises ont-elles commencé à avoir des réfrigérateurs ?','1952',['1789','1453','2010'],['C’est au XXe siècle.','Tes arrière-grands-parents s’en souviennent peut-être !']],
 ['Autrefois, pourquoi devait-on manger vite la viande et le lait ?','il n’y avait pas de réfrigérateur',['ils étaient trop chauds','c’était la loi','pour ne pas les partager'],['Comment garde-t-on les aliments au frais aujourd’hui ?','Sans froid, les aliments s’abîment vite.']]];
const genEpoq=fromBank('Les époques',EPQ);

/* ================= CARTES : le monde ================= */
const WM=(lo,la)=>[((lo+180)/360*580).toFixed(1),((90-la)/180*290).toFixed(1)];
const poly=(pts,f,st)=>`<polygon points="${pts.map(p=>WM(p[0],p[1]).join(',')).join(' ')}" fill="${f}" stroke="${st||'#2b8a3e'}" stroke-width="2" stroke-linejoin="round"/>`;
const CONT={
 'l’Amérique':[[[-165,65],[-140,70],[-95,75],[-75,70],[-60,55],[-65,45],[-80,30],[-97,22],[-90,15],[-80,8],[-105,22],[-118,33],[-125,48],[-140,60],[-165,60]],[[-55,60],[-20,70],[-30,82],[-60,80],[-72,77]],[[-80,8],[-60,10],[-35,-6],[-40,-22],[-58,-38],[-68,-55],[-75,-45],[-72,-18],[-81,-5]]],
 'l’Europe':[[[-10,36],[-9,44],[-2,44],[-5,48],[2,51],[8,54],[10,58],[5,62],[15,70],[30,70],[40,67],[45,55],[40,45],[28,41],[25,36],[15,38],[10,44],[5,43],[-2,37]],[[-6,50],[2,51],[-2,58],[-6,56]]],
 'l’Afrique':[[[-17,21],[-10,30],[-6,36],[10,37],[32,31],[35,28],[43,12],[51,12],[40,-5],[40,-15],[32,-28],[20,-35],[13,-20],[9,0],[-8,4],[-17,14]]],
 'l’Asie':[[[40,45],[45,55],[40,67],[70,73],[110,77],[140,73],[180,68],[170,60],[155,58],[140,50],[130,40],[122,30],[110,20],[105,10],[100,2],[98,15],[90,22],[80,8],[72,20],[60,25],[50,30],[43,12],[35,28],[36,36],[28,41]],[[130,32],[140,35],[142,44],[138,38]]],
 'l’Océanie':[[[114,-22],[130,-12],[142,-11],[153,-27],[147,-39],[135,-35],[115,-34]],[[172,-35],[178,-38],[168,-46]]],
 'l’Antarctique':[[[-180,-72],[-60,-66],[0,-70],[80,-67],[180,-72],[180,-86],[-180,-86]]]};
const CNAME=k=>k.replace('l’','').replace(/^./,c=>c.toUpperCase());
const worldBg=()=>`<rect width="580" height="290" rx="12" fill="#a5d8ff"/>`;
const worldLand=hl=>Object.keys(CONT).map(k=>CONT[k].map(p=>poly(p,k===hl?'#ffd43b':'#8ce99a')).join('')).join('');
const star=(x,y)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="34" pointer-events="none">⭐</text>`;
const OCE=[['l’océan Atlantique',-38,22],['l’océan Pacifique',-140,5],['l’océan Pacifique',168,10],['l’océan Indien',78,-22]];
const FLAG={France:['#0055a4','#fff','#ef4135',0],Italie:['#009246','#fff','#ce2b37',0],Allemagne:['#000','#dd0000','#ffce00',1]};
const flagSVG=n=>{if(n==='Union européenne'){let s='<rect width="150" height="100" fill="#003399"/>';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=`<text x="${(75+32*Math.cos(a)).toFixed(1)}" y="${(56+32*Math.sin(a)).toFixed(1)}" text-anchor="middle" font-size="15" fill="#ffcc00">★</text>`}return`<svg viewBox="0 0 150 100" width="180" style="display:block;margin:8px auto;border:2px solid #ccc">${s}</svg>`}
  const[a,b,c,h]=FLAG[n];return`<svg viewBox="0 0 150 100" width="180" style="display:block;margin:8px auto;border:2px solid #ccc">${[a,b,c].map((col,i)=>h?`<rect y="${i*100/3}" width="150" height="${100/3+0.5}" fill="${col}"/>`:`<rect x="${i*50}" width="50.5" height="100" fill="${col}"/>`).join('')}</svg>`};
const MONDE=[
 ['Combien y a-t-il de continents ?','6',['5','7','3'],['Amérique, Europe, Afrique…','Compte-les : Amérique, Europe, Afrique, Asie, Océanie, Antarctique.']],
 ['Combien y a-t-il de grands océans ?','3',['2','5','6'],['Pacifique, Atlantique…','Pacifique, Atlantique et Indien.']],
 ['Quel est le plus grand océan ?','l’océan Pacifique',['l’océan Atlantique','l’océan Indien','la mer Méditerranée'],['Sur le planisphère, il est écrit deux fois.','Il est tellement grand qu’il est coupé en deux sur la carte à plat.']],
 ['Quel océan est le plus proche de la France ?','l’océan Atlantique',['l’océan Pacifique','l’océan Indien'],['Il borde la côte ouest de la France.','Il se trouve entre l’Amérique et l’Europe.']],
 ['Pourquoi appelle-t-on la Terre la « planète bleue » ?','elle est couverte en grande partie d’eau',['le ciel est bleu','elle est peinte en bleu','il fait froid'],['Regarde une image satellite de la Terre.','Les mers et les océans prennent beaucoup de place.']],
 ['Comment s’appelle une carte à plat de toute la Terre ?','un planisphère',['un globe','un plan','une boussole'],['On peut le ranger dans un cartable.','Le globe est rond ; la carte à plat a un autre nom.']],
 ['Comment s’appelle la maquette ronde de la Terre ?','un globe',['un planisphère','un plan','une rose des vents'],['Elle a la forme d’une sphère, comme un ballon.','On peut la faire tourner.']],
 ['Comment s’appelle le cercle imaginaire qui partage la Terre en deux ?','l’équateur',['le pôle Nord','le méridien','l’océan'],['Il partage la Terre en hémisphère Nord et hémisphère Sud.','Son nom ressemble au mot « égal ».']],
 ['Où se trouve l’Antarctique ?','au pôle Sud',['au pôle Nord','sur l’équateur','en Europe'],['C’est le continent glacé, tout en bas de la carte.','En bas, c’est le sud.']],
 ['Un océan sépare les continents. Une mer…','borde les continents',['est plus grande qu’un océan','est de l’eau douce','est au milieu d’un continent'],['Une mer est plus petite qu’un océan.','Elle longe la côte d’un continent.']],
 ['Dans quel pays a-t-on inventé les pizzas et les pâtes ?','l’Italie',['l’Espagne','l’Allemagne','le Japon'],['C’est un pays d’Europe en forme de botte.','Sa capitale est Rome.']],
 ['Quel est le plus vaste pays du monde ?','la Russie',['la Chine','les États-Unis','le Brésil'],['Il est à cheval sur l’Europe et l’Asie.','Il est tout en haut de l’Asie.']],
 ['Quel est le pays le plus peuplé du monde ?','l’Inde',['la France','la Russie','l’Australie'],['Il forme une pointe dans l’océan Indien.','Son nom ressemble à celui de l’océan.']],
 ['L’Australie est une immense île du continent…','Océanie',['Asie','Amérique','Afrique'],['Le nom du continent ressemble au mot « océan ».','C’est le continent formé d’îles.']],
 ['Sur quel continent se trouve le Brésil ?','Amérique',['Afrique','Europe','Asie'],['Il est en Amérique du Sud.','Là où l’on parle portugais, de l’autre côté de l’Atlantique.']],
 ['Sur quel continent se trouve le Japon ?','Asie',['Océanie','Europe','Amérique'],['C’est une série d’îles au nord-est de la Chine.','La Chine et l’Inde sont sur le même continent.']],
 ['Sur quel continent se trouve l’Algérie ?','Afrique',['Europe','Asie','Amérique'],['C’est le plus vaste pays du nord de ce continent.','Ce continent est au sud de l’Europe.']],
 ['Au Royaume-Uni, quelle langue parle-t-on ?','l’anglais',['l’espagnol','l’allemand','l’italien'],['Le Royaume-Uni est de l’autre côté de la Manche.','Londres est sa capitale.']]];
function genMonde(){const v=R(0,9);
  if(v<4){const k=P(Object.keys(CONT));return pickQ('Les continents',`Touche <b>${k}</b> sur la carte.`,{w:580,h:290,bg:worldBg(),fg:'',msg:'Touche un continent, puis valide ✓',items:Object.keys(CONT).map(c=>({k:c,f:'#8ce99a',s:CONT[c].map(p=>poly(p,'{F}')).join('')}))},k,['Rappel : en haut c’est le nord, en bas le sud, à gauche l’ouest, à droite l’est.','L’Europe est petite, au-dessus de l’Afrique. L’Asie est la plus grande, à droite de l’Europe.'])}
  if(v===4){const k=P(Object.keys(CONT));return ch('Les continents','Comment s’appelle le continent colorié en jaune ?',CNAME(k),Object.keys(CONT).filter(x=>x!==k).map(CNAME),['La France est en Europe, au-dessus de l’Afrique.','L’Amérique est à gauche, entre deux océans. L’Antarctique est tout en bas.'],`<svg viewBox="0 0 580 290" width="580" style="max-width:100%;display:block;margin:6px auto">${worldBg()}${worldLand(k)}</svg>`)}
  if(v===5){const[o,lo,la]=P(OCE),[x,y]=WM(lo,la);return ch('Les océans','Comment s’appelle l’océan marqué d’une étoile ⭐ ?',o,['l’océan Atlantique','l’océan Pacifique','l’océan Indien'].filter(z=>z!==o),['L’Atlantique est entre l’Amérique et l’Europe-Afrique.','Le Pacifique est des deux côtés de la carte ; l’Indien est au sud de l’Asie.'],`<svg viewBox="0 0 580 290" width="580" style="max-width:100%;display:block;margin:6px auto">${worldBg()}${worldLand()}${star(x,+y+12)}</svg>`)}
  if(v===6){const n=P(['France','Italie','Allemagne','Union européenne']);return ch('Les drapeaux','À quel pays appartient ce drapeau ?',n,['France','Italie','Allemagne','Union européenne'].filter(x=>x!==n),['France : bleu, blanc, rouge. Italie : vert, blanc, rouge.','Allemagne : noir, rouge, jaune. Union européenne : bleu avec des étoiles jaunes.'],flagSVG(n))}
  const x=P(MONDE);return ch('Le monde',x[0],x[1],x[2],x[3])}

/* ================= CARTES : la France ================= */
const FM=(lo,la)=>[((lo+6)*22+10).toFixed(1),((53-la)*30+5).toFixed(1)];
const fpoly=(pts,f,st)=>`<polygon points="${pts.map(p=>FM(p[0],p[1]).join(',')).join(' ')}" fill="${f}" stroke="${st}" stroke-width="2" stroke-linejoin="round"/>`;
const FRA=[[-4.6,48.4],[-3,48.8],[-1.6,48.7],[-1.6,49.7],[-1.1,49.4],[0.1,49.5],[1.5,50.2],[1.9,51],[2.5,51.1],[4.2,50],[4.8,49.8],[6,49.5],[8.2,49],[7.6,47.6],[7.5,47.5],[6,46.2],[7,45],[7.5,44],[7.5,43.8],[6.5,43.1],[5.4,43.3],[4,43.5],[3.2,43.0],[3.1,42.4],[1.7,42.5],[-1.8,43.4],[-1.2,44.6],[-1.2,46],[-2.2,47.1],[-4.5,47.8]];
const COR=[[9.4,43],[9.5,42],[9.2,41.4],[8.6,41.9],[8.7,42.6]];
const SEA1=[[-6,53.2],[4.2,53.2],[3.6,51.4],[2.5,51.1],[1.9,51],[1.5,50.2],[0.1,49.5],[-1.1,49.4],[-1.6,49.7],[-1.6,48.7],[-3,48.8],[-4.6,48.4],[-4.5,47.8],[-2.2,47.1],[-1.2,46],[-1.2,44.6],[-1.8,43.4],[-4,43.5],[-6,43.6]];
const SEA2=[[3.1,42.4],[3.2,43.0],[4,43.5],[5.4,43.3],[6.5,43.1],[7.5,43.8],[8.7,44.4],[10,44],[11,42.6],[11.5,41],[2.8,41],[3.2,41.8]];
const UK=[[-5.6,50],[1.4,51.2],[1.8,52.8],[-3,53.2],[-5,51.7],[-4,51.4]];
const franceSVG=(extra,hit)=>`${`<rect width="390" height="372" rx="12" fill="#f1e8d8"/>`+fpoly(SEA1,'#a5d8ff','#a5d8ff')+fpoly(SEA2,'#a5d8ff','#a5d8ff')+fpoly(UK,'#f1e8d8','#c9b99a')+fpoly(FRA,'#b2f2bb','#2b8a3e')+fpoly(COR,'#b2f2bb','#2b8a3e')}${extra||''}`;
const FSPOT={'la Manche':[-2.6,50.1],'la mer du Nord':[2.6,52.4],'l’océan Atlantique':[-4.3,45.6],'la mer Méditerranée':[5.6,42.2]};
const FPAYS={'la Belgique':[4.6,50.75],'l’Allemagne':[9.3,49.6],'la Suisse':[8.2,46.9],'l’Italie':[9.6,45.2],'l’Espagne':[-2.5,42],'le Royaume-Uni':[-1.6,52.2]};
const VILLES={Paris:[2.35,48.85],Marseille:[5.4,43.3],Bordeaux:[-0.6,44.8],Strasbourg:[7.75,48.6],Lyon:[4.85,45.75],Brest:[-4.5,48.4],Lille:[3.06,50.63],Toulouse:[1.44,43.6]};
const FRQ=[
 ['Quelle est la capitale de la France ?','Paris',['Marseille','Lyon','Bordeaux'],['C’est la plus grande ville de France.','La tour Eiffel s’y trouve.']],
 ['Comment s’appelle la partie de la France qui se trouve en Europe ?','la métropole',['l’outre-mer','la capitale','la région'],['L’autre partie, loin de l’Europe, s’appelle l’outre-mer.','Son nom commence par « métro ».']],
 ['Lequel est un territoire français d’outre-mer ?','la Martinique',['la Bretagne','la Corse','la Normandie'],['L’outre-mer est loin de l’Europe, de l’autre côté des océans.','Attention : la Corse est une île, mais elle est dans la Méditerranée, tout près.']],
 ['Où se trouve la Guyane ?','en Amérique du Sud',['en Afrique','en Asie','en Europe'],['C’est un territoire d’outre-mer.','Elle est de l’autre côté de l’océan Atlantique.']],
 ['Dans quel océan se trouve l’île de La Réunion ?','l’océan Indien',['l’océan Atlantique','l’océan Pacifique','la mer Méditerranée'],['Elle est près de l’Afrique, à l’est.','Comme Mayotte.']],
 ['Qu’est-ce que la Corse ?','une île dans la Méditerranée',['un pays voisin','une ville','une île dans l’Atlantique'],['Elle fait partie de la France métropolitaine.','Elle est au sud-est, dans la mer.']],
 ['Quel pays se trouve de l’autre côté de la Manche ?','le Royaume-Uni',['l’Espagne','l’Italie','la Suisse'],['La Manche est au nord-ouest de la France.','On y parle anglais.']],
 ['Combien de régions compte la France métropolitaine ?','13',['5','22','100'],['Par exemple : la Bretagne, la Normandie, l’Île-de-France…','C’est un peu plus que 10.']],
 ['Dans quelle région se trouve Paris ?','l’Île-de-France',['la Bretagne','la Normandie','la Corse'],['Le nom de cette région contient le mot « France ».','Elle est au centre du nord de la France.']],
 ['Quelles sont les couleurs du drapeau français ?','bleu, blanc, rouge',['vert, blanc, rouge','noir, rouge, jaune','bleu et jaune'],['Pense au 14 juillet !','Vert, blanc, rouge, c’est l’Italie.']]];
function genFrance(){const v=R(0,9);const sv=x=>`<svg viewBox="0 0 390 372" width="390" style="max-width:100%;display:block;margin:6px auto">${x}</svg>`;
  if(v<3){const k=P(Object.keys(FSPOT)),[x,y]=FM(...FSPOT[k]);return ch('La carte de France','Quelle mer ou quel océan se trouve à l’endroit marqué d’une étoile ⭐ ?',k,Object.keys(FSPOT).filter(z=>z!==k),['Rappel : le nord est en haut, l’ouest à gauche, le sud en bas.','La Manche est au nord-ouest, la mer du Nord tout en haut, l’Atlantique à l’ouest, la Méditerranée au sud-est.'],sv(franceSVG(star(x,+y+12))))}
  if(v<5){const k=P(Object.keys(FPAYS)),[x,y]=FM(...FPAYS[k]);return ch('Les pays voisins','Quel pays se trouve à l’endroit marqué d’une étoile ⭐ ?',k,MIX(Object.keys(FPAYS).filter(z=>z!==k)),['La Belgique est au nord, l’Allemagne et la Suisse à l’est, l’Italie au sud-est, l’Espagne au sud.','Le Royaume-Uni est de l’autre côté de la Manche.'],sv(franceSVG(star(x,+y+12))))}
  if(v<7){const vs=['Paris',...MIX(Object.keys(VILLES).filter(c=>c!=='Paris')).slice(0,3)];return pickQ('La carte de France','Touche le point qui montre <b>Paris</b>, la capitale.',{w:390,h:372,bg:franceSVG(),fg:'',msg:'Touche un point, puis valide ✓',items:vs.map(c=>{const[x,y]=FM(...VILLES[c]);return{k:c,f:'#e03131',s:`<circle cx="${x}" cy="${y}" r="22" fill="transparent"/><circle cx="${x}" cy="${y}" r="10" fill="{F}" stroke="#fff" stroke-width="3"/>`}})},'Paris',['Paris n’est pas au bord de la mer.','Paris est dans le nord de la France, plutôt au centre.'])}
  const x=P(FRQ);return ch('La France',x[0],x[1],x[2],x[3])}

/* ================= PLANS ET POINTS CARDINAUX ================= */
const DIRS={nord:[0,-1],sud:[0,1],est:[1,0],ouest:[-1,0],'nord-est':[1,-1],'nord-ouest':[-1,-1],'sud-est':[1,1],'sud-ouest':[-1,1]};
const AU=d=>d==='est'||d==='ouest'?'à l’'+d:'au '+d;
const LIEUX=[['🌳','le parc'],['🏥','l’hôpital'],['🏰','le château'],['🏊','la piscine'],['🏪','le magasin'],['🏠','la maison de Léo'],['📮','la poste'],['⚽','le stade'],['🚒','la caserne des pompiers']];
function roseW(){const cx=150,cy=150;const items=Object.entries(DIRS).map(([k,[dx,dy]])=>{const n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,L=dx&&dy?88:128,px=-uy,py=ux;
  const pts=[[cx+ux*L,cy+uy*L],[cx+ux*26+px*18,cy+uy*26+py*18],[cx,cy],[cx+ux*26-px*18,cy+uy*26-py*18]].map(p=>p.map(z=>z.toFixed(1)).join(',')).join(' ');
  return{k,f:dx&&dy?'#e5dbff':'#b197fc',s:`<polygon points="${pts}" fill="{F}" stroke="#5f3dc4" stroke-width="3" stroke-linejoin="round"/>`}});
  return{w:300,h:300,bg:`<circle cx="150" cy="150" r="140" fill="#fff" stroke="#e9ecef" stroke-width="3"/>`,fg:`<circle cx="150" cy="150" r="7" fill="#5f3dc4" pointer-events="none"/><text x="150" y="16" text-anchor="middle" font-size="20" font-weight="bold" fill="#e03131" pointer-events="none">N</text>`,items}}
const PLQ=[
 ['Quels sont les 3 éléments indispensables d’une carte ?','un titre, une orientation, une légende',['un titre, des couleurs, un dessin','une légende, une photo, un nom','une orientation, une date, une signature'],['L’un dit quel lieu est représenté, un autre où est le nord…','Le troisième explique les couleurs et les signes.']],
 ['Sur une carte, où se trouve le nord ?','en haut',['en bas','à gauche','à droite'],['Regarde la rose des vents : le N est…','Le sud est en bas.']],
 ['Sur une carte, où se trouve l’est ?','à droite',['à gauche','en haut','en bas'],['Le nord est en haut, l’ouest à gauche…','L’est est en face de l’ouest.']],
 ['Quel point cardinal est en face du nord ?','le sud',['l’est','l’ouest','le nord-est'],['En face du haut, c’est le bas.','Le nord est en haut, …… est en bas.']],
 ['Quel point cardinal est en face de l’ouest ?','l’est',['le nord','le sud','le sud-ouest'],['L’ouest est à gauche.','En face de la gauche, c’est la droite.']],
 ['À quoi sert la légende d’une carte ?','à comprendre les couleurs et les signes',['à savoir où est le nord','à raconter une histoire','à décorer la carte'],['La légende est souvent dans un petit cadre sur le côté.','Elle explique ce que veut dire chaque couleur ou symbole.']],
 ['À quoi sert la rose des vents ?','à savoir où se trouve le nord',['à mesurer le vent','à décorer la carte','à connaître le titre'],['Elle donne l’orientation de la carte.','On y voit N, S, E, O.']],
 ['« La ville est à l’est du village. » Sur la carte, la ville est…','à droite du village',['à gauche du village','au-dessus du village','en dessous du village'],['Sur une carte, où est l’est ?','L’est est à droite.']]];
function genPlan(){const v=R(0,9);
  if(v<3){const k=P(Object.keys(DIRS));return pickQ('Les points cardinaux',`Touche la branche qui montre <b>${k==='est'||k==='ouest'?'l’':'le '}${k}</b>.`,Object.assign(roseW(),{msg:'Touche une branche de la rose des vents, puis valide ✓'}),k,['Le N (nord) est en haut. En face du nord, il y a le sud.','L’est est à droite, l’ouest à gauche. Le nord-est est entre le nord et l’est.'])}
  if(v<7){const L=MIX(LIEUX).slice(0,8),D=MIX(Object.keys(DIRS)),pos={};D.forEach((d,i)=>pos[d]=L[i]);
    const C=86;let g=`<rect width="${3*C+40}" height="${3*C+40}" rx="12" fill="#fff9db"/>`;for(let r=0;r<3;r++)for(let c=0;c<3;c++)g+=`<rect x="${20+c*C}" y="${20+r*C}" width="${C}" height="${C}" fill="none" stroke="#e9ecef" stroke-width="2"/>`;
    g+=`<rect x="${20+C}" y="${20+C}" width="${C}" height="${C}" rx="10" fill="#ffe066"/>`;g+=`<text x="${20+1.5*C}" y="${20+1.5*C+16}" text-anchor="middle" font-size="44">🏫</text>`;for(const d of D){const[dx,dy]=DIRS[d];g+=`<text x="${20+(1.5+dx)*C}" y="${20+(1.5+dy)*C+16}" text-anchor="middle" font-size="44">${pos[d][0]}</text>`}
    g+=`<text x="${20+1.5*C}" y="15" text-anchor="middle" font-size="13" font-weight="bold" fill="#e03131">N ⬆️</text>`;
    const fig=`<svg viewBox="0 0 ${3*C+40} ${3*C+40}" width="${3*C+40}" style="max-width:100%;display:block;margin:6px auto">${g}</svg>`;
    const leg=`<div class="small" style="font-size:15px;margin-bottom:6px">🏫 l’école · ${L.map(l=>l[0]+' '+l[1]).join(' · ')}</div>`;
    const d=P(D),[e,n]=pos[d];
    if(Math.random()<0.5)return ch('Lire un plan',`Qu’est-ce qui se trouve <b>${AU(d)}</b> de l’école 🏫 ?`,`${e} ${n}`,MIX(D.filter(x=>x!==d)).slice(0,3).map(x=>pos[x][0]+' '+pos[x][1]),['Le nord est en haut, le sud en bas, l’est à droite, l’ouest à gauche.','Le nord-est est en haut à droite, le sud-ouest en bas à gauche…'],fig+leg);
    return ch('Lire un plan',`Où se trouve ${e} ${n} par rapport à l’école 🏫 ?`,AU(d),MIX(Object.keys(DIRS).filter(x=>x!==d)).slice(0,3).map(AU),['Le nord est en haut, le sud en bas, l’est à droite, l’ouest à gauche.','Dans un coin, on combine : en haut à droite = nord-est.'],fig+leg)}
  const x=P(PLQ);return ch('Plans et cartes',x[0],x[1],x[2],x[3])}

window.CE2=window.CE2||{};
window.CE2.histgeo=[
  {id:'cal',label:'Le calendrier',ic:'📅',gen:genCal,lock:1,d:'Jours, mois, années, siècles (leçon T1)'},
  {id:'frise',label:'La frise chronologique',ic:'📜',gen:genFrise,lock:1,d:'Placer des événements, plus ancien ou plus récent (leçon T2)'},
  {id:'romains',label:'Chiffres romains et siècles',ic:'🏛️',gen:genRom,lock:1,d:'Lire et écrire en chiffres romains, trouver le siècle d’une date (leçon T3)'},
  {id:'epoques',label:'Les traces du passé, se loger, se nourrir',ic:'🏚️',gen:genEpoq,lock:1,d:'Sources du passé, maisons et repas autrefois (leçons T4, T5, T6)'},
  {id:'plans',label:'Plans et points cardinaux',ic:'🧭',gen:genPlan,lock:1,d:'Rose des vents, lire un plan, titre, orientation, légende (leçons E1, E2)'},
  {id:'monde',label:'Continents, océans et pays',ic:'🌎',gen:genMonde,lock:1,d:'Carte du monde, globe, pays et drapeaux (leçons E3, E4, E5)'},
  {id:'france',label:'La France',ic:'🇫🇷',gen:genFrance,lock:1,d:'Carte de France, mers, pays voisins, outre-mer (leçon E6)'}];
})();
