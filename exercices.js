/* Exercices supplémentaires d'Étoilia (programme de CE2).
   Ce fichier est chargé avant l'application : les listes ci-dessous s'ajoutent aux exercices déjà présents. */
window.EXTRA = {

/* Homophones : [type, phrase avec ___, réponse] */
homo: [
 ['a/à','Il ___ une jolie voix.','a'],['a/à','Nous partons ___ la montagne.','à'],['a/à','Le bébé ___ sommeil.','a'],['a/à','Je vais ___ l’école à pied.','à'],
 ['a/à','Ma tante ___ trois enfants.','a'],['a/à','Il habite ___ Paris.','à'],['a/à','Le maître ___ corrigé les cahiers.','a'],['a/à','Elle écrit ___ sa grand-mère.','à'],
 ['a/à','Mon chat ___ mangé toutes ses croquettes.','a'],['a/à','On se retrouve ___ huit heures.','à'],['a/à','Paul ___ froid aux mains.','a'],['a/à','J’ai une machine ___ laver.','à'],
 ['a/à','Lucie ___ gagné la course.','a'],['a/à','Nous jouons ___ cache-cache.','à'],
 ['et/est','Le gâteau ___ délicieux.','est'],['et/est','Je prends du pain ___ du fromage.','et'],['et/est','Mon frère ___ malade.','est'],['et/est','Il pleut ___ il fait froid.','et'],
 ['et/est','La porte ___ fermée.','est'],['et/est','Le lion ___ le tigre sont des félins.','et'],['et/est','Où ___ ma trousse ?','est'],['et/est','Elle chante ___ elle danse.','et'],
 ['et/est','Ce livre ___ passionnant.','est'],['et/est','J’ai un stylo bleu ___ un stylo rouge.','et'],['et/est','Mamie ___ arrivée hier.','est'],['et/est','Le chat noir ___ le chat blanc jouent.','et'],
 ['son/sont','Les fleurs ___ fanées.','sont'],['son/sont','Le roi porte ___ manteau rouge.','son'],['son/sont','Mes parents ___ au travail.','sont'],['son/sont','Lina cherche ___ doudou.','son'],
 ['son/sont','Les cerises ___ mûres.','sont'],['son/sont','Le chien ronge ___ os.','son'],['son/sont','Ces gâteaux ___ trop sucrés.','sont'],['son/sont','Il a cassé ___ vélo.','son'],
 ['son/sont','Où ___ mes chaussures ?','sont'],['son/sont','Mon voisin lave ___ camion.','son'],['son/sont','Les élèves ___ très sages.','sont'],
 ['on/ont','Les vaches ___ des cornes.','ont'],['on/ont','À la récré, ___ joue au ballon.','on'],['on/ont','Mes amis ___ gagné le match.','ont'],['on/ont','Le soir, ___ lit une histoire.','on'],
 ['on/ont','Ils ___ très faim.','ont'],['on/ont','Ici, ___ parle français.','on'],['on/ont','Les oiseaux ___ construit un nid.','ont'],['on/ont','Est-ce qu’___ peut sortir ?','on'],
 ['on/ont','Mes grands-parents ___ un chien.','ont'],
 ['ou/où','Tu veux du lait ___ du jus ?','ou'],['ou/où','___ as-tu mis tes clés ?','Où'],['ou/où','Je ne sais pas ___ il habite.','où'],['ou/où','Il viendra lundi ___ mardi.','ou'],
 ['ou/où','C’est la ville ___ je suis née.','où'],['ou/où','Préfères-tu le chat ___ le chien ?','ou'],['ou/où','___ vas-tu ce soir ?','Où'],['ou/où','Rouge ___ bleu, quelle couleur choisis-tu ?','ou'],
 ['ou/où','Montre-moi ___ tu as mal.','où'],['ou/où','On ira au parc ___ à la piscine.','ou']
],

/* Nature des mots : [phrase, mot, nature] — le mot doit apparaître une seule fois dans la phrase */
nature: [
 ['La petite fille lit un livre.','fille','nom'],['La petite fille lit un livre.','lit','verbe'],['La petite fille lit un livre.','petite','adjectif'],['La petite fille lit un livre.','un','déterminant'],
 ['Mon grand frère joue au foot.','grand','adjectif'],['Mon grand frère joue au foot.','joue','verbe'],['Mon grand frère joue au foot.','frère','nom'],
 ['Les oiseaux bleus volent haut.','bleus','adjectif'],['Les oiseaux bleus volent haut.','volent','verbe'],['Les oiseaux bleus volent haut.','Les','déterminant'],
 ['Une vieille dame traverse la rue.','vieille','adjectif'],['Une vieille dame traverse la rue.','traverse','verbe'],['Une vieille dame traverse la rue.','rue','nom'],['Une vieille dame traverse la rue.','Une','déterminant'],
 ['Ce chat noir dort beaucoup.','noir','adjectif'],['Ce chat noir dort beaucoup.','Ce','déterminant'],['Ce chat noir dort beaucoup.','dort','verbe'],
 ['Nous regardons un dessin animé.','regardons','verbe'],['Nous regardons un dessin animé.','dessin','nom'],
 ['Ses parents achètent une voiture neuve.','Ses','déterminant'],['Ses parents achètent une voiture neuve.','achètent','verbe'],['Ses parents achètent une voiture neuve.','neuve','adjectif'],['Ses parents achètent une voiture neuve.','voiture','nom'],
 ['Le boulanger prépare du pain chaud.','boulanger','nom'],['Le boulanger prépare du pain chaud.','prépare','verbe'],['Le boulanger prépare du pain chaud.','chaud','adjectif'],
 ['Ma maîtresse est très gentille.','maîtresse','nom'],['Ma maîtresse est très gentille.','gentille','adjectif'],['Ma maîtresse est très gentille.','Ma','déterminant'],
 ['Des enfants courent dans le parc.','Des','déterminant'],['Des enfants courent dans le parc.','courent','verbe'],['Des enfants courent dans le parc.','parc','nom'],
 ['Le méchant loup mange le petit cochon.','méchant','adjectif'],['Le méchant loup mange le petit cochon.','mange','verbe'],['Le méchant loup mange le petit cochon.','loup','nom'],
 ['Cette énorme baleine nage lentement.','énorme','adjectif'],['Cette énorme baleine nage lentement.','nage','verbe'],['Cette énorme baleine nage lentement.','Cette','déterminant'],
 ['Tu dessines une maison jaune.','dessines','verbe'],['Tu dessines une maison jaune.','jaune','adjectif'],['Tu dessines une maison jaune.','maison','nom'],
 ['Leur jardin fleuri sent bon.','Leur','déterminant'],['Leur jardin fleuri sent bon.','fleuri','adjectif'],['Leur jardin fleuri sent bon.','sent','verbe']
],

/* Pluriel : [singulier, pluriel, propositions] */
plural: [
 ['un caillou','des cailloux',['des caillous','des cailloux','des caillou']],['un hibou','des hiboux',['des hibous','des hiboux','des hibou']],
 ['un chou','des choux',['des chous','des choux','des chou']],['un pou','des poux',['des pous','des poux','des pou']],
 ['un joujou','des joujoux',['des joujous','des joujoux','des joujou']],['un chapeau','des chapeaux',['des chapeaus','des chapeaux','des chapeau']],
 ['un gâteau','des gâteaux',['des gâteaus','des gâteaux','des gâteau']],['un cheveu','des cheveux',['des cheveus','des cheveux','des cheveu']],
 ['un neveu','des neveux',['des neveus','des neveux','des neveu']],['un drapeau','des drapeaux',['des drapeaus','des drapeaux','des drapeau']],
 ['un cadeau','des cadeaux',['des cadeaus','des cadeaux','des cadeau']],['un hôpital','des hôpitaux',['des hôpitals','des hôpitaux','des hôpitaus']],
 ['un canal','des canaux',['des canals','des canaux','des canaus']],['un métal','des métaux',['des métals','des métaux','des métaus']],
 ['un festival','des festivals',['des festivaux','des festivals','des festival']],['un carnaval','des carnavals',['des carnavaux','des carnavals','des carnaval']],
 ['un bal','des bals',['des baux','des bals','des bal']],['un bras','des bras',['des brass','des bras','des braux']],
 ['un prix','des prix',['des prixs','des prix','des prixes']],['une voix','des voix',['des voixs','des voix','des voies']],
 ['un gaz','des gaz',['des gazs','des gaz','des gazes']],['un mois','des mois',['des moiss','des mois','des moix']],
 ['un sou','des sous',['des soux','des sous','des sou']],['un fou','des fous',['des foux','des fous','des fou']],
 ['un pneu','des pneus',['des pneux','des pneus','des pneu']],['un bleu','des bleus',['des bleux','des bleus','des bleu']],
 ['une fleur','des fleurs',['des fleur','des fleurs','des fleurx']],['un ami','des amis',['des ami','des amis','des amix']],
 ['un tuyau','des tuyaux',['des tuyaus','des tuyaux','des tuyau']],['un noyau','des noyaux',['des noyaus','des noyaux','des noyau']]
],

/* Synonymes et contraires : [mot, 'synonyme' ou 'contraire', réponse, propositions] */
syn: [
 ['content','synonyme','joyeux',['joyeux','triste','fâché']],['rapide','synonyme','vite',['vite','lent','calme']],['grand','synonyme','immense',['immense','minuscule','court']],
 ['peur','synonyme','frayeur',['frayeur','courage','joie']],['joli','synonyme','beau',['beau','laid','sale']],['commencer','synonyme','débuter',['débuter','finir','arrêter']],
 ['un bateau','synonyme','un navire',['un navire','un avion','un vélo']],['crier','synonyme','hurler',['hurler','chuchoter','chanter']],['malin','synonyme','rusé',['rusé','naïf','lent']],
 ['une maison','synonyme','une demeure',['une demeure','une forêt','une route']],['regarder','synonyme','observer',['observer','écouter','oublier']],['effrayé','synonyme','apeuré',['apeuré','rassuré','amusé']],
 ['parler','synonyme','discuter',['discuter','se taire','dormir']],['un élève','synonyme','un écolier',['un écolier','un maître','un parent']],['gentil','synonyme','aimable',['aimable','méchant','bruyant']],
 ['chaud','contraire','froid',['froid','tiède','brûlant']],['grand','contraire','petit',['petit','haut','énorme']],['ouvrir','contraire','fermer',['fermer','pousser','entrer']],
 ['jour','contraire','nuit',['nuit','matin','soleil']],['monter','contraire','descendre',['descendre','grimper','sauter']],['gagner','contraire','perdre',['perdre','jouer','réussir']],
 ['propre','contraire','sale',['sale','net','beau']],['rapide','contraire','lent',['lent','vite','pressé']],['plein','contraire','vide',['vide','rempli','lourd']],
 ['lourd','contraire','léger',['léger','gros','solide']],['entrer','contraire','sortir',['sortir','venir','rester']],['heureux','contraire','malheureux',['malheureux','joyeux','content']],
 ['possible','contraire','impossible',['impossible','facile','probable']],['allumer','contraire','éteindre',['éteindre','briller','chauffer']],['devant','contraire','derrière',['derrière','dessus','à côté']],
 ['facile','contraire','difficile',['difficile','simple','rapide']],['jeune','contraire','vieux',['vieux','neuf','petit']],['toujours','contraire','jamais',['jamais','souvent','parfois']],
 ['poli','contraire','impoli',['impoli','gentil','sage']],['acheter','contraire','vendre',['vendre','payer','prendre']]
],

/* Masculin / féminin : [masculin, féminin, propositions] */
fem: [
 ['un chat','une chatte',['une chatte','une chate','une chatesse']],['un lion','une lionne',['une lionne','une lione','une lionesse']],
 ['un boulanger','une boulangère',['une boulangère','une boulangeuse','une boulangerie']],['un chanteur','une chanteuse',['une chanteuse','une chantrice','une chanteure']],
 ['un acteur','une actrice',['une actrice','une acteuse','une actrisse']],['un prince','une princesse',['une princesse','une princeuse','une prince']],
 ['un roi','une reine',['une reine','une roine','une roiesse']],['un coq','une poule',['une poule','une coqette','une coqine']],
 ['un cheval','une jument',['une jument','une chevale','une chevalle']],['un oncle','une tante',['une tante','une oncle','une onclesse']],
 ['un garçon','une fille',['une fille','une garçonne','une garçonette']],['un danseur','une danseuse',['une danseuse','une danstrice','une danseure']],
 ['un directeur','une directrice',['une directrice','une directeuse','une directresse']],['un voisin','une voisine',['une voisine','une voisinne','une voisinette']],
 ['un ami','une amie',['une amie','une amite','une amisse']],['un cousin','une cousine',['une cousine','une cousinne','une cousinière']],
 ['un loup','une louve',['une louve','une loupe','une loupine']],['un fermier','une fermière',['une fermière','une fermieuse','une fermiette']],
 ['un maître','une maîtresse',['une maîtresse','une maîtrice','une maître']],['un parrain','une marraine',['une marraine','une parraine','une parrainette']],
 ['un musicien','une musicienne',['une musicienne','une musiciene','une musicière']],['un tigre','une tigresse',['une tigresse','une tigrette','une tigrine']],
 ['un vendeur','une vendeuse',['une vendeuse','une vendrice','une vendeure']],['un âne','une ânesse',['une ânesse','une âne','une ânette']],
 ['un héros','une héroïne',['une héroïne','une hérosse','une héroise']],['un neveu','une nièce',['une nièce','une neveue','une neveuse']]
],
fadj: [
 ['petit','petite',['petite','petitte','petiteu']],['gentil','gentille',['gentille','gentile','gentie']],['beau','belle',['belle','beaue','bele']],
 ['heureux','heureuse',['heureuse','heureuxe','heureusse']],['vieux','vieille',['vieille','vieuxe','vieile']],['blanc','blanche',['blanche','blance','blanque']],
 ['sportif','sportive',['sportive','sportife','sportifve']],['gros','grosse',['grosse','grose','grosee']],['nouveau','nouvelle',['nouvelle','nouveaue','nouvele']],
 ['doux','douce',['douce','douxe','dousse']],['bon','bonne',['bonne','bone','bonnee']],['joli','jolie',['jolie','jolite','jolis']]
],

/* Ordre alphabétique : mots utilisés pour fabriquer les questions */
alpha: ['abeille','arbre','avion','balle','banane','bateau','biscuit','cahier','camion','carotte','cerise','chat','citron','dauphin','dragon','école','éléphant','étoile',
 'fée','fleur','forêt','fusée','girafe','gomme','hibou','île','jardin','jouet','kiwi','lapin','licorne','loup','lune','maison','montagne','mouton','nuage','orange','ours',
 'papillon','pomme','poisson','renard','robot','sapin','serpent','soleil','souris','tigre','tortue','train','vache','vélo','zèbre'],

/* Sciences, par thème : {q, a (réponse), c (propositions), h (2 indices)} */
sci: {
 vivant: [
  {q:'Que mange un animal carnivore ?',a:'De la viande',c:['De la viande','Des plantes','Des graines','Du pollen'],h:['« Carni- » fait penser à « carne », un vieux mot pour la viande.','Le lion est carnivore. Que mange-t-il ?']},
  {q:'Un animal qui mange de tout est…',a:'omnivore',c:['omnivore','herbivore','carnivore','insectivore'],h:['« Omni- » veut dire « tout ».','L’ours mange des fruits, du miel et du poisson.']},
  {q:'Lequel de ces animaux pond des œufs ?',a:'La poule',c:['La poule','La vache','Le chien','Le lapin'],h:['Les mammifères ne pondent presque jamais d’œufs.','Pense au petit-déjeuner…']},
  {q:'Comment respire un poisson ?',a:'Avec des branchies',c:['Avec des branchies','Avec des poumons','Par la peau seulement','Il ne respire pas'],h:['Le poisson prend l’oxygène dans l’eau.','Ce sont des fentes sur les côtés de sa tête.']},
  {q:'Comment s’appelle le bébé de la grenouille ?',a:'Le têtard',c:['Le têtard','Le poussin','Le chaton','Le faon'],h:['Il vit dans l’eau et a une queue.','Petit à petit, il perd sa queue et des pattes lui poussent.']},
  {q:'Que fait un animal qui hiberne ?',a:'Il dort tout l’hiver',c:['Il dort tout l’hiver','Il part dans un pays chaud','Il change de couleur','Il mange plus'],h:['Le mot « hiberner » ressemble à « hiver ».','La marmotte le fait dans son terrier.']},
  {q:'Quelle partie de la plante puise l’eau dans la terre ?',a:'Les racines',c:['Les racines','Les feuilles','Les fleurs','Les fruits'],h:['Cette partie est cachée sous la terre.','Elles sont comme des petits tuyaux qui boivent.']},
  {q:'Où se trouvent les graines d’une pomme ?',a:'Dans le fruit',c:['Dans le fruit','Dans les racines','Dans la tige','Dans les feuilles'],h:['Coupe une pomme en deux dans ta tête.','On les appelle aussi des pépins.']},
  {q:'Comment s’appelle l’animal qui se déplace en rampant, sans pattes ?',a:'Le serpent',c:['Le serpent','Le lézard','La tortue','Le crocodile'],h:['Il n’a aucune patte.','Il peut siffler : « ssss ».']},
  {q:'Lequel de ces animaux est un insecte ?',a:'La fourmi',c:['La fourmi','L’araignée','Le ver de terre','L’escargot'],h:['Un insecte a 6 pattes.','L’araignée a 8 pattes : ce n’est pas un insecte.']},
  {q:'De quoi est couvert le corps d’un oiseau ?',a:'De plumes',c:['De plumes','De poils','D’écailles','De rien'],h:['Elles l’aident à voler et à avoir chaud.','On en met parfois dans les oreillers.']},
  {q:'Pourquoi les abeilles sont-elles utiles aux fleurs ?',a:'Elles transportent le pollen',c:['Elles transportent le pollen','Elles mangent les feuilles','Elles arrosent les fleurs','Elles font pousser les racines'],h:['En allant de fleur en fleur, elles emportent une poudre jaune.','Grâce à elles, les fleurs peuvent donner des fruits.']},
  {q:'Comment appelle-t-on les animaux qui ont une colonne vertébrale ?',a:'Les vertébrés',c:['Les vertébrés','Les insectes','Les mollusques','Les invertébrés'],h:['La colonne est faite de vertèbres.','Le mot ressemble à « vertèbre ».']},
  {q:'Que devient un têtard en grandissant ?',a:'Une grenouille',c:['Une grenouille','Un poisson','Un lézard','Un serpent'],h:['Il vit d’abord dans l’eau.','Elle saute et coasse.']},
  {q:'Dans une chaîne alimentaire, qui est mangé par l’autre : l’herbe, le lapin, le renard ?',a:'Le renard mange le lapin qui mange l’herbe',c:['Le renard mange le lapin qui mange l’herbe','Le lapin mange le renard','L’herbe mange le lapin','Le renard mange l’herbe'],h:['Qui est herbivore ? Qui est carnivore ?','Le lapin aime les plantes, le renard chasse.']},
  {q:'Quelle est la première étape de la vie d’une plante ?',a:'La graine qui germe',c:['La graine qui germe','La fleur','Le fruit','Les feuilles mortes'],h:['Tout commence sous la terre.','On la plante pour faire pousser une plante.']}
 ],
 corps: [
  {q:'Combien avons-nous de sens ?',a:'5',c:['3','4','5','7'],h:['La vue, l’ouïe, l’odorat…','Compte aussi le goût et le toucher.']},
  {q:'Avec quel sens sent-on les odeurs ?',a:'L’odorat',c:['L’odorat','L’ouïe','La vue','Le toucher'],h:['On utilise le nez.','Pense à une bonne odeur de gâteau.']},
  {q:'L’ouïe, c’est le sens qui permet…',a:'d’entendre',c:['d’entendre','de voir','de goûter','de sentir'],h:['On utilise les oreilles.','Il sert à écouter la musique.']},
  {q:'À quoi sert le cœur ?',a:'À faire circuler le sang',c:['À faire circuler le sang','À digérer','À respirer','À penser'],h:['Il bat dans ta poitrine.','C’est une pompe.']},
  {q:'Quel organe nous permet de penser ?',a:'Le cerveau',c:['Le cerveau','Le cœur','L’estomac','Les poumons'],h:['Il est protégé par le crâne.','Il commande tout le corps.']},
  {q:'Où vont les aliments juste après avoir été avalés ?',a:'Dans l’œsophage puis l’estomac',c:['Dans l’œsophage puis l’estomac','Dans les poumons','Dans le cœur','Dans le cerveau'],h:['C’est le chemin de la digestion.','Un tuyau descend de la bouche vers le ventre.']},
  {q:'Combien de dents de lait a un enfant ?',a:'20',c:['10','20','32','50'],h:['Un adulte en a 32.','Un enfant en a moins qu’un adulte.']},
  {q:'Qu’est-ce qui permet de bouger les os ?',a:'Les muscles',c:['Les muscles','Les cheveux','Les ongles','La peau'],h:['Ils se contractent quand tu plies le bras.','Ils deviennent plus forts quand on fait du sport.']},
  {q:'Comment s’appelle l’ensemble des os du corps ?',a:'Le squelette',c:['Le squelette','Le cerveau','La peau','Le sang'],h:['On en voit parfois à Halloween.','Il tient le corps droit.']},
  {q:'Pourquoi faut-il se laver les mains avant de manger ?',a:'Pour enlever les microbes',c:['Pour enlever les microbes','Pour avoir les mains froides','Pour digérer plus vite','Pour avoir plus faim'],h:['Ils sont invisibles mais peuvent rendre malade.','Le savon les élimine.']},
  {q:'Combien de temps un enfant de 8 ans devrait-il dormir par nuit ?',a:'Environ 10 heures',c:['Environ 10 heures','2 heures','5 heures','20 heures'],h:['Le sommeil aide à grandir.','C’est plus que les adultes.']},
  {q:'Quel aliment apporte le plus de sucre ?',a:'Un bonbon',c:['Un bonbon','Une carotte','Du pain','Du poisson'],h:['Il faut en manger rarement.','Il colle aux dents !']},
  {q:'Pourquoi faut-il manger des fruits et des légumes ?',a:'Pour avoir des vitamines',c:['Pour avoir des vitamines','Pour avoir des caries','Pour dormir moins','Pour grossir vite'],h:['Ils nous aident à rester en bonne santé.','On conseille d’en manger 5 par jour.']},
  {q:'Avec quel organe sent-on le chaud et le froid ?',a:'La peau',c:['La peau','Les yeux','Les oreilles','Les dents'],h:['C’est le sens du toucher.','Elle couvre tout ton corps.']},
  {q:'Que se passe-t-il quand on court longtemps ?',a:'Le cœur bat plus vite',c:['Le cœur bat plus vite','Le cœur s’arrête','On respire moins','On a froid'],h:['Pose la main sur ta poitrine après une course.','Les muscles ont besoin de plus de sang.']},
  {q:'Pourquoi se brosser les dents ?',a:'Pour éviter les caries',c:['Pour éviter les caries','Pour les faire pousser','Pour mieux voir','Pour avoir faim'],h:['Les restes de sucre abîment les dents.','On le fait matin et soir.']}
 ],
 matiere: [
  {q:'Quels sont les trois états de l’eau ?',a:'Solide, liquide, gazeux',c:['Solide, liquide, gazeux','Chaud, tiède, froid','Bleu, vert, gris','Pluie, neige, vent'],h:['La glace, l’eau du robinet, la vapeur…','Ce sont des « états » de la matière.']},
  {q:'Comment appelle-t-on le passage de la glace à l’eau liquide ?',a:'La fusion',c:['La fusion','L’évaporation','La solidification','La condensation'],h:['On dit aussi que la glace « fond ».','Ça arrive quand il fait plus chaud.']},
  {q:'Que devient une flaque d’eau au soleil ?',a:'Elle s’évapore',c:['Elle s’évapore','Elle gèle','Elle grandit','Elle devient de la glace'],h:['L’eau devient invisible et monte dans l’air.','L’eau passe à l’état de vapeur.']},
  {q:'À quelle température l’eau bout-elle ?',a:'100 °C',c:['0 °C','37 °C','50 °C','100 °C'],h:['C’est très, très chaud.','À 0 °C, l’eau gèle. Pour bouillir, il faut beaucoup plus.']},
  {q:'Pourquoi des gouttes apparaissent-elles sur un verre très froid ?',a:'La vapeur de l’air se transforme en eau',c:['La vapeur de l’air se transforme en eau','Le verre fuit','Il pleut dans la cuisine','Le verre fond'],h:['L’air contient de la vapeur d’eau invisible.','Au contact du froid, la vapeur redevient liquide.']},
  {q:'D’où vient la pluie ?',a:'Des nuages',c:['Des nuages','Du soleil','De la lune','Du vent'],h:['Ils sont faits de minuscules gouttes d’eau.','Ils deviennent gris avant l’averse.']},
  {q:'Quelle matière flotte sur l’eau ?',a:'Le bois',c:['Le bois','Une pierre','Une clé en fer','Une bille en verre'],h:['Pense à un bateau ancien.','Les autres coulent au fond.']},
  {q:'Le sucre mis dans l’eau…',a:'se dissout',c:['se dissout','flotte toujours','devient du sel','devient solide'],h:['On ne le voit plus, mais l’eau est sucrée.','Pense à ton chocolat chaud.']},
  {q:'Quel matériau est transparent ?',a:'Le verre',c:['Le verre','Le bois','Le carton','Le fer'],h:['On voit à travers.','Les fenêtres en sont faites.']},
  {q:'L’air est-il de la matière ?',a:'Oui, même si on ne le voit pas',c:['Oui, même si on ne le voit pas','Non, il n’existe pas','Seulement quand il y a du vent','Seulement la nuit'],h:['On peut le sentir quand on souffle sur sa main.','On peut l’enfermer dans un ballon.']},
  {q:'Comment s’appelle l’eau quand elle est à l’état gazeux ?',a:'La vapeur d’eau',c:['La vapeur d’eau','La glace','La neige','La grêle'],h:['Elle sort de la casserole quand l’eau bout.','Elle est souvent invisible.']},
  {q:'Que devient l’eau mise au congélateur ?',a:'De la glace',c:['De la glace','De la vapeur','Du lait','Rien du tout'],h:['Il fait très froid dans un congélateur.','L’eau devient solide.']},
  {q:'Quel matériau vient des arbres ?',a:'Le bois',c:['Le bois','Le plastique','Le verre','Le fer'],h:['On coupe les troncs.','On en fait des meubles et du papier.']},
  {q:'Pourquoi faut-il économiser l’eau ?',a:'Parce que l’eau potable est précieuse',c:['Parce que l’eau potable est précieuse','Parce qu’elle est sale','Parce qu’elle est chaude','Pour qu’il pleuve moins'],h:['Beaucoup de gens dans le monde en manquent.','On ferme le robinet en se brossant les dents.']},
  {q:'Où trouve-t-on de l’eau salée ?',a:'Dans la mer',c:['Dans la mer','Dans le robinet','Dans la rivière','Dans la pluie'],h:['Si tu en bois en vacances, ça pique !','Les poissons de mer y vivent.']},
  {q:'Dans quel ordre l’eau voyage-t-elle dans la nature ?',a:'Mer → nuage → pluie → rivière',c:['Mer → nuage → pluie → rivière','Rivière → soleil → lune','Pluie → soleil → glace','Nuage → arbre → maison'],h:['C’est un grand cycle qui recommence toujours.','Le soleil fait évaporer l’eau de la mer.']}
 ],
 ciel: [
  {q:'Comment s’appelle notre planète ?',a:'La Terre',c:['La Terre','Mars','Le Soleil','La Lune'],h:['C’est la planète où nous vivons.','Elle est bleue vue de l’espace.']},
  {q:'Le Soleil est…',a:'une étoile',c:['une étoile','une planète','un satellite','une comète'],h:['Il produit sa propre lumière.','La nuit, on voit d’autres astres comme lui, très loin.']},
  {q:'Autour de quoi la Terre tourne-t-elle ?',a:'Autour du Soleil',c:['Autour du Soleil','Autour de la Lune','Autour de Mars','Elle ne tourne pas'],h:['Elle met un an à en faire le tour.','C’est l’étoile la plus proche de nous.']},
  {q:'Combien de temps met la Terre pour faire le tour du Soleil ?',a:'Un an',c:['Un jour','Une semaine','Un mois','Un an'],h:['C’est le temps entre deux anniversaires.','Pendant ce temps, on passe les 4 saisons.']},
  {q:'Pourquoi y a-t-il le jour et la nuit ?',a:'Parce que la Terre tourne sur elle-même',c:['Parce que la Terre tourne sur elle-même','Parce que le Soleil s’éteint','Parce que la Lune cache le Soleil','Parce que les nuages bougent'],h:['Elle fait un tour sur elle-même en 24 heures.','Le côté tourné vers le Soleil est dans le jour.']},
  {q:'Combien de temps dure un jour complet (jour et nuit) ?',a:'24 heures',c:['12 heures','24 heures','7 heures','100 heures'],h:['C’est le temps d’un tour de la Terre sur elle-même.','C’est 2 fois 12 heures.']},
  {q:'La Lune tourne autour…',a:'de la Terre',c:['de la Terre','du Soleil seulement','de Mars','de rien'],h:['C’est notre satellite.','On la voit la nuit depuis chez nous.']},
  {q:'Quelles sont les 4 saisons ?',a:'Printemps, été, automne, hiver',c:['Printemps, été, automne, hiver','Lundi, mardi, mercredi, jeudi','Matin, midi, soir, nuit','Pluie, neige, vent, soleil'],h:['Il y en a 4 dans une année.','La rentrée a lieu au début de l’automne.']},
  {q:'En quelle saison fait-il le plus chaud chez nous ?',a:'L’été',c:['L’été','L’hiver','L’automne','Le printemps'],h:['C’est la saison des grandes vacances.','On va à la plage.']},
  {q:'Où le Soleil se lève-t-il ?',a:'À l’est',c:['À l’est','À l’ouest','Au nord','Au sud'],h:['Il se couche à l’ouest.','C’est le contraire de l’ouest.']},
  {q:'Quelle est la planète la plus proche du Soleil ?',a:'Mercure',c:['Mercure','La Terre','Jupiter','Neptune'],h:['Son nom ressemble à un dieu messager.','Ce n’est pas la nôtre.']},
  {q:'Quelle est la plus grande planète du système solaire ?',a:'Jupiter',c:['Jupiter','La Terre','Mars','Mercure'],h:['Elle est géante et faite de gaz.','Elle a une grande tache rouge.']},
  {q:'Pourquoi la Lune brille-t-elle la nuit ?',a:'Elle renvoie la lumière du Soleil',c:['Elle renvoie la lumière du Soleil','Elle a des lampes','Elle est en feu','Elle produit sa lumière'],h:['La Lune n’est pas une étoile.','Elle est comme un miroir.']},
  {q:'Quel instrument sert à observer les étoiles ?',a:'Un télescope',c:['Un télescope','Un thermomètre','Un microscope','Une boussole'],h:['Il fait voir de très loin.','Le microscope, lui, sert à voir le tout petit.']},
  {q:'Quelle planète est surnommée « la planète rouge » ?',a:'Mars',c:['Mars','Vénus','Saturne','La Terre'],h:['Son sol est couvert de poussière rouge.','Des robots y ont été envoyés.']},
  {q:'Quelle planète a de grands anneaux ?',a:'Saturne',c:['Saturne','Mars','Mercure','La Terre'],h:['On la dessine souvent avec un grand cercle autour.','Ses anneaux sont faits de glace et de cailloux.']}
 ],
 objets: [
  {q:'Qu’est-ce qui fait fonctionner une lampe de poche ?',a:'Une pile',c:['Une pile','De l’eau','Du sable','Un aimant'],h:['Elle donne de l’électricité.','On la change quand la lampe ne marche plus.']},
  {q:'Pour qu’une ampoule s’allume, le circuit électrique doit être…',a:'fermé',c:['fermé','ouvert','mouillé','coupé'],h:['Le courant doit pouvoir faire tout le tour.','Un interrupteur sur « marche » ferme le circuit.']},
  {q:'Quelle matière laisse passer le courant électrique ?',a:'Le métal',c:['Le métal','Le plastique','Le bois','Le caoutchouc'],h:['Les fils électriques sont faits de cuivre.','On dit que c’est un conducteur.']},
  {q:'Pourquoi ne faut-il jamais mettre les doigts dans une prise ?',a:'L’électricité est dangereuse',c:['L’électricité est dangereuse','Ça salit la prise','Ça use la prise','Ça éteint la lumière'],h:['Le courant des prises est très fort.','On peut se faire électrocuter.']},
  {q:'À quoi sert un interrupteur ?',a:'À ouvrir ou fermer le circuit',c:['À ouvrir ou fermer le circuit','À produire l’électricité','À refroidir la lampe','À changer la couleur'],h:['On appuie dessus pour allumer ou éteindre.','Il coupe ou laisse passer le courant.']},
  {q:'Quel objet est attiré par un aimant ?',a:'Une épingle en fer',c:['Une épingle en fer','Une bille en verre','Un bouchon en liège','Une gomme'],h:['L’aimant attire le fer.','Cherche l’objet en métal.']},
  {q:'À quoi sert une boussole ?',a:'À trouver le nord',c:['À trouver le nord','À mesurer la température','À peser','À voir de loin'],h:['Son aiguille est un petit aimant.','Les marins l’utilisent pour s’orienter.']},
  {q:'Quel instrument mesure la température ?',a:'Le thermomètre',c:['Le thermomètre','La balance','La règle','Le chronomètre'],h:['On l’utilise quand on a de la fièvre.','« Thermo » veut dire chaleur.']},
  {q:'Quel instrument sert à peser ?',a:'La balance',c:['La balance','Le thermomètre','La règle','La montre'],h:['On l’utilise pour la cuisine.','On mesure les kilos.']},
  {q:'Une roue sert à…',a:'faire rouler un objet',c:['faire rouler un objet','faire de la lumière','faire du bruit','faire du froid'],h:['Pense au vélo et à la voiture.','Elle est ronde.']},
  {q:'Quelle énergie fait tourner une éolienne ?',a:'Le vent',c:['Le vent','La pluie','La neige','La Lune'],h:['Ses grandes pales tournent dans l’air.','Elle aime les jours où ça souffle.']},
  {q:'Que fait un panneau solaire ?',a:'Il transforme la lumière du Soleil en électricité',c:['Il transforme la lumière du Soleil en électricité','Il fait pleuvoir','Il refroidit la maison','Il fait du vent'],h:['On en voit sur certains toits.','Il a besoin du soleil.']},
  {q:'Pourquoi faut-il éteindre la lumière en sortant d’une pièce ?',a:'Pour économiser l’énergie',c:['Pour économiser l’énergie','Pour protéger l’ampoule du froid','Pour faire peur','Pour réchauffer la pièce'],h:['L’électricité ne doit pas être gaspillée.','C’est un bon geste pour la planète.']},
  {q:'Quel objet utilise un levier pour soulever ?',a:'Une brouette',c:['Une brouette','Une bouteille','Un ballon','Une chaise'],h:['Elle aide le jardinier à porter de lourdes charges.','Elle a une roue et deux bras.']},
  {q:'Quelle matière ne laisse PAS passer le courant ?',a:'Le plastique',c:['Le plastique','Le cuivre','Le fer','L’aluminium'],h:['On en entoure les fils électriques pour se protéger.','On dit que c’est un isolant.']},
  {q:'Que faut-il faire d’une pile usagée ?',a:'La déposer dans un bac de recyclage',c:['La déposer dans un bac de recyclage','La jeter dans la nature','La manger','La mettre dans l’eau'],h:['Elle contient des produits dangereux pour la nature.','Les magasins ont souvent une boîte spéciale.']}
 ]
}
};
