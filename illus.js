// Schémas colorés des leçons (affichés sous « Ma fiche de révision »)
(function(){
const C={b:'#1c7ed6',r:'#e03131',g:'#2f9e44',o:'#f76707',p:'#ae3ec9',y:'#f2b705',k:'#4a3a75',gr:'#868e96'};
const card=(col,t,b)=>`<div class="ilc" style="border-color:${col}"><div class="ilt" style="background:${col}">${t}</div><div class="ilb">${b}</div></div>`;
const row=(...x)=>`<div class="ilrow">${x.join('')}</div>`;
const tag=(col,t,sub)=>`<span class="iltag" style="background:${col}22;border-color:${col};color:${col}">${t}${sub?`<small>${sub}</small>`:''}</span>`;
const arrow='<span class="ilar">➜</span>';
const svg=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;display:block;margin:6px auto">${s}</svg>`;
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||18}" font-weight="${o.w||800}" fill="${o.c||C.k}">${t}</text>`;
const pie=(cx,cy,r,d,n,col)=>{let s='';for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2;
  s+=`<path d="M${cx} ${cy} L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)} Z" fill="${i<n?col:'#fff'}" stroke="${C.k}" stroke-width="2"/>`}return s};
const bar=(x,y,w,h,d,n,col)=>{let s='';for(let i=0;i<d;i++)s+=`<rect x="${x+i*w/d}" y="${y}" width="${w/d}" height="${h}" fill="${i<n?col:'#fff'}" stroke="${C.k}" stroke-width="2"/>`;return s};
const pvt=(heads,cols,digits)=>`<table class="ilpv"><tr>${heads.map((h,i)=>`<th style="background:${cols[i]}">${h}</th>`).join('')}</tr><tr>${digits.map((d,i)=>`<td style="color:${cols[i]}">${d}</td>`).join('')}</tr></table>`;
const rose=(cx,cy,r,eight)=>{let s=`<circle cx="${cx}" cy="${cy}" r="${r*0.18}" fill="${C.y}"/>`;
  const pts=[['N',0,-1,C.r],['E',1,0,C.k],['S',0,1,C.k],['O',-1,0,C.k]];
  for(const[l,dx,dy,c]of pts){s+=`<polygon points="${cx+dx*r},${cy+dy*r} ${cx+dy*r*0.16},${cy-dx*r*0.16} ${cx-dy*r*0.16},${cy+dx*r*0.16}" fill="${c}"/>`+T(cx+dx*(r+20),cy+dy*(r+20)+7,l,{s:22,c})}
  if(eight)for(const[l,dx,dy]of[['NE',1,-1],['SE',1,1],['SO',-1,1],['NO',-1,-1]]){const k=0.62;s+=`<line x1="${cx}" y1="${cy}" x2="${cx+dx*r*k}" y2="${cy+dy*r*k}" stroke="${C.gr}" stroke-width="3"/>`+T(cx+dx*(r*k+18),cy+dy*(r*k+18)+6,l,{s:15,c:C.gr})}
  return s};

