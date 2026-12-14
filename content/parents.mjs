import { inclusionPages } from './inclusion-pages.mjs';

export const updated = '2026-12-14';

export const faq = [
  {
    question:'Mon enfant ne reconnaît pas encore les lettres. Par où commencer ?',
    answer:'Dans Jouer, choisissez la première activité de lettres. L’enfant retrouve une forme parmi deux cartes, même s’il ne sait pas la nommer. Si une histoire l’attire davantage, ouvrez Lire et écoutez la première page ensemble.'
  },
  {
    question:'Quelle différence entre Jouer, Apprendre et Lire ?',
    answer:'Jouer propose une mission de huit exercices. Apprendre permet de toucher une lettre, une syllabe ou un mot pour l’écouter librement. Lire ouvre les histoires du compagnon choisi. Vous pouvez passer de la découverte à une histoire sans avoir terminé une mission.'
  },
  {
    question:'Comment trouver les 36 histoires ?',
    answer:'Chaque compagnon a six histoires. À l’accueil, touchez le personnage pour choisir Lola la licorne, Arthur le chevalier, Alma la princesse, Malo le pirate, Naya la sirène ou Pico le dragon. Revenez à l’accueil puis touchez Lire. Changer de compagnon conserve le niveau de jeu et les marque-pages.'
  },
  {
    question:'À quoi servent le livre ouvert et la loupe ?',
    answer:'Le livre ouvert lit deux ou trois phrases à la suite. La loupe montre un mot à la fois, puis la phrase entière. Le livre est sélectionné à la première visite. Le navigateur retient ensuite le dernier mode choisi.'
  },
  {
    question:'Comment réécouter une seule phrase ?',
    answer:'En mode Livre, touchez directement la phrase. Pour entendre toute la page, touchez le haut-parleur sous le texte. La flèche de droite change de page et l’étoile termine l’histoire.'
  },
  {
    question:'Pourquoi le « e » de « perle » est-il gris ?',
    answer:'La loupe montre les deux groupes écrits « per · le ». Le « e » final reste visible en gris. La voix prononce « perle » en une syllabe et les deux groupes s’éclairent ensemble. Le « l » s’entend bien.'
  },
  {
    question:'Pourquoi la couleur avance-t-elle parfois avant la voix ?',
    answer:'Le lecteur utilise les repères transmis par la voix du navigateur. Il estime le rythme des syllabes entre ces repères. Si la voix n’en fournit aucun, le décalage peut être plus marqué. Essayez une autre voix française ou passez à la loupe.'
  },
  {
    question:'Que faire si la voix est absente ou prononce mal un mot ?',
    answer:'Vérifiez le volume et le bouton du son. Ouvrez les réglages, puis « Pour les adultes » et « Voix et rythme ». Écoutez un exemple et essayez une autre voix française si elle est disponible. Vous pouvez aussi couper le son et lire vous-même.'
  },
  {
    question:'Les lettres sont-elles lues par leur nom ou par leur son ?',
    answer:'Dans Apprendre, la voix dit le nom des 26 lettres. Par exemple, elle dit « bé » pour B. Dans Jouer, les exercices de premiers sons utilisent notamment les voyelles a, i, o et u et des mots entiers à comparer. Toutes les consonnes ne sont pas proposées en sons isolés.'
  },
  {
    question:'Comment adapter la difficulté des missions ?',
    answer:'Pendant un exercice, touchez « Mon niveau ». Le signe moins propose une étape plus facile et le signe plus une étape plus difficile. Regardez l’exemple avec l’enfant. Ce choix concerne les exercices. Les histoires restent accessibles quel que soit le niveau.'
  },
  {
    question:'Pourquoi les exercices se ressemblent-ils ?',
    answer:'Une mission varie les exemples en gardant un même niveau de difficulté. Les exercices les moins vus reviennent en priorité. Quand l’enfant reprend une mission enregistrée, il retrouve les exercices déjà choisis.'
  },
  {
    question:'Que se passe-t-il en cas d’erreur ?',
    answer:'L’enfant peut réessayer sans perdre de point ni de vie. Pour obtenir un indice, touchez « Aide-moi », le bouton où le compagnon apparaît avec un point d’interrogation. Si le geste pose problème, montrez-le une fois, puis laissez l’enfant essayer sur un autre exemple.'
  },
  {
    question:'Comment retrouver une lecture interrompue ?',
    answer:'Sur le même navigateur, choisissez le même compagnon et rouvrez le livre marqué d’un signet. Une étoile indique une histoire terminée. Les marque-pages restent sur cet appareil et ne sont pas synchronisés.'
  },
  {
    question:'Peut-on utiliser Azyl.it avec plusieurs élèves ?',
    answer:'Oui, pour une activité collective ou accompagnée. Les résultats et les marque-pages sont communs aux utilisateurs d’un même profil de navigateur. Les guides Enseignants, AESH et ULIS proposent des exemples de séances et expliquent les limites du suivi.'
  },
  {
    question:'Azyl.it couvre-t-il tout le programme du CP au CM2 ?',
    answer:'La couverture est partielle. Azyl.it propose des exercices et des histoires à choisir avec l’enfant. Les résultats ne permettent ni de déterminer son niveau scolaire ni de poser un diagnostic. Le site ne remplace pas un enseignement ou un accompagnement spécialisé.'
  }
];

