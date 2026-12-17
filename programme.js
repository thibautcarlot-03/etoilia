/* Exercices du programme de CE2 ajoutés en décembre 2026.
   Chaque thème est VERROUILLÉ au départ : on le débloque dans Espace parents → 🔓 Programme,
   quand l'enfant a vu la leçon en classe.
   Ce fichier est chargé avant l'application : les fonctions rand, pick, shuffle, fmtN… de l'application
   sont utilisées seulement au moment où une question est créée. */
(function(){
const R=(a,b)=>rand(a,b),P=a=>pick(a),MIX=a=>shuffle(a);
const svg=(w,h,inner,mw)=>`<svg viewBox="0 0 ${w} ${h}" width="${mw||w}" style="max-width:100%;height:auto;display:block;margin:10px auto">${inner}</svg>`;
const uniq=a=>[...new Set(a)];
const four=(ans,pool)=>MIX([ans,...MIX(uniq(pool).filter(x=>x!==ans)).slice(0,3)]);

/* ================= CONJUGAISON : futur, imparfait, passé composé ================= */
const PRS=[['Je'],['Tu'],['Il','Elle','On'],['Nous'],['Vous'],['Ils','Elles']];
const FU=['ai','as','a','ons','ez','ont'],IM=['ais','ais','ait','ions','iez','aient'];
const AV=['ai','as','a','avons','avez','ont'],ET=['suis','es','est','sommes','êtes','sont'];
const V={
 'être':{pr:['suis','es','est','sommes','êtes','sont'],fu:'ser',im:'ét',pp:'été'},
 'avoir':{pr:['ai','as','a','avons','avez','ont'],fu:'aur',im:'av',pp:'eu'},
 'aller':{pr:['vais','vas','va','allons','allez','vont'],fu:'ir',im:'all',pp:'allé',etre:1},
 'faire':{pr:['fais','fais','fait','faisons','faites','font'],fu:'fer',im:'fais',pp:'fait'},
 'dire':{pr:['dis','dis','dit','disons','dites','disent'],fu:'dir',im:'dis',pp:'dit'},
 'venir':{pr:['viens','viens','vient','venons','venez','viennent'],fu:'viendr',im:'ven',pp:'venu',etre:1},
 'pouvoir':{pr:['peux','peux','peut','pouvons','pouvez','peuvent'],fu:'pourr',im:'pouv',pp:'pu'},
 'voir':{pr:['vois','vois','voit','voyons','voyez','voient'],fu:'verr',im:'voy',pp:'vu'},
 'vouloir':{pr:['veux','veux','veut','voulons','voulez','veulent'],fu:'voudr',im:'voul',pp:'voulu'},
 'prendre':{pr:['prends','prends','prend','prenons','prenez','prennent'],fu:'prendr',im:'pren',pp:'pris'},
 'finir':{pr:['finis','finis','finit','finissons','finissez','finissent'],fu:'finir',im:'finiss',pp:'fini',g2:1},
 'partir':{pr:['pars','pars','part','partons','partez','partent'],fu:'partir',im:'part',pp:'parti',etre:1}};
['chanter','jouer','aimer','parler','danser','marcher','regarder','dessiner','écouter','arriver','tomber','rester'].forEach(v=>{const r=v.slice(0,-2);
  V[v]={pr:['e','es','e','ons','ez','ent'].map(e=>r+e),fu:v,im:r,pp:r+'é',er:1,etre:['arriver','tomber','rester'].includes(v)?1:0}});
const SPEC=['être','avoir','aller','faire','dire','venir','pouvoir','voir','vouloir','prendre','partir'];
function forms(v,t){const x=V[v];if(t==='pr')return x.pr;if(t==='fu')return FU.map(e=>x.fu+e);if(t==='im')return IM.map(e=>x.im+e);
  return null}
function pcForm(v,p,pr){const x=V[v];if(x.etre){const ag=pr==='Elle'?'e':pr==='Ils'?'s':pr==='Elles'?'es':'';return ET[p]+' '+x.pp+ag}return AV[p]+' '+x.pp}
const vow=s=>/^[aeiouyéèêh]/i.test(s);
function subj(p,first){let pr=P(PRS[p]);if(pr==='Je'&&vow(first))pr='J’';return pr}
const TN={pr:'présent',fu:'futur',im:'imparfait',pc:'passé composé'};
function tenseHints(t,v,p){const x=V[v];
  if(t==='fu')return['Au futur, les terminaisons sont toujours les mêmes : -ai, -as, -a, -ons, -ez, -ont.',
    x.er?`« ${v} » est un verbe en -er : on garde tout l’infinitif et on ajoute la terminaison.`:x.g2?'Pour « finir », on garde tout l’infinitif et on ajoute la terminaison.':`« ${v} » est un verbe spécial : son radical change au futur. Récite-le dans ta tête en commençant par « je ».`];
  if(t==='im')return['À l’imparfait, les terminaisons sont toujours : -ais, -ais, -ait, -ions, -iez, -aient.',
    v==='être'?'« être » est spécial à l’imparfait : son radical est « ét- ».':`Pour trouver le radical, pense à « nous » au présent et enlève -ons : nous ${V[v].pr[3]} → ${V[v].im}-.`];
  return['Le passé composé se forme avec deux mots : l’auxiliaire « avoir » ou « être » au présent, puis le participe passé.',
    x.etre?`« ${v} » se conjugue avec l’auxiliaire « être » : le participe passé s’accorde avec le sujet (féminin, pluriel).`:x.er?`« ${v} » est un verbe en -er : son participe passé se termine par -é.`:`Le participe passé de « ${v} » est spécial : pense à « j’ai … » ou « il a … » avec ce verbe.`]}
function genTense(t){return function(){const vs=Object.keys(V).filter(v=>t!=='pc'||v!=='être'||true);const v=P(vs),x=V[v];
  let p,form,others;
  if(t==='pc'){p=x.etre?P([2,5]):R(0,5);}else p=R(0,5);
  const pr0=P(PRS[p]);let pr=pr0;
  if(t==='pc'){form=pcForm(v,p,pr0);const pp=x.pp,aux=x.etre?ET[p]:AV[p],wrongAux=x.etre?AV[p]:ET[p];
    const inf=v;others=uniq([wrongAux+' '+pp,aux+' '+(x.er?inf:pp+'s'),(x.etre?ET:AV)[(p+3)%6]+' '+pp,aux+' '+(x.er?x.pp.slice(0,-1)+'ez':pp+'e'),x.etre?aux+' '+(pr0==='Il'?pp+'e':pp):aux+' '+inf]).filter(f=>f!==form).slice(0,3)}
  else{const F=forms(v,t);form=F[p];others=MIX(uniq(F).filter(f=>f!==form)).slice(0,3)}
  if(pr==='Je'&&vow(form))pr='J’';
  const say=pr==='J’'?'je':pr.toLowerCase();
  return{title:'Conjugue au '+TN[t],html:`${pr}${pr.endsWith('’')?'':' '}<mark>____</mark> <span class="small">(${v})</span>`,speak:`Conjugue le verbe ${v} au ${TN[t]}, avec ${say}.`,
    kind:'choice',choices:MIX([form,...others]),answer:form,hints:tenseHints(t,v,p)}}}
function genWhichTense(){const v=P(Object.keys(V)),t=P(['pr','fu','im','pc']),x=V[v];let p=t==='pc'&&x.etre?P([2,5]):R(0,5);const pr0=P(PRS[p]);
  const form=t==='pc'?pcForm(v,p,pr0):forms(v,t)[p];let pr=pr0;if(pr==='Je'&&vow(form))pr='J’';
  const w=P([['Hier,','pc','im'],['Autrefois,','im'],['Demain,','fu'],['Maintenant,','pr'],['L’an prochain,','fu'],['Aujourd’hui,','pr','pc']]);
  const lead=w.slice(1).includes(t)&&Math.random()<0.5?w[0]+' ':'';
  const ph=`${lead}${lead?pr.replace(/^J’$/,'j’').replace(/^(Je|Tu|Il|Elle|On|Nous|Vous|Ils|Elles)$/,m=>m.toLowerCase()):pr}${pr.endsWith('’')?'':' '}<b>${form}</b>.`;
  return{title:'À quel temps est le verbe ?',html:ph,speak:`À quel temps est le verbe dans cette phrase ? ${plainTxt(ph)}`,kind:'choice',choices:['présent','imparfait','futur','passé composé'],answer:TN[t],
    hints:['Le futur parle de ce qui va se passer plus tard (demain). L’imparfait et le passé composé parlent du passé (hier, autrefois).','Le passé composé est en deux mots (j’ai chanté, il est venu). L’imparfait se termine par -ais, -ait, -ions, -iez, -aient.']}}
const plainTxt=h=>h.replace(/<[^>]+>/g,'');

/* ================= ACCORDS ================= */
const ACC=[
 ['sv','Les oiseaux ___ dans le ciel.','volent',['vole','voles','volent']],['sv','Mon frère ___ du piano.','joue',['joue','joues','jouent']],
 ['sv','Tu ___ très vite.','cours',['cours','court','courent']],['sv','Les filles ___ une chanson.','chantent',['chante','chantes','chantent']],
 ['sv','Le chat et le chien ___ ensemble.','dorment',['dort','dors','dorment']],['sv','Nous ___ nos devoirs.','faisons',['faisons','faites','font']],
 ['sv','Ma grand-mère ___ un gâteau.','prépare',['prépare','prépares','préparent']],['sv','Les élèves ___ la maîtresse.','écoutent',['écoute','écoutes','écoutent']],
 ['sv','Vous ___ en vacances.','partez',['partez','partons','partent']],['sv','Le vent ___ très fort.','souffle',['souffle','souffles','soufflent']],
 ['sv','Les feuilles ___ des arbres.','tombent',['tombe','tombes','tombent']],['sv','Paul et moi ___ au foot.','jouons',['jouons','jouez','jouent']],
 ['sv','Ils ___ contents.','sont',['est','es','sont']],['sv','Elle ___ un petit chien.','a',['a','as','ont']],
 ['sv','Les enfants ___ à la piscine.','vont',['va','vas','vont']],['sv','Le maître ___ une histoire aux élèves.','lit',['lit','lis','lisent']],
 ['sv','Le chien des voisins ___ toute la nuit.','aboie',['aboie','aboies','aboient']],
 ['gn','Elle porte des chaussures ___.','neuves',['neuf','neuve','neuves']],['gn','J’ai vu une ___ souris.','petite',['petit','petite','petits']],
 ['gn','Les chats ___ dorment au soleil.','noirs',['noir','noirs','noires']],['gn','Les ___ fleurs sentent bon.','belles',['beau','belle','belles']],
 ['gn','Il a mangé des pommes ___.','vertes',['vert','verte','vertes']],['gn','Ma sœur a les cheveux ___.','longs',['long','longs','longues']],
 ['gn','C’est une ___ histoire.','grande',['grand','grande','grands']],['gn','Nous avons des voisins très ___.','gentils',['gentil','gentils','gentilles']],
 ['gn','Une maison ___ se trouve sur la colline.','blanche',['blanc','blanche','blancs']],['gn','Des ___ amies arrivent.','nouvelles',['nouveau','nouvelle','nouvelles']],
 ['gn','Les routes sont ___ ce matin.','glissantes',['glissant','glissante','glissantes']],['gn','J’ai deux ___ chats.','petits',['petit','petite','petits']]];
const buildAcc=([k,s,a,c])=>({title:k==='sv'?'Accorde le verbe avec son sujet':'Accorde l’adjectif avec le nom',html:s.replace('___','<mark>____</mark>'),speak:s.replace('___',' … ')+' Choisis : '+c.join(', ')+'.',
  kind:'choice',choices:MIX(c),answer:a,hints:k==='sv'?['Trouve le sujet : qui est-ce qui fait l’action ?','Si le sujet est au pluriel (ils, elles, les enfants…), le verbe se termine souvent par -nt. Avec « nous » : -ons, avec « vous » : -ez.']
  :['Trouve le nom que l’adjectif décrit. Est-il masculin ou féminin ? Singulier ou pluriel ?','L’adjectif prend la même forme que le nom : on ajoute souvent -e au féminin et -s au pluriel.']});

/* ================= PRONOMS ================= */
const PRO=[['Léa','chante une chanson.','Elle'],['Le boulanger','fait du pain.','Il'],['Les oiseaux','construisent un nid.','Ils'],['Mes cousines','arrivent demain.','Elles'],
 ['Tom et moi','jouons aux billes.','Nous'],['Ton frère et toi','êtes en retard.','Vous'],['Les garçons et les filles','dansent.','Ils'],['La maîtresse','explique la leçon.','Elle'],
 ['Mon chien','aboie.','Il'],['Julie et Emma','lisent un livre.','Elles'],['Papa et maman','travaillent.','Ils'],['Ma sœur et moi','partons en vacances.','Nous'],
 ['Les vaches','broutent l’herbe.','Elles'],['Le soleil','brille.','Il'],['Toi et tes amis','riez fort.','Vous'],['Lucas','mange une pomme.','Il'],['Ma maison','est jaune.','Elle']];
const buildPro=([g,r,a])=>{const base=['Il','Elle','Ils','Elles'];const c=base.includes(a)?(Math.random()<0.4?MIX([...base.filter(x=>x!==a).slice(0,2),a,P(['Nous','Vous'])]):base):MIX([a,...MIX(base).slice(0,3)]);
  return{title:'Remplace par un pronom',html:`<mark>${g}</mark> ${r}`,speak:`Par quel pronom peut-on remplacer : ${g} ? Dans la phrase : ${g} ${r}`,kind:'choice',choices:MIX(c),answer:a,
   hints:['Un pronom remplace un groupe du nom. Est-ce une seule personne ou chose, ou plusieurs ? Masculin ou féminin ?','Si tu es dans le groupe (… et moi), c’est « nous ». Si tu parles à la personne (… et toi), c’est « vous ». Garçons et filles ensemble : on utilise le masculin.']}};

/* ================= VOCABULAIRE : familles, préfixes, suffixes ================= */
const VOC=[
 {q:'Quel mot est de la même famille que « dent » ?',a:'dentiste',c:['dentiste','danse','dimanche','douze'],h:['Les mots d’une même famille ont un morceau en commun et un sens proche.','Cherche le mot qui contient « dent » et qui parle aussi des dents.']},
 {q:'Quel mot est de la même famille que « jardin » ?',a:'jardinier',c:['jardinier','jaune','jambe','jarre'],h:['Les mots d’une même famille ont un morceau en commun et un sens proche.','Qui s’occupe des plantes et des fleurs ?']},
 {q:'Quel mot est de la même famille que « fleur » ?',a:'fleuriste',c:['fleuriste','flèche','flûte','fleuve'],h:['Cherche le mot qui contient le mot entier « fleur ».','Quel métier vend des bouquets ?']},
 {q:'Quel mot est de la même famille que « lait » ?',a:'laitier',c:['laitier','laine','laid','laisser'],h:['Les mots d’une même famille parlent de la même chose.','Lequel a un rapport avec le lait des vaches ?']},
 {q:'Quel mot est de la même famille que « pomme » ?',a:'pommier',c:['pommier','pompier','poème','pomper'],h:['Attention aux mots qui se ressemblent mais n’ont aucun rapport !','Sur quel arbre poussent les pommes ?']},
 {q:'Quel mot est de la même famille que « long » ?',a:'longueur',c:['longueur','loup','lourd','lune'],h:['Cherche le mot qui contient « long ».','Ce mot sert à mesurer quelque chose de long.']},
 {q:'Quel mot est de la même famille que « chant » ?',a:'chanteur',c:['chanteur','champ','chance','chat'],h:['Attention : « champ » se prononce pareil mais parle d’un pré.','Qui chante sur une scène ?']},
 {q:'Quel mot n’est PAS de la même famille ?',a:'champ',c:['chanter','chanson','chanteur','champ'],h:['Trois mots parlent de musique. Lequel parle d’autre chose ?','Un des mots désigne un terrain où poussent des plantes.']},
 {q:'Quel mot n’est PAS de la même famille ?',a:'jaune',c:['jardin','jardiner','jardinier','jaune'],h:['Trois mots parlent du jardin. Lequel parle d’autre chose ?','Cherche le mot qui est une couleur.']},
 {q:'Quel mot n’est PAS de la même famille ?',a:'dindon',c:['dent','dentiste','dentifrice','dindon'],h:['Trois mots parlent des dents.','Cherche l’animal.']},
 {q:'Quel mot n’est PAS de la même famille ?',a:'laine',c:['lait','laitier','laitage','laine'],h:['Trois mots parlent du lait.','Un des mots vient du mouton, pas de la vache…']},
 {q:'Quel mot n’est PAS de la même famille ?',a:'flèche',c:['fleur','fleurir','fleuriste','flèche'],h:['Trois mots parlent des fleurs.','Un des mots se tire avec un arc.']},
 {q:'Que veut dire « re- » dans « refaire » ?',a:'de nouveau',c:['de nouveau','le contraire','très petit','avant'],h:['« re- » est un préfixe : il se place au début du mot.','Pense à « relire », « recommencer », « repartir ».']},
 {q:'Quel est le contraire de « possible » ?',a:'impossible',c:['impossible','inpossible','dépossible','repossible'],h:['On ajoute un préfixe au début du mot pour dire le contraire.','Devant m, b, p, on écrit « im- » et pas « in- ».']},
 {q:'Quel est le contraire de « coller » ?',a:'décoller',c:['décoller','incoller','recoller','mécoller'],h:['On ajoute un préfixe au début du mot pour dire le contraire.','Pense à un avion qui quitte le sol…']},
 {q:'Quel est le contraire de « content » ?',a:'mécontent',c:['mécontent','décontent','incontent','recontent'],h:['On ajoute un préfixe au début du mot pour dire le contraire.','Le préfixe est le même que dans « méchant » ou « mécontenter ».']},
 {q:'Quel est le contraire de « visible » ?',a:'invisible',c:['invisible','imvisible','dévisible','révisible'],h:['On ajoute un préfixe au début du mot pour dire le contraire.','Devant un « v », on écrit « in- ».']},
 {q:'Quel est le contraire de « heureux » ?',a:'malheureux',c:['malheureux','inheureux','déheureux','reheureux'],h:['On ajoute un préfixe au début du mot pour dire le contraire.','Le préfixe veut dire « mal », comme dans « maladroit ».']},
 {q:'Comment appelle-t-on le petit du chat ?',a:'le chaton',c:['le chaton','le chatier','le chateur','la chatte'],h:['On ajoute un suffixe à la fin du mot.','Le suffixe « -on » sert à dire « petit », comme dans « ourson ».']},
 {q:'Une petite maison, c’est une…',a:'maisonnette',c:['maisonnette','maisonnier','maisonneur','maisonnage'],h:['On ajoute un suffixe à la fin du mot.','Le suffixe « -ette » veut dire « petit », comme dans « fillette ».']},
 {q:'Quelque chose qu’on peut laver est…',a:'lavable',c:['lavable','laveur','lavage','relaver'],h:['On ajoute un suffixe à la fin du mot.','Le suffixe « -able » veut dire « qu’on peut », comme dans « mangeable ».']},
 {q:'Celui qui fait du pain est le…',a:'boulanger',c:['boulanger','boulangerie','boulette','boulier'],h:['Attention : un des mots est le magasin, pas la personne.','Le métier se termine souvent par -er ou -ier.']},
 {q:'Quel est le radical de « chanteur » ?',a:'chant',c:['chant','eur','chanteu','teur'],h:['Le radical est le morceau commun à tous les mots de la famille.','Pense à « chanter », « chanson », « chanteur » : quel morceau reviennent dans les trois ?']},
 {q:'Quel est le radical de « jardinage » ?',a:'jardin',c:['jardin','age','jar','nage'],h:['Le radical est le morceau commun à tous les mots de la famille.','Pense à « jardinier », « jardiner »…']}];
const buildVoc=x=>({title:'Vocabulaire',html:x.q,speak:x.q,kind:'choice',choices:MIX(x.c),answer:x.a,hints:x.h});

/* ================= TYPES ET FORMES DE PHRASES ================= */
const TYP={déclarative:['Le chat dort sur le canapé.','Les élèves entrent en classe.','Il pleut depuis ce matin.','Ma tante habite à la montagne.','Nous avons mangé des crêpes.','Le train arrive en gare.','Les hirondelles reviennent au printemps.','Je ne trouve pas mes lunettes.','Mon frère adore les dinosaures.'],
 interrogative:['Est-ce que tu viens jouer ?','Où as-tu caché le trésor ?','Comment s’appelle ton chien ?','Aimes-tu les épinards ?','Quand partons-nous en vacances ?','Pourquoi le ciel est-il bleu ?','Qui a mangé le gâteau ?','N’as-tu pas faim ?','Est-ce que la récréation est finie ?'],
 impérative:['Range tes affaires.','Ferme la porte, s’il te plaît.','Mets ton manteau, il fait froid.','Ne courez pas dans le couloir !','Écoutez bien la consigne.','Lave-toi les mains avant de manger.','Prenons le bus.','Ne touche pas au four !','Sortez vos cahiers.']};
const TYPH={déclarative:['Est-ce qu’on pose une question ? Est-ce qu’on donne un ordre ?','La phrase dit simplement quelque chose : elle donne une information.'],
 interrogative:['Regarde bien le signe à la fin de la phrase.','La phrase attend une réponse : elle pose une question.'],
 impérative:['Y a-t-il quelqu’un (je, tu, il, nous…) écrit devant le verbe ?','La phrase dit à quelqu’un ce qu’il doit faire : c’est un ordre ou un conseil, même avec « ne … pas ».']};
const EXC=['Comme ce chien est drôle !','Que cette glace est bonne !','Quelle belle fleur !','Quel beau château !','Comme il fait chaud !','Que tu cours vite !','Quelles jolies chaussures !'];
const FNEG=['Je ne trouve pas mes lunettes.','Mon cousin n’habite plus ici.','Ce bébé ne pleure jamais.','Tu ne veux rien.','Nous ne sommes pas en retard.','Le magasin n’ouvre pas le dimanche.','Elle ne mange jamais de poisson.'],
 FAFF=['Il est interdit de fumer.','Tu dois partir sans bruit.','Le bébé pleure souvent.','Nous jouons dehors.','Elle aime les fraises.','Mon cousin habite ici.','Le magasin ouvre le dimanche.'];
const NEGB=[['Elle','aime','les fraises'],['Nous','regardons','la télévision'],['Tu','habites','à Paris'],['Le chien','aboie','la nuit'],['Les enfants','écoutent','la maîtresse'],['Mon frère','range','sa chambre'],
 ['Il','arrive','à l’heure'],['Vous','courez','dans le couloir'],['Léa','oublie','son cartable'],['Je','joue','dans la cour'],['Ils','entendent','le bruit'],['Papa','écrit','à mamie'],['Je','chante','sous la douche'],['Le bus','passe','devant l’école']];
function genPhrase(){const v=R(0,9);
  if(v<4){const t=P(Object.keys(TYP)),s=P(TYP[t]);return{title:'Les types de phrases',html:`Quel est le type de cette phrase ?<div class="ltxt" style="font-size:24px;margin-top:10px">${s}</div>`,speak:`Quel est le type de cette phrase ? ${s}`,kind:'choice',choices:['déclarative','interrogative','impérative'],answer:t,hints:TYPH[t]}}
  if(v===4){const t=P(['déclarative','interrogative','interrogative']),s=P(TYP[t]),a=s.slice(-1);return{title:'Le signe de la fin',html:`Quel signe faut-il à la fin de cette phrase ?<div class="ltxt" style="font-size:24px;margin-top:10px">${s.slice(0,-1).trim()} <mark>__</mark></div>`,speak:`Quel signe faut-il à la fin de cette phrase ? ${s.slice(0,-1)}`,kind:'choice',choices:['.','?','!'],answer:a,
    hints:['Que veut faire la personne qui dit cette phrase : dire quelque chose ou poser une question ?','Une question se termine par un point d’interrogation ( ? ). Une information se termine par un point ( . ).']}}
  if(v===5){const a=P(EXC),c=MIX([a,...MIX([...TYP.déclarative,...TYP.interrogative].filter(x=>!x.includes('ne ')&&!x.includes('N’'))).slice(0,2)]);return{title:'La forme exclamative',html:'Quelle phrase est exclamative ?',speak:'Quelle phrase est exclamative ? '+c.join(' ; '),kind:'choice',choices:c,answer:a,
    hints:['Une phrase exclamative montre une émotion : joie, surprise, admiration…','Elle se termine par un point d’exclamation ( ! ) et commence souvent par comme, que ou quel.']}}
  if(v===6){const neg=Math.random()<0.5,s=P(neg?FNEG:FAFF);return{title:'Les formes de phrases',html:`Cette phrase est-elle à la forme affirmative ou négative ?<div class="ltxt" style="font-size:24px;margin-top:10px">${s}</div>`,speak:`Cette phrase est-elle à la forme affirmative ou négative ? ${s}`,kind:'choice',choices:['affirmative','négative'],answer:neg?'négative':'affirmative',
    hints:['Une phrase négative a deux mots de négation autour du verbe : ne … pas, ne … jamais, ne … plus, ne … rien.','Attention : « interdit » ou « sans » ne sont pas des mots de négation de la leçon.']}}
  const[S,Vb,C]=P(NEGB),w=P(['pas','pas','pas','jamais','plus']),ne=vow(Vb)?'n’':'ne ',Sx=S;
  const ok=`${Sx} ${ne}${Vb} ${w} ${C}.`,bad=uniq([`${Sx} ${Vb} ${w} ${C}.`,vow(Vb)?`${Sx} ne ${Vb} ${w} ${C}.`:`${Sx} ne ${w} ${Vb} ${C}.`,`${Sx} ${ne}${Vb} ${C}.`,`${Sx} ${Vb} ne ${w} ${C}.`]).filter(x=>x!==ok);
  const c=MIX([ok,...MIX(bad).slice(0,2)]);
  return{title:'Mets à la forme négative',html:`Quelle est la forme négative${w==='pas'?'':` avec « ne … ${w} »`} de :<div class="ltxt" style="font-size:24px;margin-top:10px">${S} ${Vb} ${C}.</div>`,speak:`Quelle est la forme négative${w==='pas'?'':' avec ne '+w} de : ${S} ${Vb} ${C}.`,kind:'choice',choices:c,answer:ok,
   hints:['À l’écrit, il faut deux mots de négation, placés autour du verbe.','Devant un verbe qui commence par une voyelle ou un h, « ne » devient « n’ ».']}}

/* ================= SUJET ET VERBE (toucher les mots) ================= */
const SUJV=['[Le petit chat] {mange} des croquettes.','[Les élèves] {écrivent} une poésie.','[Ma grand-mère] {prépare} une tarte aux pommes.','[Le facteur] {distribue} le courrier.',
 'Ce matin, [les oiseaux] {chantent} dans le jardin.','[Tom] {joue} au ballon avec son frère.','[Nous] {partirons} en vacances demain.','Hier, [le vent] {soufflait} très fort.',
 '[Les enfants de la classe] {visitent} le musée.','[Elle] {lit} une histoire à sa petite sœur.','Dans la forêt, [les loups] {hurlent} la nuit.','[Le boulanger] {fabrique} du pain chaque matin.',
 '[Mes cousins] {arriveront} samedi.','[Vous] {chantez} très bien.','[La maîtresse] {explique} la leçon au tableau.','[Un gros chien noir] {aboie} derrière la porte.',
 '[Les vaches] {broutent} l’herbe du pré.','[Je] {range} ma chambre.','Autrefois, [les gens] {cuisinaient} au feu de bois.','[Le soleil] {brille} dans le ciel bleu.',
 '[Papa et maman] {regardent} un film.','[Tu] {finiras} ton dessin ce soir.','[Les feuilles] {tombent} en automne.','Chaque soir, [mon frère] {promène} le chien.',
 '[La petite fille] {ramasse} des coquillages sur la plage.','[Les pompiers] {éteignent} le feu.','[Le train] {part} à huit heures.','Demain, [nous] {irons} à la piscine.',
 '[Léa et Hugo] {construisent} une cabane.','[Mon chat] {dort} sur le canapé.','Le soir, [la chouette] {chasse} les souris.','[Les camions rouges] {transportent} du sable.'];
function parseSV(s){const end=s.slice(-1),toks=s.slice(0,-1).trim().split(' ');let inS=false;const words=[],sub=[],verb=[];
  toks.forEach((t,i)=>{if(t.startsWith('['))inS=true;const w=t.replace(/[\[\]{}]/g,'');if(inS)sub.push(i);if(t.startsWith('{'))verb.push(i);if(t.endsWith(']'))inS=false;words.push(w)});return{words,sub,verb,end}}
function genSujVerb(){const x=parseSV(P(SUJV)),isS=Math.random()<0.5,plain=x.words.join(' ')+x.end;
  return isS?{title:'Trouve le sujet',html:'Touche <b>tous les mots du sujet</b> :',speak:`Touche tous les mots du sujet, dans la phrase : ${plain}`,kind:'widget',w0:{t:'mots',words:x.words,end:x.end,sel:[],multi:true},answer:x.sub.join(','),
    hints:['Trouve d’abord le verbe, puis pose la question « Qui est-ce qui … ? ».','Le sujet peut avoir plusieurs mots (par exemple « Le petit chat ») : touche-les tous. Il n’est pas toujours au début de la phrase !']}
   :{title:'Trouve le verbe',html:'Touche <b>le verbe</b> conjugué :',speak:`Touche le verbe, dans la phrase : ${plain}`,kind:'widget',w0:{t:'mots',words:x.words,end:x.end,sel:[],multi:false},answer:x.verb.join(','),
    hints:['Le verbe dit ce que l’on fait ou ce qui se passe.','Dis la phrase avec « Hier, … » ou « Demain, … » : le mot qui change, c’est le verbe.']}}

/* ================= LE DICTIONNAIRE ================= */
const DBASE=[['chantaient','chanter',['chant','chante']],['chevaux','cheval',['chevals','chevau']],['belles','beau',['belle','bel']],['finissons','finir',['finis','finissent']],
 ['journaux','journal',['journau','journals']],['mangeront','manger',['mange','mangeur']],['petites','petit',['petite','petites']],['prenait','prendre',['prend','prenais']],
 ['allons','aller',['allon','allé']],['grandes','grand',['grande','grandir']],['dormez','dormir',['dors','dortoir']],['animaux','animal',['animau','animals']],
 ['heureuse','heureux',['heureuse','heureusement']],['sautera','sauter',['saute','sauteur']],['vertes','vert',['verte','vertes']]];
const DART=[{m:'cousin',n:'n. m.',s:['Le fils de l’oncle ou de la tante.','Un insecte qui ressemble au moustique.'],p:[['Mon cousin vient dormir à la maison.',1],['Un cousin m’a piqué au bras.',2]]},
 {m:'souris',n:'n. f.',s:['Un petit animal rongeur à longue queue.','Un petit appareil qu’on fait glisser pour diriger un ordinateur.'],p:[['Le chat attrape une souris dans la grange.',1],['Clique avec la souris sur l’image.',2]]},
 {m:'feuille',n:'n. f.',s:['La partie plate et verte qui pousse sur les branches des arbres.','Un morceau de papier.'],p:[['En automne, les feuilles tombent.',1],['Prends une feuille et un crayon.',2]]},
 {m:'glace',n:'n. f.',s:['De l’eau devenue dure à cause du froid.','Un dessert froid et sucré.','Un miroir.'],p:[['Le lac est couvert de glace.',1],['Je voudrais une glace à la fraise.',2],['Elle se regarde dans la glace.',3]]},
 {m:'carte',n:'n. f.',s:['Un dessin qui représente un pays, une région ou une ville.','Un petit carton avec des dessins, pour jouer.'],p:[['Cherche la France sur la carte.',1],['On joue aux cartes après le repas.',2]]},
 {m:'pièce',n:'n. f.',s:['Une partie d’une maison (salon, chambre…).','Un morceau de métal rond qui sert à payer.','Une histoire jouée au théâtre.'],p:[['Notre appartement a quatre pièces.',1],['J’ai une pièce de deux euros.',2],['Les élèves jouent une pièce pour la fête.',3]]},
 {m:'bouton',n:'n. m.',s:['Un petit objet rond qui sert à fermer un vêtement.','Un petit point rouge sur la peau.','Une petite touche qu’on appuie pour faire marcher un appareil.'],p:[['Il manque un bouton à ma chemise.',1],['J’ai un bouton sur le nez.',2],['Appuie sur le bouton pour allumer.',3]]},
 {m:'avocat',n:'n. m.',s:['Une personne dont le métier est de défendre quelqu’un devant un juge.','Un fruit vert en forme de poire, avec un gros noyau.'],p:[['L’avocat parle au juge.',1],['Maman coupe un avocat pour la salade.',2]]}];
const DGUIDE='abeille arbre balle bateau bonbon cabane canard carotte chat cheval château citron crayon dauphin dessin domino école étoile fusée girafe glace hibou jardin kiwi lapin lion livre loup maison marteau mouton navire nuage orange ours panda papillon pirate pomme radis renard robot sapin serpent soleil tapis tigre tortue train vache valise vélo zèbre'.split(' ').sort((a,b)=>a.localeCompare(b,'fr'));
const DABR=[['n. m.','nom masculin'],['n. f.','nom féminin'],['v.','verbe'],['adj.','adjectif']];
function genDico(){const v=R(0,9);
  if(v<3){const[f,a,w]=P(DBASE);return{title:'Le dictionnaire',html:`Sous quel mot faut-il chercher « <b>${f}</b> » dans le dictionnaire ?`,speak:`Sous quel mot faut-il chercher ${f} dans le dictionnaire ?`,kind:'choice',choices:MIX(uniq([a,f,...w]).slice(0,4)),answer:a,
    hints:['Dans le dictionnaire, les verbes sont écrits à l’infinitif (chanter, finir…).','Les noms et les adjectifs sont écrits au masculin singulier (un cheval, beau…).']}}
  if(v<7){const d=P(DART),[ph,k]=P(d.p);const art=`<div class="ltxt" style="text-align:left"><b style="font-size:22px">${d.m}</b> <i>${d.n}</i><br>${d.s.map((x,i)=>`<b>${i+1}.</b> ${x}`).join('<br>')}</div>`;
    return{title:'Lire un article de dictionnaire',html:`${art}<div style="margin-top:12px">Dans la phrase « <b>${ph}</b> », quel est le sens du mot « ${d.m} » ?</div>`,speak:`Voici l’article du dictionnaire pour le mot ${d.m}. ${d.s.map((x,i)=>'Sens '+(i+1)+' : '+x).join(' ')} Dans la phrase : ${ph} Quel est le sens du mot ${d.m} ?`,
     kind:'choice',choices:d.s.map((x,i)=>'sens '+(i+1)),answer:'sens '+k,hints:['Un mot peut avoir plusieurs sens : le dictionnaire les numérote.','Relis la phrase, puis essaie chaque sens à la place du mot : lequel va bien ?']}}
  if(v<9){const n=DGUIDE.length,i=R(0,n-5),j=i+R(3,4),a=DGUIDE[R(i+1,j-1)],out=MIX([...DGUIDE.slice(0,i),...DGUIDE.slice(j+1)]).slice(0,3);
    return{title:'Les mots-repères',html:`En haut d’une page du dictionnaire, les mots-repères sont <b>${DGUIDE[i]}</b> et <b>${DGUIDE[j]}</b>.<br>Quel mot se trouve sur cette page ?`,speak:`En haut d’une page du dictionnaire, les mots-repères sont ${DGUIDE[i]} et ${DGUIDE[j]}. Quel mot se trouve sur cette page ?`,kind:'choice',choices:MIX([a,...out]),answer:a,
     hints:['Les mots-repères sont le premier et le dernier mot de la page.','Le bon mot doit venir après « '+DGUIDE[i]+' » et avant « '+DGUIDE[j]+' » dans l’ordre alphabétique.']}}
  const[ab,a]=P(DABR);return{title:'Le dictionnaire',html:`Dans un article de dictionnaire, que veut dire l’abréviation « <b>${ab}</b> » ?`,speak:`Dans un article de dictionnaire, que veut dire l’abréviation ${ab} ?`,kind:'choice',choices:MIX(DABR.map(x=>x[1])),answer:a,
   hints:['L’abréviation indique la nature du mot.','n. = nom, v. = verbe, adj. = adjectif ; m. = masculin, f. = féminin.']}}

/* ================= SONS [s] ET [z] ================= */
const SZ=[['un poi___on','🐟','ss',['s','ss']],['du poi___on','☠️','s',['s','ss']],['un cou___in','👦','s',['s','ss']],['un cou___in','🛋️','ss',['s','ss']],['un de___ert','🍰','ss',['s','ss']],['un dé___ert','🏜️','s',['s','ss']],
 ['une mai___on','🏠','s',['s','ss','z']],['une ro___e','🌹','s',['s','ss','z']],['la vai___elle','🍽️','ss',['s','ss','c']],['une ca___erole','🍲','ss',['s','ss','c']],['un oi___eau','🐦','s',['s','ss','z']],
 ['une chemi___e','👔','s',['s','ss','z']],['la mu___ique','🎵','s',['s','ss','z']],['une cai___e','📦','ss',['s','ss','c']],['un ___èbre','🦓','z',['s','z']],['le ___oo','🦁','z',['s','z']],
 ['on___e (11)','','z',['s','z','c']],['dou___e (12)','','z',['s','z','c']],['le ga___on','🌱','z',['s','z']],['une ___erise','🍒','c',['s','c','ç']],['un gar___on','👦','ç',['s','c','ç']],
 ['une le___on','📖','ç',['s','ss','ç']],['un ___erpent','🐍','s',['s','ss','c']],['une pen___ée','💭','s',['s','ss','c']],['dan___er','💃','s',['s','ss','c']],['une ___igogne','','c',['s','c','ç']],
 ['un ti___u','🧵','ss',['s','ss','c']],['une bro___e','🪥','ss',['s','ss','c']],['une mé___ange','🐦','s',['s','ss','z']],['la cla___e','🏫','ss',['s','ss','c']],['un ba___in','🏊','ss',['s','ss','c']]];
const SZW=[['maison','[z]'],['poison','[z]'],['cousin','[z]'],['rose','[z]'],['désert','[z]'],['oiseau','[z]'],['poisson','[s]'],['coussin','[s]'],['dessert','[s]'],['serpent','[s]'],['sapin','[s]'],['penser','[s]'],['bassin','[s]'],['valise','[z]']];
function genSZ(){if(Math.random()<0.3){const[w,a]=P(SZW);return{title:'Les sons [s] et [z]',html:`Dans le mot « <b style="font-size:1.3em">${w}</b> », la lettre <b>s</b> chante…`,speak:`Dans le mot ${w}, la lettre s fait le son s ou le son z ?`,kind:'choice',choices:['[s]','[z]'],answer:a,
    hints:['Dis le mot à voix haute, doucement.','Entre deux voyelles, un seul s chante [z] comme une abeille ; deux s sifflent [s] comme un serpent.']}}
  const[w,e,a,c]=P(SZ);return{title:'Complète le mot',html:`<span style="font-size:1.4em">${w.replace('___','<mark>__</mark>')}</span> ${e?`<span style="font-size:1.6em">${e}</span>`:''}`,speak:'Complète le mot. Choisis : '+c.join(', ')+'.',kind:'choice',choices:c,answer:a,
   hints:['Regarde l’image et dis le mot à voix haute : entends-tu [s] ou [z] ?','Entre deux voyelles : s chante [z] (poison), ss siffle [s] (poisson). Les mots qui commencent par [z] s’écrivent avec z. c fait [s] devant e, i ; ç devant a, o, u.']}}

/* ================= SONS : g/ge/gu, c/ç, m devant m b p ================= */
const SONS=[
 ['g','pi___on','ge',['g','ge','gu']],['g','une ba___e','gu',['g','ge','gu']],['g','une ___irafe','g',['g','ge','gu']],['g','il man___ait','ge',['g','ge','gu']],
 ['g','une ___itare','gu',['g','ge','gu']],['g','un ___âteau','g',['g','ge','gu']],['g','une oran___ade','ge',['g','ge','gu']],['g','une ___êpe','gu',['g','ge','gu']],
 ['g','un ___ilet','g',['g','ge','gu']],['g','un plon___on','ge',['g','ge','gu']],['g','une lan___e','gu',['g','ge','gu']],
 ['c','un gar___on','ç',['c','ç']],['c','une le___on','ç',['c','ç']],['c','il re___oit','ç',['c','ç']],['c','un ___itron','c',['c','ç']],
 ['c','nous commen___ons','ç',['c','ç']],['c','une fa___ade','ç',['c','ç']],['c','un ___ygne','c',['c','ç']],['c','un hame___on','ç',['c','ç']],['c','un ___erf','c',['c','ç']],['c','dé___u','ç',['c','ç']],
 ['m','une la___pe','m',['m','n']],['m','un ca___ion','m',['m','n']],['m','la cha___bre','m',['m','n']],['m','une ja___be','m',['m','n']],['m','un e___fant','n',['m','n']],
 ['m','la co___fiture','n',['m','n']],['m','le te___ps','m',['m','n']],['m','une po___pe','m',['m','n']],['m','du ve___t','n',['m','n']],['m','un no___bre','m',['m','n']],['m','une o___bre','m',['m','n']],['m','un i___secte','n',['m','n']]];
const SH={g:['Devant e, i, y, la lettre g fait le son [j] (girafe). Devant a, o, u, elle fait le son [g] (gâteau).','Pour faire [j] devant a, o : on ajoute un e (ge). Pour faire [g] devant e, i : on ajoute un u (gu).'],
 c:['Devant e, i, y, la lettre c fait le son [s] (citron). Devant a, o, u, elle fait le son [k] (cadeau).','Pour faire [s] devant a, o, u, on met une cédille : ç.'],
 m:['Devant m, b, p, on écrit m. Ailleurs, on écrit n.','Regarde bien la lettre qui vient juste après le trou.']};
const buildSon=([k,w,a,c])=>({title:'Complète le mot',html:w.replace('___','<mark>__</mark>'),speak:'Complète le mot. Choisis : '+c.join(', ')+'.',kind:'choice',choices:c,answer:a,hints:SH[k]});
const INV=[['toujours',['toujour','toujourt','toujoure']],['beaucoup',['beaucou','bocoup','beaucoub']],['maintenant',['maintenan','maintenent','mintenant']],
 ['aujourd’hui',['aujourdhui','aujourd’huit','ojourd’hui']],['parce que',['parceque','parse que','par ce que']],['longtemps',['lontemps','longtemp','longtant']],
 ['dehors',['dehor','dehort','déhors']],['jamais',['jamai','jamé','jamait']],['souvent',['souvant','souvan','souvend']],['ensuite',['ensuitte','ansuite','ensuit']],
 ['avec',['avek','avecq','avèc']],['pendant',['pendent','pandant','pendan']],['demain',['demin','demein','deman']],['très',['trè','trés','trait']],
 ['hier',['hièr','yer','hiert']],['bientôt',['bientot','biento','bientôs']],['dans',['dan','dant','dents']],['quand',['quan','kand','quant']],['alors',['alor','allors','alorre']],['après',['aprè','aprés','apprès']]];
const buildInv=([a,w])=>({title:'Choisis la bonne orthographe',html:'Quel mot est bien écrit ?',speak:`Quel mot est bien écrit ? C’est le mot : ${a}.`,kind:'choice',choices:MIX([a,...w]),answer:a,
  hints:['Ce mot est un mot invariable : il s’écrit toujours de la même façon. Il faut l’apprendre par cœur.','Ferme les yeux et revois le mot dans ta tête, lettre par lettre.']});

/* ================= COMPRÉHENSION DE LECTURE ================= */
const TXT=[
 {t:'Le chaton perdu',x:'Ce matin, Zoé a trouvé un petit chaton gris sous la haie du jardin. Il miaulait très fort et tremblait de froid. Zoé l’a enveloppé dans une serviette et lui a donné un peu de lait tiède. Le soir, son papa a mis une affiche chez la boulangère pour retrouver ses maîtres.',
  q:[['De quelle couleur est le chaton ?','gris',['gris','noir','roux','blanc']],['Où Zoé a-t-elle trouvé le chaton ?','sous la haie du jardin',['sous la haie du jardin','dans la rue','chez la boulangère','dans sa chambre']],['Pourquoi le papa met-il une affiche ?','pour retrouver les maîtres du chaton',['pour retrouver les maîtres du chaton','pour vendre le chaton','pour acheter du pain','pour trouver du lait']]]},
 {t:'La cabane',x:'Pendant les vacances, Malo et sa cousine Inès construisent une cabane dans la forêt. Ils ramassent de grandes branches et des feuilles. Malo apporte une vieille couverture pour faire le toit. Quand l’orage arrive, ils restent bien au sec et mangent des biscuits en écoutant la pluie.',
  q:[['Qui construit la cabane ?','Malo et Inès',['Malo et Inès','Malo et son père','Inès toute seule','des enfants de l’école']],['Avec quoi font-ils le toit ?','une vieille couverture',['une vieille couverture','des branches','du carton','une bâche']],['Que font-ils pendant l’orage ?','Ils mangent des biscuits.',['Ils mangent des biscuits.','Ils rentrent chez eux.','Ils jouent dehors.','Ils dorment.']]]},
 {t:'Le marché',x:'Tous les samedis, Nina accompagne sa grand-mère au marché. Elles achètent des carottes, des fraises et un gros fromage. Le marchand de fruits donne toujours une clémentine à Nina. Avant de rentrer, elles boivent un chocolat chaud au café de la place.',
  q:[['Quel jour vont-elles au marché ?','le samedi',['le samedi','le dimanche','le mercredi','le lundi']],['Que donne le marchand de fruits à Nina ?','une clémentine',['une clémentine','une fraise','une carotte','un bonbon']],['Où boivent-elles un chocolat chaud ?','au café de la place',['au café de la place','à la maison','chez le marchand','à l’école']]]},
 {t:'Le hérisson',x:'Le hérisson est un petit animal couvert de piquants. Il sort surtout la nuit pour chercher sa nourriture : des vers, des limaces et des insectes. Quand il a peur, il se roule en boule. En hiver, il hiberne sous un tas de feuilles jusqu’au printemps.',
  q:[['Quand le hérisson sort-il surtout ?','la nuit',['la nuit','le matin','à midi','jamais']],['Que fait-il quand il a peur ?','Il se roule en boule.',['Il se roule en boule.','Il court très vite.','Il grimpe aux arbres.','Il crie.']],['Que fait le hérisson en hiver ?','Il hiberne.',['Il hiberne.','Il part au sud.','Il chasse plus.','Il nage.']]]},
 {t:'La fête de l’école',x:'Samedi, c’est la fête de l’école. Les élèves de CE2 vont chanter trois chansons et danser. Léon est un peu stressé car il doit lire un poème tout seul devant les parents. Sa maîtresse lui dit de respirer doucement et de regarder sa maman. Finalement, tout le monde l’applaudit très fort.',
  q:[['Que doit faire Léon ?','lire un poème',['lire un poème','chanter seul','danser','jouer du piano']],['Comment se sent Léon avant ?','un peu stressé',['un peu stressé','très en colère','fatigué','triste']],['Comment se termine l’histoire ?','Tout le monde l’applaudit.',['Tout le monde l’applaudit.','Léon s’en va.','Léon oublie son poème.','La fête est annulée.']]]},
 {t:'Le potager',x:'Au printemps, la classe plante des graines de radis et de haricots dans le potager de l’école. Chaque élève arrose à tour de rôle. Au bout de trois semaines, les premières pousses sortent de la terre. En juin, les élèves récoltent les radis et les mangent avec du beurre.',
  q:[['Que plante la classe ?','des radis et des haricots',['des radis et des haricots','des tomates','des fleurs','des pommiers']],['Combien de temps faut-il pour voir les pousses ?','trois semaines',['trois semaines','trois jours','trois mois','une année']],['Quand les élèves récoltent-ils les radis ?','en juin',['en juin','en hiver','en mars','à Noël']]]},
 {t:'Le phare',x:'Au bord de la mer se dresse un grand phare blanc et rouge. La nuit, sa lumière tourne pour guider les bateaux et les empêcher de heurter les rochers. Autrefois, un gardien vivait dans le phare et montait les deux cents marches chaque soir pour allumer la lampe.',
  q:[['De quelles couleurs est le phare ?','blanc et rouge',['blanc et rouge','bleu et blanc','tout noir','jaune']],['À quoi sert la lumière du phare ?','à guider les bateaux',['à guider les bateaux','à éclairer la plage','à réveiller le gardien','à chauffer la mer']],['Combien de marches montait le gardien ?','deux cents',['deux cents','vingt','deux mille','douze']]]},
 {t:'La lettre de Sami',x:'Cher Papi, je t’écris de la classe de neige. Hier, j’ai fait du ski pour la première fois. Je suis tombé souvent, mais le moniteur m’a aidé. Ce soir, nous allons faire une bataille de boules de neige. Je te raconterai tout dimanche. Gros bisous, Sami.',
  q:[['À qui Sami écrit-il ?','à son papi',['à son papi','à sa maîtresse','à son moniteur','à sa sœur']],['Qu’a fait Sami hier ?','du ski',['du ski','de la luge','du patin','une bataille de boules de neige']],['Quand va-t-il tout raconter ?','dimanche',['dimanche','ce soir','demain matin','jamais']]]}];
const buildTxt=x=>x.q.map(([q,a,c])=>({title:'Lis le texte et réponds',html:`<div class="ltxt"><b>${x.t}</b><br>${x.x}</div><div style="margin-top:12px">${q}</div>`,speak:q,kind:'choice',choices:MIX(c),answer:a,
  hints:['Relis le texte calmement : la réponse est écrite dedans.','Cherche dans le texte le mot important de la question, puis lis la phrase autour.']}));

/* ================= MATHS ================= */
function genMulPos(){const b=R(2,9),a=Math.random()<0.4?R(12,99):R(102,489);const A=String(a);
  const pad=n=>String(n).padStart(A.length+1,' ').replace(/ /g,'&nbsp;');
  return{title:'Multiplication posée',html:`<div class="mpose"><div>${pad(a)}</div><div><span style="float:left">×</span>${pad(b)}</div><div class="mline"></div></div>`,speak:`Calcule ${a} fois ${b}. Tu peux la poser sur une feuille.`,
   kind:'number',answer:a*b,hints:[`Commence par les unités : ${b} × ${A.slice(-1)}. Écris le chiffre des unités et garde la retenue.`,`Ensuite, multiplie ${b} par le chiffre des dizaines et ajoute la retenue. Continue vers la gauche.`]}}
function genDiv(){const b=R(2,9),q=R(2,9),r=R(0,b-1),a=b*q+r,v=R(0,3);const things=P([['billes','enfants'],['bonbons','amis'],['cartes','joueurs'],['images','élèves']]);
  if(v===0)return{title:'Partage',html:`On partage ${a} ${things[0]} entre ${b} ${things[1]}. Combien de ${things[0]} reçoit chacun ?`,kind:'number',answer:q,hints:[`Cherche dans la table de ${b} le plus grand résultat qui ne dépasse pas ${a}.`,`${b} × ? ≤ ${a}. Essaie plusieurs nombres.`]};
  if(v===1)return{title:'Partage',html:`On partage ${a} ${things[0]} entre ${b} ${things[1]}. Chacun en reçoit le même nombre. Combien en reste-t-il ?`,kind:'number',answer:r,hints:[`D’abord, cherche combien chacun reçoit : le plus grand résultat de la table de ${b} qui ne dépasse pas ${a}.`,'Le reste, c’est ce qui manque pour arriver au total. Il est toujours plus petit que le nombre de parts.']};
  if(v===2){const n=R(2,9),t=n*b;return{title:'Groupements',html:`On range ${t} œufs dans des boîtes de ${b}. Combien de boîtes remplit-on ?`,kind:'number',answer:n,hints:[`Combien de fois ${b} dans ${t} ?`,`Récite la table de ${b} jusqu’à trouver ${t}.`]}}
  const n=R(2,10);return{title:'Division',html:`${n*b} ÷ ${b} = ?`,speak:`Combien font ${n*b} divisé par ${b} ?`,kind:'number',answer:n,hints:[`Diviser par ${b}, c’est chercher : ${b} × ? = ${n*b}.`,`Récite la table de ${b}.`]}}

const FRN={2:'demi',3:'tiers',4:'quart',5:'cinquième',6:'sixième',8:'huitième',10:'dixième'};
const frWord=(n,d)=>({1:'un',2:'deux',3:'trois',4:'quatre',5:'cinq',6:'six',7:'sept',8:'huit',9:'neuf'})[n]+' '+FRN[d]+(n>1&&d!==3?'s':'');
function fracDraw(n,d){if(Math.random()<0.5&&d<=8){const cx=90,cy=90,r=78;let s='';const col=MIX([...Array(d).keys()]).slice(0,n);
  for(let k=0;k<d;k++){const a0=k*2*Math.PI/d-Math.PI/2,a1=(k+1)*2*Math.PI/d-Math.PI/2;s+=`<path d="M${cx} ${cy} L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)} Z" fill="${col.includes(k)?'#ff8fc8':'#fff'}" stroke="#6b4fa0" stroke-width="3"/>`}
  return svg(180,180,s,200)}
  const w=Math.min(52,300/d),col=MIX([...Array(d).keys()]).slice(0,n);let s='';for(let k=0;k<d;k++)s+=`<rect x="${4+k*w}" y="4" width="${w}" height="70" fill="${col.includes(k)?'#74c0fc':'#fff'}" stroke="#6b4fa0" stroke-width="3"/>`;
  return svg(8+d*w,78,s,Math.min(340,8+d*w*1.3))}
function genFracColor(){const shape=Math.random()<0.5?'pie':'bar';
  if(Math.random()<0.2){const d=P([4,6,8]);return{title:'Colorie',html:'Colorie <b>la moitié</b> de la figure.',speak:'Colorie la moitié de la figure.',kind:'widget',w0:{t:'frac',shape,d,on:[]},answer:String(d/2),
    hints:['La moitié, c’est une part sur deux.','Partage les parts en deux groupes pareils : colorie un des deux groupes.']}}
  const d=P([2,3,4,5,6,8]),n=R(1,d-1);return{title:'Colorie la fraction',html:`Colorie <b style="font-size:1.25em">${n}/${d}</b> de la figure.`,speak:`Colorie ${frWord(n,d)} de la figure.`,kind:'widget',w0:{t:'frac',shape,d,on:[]},answer:String(n),
   hints:['Le nombre du bas dit en combien de parts la figure est coupée. Le nombre du haut dit combien de parts il faut colorier.','Touche une part pour la colorier, touche-la encore pour l’effacer.']}}
function genFracLine(){const d=P([2,3,4,5,6,8]),n=R(1,d-1);return{title:'Fractions sur la droite',html:`Place la fraction <b style="font-size:1.25em">${n}/${d}</b> sur la droite.`,speak:`Place ${frWord(n,d)} sur la droite graduée.`,
  kind:'widget',w0:{t:'line',a:0,b:1,n:d,sub:1,labels:[0,d],frac:1,pos:null},answer:String(n),hints:['Entre 0 et 1, la droite est coupée en parts égales : compte-les. C’est le nombre du bas.','Pars de 0 et avance d’autant de parts que le nombre du haut.']}}
function genFrac(){{const r=Math.random();if(r<0.3)return genFracColor();if(r<0.45)return genFracLine()}let v=R(0,3),d=P([2,3,4,5,6,8,10]),n=R(1,d-1);
  if(v<=1){const ans=n+'/'+d,pool=[`${d}/${n}`,`${n}/${d+P([1,2])}`,`${d-n}/${d}`,`${n+1}/${d}`,`${n}/${d*2}`].filter(x=>x!==ans&&!/^0\//.test(x));
    return{title:'Les fractions',html:'Quelle fraction de la figure est coloriée ?'+fracDraw(n,d),speak:'Quelle fraction de la figure est coloriée ?',kind:'choice',choices:four(ans,pool),answer:ans,
     hints:['Compte en combien de parts égales la figure est partagée : c’est le nombre du bas.','Compte ensuite les parts coloriées : c’est le nombre du haut.']}}
  if(v===2){const ans=frWord(n,d),pool=[frWord(n,d===2?4:2),n<=8&&d<=9&&FRN[n]?frWord(Math.min(d,9),n):frWord(n,d===10?5:10),frWord(Math.min(9,n+1),d),frWord(n,d===3?4:3)];
    return{title:'Les fractions',html:`Comment lit-on la fraction <b>${n}/${d}</b> ?`,speak:`Comment lit-on la fraction ${n} sur ${d} ?`,kind:'choice',choices:four(ans,pool),answer:ans,
     hints:['Le nombre du haut se lit normalement : un, deux, trois…','Le nombre du bas donne le nom des parts : 2 → demi, 3 → tiers, 4 → quart, 5 → cinquième…']}}
  const dd=Math.max(3,d);let a=R(1,dd-1),b=R(1,dd-1);while(b===a)b=R(1,dd-1);d=dd;const big=Math.max(a,b)+'/'+d;
  return{title:'Les fractions',html:`Quelle fraction est la plus grande : <b>${a}/${d}</b> ou <b>${b}/${d}</b> ?`,speak:`Quelle fraction est la plus grande : ${a} sur ${d} ou ${b} sur ${d} ?`,kind:'choice',choices:[a+'/'+d,b+'/'+d],answer:big,
   hints:['Les deux fractions ont des parts de la même taille (même nombre en bas).','Celle qui a le plus de parts est la plus grande.']}}

/* Figures planes */
const FIG={carré:()=>{const s=R(90,130);return`<rect x="${(170-s)/2}" y="${(170-s)/2}" width="${s}" height="${s}"/>`},
 rectangle:()=>{const w=R(140,170),h=R(60,95);return`<rect x="${(180-w)/2}" y="${(170-h)/2}" width="${w}" height="${h}"/>`},
 triangle:()=>`<polygon points="${R(10,60)},150 ${R(130,170)},150 ${R(40,140)},${R(15,40)}"/>`,
 cercle:()=>`<circle cx="90" cy="85" r="${R(55,75)}"/>`,
 losange:()=>{const w=R(50,75),h=R(70,80);return`<polygon points="90,${85-h} ${90+w},85 90,${85+h} ${90-w},85"/>`},
 hexagone:()=>{let p='';for(let k=0;k<6;k++){const a=k*Math.PI/3;p+=`${(90+70*Math.cos(a)).toFixed(0)},${(85+70*Math.sin(a)).toFixed(0)} `}return`<polygon points="${p}"/>`}};
const FIGQ=[{q:'Combien de côtés a un triangle ?',a:'3',c:['3','4','5','6']},{q:'Quelle figure a 4 côtés de même longueur et 4 angles droits ?',a:'le carré',c:['le carré','le rectangle','le losange','le triangle']},
 {q:'Quelle figure n’a aucun côté droit ?',a:'le cercle',c:['le cercle','le carré','le triangle','le losange']},{q:'Combien d’angles droits a un rectangle ?',a:'4',c:['4','2','1','0']},
 {q:'Combien de côtés a un hexagone ?',a:'6',c:['6','5','8','4']},{q:'Quelle figure a 4 côtés de même longueur mais pas forcément d’angle droit ?',a:'le losange',c:['le losange','le rectangle','le triangle','le cercle']},
 {q:'Un rectangle a…',a:'2 longueurs et 2 largeurs',c:['2 longueurs et 2 largeurs','4 côtés égaux','3 côtés','aucun angle droit']},{q:'Comment s’appelle le point au milieu d’un cercle ?',a:'le centre',c:['le centre','le sommet','le côté','l’angle']}];
function genFig(){if(Math.random()<0.35){const x=P(FIGQ);return{title:'Les figures',html:x.q,speak:x.q,kind:'choice',choices:MIX(x.c),answer:x.a,hints:['Imagine la figure dans ta tête, ou dessine-la sur une feuille.','Compte les côtés et regarde s’ils sont pareils.']}}
  const n=P(Object.keys(FIG));return{title:'Les figures',html:'Comment s’appelle cette figure ?'+svg(180,175,`<g fill="#ffe3f1" stroke="#6b4fa0" stroke-width="4" stroke-linejoin="round">${FIG[n]()}</g>`,220),speak:'Comment s’appelle cette figure ?',
   kind:'choice',choices:four(n,Object.keys(FIG)),answer:n,hints:['Compte ses côtés. Une figure ronde n’a pas de côté.','Regarde si les côtés ont la même longueur et s’il y a des angles droits (comme le coin d’une feuille).']}}
/* Solides */
const SOL={cube:`<g fill="#d0ebff" stroke="#3b5bdb" stroke-width="3" stroke-linejoin="round"><polygon points="40,70 110,70 110,140 40,140"/><polygon points="40,70 75,40 145,40 110,70" fill="#a5d8ff"/><polygon points="110,70 145,40 145,110 110,140" fill="#74c0fc"/></g>`,
 pavé:`<g fill="#ffe8cc" stroke="#e8590c" stroke-width="3" stroke-linejoin="round"><polygon points="20,80 140,80 140,140 20,140"/><polygon points="20,80 50,55 170,55 140,80" fill="#ffd8a8"/><polygon points="140,80 170,55 170,115 140,140" fill="#ffc078"/></g>`,
 pyramide:`<g fill="#fff3bf" stroke="#e67700" stroke-width="3" stroke-linejoin="round"><polygon points="30,135 120,135 95,20" fill="#ffec99"/><polygon points="120,135 160,110 95,20" fill="#ffe066"/><polyline points="30,135 70,110 160,110" fill="none" stroke-dasharray="6 5"/><line x1="70" y1="110" x2="95" y2="20" stroke-dasharray="6 5"/></g>`,
 cylindre:`<g fill="#e5dbff" stroke="#7048e8" stroke-width="3"><path d="M40 40 V130 A50 16 0 0 0 140 130 V40"/><ellipse cx="90" cy="40" rx="50" ry="16" fill="#d0bfff"/></g>`,
 cône:`<g fill="#d3f9d8" stroke="#2f9e44" stroke-width="3" stroke-linejoin="round"><path d="M40 130 L90 20 L140 130 A50 15 0 0 1 40 130 Z"/><path d="M40 130 A50 15 0 0 1 140 130" fill="none" stroke-dasharray="6 5"/></g>`,
 boule:`<g stroke="#c2255c" stroke-width="3"><circle cx="90" cy="80" r="60" fill="#ffdeeb"/><path d="M30 80 A60 18 0 0 0 150 80" fill="none"/><path d="M30 80 A60 18 0 0 1 150 80" fill="none" stroke-dasharray="6 5"/></g>`};
const SOLQ=[{q:'Combien de faces a un cube ?',a:'6',c:['6','4','8','12'],h:['Pense à un dé à jouer.','Compte : dessus, dessous, devant, derrière, à gauche, à droite.']},
 {q:'Combien de sommets a un cube ?',a:'8',c:['8','6','4','12'],h:['Un sommet est un coin du cube.','Compte les coins du dessus, puis ceux du dessous.']},
 {q:'Combien d’arêtes a un cube ?',a:'12',c:['12','6','8','10'],h:['Une arête est un bord, là où deux faces se touchent.','Compte les bords du dessus, du dessous, puis ceux qui montent.']},
 {q:'Quelle forme ont les faces d’un cube ?',a:'des carrés',c:['des carrés','des rectangles','des triangles','des cercles'],h:['Toutes les faces d’un cube sont pareilles.','Pense à la face d’un dé.']},
 {q:'Quel solide peut rouler dans tous les sens ?',a:'la boule',c:['la boule','le cube','le pavé','la pyramide'],h:['Ce solide n’a aucune face plate.','Pense à un ballon.']},
 {q:'Quel solide a des faces en forme de triangles ?',a:'la pyramide',c:['la pyramide','le cube','le cylindre','la boule'],h:['Pense aux monuments d’Égypte.','Ses faces se rejoignent en un point en haut.']},
 {q:'Une boîte de céréales a la forme d’un…',a:'pavé',c:['pavé','cube','cylindre','cône'],h:['Ses faces sont des rectangles.','Elle ressemble à une brique.']},
 {q:'Une boîte de conserve a la forme d’un…',a:'cylindre',c:['cylindre','cône','pavé','cube'],h:['Elle a deux faces rondes et plates.','Elle peut rouler si on la couche.']},
 {q:'Un cornet de glace a la forme d’un…',a:'cône',c:['cône','cylindre','cube','pavé'],h:['Il est pointu d’un côté.','Il a une seule face ronde.']}];
function genSol(){if(Math.random()<0.45){const x=P(SOLQ);return{title:'Les solides',html:x.q,speak:x.q,kind:'choice',choices:MIX(x.c),answer:x.a,hints:x.h}}
  const n=P(Object.keys(SOL));return{title:'Les solides',html:'Comment s’appelle ce solide ?'+svg(180,160,SOL[n],220),speak:'Comment s’appelle ce solide ?',kind:'choice',choices:four(n,Object.keys(SOL)),answer:n,
   hints:['Regarde la forme de ses faces : carrés, rectangles, triangles ou ronds ?','Les traits en pointillés montrent les bords cachés derrière.']}}
/* Angles droits et symétrie */
const SYM='AHIMOTUVWXY'.split(''),NSYM='FGJLNPQRSZ'.split('');
function genSymGrid(){const vert=Math.random()<0.65,cols=10,rows=8;const inHalf=(r,c)=>vert?(c>=0&&c<cols/2&&r>=0&&r<rows):(r>=0&&r<rows/2&&c>=0&&c<cols);
  const set=new Set();let r=R(1,rows-2),c=vert?R(1,cols/2-1):R(1,cols-2);if(!vert)r=R(0,rows/2-1);set.add(r+'-'+c);const size=R(5,8);let g=0;
  while(set.size<size&&g++<200){const [dr,dc]=P([[0,1],[0,-1],[1,0],[-1,0]]);const nr=r+dr,nc=c+dc;if(inHalf(nr,nc)){r=nr;c=nc;set.add(r+'-'+c)}}
  const fixed=[...set],mir=fixed.map(k=>{const[a,b]=k.split('-').map(Number);return vert?a+'-'+(cols-1-b):(rows-1-a)+'-'+b});
  return{title:'La symétrie',html:`Complète la figure : colorie son symétrique par rapport à l’axe rouge.`,speak:'Complète la figure : colorie son symétrique par rapport à l’axe rouge.',kind:'widget',w0:{t:'symg',cols,rows,axis:vert?'v':'h',fixed,on:[]},answer:symKey(mir),
   hints:['Chaque case verte a une jumelle de l’autre côté de l’axe rouge, exactement à la même distance de l’axe.','Pour chaque case verte, compte les cases jusqu’à l’axe, puis compte pareil de l’autre côté. Les cases restent sur la même '+(vert?'ligne':'colonne')+'.']}}
function genSym(){if(Math.random()<0.4)return genSymGrid();const v=R(0,2);
  if(v===0){const right=Math.random()<0.5,th=right?90:P([45,60,120,135]),rot=R(0,359)*Math.PI/180,x0=100,y0=100,L=80;const e=a=>[(x0+L*Math.cos(a)).toFixed(0),(y0+L*Math.sin(a)).toFixed(0)];
    const p1=e(rot),p2=e(rot+th*Math.PI/180);
    return{title:'L’angle droit',html:'Cet angle est-il un angle droit ?'+svg(200,200,`<g stroke="#6b4fa0" stroke-width="5" stroke-linecap="round"><line x1="${x0}" y1="${y0}" x2="${p1[0]}" y2="${p1[1]}"/><line x1="${x0}" y1="${y0}" x2="${p2[0]}" y2="${p2[1]}"/></g><circle cx="${x0}" cy="${y0}" r="5" fill="#ff6b9d"/>`,200),
     speak:'Cet angle est-il un angle droit ?',kind:'choice',choices:['Oui','Non'],answer:right?'Oui':'Non',hints:['Un angle droit, c’est comme le coin d’une feuille de papier ou d’un cahier.','Pose le coin d’une feuille sur l’écran, contre le point rose : les deux traits suivent-ils bien les bords ?']}}
  if(v===1){const a=P(SYM),pool=MIX(NSYM).slice(0,3);return{title:'La symétrie',html:'Laquelle de ces lettres a un axe de symétrie vertical ?',speak:'Laquelle de ces lettres a un axe de symétrie vertical ?',kind:'choice',choices:MIX([a,...pool]),answer:a,
    hints:['Un axe de symétrie coupe la figure en deux moitiés pareilles, comme un miroir.','Imagine un trait du haut vers le bas au milieu de chaque lettre : les deux côtés sont-ils pareils ?']}}
  const k=R(2,3);let left=[];for(let i=0;i<k;i++)left.push([R(25,80),0]);const ys=MIX([45,70,95,120,145]).slice(0,k).sort((a,b)=>a-b);left=left.map((p,i)=>[p[0],ys[i]]);
  const top=R(15,30),bot=R(165,180);let right=left.map(([x,y])=>[200-x,y]).reverse();const ok=Math.random()<0.5;
  if(!ok){const i=R(0,right.length-1);right[i]=Math.random()<0.5?[right[i][0]+P([20,28]),right[i][1]]:[right[i][0],right[i][1]+P([-20,20])]}
  const pts=[[100,top],...left,[100,bot],...right.reverse().reverse()];const ptsS=[[100,top],...left,[100,bot],...right].map(p=>p.join(',')).join(' ');
  return{title:'La symétrie',html:'Le trait en pointillés est-il un axe de symétrie de la figure ?'+svg(200,195,`<polygon points="${ptsS}" fill="#d3f9d8" stroke="#2f9e44" stroke-width="3" stroke-linejoin="round"/><line x1="100" y1="2" x2="100" y2="193" stroke="#e03131" stroke-width="3" stroke-dasharray="8 6"/>`,210),
   speak:'Le trait en pointillés est-il un axe de symétrie de la figure ?',kind:'choice',choices:['Oui','Non'],answer:ok?'Oui':'Non',
   hints:['Imagine que tu plies le dessin le long des pointillés.','Les deux moitiés tomberaient-elles exactement l’une sur l’autre ? Compare chaque pointe à gauche avec celle d’en face, à droite.']}}
/* Quadrillage */
const COLS='ABCDEF';
function grid(mark,cell,extra=''){const c=34,ox=30,oy=8;let s='';for(let i=0;i<6;i++)s+=`<text x="${ox+i*c+c/2}" y="${oy+5*c+22}" text-anchor="middle" font-size="18" font-weight="800" fill="#6b4fa0">${COLS[i]}</text>`;
  for(let j=0;j<5;j++)s+=`<text x="${ox-12}" y="${oy+j*c+c/2+6}" text-anchor="middle" font-size="18" font-weight="800" fill="#6b4fa0">${j+1}</text>`;
  for(let i=0;i<6;i++)for(let j=0;j<5;j++)s+=`<rect x="${ox+i*c}" y="${oy+j*c}" width="${c}" height="${c}" fill="#fff" stroke="#b9a6e0" stroke-width="2"/>`;
  if(cell)s+=`<text x="${ox+cell[0]*c+c/2}" y="${oy+cell[1]*c+c/2+8}" text-anchor="middle" font-size="24">${mark}</text>`;return svg(ox+6*c+6,oy+5*c+30,s+extra,260)}
const cellName=([i,j])=>COLS[i]+(j+1);
function genQuad(){const cell=[R(0,5),R(0,4)],ans=cellName(cell);
  if(Math.random()<0.5){const pool=[cellName([cell[0],(cell[1]+1)%5]),cellName([(cell[0]+1)%6,cell[1]]),cellName([cell[1]%6,cell[0]%5]),cellName([(cell[0]+5)%6,cell[1]]),cellName([cell[0],(cell[1]+4)%5])];
    return{title:'Le quadrillage',html:'Dans quelle case est l’étoile ?'+grid('⭐',cell),speak:'Dans quelle case est l’étoile ?',kind:'choice',choices:four(ans,pool),answer:ans,hints:['Descends tout droit depuis l’étoile pour lire la lettre en bas.','Va ensuite tout droit vers la gauche pour lire le chiffre. On écrit la lettre puis le chiffre.']}}
  let [i,j]=cell;const moves=[];const nm=R(2,4);for(let k=0;k<nm;k++){const opt=[];if(i<5)opt.push(['→',1,0]);if(i>0)opt.push(['←',-1,0]);if(j>0)opt.push(['↑',0,-1]);if(j<4)opt.push(['↓',0,1]);const m=P(opt);moves.push(m[0]);i+=m[1];j+=m[2]}
  const end=cellName([i,j]),pool=[cellName([Math.min(5,i+1),j]),cellName([i,Math.max(0,j-1)]),cellName([Math.max(0,i-1),j]),cellName([i,Math.min(4,j+1)]),ans];
  return{title:'Le robot',html:`Le robot 🤖 part de la case <b>${ans}</b> et suit : <b style="font-size:1.2em;letter-spacing:4px">${moves.join(' ')}</b><br>Où arrive-t-il ?`+grid('🤖',cell),speak:`Le robot part de la case ${ans} et suit les flèches. Où arrive-t-il ?`,kind:'choice',choices:four(end,pool),answer:end,
   hints:['Pose ton doigt sur le robot et avance d’une case pour chaque flèche.','→ va à droite, ← à gauche, ↑ en haut, ↓ en bas.']}}
/* Programmer le robot */
const RBD={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},RBO={u:'d',d:'u',l:'r',r:'l'};
function rbWalk(n,start,len){let[c,r]=start;const p=[];for(let k=0;k<len;k++){const o=Object.keys(RBD).filter(m=>{const nc=c+RBD[m][0],nr=r+RBD[m][1];return nc>=0&&nr>=0&&nc<n&&nr<n&&!(p.length&&m===RBO[p[p.length-1]])});const m=P(o);p.push(m);c+=RBD[m][0];r+=RBD[m][1]}return{p,end:[c,r]}}
function rbBFS(n,st,gl,rocks){const key=a=>a.join('-'),prev={[key(st)]:null},q=[st];while(q.length){const cur=q.shift();if(key(cur)===key(gl))break;
  for(const m in RBD){const nx=[cur[0]+RBD[m][0],cur[1]+RBD[m][1]],k=key(nx);if(nx[0]<0||nx[1]<0||nx[0]>=n||nx[1]>=n||rocks.includes(k)||k in prev)continue;prev[k]=[key(cur),m];q.push(nx)}}
  if(!(key(gl) in prev))return null;const path=[];let k=key(gl);while(prev[k]){path.unshift(prev[k][1]);k=prev[k][0]}return path}
function genRobot(){const n=6,cell=()=>[R(0,n-1),R(0,n-1)],v=Math.random();
  if(v<0.5){for(;;){const st=cell(),gl=cell(),d=Math.abs(st[0]-gl[0])+Math.abs(st[1]-gl[1]);if(d<3||d>8)continue;const rocks=[];const nr=R(3,6);
      while(rocks.length<nr){const k=cell().join('-');if(k!==st.join('-')&&k!==gl.join('-')&&!rocks.includes(k))rocks.push(k)}
      const path=rbBFS(n,st,gl,rocks);if(!path||path.length>10)continue;
      return{title:'Programme le robot',html:'Écris le programme pour que le robot 🤖 aille jusqu’à l’étoile ⭐ sans se cogner dans les arbres 🌳.',speak:'Écris le programme pour que le robot aille jusqu’à l’étoile sans se cogner dans les arbres.',
       kind:'widget',w0:{t:'robot',mode:'write',n,start:st,goal:gl,rocks,prog:[]},answer:'ok',
       hints:['Avec ton doigt, cherche d’abord un chemin du robot jusqu’à l’étoile, en évitant les arbres.','Une flèche fait avancer le robot d’une seule case. Compte les cases, puis écris une flèche pour chacune. Si le robot se trompe, corrige ton programme et relance-le !']}}}
  if(v<0.75){let st,w;do{st=cell();w=rbWalk(n,st,R(3,6))}while(w.end.join()===st.join());
    return{title:'Lis le programme',html:'Le robot 🤖 suit ce programme. Où arrive-t-il ?',speak:'Le robot suit ce programme. Touche la case où il arrive.',kind:'widget',w0:{t:'robot',mode:'read',n,start:st,goal:null,rocks:[],prog:w.p,sel:null},answer:w.end.join('-'),
     hints:['Pose ton doigt sur le robot, puis avance d’une case pour chaque flèche, dans l’ordre.','⬆️ en haut, ⬇️ en bas, ⬅️ à gauche, ➡️ à droite. Une flèche = une case.']}}
  for(;;){const st=cell(),w=rbWalk(n,st,R(4,6)),ks=w.p.map((m,i)=>i).filter(i=>!w.p.includes(RBO[w.p[i]]));if(!ks.length)continue;const k=P(ks),bug=w.p.slice();bug[k]=RBO[w.p[k]];
    let[c,r]=st,out=false;for(const m of bug){c+=RBD[m][0];r+=RBD[m][1];if(c<0||r<0||c>=n||r>=n)out=true}if(out)continue;
    return{title:'Trouve l’erreur',html:'Ce programme devait amener le robot 🤖 jusqu’à l’étoile ⭐, mais <b>une flèche est fausse</b>. Laquelle ?',speak:'Ce programme devait amener le robot jusqu’à l’étoile, mais une flèche est fausse. Touche la flèche fausse.',
     kind:'widget',w0:{t:'robot',mode:'bug',n,start:st,goal:w.end,rocks:[],prog:bug,sel:null},answer:String(k),
     hints:['Appuie sur « Regarder le robot » pour voir où il va vraiment.','Regarde où est l’étoile par rapport au robot. Une des flèches part dans le sens contraire de celui qu’il faudrait.']}}}
/* Périmètre */
function genPerim(){const v=R(0,3);
  if(v===0){const L=R(4,12),l=R(2,L-1);return{title:'Le périmètre',html:'Quel est le périmètre de ce rectangle (en cm) ?'+svg(240,140,`<rect x="20" y="25" width="150" height="80" fill="#fff3bf" stroke="#e67700" stroke-width="4"/><text x="95" y="18" text-anchor="middle" font-size="18" font-weight="800">${L} cm</text><text x="180" y="71" font-size="18" font-weight="800">${l} cm</text>`,260),
    speak:`Un rectangle mesure ${L} centimètres de long et ${l} centimètres de large. Quel est son périmètre ?`,kind:'number',answer:2*(L+l),hints:['Le périmètre, c’est la longueur du tour de la figure : on additionne tous les côtés.','Un rectangle a 4 côtés : 2 longueurs pareilles et 2 largeurs pareilles.']}}
  if(v===1){const c=R(2,12);return{title:'Le périmètre',html:`Un carré a des côtés de <b>${c} cm</b>. Quel est son périmètre (en cm) ?`,speak:`Un carré a des côtés de ${c} centimètres. Quel est son périmètre ?`,kind:'number',answer:4*c,hints:['Le périmètre, c’est le tour de la figure.','Un carré a 4 côtés de même longueur.']}}
  const a=R(3,9),b=R(3,9),c=R(Math.abs(a-b)+1,a+b-1);if(v===2)return{title:'Le périmètre',html:'Quel est le périmètre de ce triangle (en cm) ?'+svg(240,170,`<polygon points="30,140 210,140 90,30" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="4" stroke-linejoin="round"/><text x="120" y="164" text-anchor="middle" font-size="18" font-weight="800">${a} cm</text><text x="54" y="80" text-anchor="end" font-size="18" font-weight="800">${b} cm</text><text x="158" y="80" font-size="18" font-weight="800">${c} cm</text>`,260),
    speak:`Un triangle a des côtés de ${a}, ${b} et ${c} centimètres. Quel est son périmètre ?`,kind:'number',answer:a+b+c,hints:['Le périmètre, c’est le tour de la figure.','Additionne les longueurs des 3 côtés.']};
  const s=[R(2,8),R(2,8),R(2,8),R(2,8)];return{title:'Le périmètre',html:`Une figure a 4 côtés qui mesurent <b>${s.join(' cm, ')} cm</b>. Quel est son périmètre (en cm) ?`,speak:`Une figure a 4 côtés qui mesurent ${s.join(', ')} centimètres. Quel est son périmètre ?`,kind:'number',answer:s.reduce((x,y)=>x+y),hints:['Le périmètre, c’est le tour de la figure.','Additionne les 4 longueurs.']}}
/* Contenances et masses */
const EST=[{q:'Combien contient environ une grande bouteille d’eau ?',a:'1 L',c:['1 L','10 L','1 cL','100 L']},{q:'Combien contient environ un verre ?',a:'20 cL',c:['20 cL','20 L','2 L','200 L']},
 {q:'Combien contient environ une baignoire ?',a:'150 L',c:['150 L','15 cL','1 L','15 dL']},{q:'Combien pèse environ un chat ?',a:'4 kg',c:['4 kg','4 g','40 kg','400 kg']},
 {q:'Combien pèse environ une pomme ?',a:'150 g',c:['150 g','150 kg','15 kg','1 g']},{q:'Combien pèse environ un enfant de 8 ans ?',a:'25 kg',c:['25 kg','25 g','250 kg','2 kg']},
 {q:'Combien contient environ un seau ?',a:'10 L',c:['10 L','10 cL','1 cL','1000 L']},{q:'Combien pèse environ une plume ?',a:'1 g',c:['1 g','1 kg','10 kg','100 g']}];
function genCont(){if(Math.random()<0.3)return genBal();const v=R(0,5);
  if(v===0){const k=R(1,9);return{title:'Les contenances',html:`${k} L = ? dL`,speak:`${k} litres, ça fait combien de décilitres ?`,kind:'number',answer:k*10,hints:['1 litre = 10 décilitres.',`Il y a ${k} fois 10 décilitres.`]}}
  if(v===1){const k=R(1,9);return{title:'Les contenances',html:`${k} L = ? cL`,speak:`${k} litres, ça fait combien de centilitres ?`,kind:'number',answer:k*100,hints:['1 litre = 100 centilitres.',`Il y a ${k} fois 100 centilitres.`]}}
  if(v===2){const k=R(1,9);return{title:'Les contenances',html:`${k} dL = ? cL`,speak:`${k} décilitres, ça fait combien de centilitres ?`,kind:'number',answer:k*10,hints:['1 décilitre = 10 centilitres.',`Il y a ${k} fois 10 centilitres.`]}}
  if(v===3){const k=R(1,4),g=k*1000+P([-500,-200,200,500,0]);const a=`${k} kg`,b=`${fmtN(g)} g`;const ans=g===k*1000?'C’est pareil':g>k*1000?b:a;
    return{title:'Les masses',html:`Qu’est-ce qui est le plus lourd : <b>${a}</b> ou <b>${b}</b> ?`,speak:`Qu’est-ce qui est le plus lourd : ${k} kilos ou ${g} grammes ?`,kind:'choice',choices:[a,b,'C’est pareil'],answer:ans,hints:['1 kg = 1 000 g.',`Transforme ${a} en grammes, puis compare.`]}}
  const x=P(EST);return{title:x.q.includes('pèse')?'Les masses':'Les contenances',html:x.q,speak:x.q,kind:'choice',choices:MIX(x.c),answer:x.a,hints:['Imagine l’objet dans tes mains.','1 L, c’est une grande bouteille d’eau. 1 kg, c’est un paquet de sucre.']}}
/* Tableaux et graphiques */
const CATS=[['🍎','pomme','la pomme'],['🍌','banane','la banane'],['🍓','fraise','la fraise'],['🍊','orange','l’orange'],['🍇','raisin','le raisin']];
function genData(){const cats=MIX(CATS).slice(0,4);let vals=MIX([2,3,4,5,6,7,8,9]).slice(0,4);const mx=10,bw=44,gap=18,ox=36,oy=10,H=200;
  const useTable=Math.random()<0.3;let fig;
  if(useTable)fig=`<table class="dtab"><tr><th>Fruit préféré</th>${cats.map(c=>`<th>${c[0]}<br>${c[1]}</th>`).join('')}</tr><tr><td>Élèves</td>${vals.map(v=>`<td>${v}</td>`).join('')}</tr></table>`;
  else{let s='';for(let k=0;k<=mx;k+=2){const y=oy+H-k*H/mx;s+=`<line x1="${ox}" y1="${y}" x2="${ox+4*(bw+gap)}" y2="${y}" stroke="#e0d6f5" stroke-width="2"/><text x="${ox-8}" y="${y+6}" text-anchor="end" font-size="16" font-weight="700" fill="#6b4fa0">${k}</text>`}
    cats.forEach((c,i)=>{const h=vals[i]*H/mx,x=ox+gap/2+i*(bw+gap);s+=`<rect x="${x}" y="${oy+H-h}" width="${bw}" height="${h}" rx="4" fill="${['#ff8fc8','#74c0fc','#8ce99a','#ffd43b'][i]}"/><text x="${x+bw/2}" y="${oy+H+28}" text-anchor="middle" font-size="24">${c[0]}</text><text x="${x+bw/2}" y="${oy+H+48}" text-anchor="middle" font-size="13" font-weight="700" fill="#6b4fa0">${c[1]}</text>`});
    fig=svg(ox+4*(bw+gap)+8,oy+H+56,s,300)}
  const v=R(0,2),i=R(0,3),j=(i+R(1,3))%4,lead=useTable?'Voici les fruits préférés des élèves de la classe.':'Ce graphique montre les fruits préférés des élèves de la classe.';
  if(v===0)return{title:'Lire un '+(useTable?'tableau':'graphique'),html:`${lead}${fig}Combien d’élèves préfèrent ${cats[i][2]} ${cats[i][0]} ?`,speak:`Combien d’élèves préfèrent ${cats[i][2]} ?`,kind:'number',answer:vals[i],
    hints:useTable?['Cherche la colonne du fruit, puis lis le nombre en dessous.','Le nombre est dans la ligne « Élèves ».']:['Trouve la barre du fruit, puis regarde jusqu’où elle monte.','Suis le haut de la barre avec ton doigt vers la gauche pour lire le nombre.']};
  if(v===1){const best=cats[vals.indexOf(Math.max(...vals))][1];return{title:'Lire un '+(useTable?'tableau':'graphique'),html:`${lead}${fig}Quel fruit est le plus choisi ?`,speak:'Quel fruit est le plus choisi ?',kind:'choice',choices:cats.map(c=>c[1]),answer:best,
    hints:useTable?['Compare les nombres de la ligne « Élèves ».','Cherche le plus grand nombre.']:['Cherche la barre la plus haute.','Plus la barre est haute, plus il y a d’élèves.']}}
  return{title:'Lire un '+(useTable?'tableau':'graphique'),html:`${lead}${fig}Combien d’élèves de plus préfèrent ${cats[vals[i]>=vals[j]?i:j][2]} plutôt que ${cats[vals[i]>=vals[j]?j:i][2]} ?`,speak:'Combien d’élèves de plus ?',kind:'number',answer:Math.abs(vals[i]-vals[j]),
    hints:['Lis d’abord les deux nombres.','Fais la soustraction : le plus grand moins le plus petit.']}}

/* ================= ENCADRER ET ARRONDIR ================= */
const UNAME={10:'dizaine',100:'centaine',1000:'millier'};
function encLine(n,lo,u){const X=v=>30+(v-lo)/u*460;let s=`<line x1="20" y1="70" x2="500" y2="70" stroke="#6b4fa0" stroke-width="4"/>`;
  for(let i=0;i<=10;i++){const x=X(lo+i*u/10),big=i%5===0;s+=`<line x1="${x}" y1="${big?56:62}" x2="${x}" y2="${big?84:78}" stroke="#6b4fa0" stroke-width="${big?3:2}"/>`}
  s+=`<text x="${X(lo)}" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="#3b2f5c">${fmtN(lo)}</text><text x="${X(lo+u)}" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="#3b2f5c">${fmtN(lo+u)}</text><text x="${X(lo+u/2)}" y="104" text-anchor="middle" font-size="13" fill="#868e96">${fmtN(lo+u/2)}</text>`;
  const x=X(n);s+=`<polygon points="${x-9},26 ${x+9},26 ${x},48" fill="#1c7ed6"/><text x="${x}" y="20" text-anchor="middle" font-size="18" font-weight="bold" fill="#1c7ed6">${fmtN(n)}</text>`;
  return svg(520,118,s)}
function genEnc(){const v=R(0,9),u=P([10,100,100,1000]);let n;do n=R(1001,9989);while(n%u===0||n%u===u/2||(u===10&&n%100<10));const lo=Math.floor(n/u)*u,hi=lo+u,ar=n-lo<u/2?lo:hi;
  const H=['Cherche les deux '+UNAME[u]+'s qui entourent '+fmtN(n)+'. Regarde la droite graduée !',`Le milieu entre ${fmtN(lo)} et ${fmtN(hi)} est ${fmtN(lo+u/2)}. Est-ce que ${fmtN(n)} est avant ou après le milieu ?`];
  if(v<4)return{title:'Arrondir un nombre',html:`Arrondis <b>${fmtN(n)}</b> à la <b>${UNAME[u]}</b> la plus proche.${v<2?encLine(n,lo,u):''}`,speak:`Arrondis ${n} à la ${UNAME[u]} la plus proche.`,kind:'number',answer:ar,hints:H};
  if(v<6)return{title:'Plus près de…',html:`Le nombre <b>${fmtN(n)}</b> est-il plus près de ${fmtN(lo)} ou de ${fmtN(hi)} ?${encLine(n,lo,u)}`,speak:`Le nombre ${n} est-il plus près de ${lo} ou de ${hi} ?`,kind:'choice',choices:[fmtN(lo),fmtN(hi)],answer:fmtN(ar),hints:H};
  if(v<8){const c=MIX([`${fmtN(lo)} et ${fmtN(hi)}`,`${fmtN(lo-u)} et ${fmtN(lo)}`,`${fmtN(hi)} et ${fmtN(hi+u)}`,u<1000?`${fmtN(lo)} et ${fmtN(lo+10*u)}`:`${fmtN(lo-u)} et ${fmtN(hi+u)}`]);
    return{title:'Encadrer un nombre',html:`Entre quels ${UNAME[u]}s qui se suivent se trouve <b>${fmtN(n)}</b> ?`,speak:`Entre quels ${UNAME[u]}s qui se suivent se trouve ${n} ?`,kind:'choice',choices:c,answer:`${fmtN(lo)} et ${fmtN(hi)}`,
     hints:[`Une ${UNAME[u]} plus petite que ${fmtN(n)}, et la ${UNAME[u]} juste après.`,`Remplace les chiffres de droite par des 0 : ${fmtN(lo)}… puis ajoute 1 ${UNAME[u]}.`]}}
  const a=R(1,8)*100+P([-2,-1,1,2,3]),b=R(1,8)*100+P([-3,-1,1,2]),e=Math.round(a/100)*100+Math.round(b/100)*100;
  return{title:'Calcul approché',html:`Environ combien font <b>${a} + ${b}</b> ?`,speak:`Environ combien font ${a} plus ${b} ?`,kind:'choice',choices:MIX(uniq([e,e-100,e+100,e*10]).map(fmtN)),answer:fmtN(e),
   hints:['Arrondis chaque nombre à la centaine la plus proche.',`${a} est presque ${Math.round(a/100)*100}, et ${b} est presque ${Math.round(b/100)*100}.`]}}

/* ================= COMPARER DES AIRES ================= */
function polyo(s,N){const set=new Set(['2-2']);while(set.size<s){const k=P([...set]).split('-').map(Number),d=P([[1,0],[-1,0],[0,1],[0,-1]]),c=k[0]+d[0],r=k[1]+d[1];if(c>=0&&r>=0&&c<N&&r<N)set.add(c+'-'+r)}
  const cells=[...set].map(x=>x.split('-').map(Number)),mc=Math.min(...cells.map(x=>x[0])),mr=Math.min(...cells.map(x=>x[1]));return cells.map(([c,r])=>[c-mc,r-mr])}
const shapeKey=cs=>cs.map(x=>x.join('-')).sort().join('|');
function figPanel(cells,ox,cs,fill,N){const w=Math.max(...cells.map(x=>x[0]))+1,h=Math.max(...cells.map(x=>x[1]))+1,dx=ox+Math.floor((N-w)/2)*cs,dy=10+Math.floor((N-h)/2)*cs;
  return cells.map(([c,r])=>`<rect x="${dx+c*cs}" y="${dy+r*cs}" width="${cs}" height="${cs}" fill="${fill}" stroke="#5f3dc4" stroke-width="2"/>`).join('')}
function gridBg(ox,cs,N){let s='';for(let i=0;i<=N;i++)s+=`<line x1="${ox+i*cs}" y1="10" x2="${ox+i*cs}" y2="${10+N*cs}" stroke="#dee2e6" stroke-width="1.5"/><line x1="${ox}" y1="${10+i*cs}" x2="${ox+N*cs}" y2="${10+i*cs}" stroke="#dee2e6" stroke-width="1.5"/>`;return s}
function genAire(){const v=R(0,9),N=6,cs=26,PW=N*cs,gap=24;
  if(v<3){const s=R(5,13),cells=polyo(s,N),c2=34;return{title:'Mesurer une aire',html:`Combien de carreaux mesure l’<b>aire</b> de cette figure ?${svg(N*c2+20,N*c2+20,gridBg(10,c2,N)+figPanel(cells,10,c2,'#ffc9de',N))}`,speak:'Combien de carreaux mesure l’aire de cette figure ?',kind:'number',answer:s,
    hints:['L’aire, c’est la surface à l’intérieur de la figure : compte les carreaux coloriés.','Compte ligne par ligne, et barre-les dans ta tête pour ne pas en oublier.']}}
  if(v<7){const big=Math.random()<0.5;let sz;do sz=[R(4,12),R(4,12),R(4,12)];while(new Set(sz).size<3||Math.max(...sz)-Math.min(...sz)<2);
    const figs=sz.map(s=>polyo(s,N)),ans=sz.indexOf(big?Math.max(...sz):Math.min(...sz));let bg='';const items=figs.map((f,i)=>{const ox=10+i*(PW+gap);bg+=gridBg(ox,cs,N)+`<text x="${ox+PW/2}" y="${N*cs+36}" text-anchor="middle" font-size="20" font-weight="bold" fill="#3b2f5c" pointer-events="none">${'ABC'[i]}</text>`;
      return{k:'ABC'[i],f:'#a5d8ff',s:`<rect x="${ox}" y="10" width="${PW}" height="${PW}" fill="transparent"/>`+figPanel(f,ox,cs,'{F}',N)}});
    return{title:'Comparer des aires',html:`Touche la figure qui a la <b>${big?'plus grande':'plus petite'} aire</b>.`,speak:`Touche la figure qui a la ${big?'plus grande':'plus petite'} aire.`,kind:'widget',w0:{t:'pick',sel:null,w:3*PW+2*gap+20,h:N*cs+46,bg,fg:'',items,msg:'Touche une figure, puis valide ✓'},answer:'ABC'[ans],
     hints:['L’aire, c’est la place que prend la figure : compte les carreaux de chaque figure.','Attention : une figure longue n’a pas forcément une plus grande aire !']}}
  if(v<9){const s=R(5,10),ref=polyo(s,N);let same;do same=polyo(s,N);while(shapeKey(same)===shapeKey(ref));const o=[same,polyo(s+P([-2,-1,1,2]),N),polyo(s+P([-3,3,2]),N)].map((f,i)=>({f,ok:i===0}));const ord=MIX(o);
    let bg=gridBg(10,cs,N)+figPanel(ref,10,cs,'#ff8fc8',N)+`<line x1="${PW+22}" y1="10" x2="${PW+22}" y2="${PW+10}" stroke="#adb5bd" stroke-width="3" stroke-dasharray="6 5"/>`;const W=4*PW+3*gap+20;
    const items=ord.map((x,i)=>{const ox=10+(i+1)*(PW+gap);bg+=gridBg(ox,cs,N)+`<text x="${ox+PW/2}" y="${N*cs+36}" text-anchor="middle" font-size="20" font-weight="bold" fill="#3b2f5c" pointer-events="none">${'ABC'[i]}</text>`;return{k:'ABC'[i],f:'#a5d8ff',s:`<rect x="${ox}" y="10" width="${PW}" height="${PW}" fill="transparent"/>`+figPanel(x.f,ox,cs,'{F}',N)}});
    return{title:'Même aire',html:'Touche la figure qui a <b>la même aire</b> que la figure rose.',speak:'Touche la figure qui a la même aire que la figure rose.',kind:'widget',w0:{t:'pick',sel:null,w:W,h:N*cs+46,bg,fg:'',items,msg:'Touche une figure bleue, puis valide ✓'},answer:'ABC'[ord.findIndex(x=>x.ok)],
     hints:['Compte les carreaux de la figure rose.','Cherche la figure bleue qui a le même nombre de carreaux, même si sa forme est différente.']}}
  return P([{title:'L’aire',html:'Qu’est-ce que l’aire d’une figure ?',speak:'Qu’est-ce que l’aire d’une figure ?',kind:'choice',choices:MIX(['la surface à l’intérieur de la figure','la longueur du tour de la figure','le nombre de côtés','la hauteur de la figure']),answer:'la surface à l’intérieur de la figure',hints:['Le tour de la figure, c’est le périmètre.','L’aire, c’est toute la place qu’elle occupe, comme de la peinture à l’intérieur.']},
   {title:'L’aire',html:'Deux figures de formes différentes peuvent-elles avoir la même aire ?',speak:'Deux figures de formes différentes peuvent-elles avoir la même aire ?',kind:'choice',choices:['oui','non'],answer:'oui',hints:['Avec 4 carreaux, on peut faire une ligne ou un carré.','La forme change, mais le nombre de carreaux reste le même.']}])}

/* ================= CALCULER UNE DURÉE ================= */
const fmtD=d=>d<60?`${d} min`:`${Math.floor(d/60)} h${d%60?' '+String(d%60).padStart(2,'0')+' min':''}`;
const hm=t=>fmtH(Math.floor(t/60),t%60);
const ACTS=[['Le film commence','dure'],['Le match de foot commence','dure'],['La séance de piscine commence','dure'],['Le trajet en train part','dure'],['La visite du musée commence','dure']];
function genDuree(){const v=R(0,9),H=['Avance d’abord jusqu’à l’heure pile, puis compte les minutes qui restent.','1 heure = 60 minutes. Tu peux t’aider d’une horloge.'];
  if(v<3){const st=R(8,17)*60+P([0,10,15,20,30,40,45,50]),d=P([15,20,30,40,45,50,60,75,90,105,120,135]),en=st+d,[a]=P(ACTS);
    return{title:'Calculer une durée',html:`${a} à <b>${hm(st)}</b> et dure <b>${fmtD(d)}</b>.<br>À quelle heure se termine-t-il ?`,speak:`${a} à ${hm(st)} et dure ${fmtD(d)}. À quelle heure se termine-t-il ?`,kind:'choice',choices:MIX(uniq([hm(en),hm(en+15),hm(en-10),d>=60&&d%60?hm(st+60*Math.floor(d/60)):hm(en+60)])),answer:hm(en),hints:H}}
  if(v<6){const am=v<5,st=(am?R(8,10):R(13,17))*60+P([0,15,30,45]),d=P([15,30,45,60,75,90,120]),en=st+d;
    const clk=am?`<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><div class="center"><b>Début</b>${clockSVG(Math.floor(st/60),st%60)}</div><div class="center"><b>Fin</b>${clockSVG(Math.floor(en/60),en%60)}</div></div>`:'';
    return{title:'Combien de temps ?',html:am?`Combien de temps s’est-il passé entre ces deux horloges (le matin) ?${clk}`:`La sortie au parc commence à <b>${hm(st)}</b> et se termine à <b>${hm(en)}</b>. Combien de temps dure-t-elle ?`,speak:am?'Combien de temps s’est-il passé entre ces deux horloges ?':`La sortie au parc commence à ${hm(st)} et se termine à ${hm(en)}. Combien de temps dure-t-elle ?`,
     kind:'choice',choices:MIX(uniq([d,d+15,Math.abs(d-15)||45,d+60]).map(fmtD)).slice(0,4),answer:fmtD(d),hints:H}}
  if(v<8){const h=R(8,17),m1=P([35,40,45,50,55]),m2=P([5,10,15,20,25]),d=60-m1+m2;return{title:'Compter les minutes',html:`De <b>${hm(h*60+m1)}</b> à <b>${hm((h+1)*60+m2)}</b>, combien de <b>minutes</b> se sont écoulées ?`,speak:`De ${hm(h*60+m1)} à ${hm((h+1)*60+m2)}, combien de minutes se sont écoulées ?`,kind:'number',answer:d,
    hints:[`De ${hm(h*60+m1)} à ${h+1} h pile, il y a ${60-m1} minutes.`,`Ajoute ensuite les ${m2} minutes après ${h+1} h.`]}}
  const[q,a]=P([['Combien de minutes y a-t-il dans 1 h 30 min ?',90],['Combien de minutes y a-t-il dans 2 heures ?',120],['Combien de minutes y a-t-il dans 1 h 15 min ?',75],['Combien de secondes y a-t-il dans 1 minute ?',60],
   ['Combien de minutes dure une demi-heure ?',30],['Combien de minutes dure un quart d’heure ?',15],['Combien de minutes durent trois quarts d’heure ?',45],['Combien de minutes y a-t-il dans 1 h 45 min ?',105]]);
  return{title:'Les unités de temps',html:q,speak:q,kind:'number',answer:a,hints:['1 heure = 60 minutes. 1 minute = 60 secondes.','Une demi-heure, c’est la moitié de 60 minutes ; un quart d’heure, c’est le quart.']}}

/* ================= Liste des thèmes (tous verrouillés au départ) ================= */
/* ================= Défi lecture 1 minute (CE2, avec un adulte) — objectif du programme : 90 mots par minute ================= */
const TEXTES_CE2=[
 ['Le secret du vieux phare','Au bout de la jetée se dressait un vieux phare que plus personne n’utilisait. Chaque soir pourtant, Lison apercevait une petite lumière qui clignotait tout en haut. Un mercredi, elle décida de découvrir ce mystère. Elle grimpa les cent marches en spirale, le cœur battant. Arrivée au sommet, elle poussa doucement la porte rouillée. Assis près de la fenêtre, un vieux monsieur réparait une lampe. « Bonjour, dit-il en souriant. Je suis l’ancien gardien. Je viens ici pour regarder les bateaux rentrer au port. » Il lui montra une grande longue-vue en cuivre. Lison colla son œil contre le verre et découvrit des mouettes, des voiliers et même un phoque qui se reposait sur un rocher. Depuis ce jour, tous les mercredis, Lison monte au phare. Le gardien lui raconte des histoires de tempêtes, de naufrages et de trésors perdus au fond de la mer.'],
 ['Les abeilles','Les abeilles vivent en groupe dans une ruche. Dans une seule ruche, il peut y avoir plus de quarante mille abeilles ! Chacune a un travail bien précis. La reine est la plus grande : elle pond des centaines d’œufs chaque jour. Les ouvrières, elles, s’occupent de tout le reste. Certaines nettoient la ruche, d’autres nourrissent les larves ou gardent l’entrée. Les plus âgées partent butiner les fleurs. Elles récoltent le nectar, un liquide sucré, et le pollen, une fine poudre jaune. En volant de fleur en fleur, elles transportent le pollen et aident les plantes à faire des fruits. De retour à la ruche, les abeilles transforment le nectar en miel. Elles le rangent dans de petites cases de cire en forme d’hexagone. Ce miel les nourrit pendant l’hiver, quand il n’y a plus de fleurs. Sans les abeilles, nous aurions beaucoup moins de fruits et de légumes.'],
 ['La tempête de neige','Ce matin-là, Malo se réveilla dans un silence étrange. Il courut à la fenêtre : tout était blanc ! La neige avait recouvert les toits, les voitures et le jardin. Les flocons tombaient encore, gros comme des plumes. « Pas d’école aujourd’hui, annonça maman, les routes sont bloquées. » Malo enfila vite son anorak, ses gants et ses bottes. Avec sa petite sœur, il construisit un bonhomme de neige immense. Ils lui mirent une carotte pour le nez, deux cailloux pour les yeux et la vieille écharpe de papi. Ensuite, ils firent une bataille de boules de neige avec les voisins. Leurs joues étaient toutes rouges et leurs doigts gelés. Quand ils rentrèrent enfin, papa leur avait préparé un bon chocolat chaud. Assis près du feu, Malo regarda la neige tomber dehors. Il espérait de tout son cœur que la tempête durerait encore une journée.'],
 ['Le hérisson','Le hérisson est un petit animal sauvage que l’on rencontre souvent dans les jardins. Son dos est couvert de milliers de piquants. Quand il a peur, il se roule en boule et ses piquants le protègent comme une armure. Le hérisson vit surtout la nuit. Le jour, il dort caché sous un tas de feuilles ou de branches. La nuit venue, il part chercher sa nourriture. Il mange des vers de terre, des limaces, des escargots et des insectes. C’est donc un ami précieux pour les jardiniers ! En automne, le hérisson mange beaucoup pour faire des réserves de graisse. Puis, quand il fait froid, il hiberne : il dort pendant tout l’hiver dans un nid bien abrité. Au printemps, il se réveille très maigre et affamé. Attention : il ne faut jamais lui donner de lait, car cela le rend malade. Une coupelle d’eau fraîche lui fera bien plus plaisir.'],
 ['Le marché du samedi','Tous les samedis, Nour accompagne son grand-père au marché de la place. Ils partent tôt, avec un grand panier en osier. Les marchands installent leurs étals sous des toiles de toutes les couleurs. Ça sent bon les fraises, le pain chaud et les fleurs. Le fromager leur fait goûter un petit morceau de comté. La marchande de légumes crie : « Mes tomates, mes belles tomates ! » Grand-père choisit des poireaux, des carottes et une salade bien verte. Nour, elle, s’occupe de compter les pièces pour payer. Elle est très fière quand le marchand lui rend la monnaie juste. Avant de rentrer, ils s’arrêtent toujours devant le stand du boulanger. Grand-père achète une baguette et Nour a le droit de choisir une brioche. Sur le chemin du retour, ils parlent de la recette qu’ils vont cuisiner ensemble. Aujourd’hui, ce sera une soupe de légumes et une tarte aux pommes.'],
 ['Le voyage de la goutte d’eau','Je suis une petite goutte d’eau et je voyage sans jamais m’arrêter. Au début, je flottais tranquillement dans la mer. Un jour, le soleil m’a chauffée si fort que je suis devenue de la vapeur, invisible et légère. Je suis montée très haut dans le ciel. Là-haut, il faisait froid. Avec des milliards d’autres gouttes, nous avons formé un gros nuage gris. Le vent nous a poussés au-dessus des montagnes. Nous étions de plus en plus lourdes, alors nous sommes retombées sous forme de pluie. Moi, je suis tombée sur le sommet d’une montagne. J’ai glissé le long des rochers et j’ai rejoint un ruisseau. Le ruisseau est devenu une rivière, puis un grand fleuve. Après un long voyage à travers les champs et les villes, je suis revenue dans la mer. Et bientôt, le soleil me chauffera de nouveau. Ce voyage sans fin s’appelle le cycle de l’eau.']
];
let lastTxt=-1;
function genFluenceCE2(){let i;do{i=R(0,TEXTES_CE2.length-1)}while(i===lastTxt&&TEXTES_CE2.length>1);lastTxt=i;const[t,x]=TEXTES_CE2[i];
  return{title:'Défi lecture 1 minute',html:`<b>${t}</b><br>Lis ce texte à voix haute pendant 1 minute, en respectant les points et les virgules. 👤 L’adulte démarre le chrono.`,kind:'fluence',words:x.split(' '),answer:'ok',mute:1,hints:[]}}

window.CE2={
 francais:[
  {id:'flu',label:'👤 Défi lecture 1 minute',ic:'⏱️',gen:genFluenceCE2,n:1,fixN:1,adult:1,d:'AVEC UN ADULTE : mots lus en 1 minute (objectif fin de CE2 : 90)'},
  {id:'futur',label:'Le futur',ic:'🔮',gen:genTense('fu'),ecrit:0.4,strict:true,lock:1,d:'Conjugaison au futur'},
  {id:'imparf',label:'L’imparfait',ic:'🕰️',gen:genTense('im'),ecrit:0.4,strict:true,lock:1,d:'Conjugaison à l’imparfait'},
  {id:'pcomp',label:'Le passé composé',ic:'⏪',gen:genTense('pc'),ecrit:0.3,strict:true,lock:1,d:'Conjugaison au passé composé (avec avoir et être)'},
  {id:'temps',label:'Présent, passé ou futur ?',ic:'⏳',gen:genWhichTense,lock:1,d:'Reconnaître le temps d’un verbe'},
  {id:'accord',label:'Les accords',ic:'🔗',bank:ACC,build:buildAcc,lock:1,d:'Accord sujet-verbe et accord dans le groupe du nom'},
  {id:'pronom',label:'Les pronoms',ic:'👤',bank:PRO,build:buildPro,lock:1,d:'Remplacer un groupe du nom par il, elle, ils, elles, nous, vous'},
  {id:'voc',label:'Familles de mots, préfixes, suffixes',ic:'🌳',bank:VOC,build:buildVoc,lock:1,d:'Vocabulaire : familles, préfixes, suffixes, radical'},
  {id:'phrases',label:'Types et formes de phrases',ic:'❓',gen:genPhrase,lock:1,d:'Déclarative, interrogative, impérative ; affirmative, négative, exclamative'},
  {id:'sujverb',label:'Le sujet et le verbe',ic:'🎯',gen:genSujVerb,lock:1,d:'Toucher le sujet ou le verbe dans une phrase'},
  {id:'dico',label:'Le dictionnaire',ic:'📕',gen:genDico,lock:1,d:'Mots-repères, forme de base, lire un article, choisir le bon sens'},
  {id:'sz',label:'Les sons [s] et [z]',ic:'🐍',gen:genSZ,lock:1,d:'s, ss, c, ç, z : poison ou poisson ?'},
  {id:'sons',label:'g/ge/gu, c/ç, m devant m b p',ic:'🔊',bank:SONS,build:buildSon,lock:1,d:'Orthographe des sons'},
  {id:'invar',label:'Les mots invariables',ic:'📌',bank:INV,build:buildInv,lock:1,d:'Orthographe des mots invariables (toujours, beaucoup…)'},
  {id:'lecture',label:'Compréhension de lecture',ic:'📖',bank:TXT.map(x=>Object.assign({q:x.t},x)),build:buildTxt,n:2,lock:1,d:'Lire un petit texte et répondre aux questions'}],
 maths:[
  {id:'mpos',label:'Multiplication posée',ic:'✖️',gen:genMulPos,n:6,lock:1,d:'Multiplier par un nombre à un chiffre'},
  {id:'div',label:'Partages et divisions',ic:'➗',gen:genDiv,lock:1,d:'Partager, grouper, quotient et reste'},
  {id:'frac',label:'Les fractions',ic:'🍕',gen:genFrac,lock:1,d:'Lire, reconnaître et comparer des fractions'},
  {id:'figures',label:'Les figures',ic:'🔷',gen:genFig,lock:1,d:'Carré, rectangle, triangle, cercle, losange, hexagone'},
  {id:'solides',label:'Les solides',ic:'🧊',gen:genSol,lock:1,d:'Cube, pavé, pyramide, cylindre, cône, boule'},
  {id:'sym',label:'Angle droit et symétrie',ic:'🦋',gen:genSym,lock:1,d:'Reconnaître un angle droit et un axe de symétrie'},
  {id:'quad',label:'Quadrillage et déplacements',ic:'🗺️',gen:genQuad,lock:1,d:'Repérer une case, suivre un chemin'},
  {id:'robot',label:'Programmer le robot',ic:'🤖',gen:genRobot,lock:1,d:'Coder et décoder un déplacement avec des flèches'},
  {id:'perim',label:'Le périmètre',ic:'📐',gen:genPerim,lock:1,d:'Calculer le tour d’une figure'},
  {id:'aire',label:'Comparer des aires',ic:'🟪',gen:genAire,lock:1,d:'Mesurer et comparer des aires en comptant les carreaux'},
  {id:'arrondi',label:'Encadrer et arrondir',ic:'🎯',gen:genEnc,lock:1,d:'Encadrer entre deux dizaines, centaines, milliers ; arrondir ; calcul approché'},
  {id:'duree',label:'Calculer une durée',ic:'⏱️',gen:genDuree,lock:1,d:'Heure de fin, temps écoulé, heures et minutes'},
  {id:'cont',label:'Contenances et masses',ic:'🧴',gen:genCont,lock:1,d:'Litres, décilitres, centilitres, kilos et grammes'},
  {id:'data',label:'Tableaux et graphiques',ic:'📊',gen:genData,lock:1,d:'Lire un tableau ou un graphique en barres'}]};
})();