window.ILLU={
G1:row(card(C.b,'💬 Déclarative','Je dis quelque chose.<br><b>Les élèves entrent en classe<span class="ilbig" style="color:'+C.b+'">.</span></b>'),
       card(C.o,'❓ Interrogative','Je pose une question.<br><b>Est-ce que tu viens<span class="ilbig" style="color:'+C.o+'">?</span></b>'),
       card(C.r,'📣 Impérative','Je donne un ordre.<br><b>Sortez vos affaires<span class="ilbig" style="color:'+C.r+'">!</span></b><br><small>Personne devant le verbe</small>'))
  +`<p class="ilp">Une phrase : <b style="color:${C.p}">M</b>ajuscule au début … <b style="color:${C.p}">point</b> à la fin.</p>`,
G2:`<div class="ilsent">Je ${tag(C.b,'mange')} des pâtes.</div><div class="ilp">${arrow} forme négative : le verbe est pris en sandwich 🥪</div>
  <div class="ilsent">Je ${tag(C.r,'ne')} ${tag(C.b,'mange')} ${tag(C.r,'pas')} de pâtes.</div>
  ${row(tag(C.r,'ne … pas'),tag(C.r,'ne … jamais'),tag(C.r,'ne … plus'),tag(C.r,'ne … rien'))}
  <div class="ilsent">Elle ${tag(C.r,'n’')}${tag(C.b,'aime')} ${tag(C.r,'pas')} les fraises. <small>(voyelle ➜ n’)</small></div>
  <div class="ilsent">${tag(C.o,'Comme')} il fait beau ${tag(C.o,'!')} <small>(exclamative : une émotion)</small></div>`,
G3:`<div class="ilsent">${tag(C.b,'Le petit chat','sujet · qui ?')} ${tag(C.r,'mange','verbe')} ${tag(C.g,'des croquettes','quoi ?')} ${tag(C.g,'dans la cuisine','où ?')}</div>
  ${row(card(C.b,'Sujet','Qui est-ce qui … ?<br>Indispensable'),card(C.r,'Verbe','Change avec le temps :<br>mangeait · mangera'),card(C.g,'Compléments','quoi ? quand ? où ? comment ?<br>On peut les enlever'))}`,
C1:`<div class="ilcenter"><span class="ilbubble" style="background:${C.p}">couper</span><div class="ilp">l’<b>infinitif</b> : le nom du verbe, celui du dictionnaire 📖</div></div>
  ${row(tag(C.b,'je coupe'),tag(C.b,'vous coupez'),tag(C.b,'ils coupaient'),tag(C.b,'tu couperas'))}<div class="ilp">↑ formes conjuguées : elles changent</div>
  ${row(tag(C.o,'-er','chanter'),tag(C.o,'-ir','finir'),tag(C.o,'-re','prendre'),tag(C.o,'-oir','pouvoir'))}
  <div class="ilp">🔎 Astuce : « il faut … » ➜ elle part ➜ il faut <b>partir</b></div>`,
C2:`<div class="ilsent ilxl">Nous <span style="color:${C.b}">descend</span><span class="ilcut">|</span><span style="color:${C.o}">ons</span></div>
  ${row(card(C.b,'Radical','Le début.<br>Il donne le sens.<br>Il bouge peu.'),card(C.o,'Terminaison','La fin.<br>Elle change avec le <b>temps</b> et la <b>personne</b>.'))}
  <div class="ilp">chant<b style="color:${C.o}">er</b> ➜ radical <b style="color:${C.b}">chant</b> · je <span style="color:${C.b}">chant</span><b style="color:${C.o}">e</b>, nous <span style="color:${C.b}">chant</span><b style="color:${C.o}">ons</b></div>`,
C3:(()=>{const P=['je','tu','il/elle/on','nous','vous','ils/elles'],E=['suis','es','est','sommes','êtes','sont'],A=['ai','as','a','avons','avez','ont'],TE=['e','es','e','ons','ez','ent'];
  return `<table class="ilconj"><tr><th></th><th style="background:${C.p}">être</th><th style="background:${C.g}">avoir</th><th style="background:${C.b}">sauter</th></tr>${P.map((p,i)=>`<tr><td>${p==='je'?'je / j’':p}</td><td>${E[i]}</td><td>${A[i]}</td><td>saut<b style="color:${C.o}">${TE[i]}</b></td></tr>`).join('')}</table>
  <div class="ilp">Verbes en -er : radical + <b style="color:${C.o}">e, es, e, ons, ez, ent</b>. Avec <b>tu</b> ➜ presque toujours <b>-s</b>.</div>`})(),
O1:`<div class="ilsyl">${['ca','mé','lé','on'].map((x,i)=>`<span style="background:${[C.b,C.o,C.g,C.p][i]}">${x}<small>👏</small></span>`).join('')}</div><div class="ilp">caméléon = <b>4 syllabes</b> : je tape 4 fois dans mes mains</div>
  ${row(tag(C.b,'sport','1 👏'),tag(C.o,'lun-di','2 👏'),tag(C.g,'es-car-got','3 👏'))}
  <div class="ilp">syllabes ➜ mots ➜ phrase ➜ texte. Une phrase finit par <b>. ! ?</b> (pas au bout de la ligne !)</div>`,
O2:row(card(C.g,'🐍 Son [s]','<b>s</b> serpent · <b>ss</b> poisson<br><b>c</b>(e, i, y) cerise<br><b>ç</b>(a, o, u) garçon'),card(C.y,'🐝 Son [z]','<b>z</b> zèbre<br><b>s</b> entre 2 voyelles :<br>mé<b>s</b>ange, ca<b>s</b>e'))
  +`<div class="ilsent">poi<b style="color:${C.y}">s</b>on 🧪 ≠ poi<b style="color:${C.g}">ss</b>on 🐟 &nbsp;·&nbsp; dé<b style="color:${C.y}">s</b>ert 🏜️ ≠ de<b style="color:${C.g}">ss</b>ert 🍰</div>`,
M1:pvt(['Centaines','Dizaines','Unités'],['#f2b705','#1c7ed6','#ae3ec9'],[2,4,5])+`<div class="ilsent">245 = <b style="color:#f2b705">200</b> + <b style="color:#1c7ed6">40</b> + <b style="color:#ae3ec9">5</b></div>
  <div class="ilp">🔁 10 unités = 1 dizaine &nbsp;·&nbsp; 10 dizaines = 1 centaine</div><div class="ilp">deux-<b>cents</b> · deux-cent-trois · trois-<b>mille</b> (jamais de s)</div>`,
M2:pvt(['Milliers','Centaines','Dizaines','Unités'],[C.g,'#f2b705','#1c7ed6','#ae3ec9'],[1,2,5,9])+`<div class="ilsent">1<span class="ilsp">␣</span>259 = <b style="color:${C.g}">1 000</b> + <b style="color:#f2b705">200</b> + <b style="color:#1c7ed6">50</b> + <b style="color:#ae3ec9">9</b></div>
  <div class="ilp">🔁 10 centaines = 1 millier &nbsp;·&nbsp; après 9 999 vient 10 000</div>`,
M3:svg(560,205,pie(95,95,80,8,3,'#ff8fc8')+T(95,200,'3/8 de la pizza',{s:17})
  +T(250,62,'3',{s:44,c:C.r})+`<line x1="225" y1="78" x2="275" y2="78" stroke="${C.k}" stroke-width="4"/>`+T(250,122,'8',{s:44,c:C.b})
  +T(295,46,'numérateur',{a:'start',s:18,c:C.r})+T(295,68,'je prends 3 parts',{a:'start',s:16,c:C.r,w:600})+T(295,110,'dénominateur',{a:'start',s:18,c:C.b})+T(295,132,'8 parts égales',{a:'start',s:16,c:C.b,w:600}))
  +`<div class="ilp"><b>Fractions équivalentes</b> : même quantité</div>`+svg(420,150,bar(80,5,320,34,2,1,'#69db7c')+T(40,30,'1/2')+bar(80,55,320,34,4,2,'#69db7c')+T(40,80,'2/4')+bar(80,105,320,34,8,4,'#69db7c')+T(40,130,'4/8')),
M4:`<div class="ilsent ilxl"><span style="color:${C.g}">3 460</span> <b style="color:${C.r}">&gt;</b> <span style="color:${C.b}">2 975</span></div><div class="ilp">« supérieur à » : la bouche 🐊 s’ouvre vers le plus <b>grand</b>, la pointe montre le plus <b>petit</b></div>
  <div class="ilp">Je compare dans l’ordre : <b style="color:${C.g}">milliers</b> ➜ <b style="color:#f2b705">centaines</b> ➜ <b style="color:#1c7ed6">dizaines</b> ➜ <b style="color:#ae3ec9">unités</b></div>
  ${row(card(C.g,'↗ Croissant','petit ➜ grand<br>3 249 &lt; 3 899 &lt; 5 498'),card(C.o,'↘ Décroissant','grand ➜ petit<br>5 678 &gt; 4 899 &gt; 2 050'))}`,
M5:(()=>{let s='';for(let g=0;g<3;g++){s+=`<rect x="${20+g*180}" y="10" width="160" height="70" rx="16" fill="#fff4e6" stroke="${C.o}" stroke-width="3" stroke-dasharray="7 5"/>`;for(let i=0;i<4;i++)s+=`<circle cx="${50+g*180+i*33}" cy="45" r="13" fill="${['#ff8fc8','#74c0fc','#ffd43b','#69db7c'][i]}" stroke="${C.k}" stroke-width="2"/>`}
  return svg(560,90,s)+`<div class="ilsent">12 bonbons, des sacs de 4 ➜ <b>12 ÷ 4 = 3</b> sacs</div><div class="ilp">La division est l’inverse de la multiplication : <b>3 × 4 = 12</b> donc <b>12 ÷ 4 = 3</b></div>
  ${row(card(C.b,'Pairs','2, 4, 6, 8, 10…<br>multiples de 2'),card(C.p,'Impairs','1, 3, 5, 7, 9…'))}`})(),
T1:(()=>{const M=['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc'],D=[31,28,31,30,31,30,31,31,30,31,30,31];
  return `<div class="ilp">👊👊 Les bosses des poings = 31 jours, les creux = 30 (ou février)</div><div class="ilmonths">${M.map((m,i)=>`<span class="${D[i]===31?'bos':'cre'}"><b>${m}</b>${D[i]===28?'28/29':D[i]}</span>`).join('')}</div>
  ${row(tag(C.b,'1 jour = 24 h'),tag(C.b,'1 h = 60 min'),tag(C.g,'1 semaine = 7 jours'),tag(C.o,'1 an = 12 mois = 365 j'),tag(C.p,'1 siècle = 100 ans'))}`})(),
T2:(()=>{const X=y=>40+(y-300)/(2100-300)*500;let s=`<rect x="${X(500)}" y="38" width="${X(1500)-X(500)}" height="24" rx="6" fill="#ffd8a8"/>`+T((X(500)+X(1500))/2,56,'Moyen Âge',{s:15,c:C.o})
  +`<line x1="20" y1="80" x2="560" y2="80" stroke="${C.k}" stroke-width="5"/><polygon points="575,80 555,68 555,92" fill="${C.k}"/>`
  +`<rect x="${X(1337)}" y="72" width="${X(1453)-X(1337)}" height="16" fill="${C.r}"/>`;
  for(const[y,l,up]of[[505,'Clovis 505',1],[987,'Hugues Capet 987',0],[1395,'guerre de Cent Ans',1],[1789,'Bastille 1789',0],[2026,'aujourd’hui',1]]){if(y!==1395)s+=`<circle cx="${X(y)}" cy="80" r="7" fill="${C.b}"/>`;s+=T(X(y),up?24:116,l,{s:14,c:y===1395?C.r:C.b})}
  return svg(590,125,s)+`<div class="ilp">⬅️ le passé &nbsp;·&nbsp; aujourd’hui ➡️ (la flèche : le temps continue)</div>${row(tag(C.b,'● une date'),tag(C.r,'▬ une période'))}`})(),
T3:row(tag(C.b,'I = 1'),tag(C.g,'V = 5'),tag(C.o,'X = 10'))+`<table class="ilconj"><tr><th style="background:${C.b}">J’ajoute</th><th style="background:${C.r}">J’enlève (I devant)</th></tr>
  <tr><td>VI = 5 + 1 = 6</td><td>IV = 5 − 1 = 4</td></tr><tr><td>XII = 10 + 2 = 12</td><td>IX = 10 − 1 = 9</td></tr><tr><td>XX = 10 + 10 = 20</td><td>XIX = 10 + 9 = 19</td></tr></table>
  <div class="ilsent">17<b style="color:${C.r}">89</b> ➜ 17 centaines + 1 = <b style="color:${C.p}">XVIII<sup>e</sup> siècle</b></div><div class="ilp">Nous vivons au <b>XXI<sup>e</sup> siècle</b> (2001 à 2100)</div>`,
T4:`<div class="ilp">Pour découvrir le passé, on a <b>3 sortes de sources</b> :</div>`+row(card(C.o,'🏛️ Les vestiges','monuments, églises, vieux ponts, lavoirs…'),card(C.b,'👵 Les sources orales','récits et photos des grands-parents'),card(C.p,'📜 Les textes d’époque','lettres, journaux, lois, textes anciens')),
T5:`<div class="iltime">${[['🛖','il y a 30 000 ans','huttes en branchages'],['🏛️','il y a 2 000 ans','maisons en pierre'],['🏘️','il y a 1 000 ans','maisons à colombages'],['🏢','depuis 200 ans','immeubles en béton et métal']].map(([e,d,t])=>`<div><span>${e}</span><b>${d}</b><small>${t}</small></div>`).join('<i>➜</i>')}</div>
  <div class="ilp">Autrefois : une seule pièce, pas d’eau courante, pas d’électricité 🕯️, on se chauffait au feu 🔥</div>`,
T6:`<div class="ilp"><b>Venus d’Amérique</b> au XVI<sup>e</sup> siècle :</div><div class="ilemo">🌽 🥔 🍅 🍫</div>
  <div class="iltime">${[['🤲','avant','avec les mains'],['🥄','15 000 ans av. J.-C.','la cuillère'],['🔪','V<sup>e</sup> siècle','le couteau'],['🍴','plus tard','la fourchette']].map(([e,d,t])=>`<div><span>${e}</span><b>${d}</b><small>${t}</small></div>`).join('<i>➜</i>')}</div>
  <div class="ilp">❄️ Le réfrigérateur arrive dans les familles en <b>1952</b></div>`,
E1:svg(300,230,rose(150,115,72,false))+row(card(C.b,'📝 Titre','quel lieu ?'),card(C.r,'🧭 Orientation','où est le nord ?'),card(C.g,'🔑 Légende','que veulent dire les couleurs et les signes ?')),
E2:(()=>{let s='';const L='ABCD';for(let r=0;r<4;r++)for(let c=0;c<4;c++)s+=`<rect x="${40+c*50}" y="${30+r*50}" width="50" height="50" fill="${L[c]==='B'&&r===3?'#ff8fc8':(L[c]==='B'||r===3)?'#fff0f6':'#fff'}" stroke="${C.k}" stroke-width="2"/>`;
  for(let c=0;c<4;c++)s+=T(65+c*50,22,L[c],{c:C.b});for(let r=0;r<4;r++)s+=T(24,62+r*50,r+1,{c:C.o});s+=T(115,210,'⭐',{s:26});
  return `<div class="ilrow" style="align-items:center">${svg(250,240,s)}${svg(260,240,rose(130,120,70,true))}</div><div class="ilp">La case <b style="color:${C.b}">B</b><b style="color:${C.o}">4</b> : colonne B, puis ligne 4 ⭐</div>`})(),
E3:svg(560,200,`<circle cx="110" cy="100" r="80" fill="#74c0fc" stroke="${C.k}" stroke-width="3"/><ellipse cx="90" cy="80" rx="30" ry="22" fill="#69db7c"/><ellipse cx="140" cy="125" rx="22" ry="30" fill="#69db7c"/>
  <ellipse cx="110" cy="100" rx="80" ry="14" fill="none" stroke="${C.r}" stroke-width="3" stroke-dasharray="8 5"/>`+T(110,12,'pôle Nord',{s:14})+T(110,196,'pôle Sud',{s:14})+T(205,105,'équateur',{s:14,c:C.r,a:'start'})
  +`<rect x="300" y="30" width="240" height="140" rx="6" fill="#74c0fc" stroke="${C.k}" stroke-width="3"/><ellipse cx="350" cy="80" rx="28" ry="26" fill="#69db7c"/><ellipse cx="440" cy="110" rx="30" ry="32" fill="#69db7c"/><ellipse cx="500" cy="70" rx="26" ry="20" fill="#69db7c"/>
  <line x1="300" y1="100" x2="540" y2="100" stroke="${C.r}" stroke-width="3" stroke-dasharray="8 5"/>`+T(420,192,'le planisphère : la Terre à plat',{s:14}))
  +row(card(C.b,'🌍 Le globe','une boule : la maquette de la Terre'),card(C.g,'🗺️ Le planisphère','une carte à plat de toute la Terre')),
E4:(()=>{const cont=[['Amérique',120,105,60,75],['Europe',300,62,32,20],['Afrique',305,140,40,48],['Asie',415,80,75,40],['Océanie',470,175,34,20],['Antarctique',290,230,190,16]];
  let s=`<rect x="0" y="0" width="580" height="250" rx="10" fill="#a5d8ff"/>`;for(const[n,x,y,rx,ry]of cont)s+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#8ce99a" stroke="${C.g}" stroke-width="2"/>`+T(x,y+6,n,{s:15,c:'#1b5e20'});
  s+=T(30,130,'Pacifique',{s:14,c:C.b,a:'start'})+T(560,130,'Pacifique',{s:14,c:C.b,a:'end'})+T(215,120,'Atlantique',{s:14,c:C.b})+T(385,165,'Indien',{s:14,c:C.b});
  return svg(580,250,s)+`<div class="ilp">Schéma simplifié · <b>6 continents</b> 🟩 et <b>3 océans</b> 🟦 (le Pacifique, coupé en deux sur la carte à plat)</div>`})(),
E5:(()=>{const fl=(cols,horiz)=>svg(120,80,cols.map((c,i)=>horiz?`<rect x="0" y="${i*80/3}" width="120" height="${80/3+0.5}" fill="${c}"/>`:`<rect x="${i*40}" y="0" width="40.5" height="80" fill="${c}"/>`).join('')+`<rect x="1" y="1" width="118" height="78" fill="none" stroke="#ccc" stroke-width="2"/>`);
  let ue='<rect width="120" height="80" fill="#1c3f94"/>';for(let i=0;i<12;i++){const a=i/12*2*Math.PI;ue+=`<text x="${60+26*Math.cos(a)}" y="${46+26*Math.sin(a)}" text-anchor="middle" font-size="12" fill="#ffd43b">★</text>`}
  return `<div class="ilrow">${[['France',fl(['#1c3f94','#fff','#e03131'])],['Italie',fl(['#2f9e44','#fff','#e03131'])],['Allemagne',fl(['#111','#e03131','#ffd43b'],1)],['Union européenne',svg(120,80,ue)]].map(([n,f])=>`<div class="ilflag">${f}<b>${n}</b></div>`).join('')}</div>
  ${row(tag(C.r,'🍕 Italie'),tag(C.b,'🇬🇧 Royaume-Uni : anglais'),tag(C.o,'Espagne : espagnol'),tag(C.g,'Inde : le plus peuplé'),tag(C.p,'Russie : le plus vaste'))}`})(),
E6:svg(560,330,`<rect width="560" height="330" rx="12" fill="#a5d8ff"/><path d="M200 70 L300 55 L380 95 L400 160 L370 235 L300 265 L230 255 L170 215 L150 150 L165 100 Z" fill="#b2f2bb" stroke="${C.g}" stroke-width="3"/>`
  +T(275,165,'FRANCE',{s:22,c:'#1b5e20'})+T(275,188,'⭐ Paris',{s:14})+`<ellipse cx="420" cy="270" rx="12" ry="22" fill="#b2f2bb" stroke="${C.g}" stroke-width="2"/>`+T(455,300,'Corse',{s:13})
  +T(250,28,'Manche',{s:15,c:C.b})+T(370,28,'mer du Nord',{s:15,c:C.b})+T(70,165,'océan',{s:15,c:C.b})+T(70,184,'Atlantique',{s:15,c:C.b})+T(330,318,'Méditerranée',{s:15,c:C.b})
  +T(130,22,'Royaume-Uni',{s:13,c:C.p})+T(420,72,'Belgique',{s:14,c:C.o,a:'start'})+T(430,100,'Luxembourg',{s:14,c:C.o,a:'start'})+T(445,130,'Allemagne',{s:14,c:C.o,a:'start'})+T(445,170,'Suisse',{s:14,c:C.o,a:'start'})+T(430,210,'Italie',{s:14,c:C.o,a:'start'})+T(170,295,'Espagne',{s:14,c:C.o}))
  +`<div class="ilp">Schéma simplifié de la <b>métropole</b>, de ses <b style="color:${C.o}">voisins</b> et de ses <b style="color:${C.b}">mers</b>. Elle a 13 régions. Il y a aussi l’<b>outre-mer</b> 🌴</div>`,
S1:`<div class="iltime">${[['👁️','① l’œil','voit la règle'],['〰️','② un nerf','porte le message'],['🧠','③ le cerveau','décide : attrape !'],['〰️','④ un nerf','porte l’ordre'],['✋','⑤ la main','attrape']].map(([e,d,t])=>`<div><span>${e}</span><b>${d}</b><small>${t}</small></div>`).join('<i>➜</i>')}</div>
  ${row(tag(C.r,'devant : bouger, parler, décider'),tag(C.b,'en haut : sentir le corps'),tag(C.g,'côté : entendre, mémoire'),tag(C.p,'derrière : voir'),tag(C.o,'cervelet : équilibre'))}
  <div class="ilp">🛡️ protégé par le crâne et les méninges · 86 milliards de neurones</div>`,
S2:(()=>{const ml=(y,out)=>{const d=out?-1:1;return `<line x1="70" y1="${y}" x2="250" y2="${y}" stroke="${C.k}" stroke-width="4"/><polyline points="${70+d*22},${y-18} 70,${y} ${70+d*22},${y+18}" fill="none" stroke="${C.k}" stroke-width="4"/><polyline points="${250-d*22},${y-18} 250,${y} ${250-d*22},${y+18}" fill="none" stroke="${C.k}" stroke-width="4"/>`};
  let e=`<circle cx="400" cy="80" r="14" fill="${C.o}"/>`;for(let i=0;i<6;i++){const a=i/6*2*Math.PI;e+=`<circle cx="${400+46*Math.cos(a)}" cy="${80+46*Math.sin(a)}" r="24" fill="#ced4da"/>`}
  e+=`<circle cx="510" cy="80" r="14" fill="${C.o}"/>`;for(let i=0;i<8;i++){const a=i/8*2*Math.PI;e+=`<circle cx="${510+24*Math.cos(a)}" cy="${80+24*Math.sin(a)}" r="6" fill="#ced4da"/>`}
  return svg(570,170,ml(50,0)+ml(120,1)+e+T(160,165,'Lequel est le plus long ?',{s:14})+T(455,165,'Quel rond orange est le plus grand ?',{s:14}))
  +`<div class="ilp">🤯 Ce sont des <b>illusions</b> : les traits ont la même longueur, les ronds orange la même taille ! Le cerveau se trompe ➜ on <b>vérifie</b> avec une règle 📏</div>`})(),
S3:`<div class="iltime">${[['👂','je reçois','j’écoute, je lis'],['📦','mémoire à court terme','quelques secondes, 5 à 7 infos'],['🔁','je répète','je m’entraîne, je fais des liens'],['🏰','mémoire à long terme','immense, très longtemps']].map(([e,d,t])=>`<div><span>${e}</span><b>${d}</b><small>${t}</small></div>`).join('<i>➜</i>')}</div>
  <div class="ilp">Si je ne fais pas attention 💨 ➜ c’est oublié. Pour retrouver une info : le <b>rappel</b> 🔎</div>`,
S4:`<div class="ilgroups">${[['🥩','viandes, poissons, œufs','#e03131'],['🥛','lait et produits laitiers','#74c0fc'],['🍞','féculents','#f2b705'],['🥕','fruits et légumes','#2f9e44'],['🧈','matières grasses','#f76707'],['🍬','produits sucrés','#ae3ec9'],['💧','l’eau','#1c7ed6']].map(([e,t,c],i)=>`<span style="border-color:${c}"><i style="background:${c}">${i+1}</i>${e} ${t}</span>`).join('')}</div>
  ${row(card(C.r,'🧱 Bâtisseurs','pour grandir : viandes, poissons, œufs, laitages'),card(C.y,'⚡ Énergétiques','pour bouger : féculents, matières grasses'),card(C.g,'🛡️ Protecteurs','pour bien fonctionner : fruits et légumes'))}
  <div class="ilp">Un aliment de chaque groupe chaque jour · l’eau : la seule boisson indispensable</div>`
};
})();