export const teacherFAQ = [
  {
    question:'Comment travailler une syllabe en classe ?',
    answer:'Dans Apprendre, faites écouter « mi » dans « midi » et « fourmi ». Demandez si le son se trouve au début ou à la fin. Proposez ensuite « ami » sur papier et laissez l’élève montrer le groupe de lettres.'
  },
  {
    question:'Puis-je préparer une mission pour un objectif précis ?',
    answer:'Oui, lorsque le catalogue contient assez d’exercices pour cet objectif. Les fiches et la préparation locale d’une mission sont disponibles en version à relire avec votre équipe. La sélection concerne la prochaine mission sur cet appareil.'
  },
  {
    question:'Comment savoir si un élève a lu seul ?',
    answer:'Une étoile indique que l’élève a atteint la fin du livre. Pour observer sa lecture, coupez le son et proposez une phrase courte, puis demandez ce qui se passe. Le site ne reconnaît pas la parole et ne calcule aucun score de fluence.'
  }
];

export const pages = [
  {
    path:'/parents/', audience:'POUR LES PARENTS',
    title:'Apprendre à lire à la maison avec 36 histoires | Azyl.it',
    description:'Choisissez une histoire en français, écoutez une phrase avec votre enfant et découvrez comment l’aider à déchiffrer un mot avec la loupe.',
    heading:'Lire une première histoire ensemble',
    intro:'Votre enfant veut savoir pourquoi le casque d’Arthur miaule ? Ouvrez Lire et choisissez « Le casque qui miaule ». Vous pouvez écouter une page, chercher un indice et garder la suite pour demain.',
    sections:[
      {heading:'Que choisir sur l’accueil ?', list:[
        'Lire ouvre six histoires pour le compagnon affiché. Touchez le personnage sur l’accueil pour en choisir un autre et découvrir les 36 histoires en français.',
        'Apprendre laisse l’enfant explorer à son rythme. Touchez une syllabe comme « ma », puis écoutez « maman » ou « matin ».',
        'Jouer propose huit petits exercices. Si votre enfant débute, commencez par retrouver une lettre parmi deux cartes.'
      ]},
      {heading:'Une première lecture avec Arthur', example:true, list:[
        'Choisissez Arthur le chevalier, puis Lire et la couverture avec le casque. Gardez le livre ouvert sélectionné pour écouter la page.',
        'Quand l’enfant entend « Miaou ! », attendez avant de tourner la page. Demandez « À ton avis, qui se cache là ? » Un geste ou un dessin peut suffire.',
        'Un peu plus loin, le casque avance sur quatre pattes. Demandez quel détail a donné une idée à l’enfant. Tournez la page ensemble pour vérifier.'
      ]},
      {heading:'Un mot résiste ? Essayez la loupe', paragraphs:[
        'Touchez la loupe pour revenir au détail des mots. La flèche de droite avance d’un mot, puis permet de retrouver la phrase entière. Le haut-parleur répète ce qui est affiché.',
        'Dans « La perle perdue » avec Naya, la loupe montre « per · le » et grise le « e » final. Dites le mot naturellement. L’enfant peut suivre les lettres avec son doigt sans ajouter un son à la fin.'
      ],links:[{label:'Comprendre les syllabes écrites et les sons',href:'/demarche/'}]},
      {heading:'Peut-on lire la même histoire plusieurs fois ?', paragraphs:[
        'Oui. La première fois, laissez votre enfant écouter. La fois suivante, proposez-lui de dire la dernière phrase ou de raconter la surprise avec ses mots. S’il préfère simplement réécouter une phrase, il peut la toucher en mode Livre.',
        'Pour faire une pause, revenez aux couvertures avec le bouton en forme de livres. Un signet indique où reprendre sur ce navigateur. Après la dernière page, l’étoile marque la fin du livre.'
      ],links:[{label:'Retrouver les marque-pages et les réglages',href:'/donnees/'},{label:'Ajuster la voix et la taille des lettres',href:'/accessibilite/'}]}
    ]
  },
  {
    path:'/demarche/', audience:'NOTRE DÉMARCHE',
    title:'Des lettres aux histoires, la lecture guidée | Azyl.it',
    description:'Découvrez le lien entre lettres, sons, syllabes écrites et lecture de phrases. Des exemples pour passer du déchiffrage à la compréhension d’une histoire.',
    heading:'Du son entendu à l’histoire comprise',
    intro:'Un enfant peut reconnaître « mi » dans « fourmi » et avoir besoin d’aide pour raconter ce que fait la fourmi. Azyl.it permet de travailler ces deux questions séparément ou dans une même lecture.',
    sections:[
      {heading:'Trois façons de travailler un même mot', example:true, list:[
        'Dans Apprendre, écoutez « mi », puis « fourmi ». Demandez à l’enfant de lever la main quand il entend « mi ».',
        'Dans Jouer, choisissez une mission de syllabes pour reconnaître des groupes de lettres à l’écoute. Les mots proposés peuvent varier.',
        'Dans Lire, choisissez Arthur et « Le petit pont ». À la phrase « Une fourmi attend », demandez ce qui l’empêche de passer.'
      ]},
      {heading:'Le nom d’une lettre et le son dans un mot', paragraphs:[
        'L’alphabet donne le nom des lettres. On y entend « bé » pour B. Dans « bateau », on entend « ba » en début de mot. Vous pouvez prononcer le mot lentement et montrer les lettres qui correspondent à ce que l’enfant entend.',
        'Les jeux de premiers sons proposent notamment l’écoute de voyelles, la recherche d’un intrus et le comptage de sons dans des mots. Le catalogue ne couvre pas encore tous les sons isolés.'
      ]},
      {heading:'Pourquoi « perle » se lit en une seule fois', paragraphs:[
        'En mode Mot à mot, la loupe indique des groupes écrits. Dans « per · le », le « l » se prononce et le « e » final reste muet. Les deux groupes se colorent ensemble quand la voix dit « perle ». Dans « Lo · la », les deux syllabes s’entendent successivement.',
        'En mode Livre, la phrase conserve son orthographe habituelle. La couleur accompagne la voix. Selon les repères fournis par le navigateur, le rythme du surlignage peut être approximatif.'
      ]},
      {heading:'Passer du déchiffrage au récit', paragraphs:[
        'Après avoir lu les mots un à un, revenez à la phrase. Demandez à l’enfant de montrer le personnage ou de raconter ce qui vient de changer. Pour aller plus loin, proposez-lui d’imaginer la suite avant de tourner la page.',
        'Les exercices avancés permettent aussi de séparer les mots d’une phrase, de remettre des événements dans l’ordre et de pratiquer la lecture flash avec ou sans minuterie. Ces activités se trouvent dans Jouer.'
      ]},
      {heading:'Choisir la suite avec l’enfant', paragraphs:[
        'Dans les premières étapes, après deux missions consécutives avec au moins sept réponses autonomes sur huit, une étape plus difficile peut être proposée. Vous gardez le choix du niveau. Ce repère interne ne mesure pas la maîtrise de la lecture.',
        'Les ressources du Conseil scientifique de l’éducation nationale donnent des repères sur l’enseignement de la lecture. Elles ne constituent pas une validation du site. La couverture des apprentissages du CP au CM2 reste partielle.'
      ],links:[
        {label:'Enseigner la lecture, pourquoi et comment ça marche ?',href:'https://www.csen.education.gouv.fr/enseigner-la-lecture-pourquoi-et-comment-ca-marche/'},
        {label:'Faciliter l’apprentissage de la lecture et de l’écriture',href:'https://www.csen.education.gouv.fr/publications/faciliter-apprentissage-lecture-ecriture/'}
      ]}
    ]
  },
  {
    path:'/enseignants/', audience:'POUR LES ENSEIGNANTS',
    title:'Lecture au CP et au CE1, jeux et histoires en classe | Azyl.it',
    description:'Préparez dix minutes de lecture guidée en classe. Travaillez une syllabe, faites chercher un indice dans une histoire et observez ce que l’élève lit seul.',
    heading:'Préparer une courte séance de lecture en classe',
    intro:'Choisissez un objectif observable, comme retrouver une syllabe ou justifier une hypothèse avec un indice du texte. Les 36 histoires et les exercices peuvent servir de supports au CP, au CE1 ou selon les besoins de l’élève.',
    faq:teacherFAQ,
    sections:[
      {heading:'Dix minutes avec « Le trésor rond »', example:true, paragraphs:[
        'L’objectif est de chercher ce qui se cache dans le sable en s’appuyant sur le récit. Choisissez Malo le pirate, puis Lire et la couverture avec un œuf. Pour garder la surprise, demandez d’abord ce que laisse deviner la couverture.'
      ],list:[
        'Deux minutes. Lisez le titre et recueillez deux hypothèses. Gardez-les au tableau, même si les élèves ne sont pas d’accord.',
        'Quatre minutes. Écoutez les six premières pages. Touchez « Un trésor tout rond ! » pour réécouter la phrase. Demandez « Quel mot nous renseigne sur sa forme ? »',
        'Deux minutes. Passez à la septième page. Écoutez les petits coups. Que pourrait contenir ce trésor ? Faites préciser ce que le bruit ajoute à l’indice précédent.',
        'Deux minutes. Découvrez la tortue. Invitez un élève à raconter la scène en reprenant les deux indices, puis à expliquer ce qui lui a fait changer d’avis.'
      ]},
      {heading:'Écouter, déchiffrer, puis essayer seul', paragraphs:[
        'Le livre ouvert lit une page de deux ou trois phrases. Touchez une phrase pour la réécouter. La loupe permet d’isoler un mot et d’observer ses groupes de lettres. Revenez ensuite au texte et coupez le son pour proposer une relecture.',
        'Pour distinguer lecture et mémorisation, écrivez une nouvelle phrase au tableau, par exemple « Le ballon est rond. » Demandez à l’élève de retrouver « rond », puis de lire la phrase s’il le souhaite.'
      ]},
      {heading:'Préparer une mission de huit exercices', paragraphs:[
        'Dans les réglages, ouvrez « Pour les adultes » puis « Préparer une séance et lire les fiches ». Consultez les prérequis, les exemples et les difficultés possibles. Vérifiez la prononciation sur l’appareil prévu avant la séance.',
        'Jouer propose des exercices de lettres, de sons, de syllabes et d’assemblage. Les activités avancées incluent la lecture flash, la séparation des mots et la remise en ordre de récits. Apprendre permet d’explorer librement les exemples.',
        'L’enfant peut aussi commencer sans compte enseignant et sans attendre une validation adulte.'
      ]},
      {heading:'Que noter après la séance ?', paragraphs:[
        'Distinguez le geste, le déchiffrage et la compréhension. Vous pourriez écrire « L’élève retrouve le mot rond après réécoute et explique le bruit sans aide. » À la prochaine séance, proposez un autre mot à repérer.',
        'Ouvrez « Historique des exercices » dans les réglages adultes. Un bilan local regroupe les résultats par objectif travaillé. Il distingue les réponses sans aide supplémentaire des réponses accompagnées. Les 40 derniers exercices sont visibles en détail. Les lectures de la bibliothèque ne sont pas notées.'
      ]},
      {heading:'Sur une tablette partagée', paragraphs:[
        'Un seul profil est actuellement stocké par navigateur. Les élèves partagent les résultats, les réglages et les marque-pages. Gardez vos observations individuelles séparément. Le site ne propose ni tableau de bord de classe ni attribution de travail à distance.',
        'Les exemples sont à adapter à la classe. Les contenus et la voix restent à vérifier avec les élèves. Le bilan ne constitue pas une évaluation étalonnée.'
      ],links:[
        {label:'Comprendre la sauvegarde et l’export',href:'/donnees/'},
        {label:'Évaluer pour mieux aider, une ressource du Conseil scientifique de l’éducation nationale',href:'https://www.csen.education.gouv.fr/publications/evaluer-pour-mieux-aider/'}
      ]}
    ]
  },
  {
    path:'/accessibilite/', audience:'CONFORT DE LECTURE',
    title:'Lecture avec audio, syllabes et réglages du texte | Azyl.it',
    description:'Repérez les boutons du lecteur, ajustez la taille des lettres et les espacements, choisissez une voix française et apprenez à réécouter une phrase.',
    heading:'Ajuster le texte et la voix pour lire à son rythme',
    intro:'Si l’enfant perd sa ligne, commencez par lui demander de montrer où il en était. Essayez ensuite un seul changement, comme espacer les lignes ou écouter une phrase de nouveau.',
    sections:[
      {heading:'Se repérer dans le lecteur', list:[
        'Le livre ouvert affiche deux ou trois phrases par page. La loupe montre un seul mot à la fois, puis la phrase complète.',
        'Les flèches permettent de revenir ou d’avancer. Le haut-parleur sous le texte rejoue le passage. Dans le livre ouvert, toucher une phrase relance uniquement cette phrase.',
        'Les livres rangés ramènent aux couvertures. L’étoile termine l’histoire et la flèche circulaire permet de la recommencer.',
        'Au clavier, utilisez la touche Tabulation pour passer d’un bouton à l’autre, puis Entrée ou Espace pour l’activer.'
      ]},
      {heading:'Quand le texte paraît trop serré', example:true, paragraphs:[
        'Ouvrez la roue dentée. Essayez d’abord une taille de lettres différente sur la même page. Si le regard passe d’une ligne à l’autre, ouvrez « Pour les adultes » et augmentez l’interligne. Un texte plus grand peut aussi nécessiter davantage de défilement.',
        'Vous pouvez modifier l’espacement des lettres et la police. Andika, Lexend et OpenDyslexic dépendent des polices installées sur l’appareil. À défaut, le navigateur utilise une police sans empattement.'
      ]},
      {heading:'Quand la voix va trop vite', paragraphs:[
        'Dans « Pour les adultes », ouvrez « Voix et rythme » pour essayer les voix françaises disponibles. Les trois vitesses proposées concernent les consignes et les exercices. Les livres utilisent leur propre débit lent.',
        'Avec la loupe, l’enfant décide quand passer au mot suivant. Si la voix gêne sa lecture, coupez le son en haut de l’écran. Le haut-parleur sous le texte réactive le son pour réécouter.'
      ]},
      {heading:'Quand la couleur et le son se décalent', paragraphs:[
        'Le surlignage utilise les débuts de mots signalés par la voix et estime la durée des syllabes. Certaines voix ne fournissent aucun repère. Si la couleur gêne l’enfant, essayez une autre voix ou suivez la phrase du doigt avec le son coupé.',
        'Si le son manque, vérifiez le volume et essayez d’ouvrir le site dans le navigateur principal de l’appareil. La lecture audio nécessite une voix française disponible.'
      ]},
      {heading:'Adapter les exercices de Jouer', paragraphs:[
        'Selon l’exercice, les réglages avancés permettent de limiter les choix, de montrer les lettres muettes ou d’utiliser un guide de ligne. Certaines activités nécessitent au moins trois cartes. La lecture flash peut se faire sans minuterie.',
        'Dans les histoires, la loupe affiche directement les groupes écrits et grise certaines lettres muettes. Les réglages des exercices ne commandent pas ces repères.'
      ],links:[{label:'Essayer une lecture accompagnée',href:'/aesh/'}]}
    ]
  },
  {
    path:'/donnees/', audience:'DONNÉES ET PROGRESSION',
    title:'Marque-pages, historique et données locales | Azyl.it',
    description:'Retrouvez une histoire ou une mission, consultez les résultats, exportez les exercices ou effacez les données enregistrées dans le navigateur.',
    heading:'Où retrouver une lecture ou une mission ?',
    intro:'Azyl.it garde les marque-pages, les réglages et la progression dans le navigateur utilisé. Pour retrouver votre place, ouvrez le site sur le même appareil, dans le même profil de navigateur.',
    sections:[
      {heading:'Reprendre une histoire', example:true, paragraphs:[
        'Retrouvez le compagnon de l’histoire, puis touchez Lire. Le signet repère une histoire en cours. L’étoile indique un livre terminé. Ouvrir à nouveau ce livre relance la première page.',
        'Chaque livre a son propre marque-page. Le navigateur retient aussi le dernier mode choisi. En mode Livre, la lecture reprend au début de la page qui contient le passage enregistré. Avec la loupe, elle reprend à l’étape mémorisée.'
      ]},
      {heading:'Reprendre une mission après avoir fermé la page', paragraphs:[
        'Si vous fermez la page en cours de mission, rouvrez le site dans le même navigateur et choisissez Continuer. Attention, toucher la maison pendant un exercice arrête la mission et efface sa position. Les exercices déjà terminés restent dans l’historique.',
        'Le navigateur conserve aussi le compagnon, le niveau de jeu, les aides visuelles, le son, la voix choisie et l’objectif éventuellement préparé pour une prochaine mission.'
      ]},
      {heading:'Consulter ou télécharger les résultats', paragraphs:[
        'Ouvrez les réglages, puis « Pour les adultes » et « Historique des exercices ». Le bilan regroupe les résultats par objectif. Les 40 derniers exercices apparaissent en détail. Le navigateur conserve jusqu’à 2 000 résultats, puis remplace les plus anciens.',
        'Les résultats indiquent notamment la date, les tentatives et les aides utilisées. Une option permet de conserver la durée de certains exercices de lecture dont l’enfant signale la fin. Les histoires de Lire ne donnent pas de note.',
        'Le fichier JSON téléchargé contient l’historique des exercices, les groupes de missions et le bilan. Il ne contient pas les marque-pages et ne permet pas de restaurer un profil.'
      ]},
      {heading:'Utiliser un appareil partagé', paragraphs:[
        'Les personnes qui utilisent le même profil de navigateur retrouvent les mêmes résultats et réglages. Choisir un autre compagnon ne crée pas de nouveau profil. Le site ne demande ni nom ni adresse électronique pour commencer.',
        'Il n’y a pas de synchronisation entre appareils. Si le navigateur bloque le stockage ou efface les données à la fermeture, la progression peut disparaître.'
      ]},
      {heading:'Ce qui dépend du navigateur', paragraphs:[
        'Les exercices et les marque-pages sont enregistrés localement. Pour lire à voix haute, le site utilise la synthèse vocale du navigateur. Selon la voix choisie, le texte peut être traité sur l’appareil ou par un service du fournisseur de la voix.',
        'L’application ne charge ni publicité, ni outil de mesure d’audience, ni police distante. Les pages d’information restent consultables sans JavaScript.'
      ]},
      {heading:'Effacer les données du site', paragraphs:[
        'Dans « Pour les adultes », choisissez « Gérer les données locales », puis confirmez « Effacer ma progression ». Cette opération supprime notamment les marque-pages, les réglages et les résultats de ce profil. Elle ne supprime pas les fichiers déjà téléchargés.',
        'Effacer les données du site dans le navigateur supprime aussi la progression locale. Azyl.it ne propose pas de récupération à distance.'
      ]}
    ]
  },
  {
    path:'/questions/', audience:'QUESTIONS FRÉQUENTES',
    title:'Questions sur les histoires, les jeux et la voix | Azyl.it',
    description:'Des réponses pour commencer à lire, choisir un compagnon, retrouver une histoire, comprendre les lettres grisées et régler le son sur Azyl.it.',
    heading:'Vos questions sur la lecture et les jeux',
    intro:'Choisissez une question dans le sommaire pour accéder directement à la réponse. Vous pouvez aussi parcourir les exemples avec votre enfant.',
    sections:[], faq
  },
  ...inclusionPages
];

export const legacyRedirects = Object.fromEntries(['demarche','accessibilite','donnees','questions'].flatMap(name=>[[`/parents/${name}`,`/${name}/`],[`/parents/${name}/`,`/${name}/`]]));
const adultNavigationOrder=['/demarche/','/parents/','/enseignants/','/aesh/','/ulis/','/accessibilite/','/donnees/','/questions/'];
const navigationLabels=['Notre démarche','Parents','Enseignants','AESH','ULIS','Accessibilité','Données','Questions'];
for(const page of pages)page.navLabel=navigationLabels[adultNavigationOrder.indexOf(page.path)];
pages.sort((a,b)=>adultNavigationOrder.indexOf(a.path)-adultNavigationOrder.indexOf(b.path));
