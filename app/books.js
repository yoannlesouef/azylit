import { writtenParts } from './pronunciation.js';

const stories = {
unicorn: [
`Le nuage rose
☁️ Lumi voit un nuage.
🩷 Il est rose.
💧 Une goutte tombe.
👃 Quel drôle de parfum !
🦄 Lumi tend le nez.
💧 Ploc, sur le bout du nez !
👀 La goutte est rose aussi.
👅 Lumi la goûte.
🍓 Ça sent la fraise !
🥛 Vite, un verre !
🥛 Mais le verre reste vide.
☁️ Le nuage a filé !
🌳 Lumi fouille le bois.
👂 Elle entend un petit rire.
🌿 Une corne sort du buisson.
🦄 Une petite licorne se cache.
☁️ Sur sa tête, un nuage !
🥛 Lumi sort un second verre.`,
`La lune au bain
🌙 La lune brille.
🦄 Lumi la voit.
🪷 Elle flotte sur la mare.
🐸 Une grenouille saute.
💦 La lune se brise !
😮 Mille bouts de lune flottent.
🐸 La grenouille se cache.
🦄 Lumi veut les réunir.
🍃 Elle prend une grande feuille.
🌊 Mais les bouts fuient !
🤫 Un hibou chuchote un secret.
🦉 Ne bouge plus du tout…
🦄 Lumi retient son souffle.
🐸 La grenouille aussi.
🌕 Tout se calme.
✨ La lune revient.
🐸 Un petit nez sort de l’eau.
🌙 La lune lui fait un clin d’œil.`,
`Le ruban du vent
🎀 Lumi porte un ruban.
🌬️ Le vent souffle.
🪁 Le ruban vole.
🦄 Lumi part au galop.
🌾 Le blé lui chatouille le nez.
💨 Atchoum !
🔍 Où est le ruban ?
🌳 Il pend à une branche.
🐦 Un merle le tire.
🎀 Lumi tire de son côté.
🐦 Le merle tient bon.
👂 Un cri monte des feuilles.
🥚 Un œuf roule sur la branche !
🦄 Lumi tend son ruban.
🎀 Juste à temps !
🥚 L’œuf se pose au creux du tissu.
🪺 Le merle fait un nid.
🎀 Quel joli nid !
🐣 Une petite tête passe par le nœud.`,
`Le bal des fleurs
🌷 Une fleur se penche.
🦄 Lumi la salue.
🌻 Deux fleurs se penchent.
🤔 Que font les fleurs ?
🌷 Chut, le vent se tait.
🌻 Toutes les fleurs se figent.
🦄 Lumi se penche aussi.
🌱 Sous terre, ça tape !
🥁 Boum, boum, boum…
🌱 Une bosse monte sous la mousse.
🐭 Un museau sort du sol.
🥁 Une taupe joue du tambour !
🎶 Le vent joue un air.
💃 Les fleurs dansent !
🦄 Lumi tourne aussi.
🌷 Mais qui va mener le bal ?
🐾 La taupe tend la patte.
🦄 Lumi la prend.
🌼 Le pré est en fête.`,
`La trace en or
🐾 Une trace brille.
🦄 Lumi la suit.
🌲 Elle passe sous un pin.
🍄 Elle longe un gros champignon.
🌊 Au bord du lac, plus rien.
🦄 Lumi regarde sous une feuille.
🐾 Une trace, puis deux, puis trois !
🌳 Elles montent le long du tronc.
👂 Quelque chose glisse sur une branche…
🍂 Une feuille tombe sur Lumi.
🐌 Un escargot avance.
✨ Son dos luit.
🌟 Il dessine une étoile.
🦄 Lumi fait un vœu.
🌠 Elle rêve de voler.
🐌 Son ami lui montre le lac.
🌌 Le ciel brille dans l’eau.
🦄 Lumi saute de pierre en pierre.
✨ Elle court parmi les étoiles !`,
`La nuit sans bruit
🌌 La nuit tombe.
🦄 Lumi ne dort pas.
👂 Elle écoute le bois.
🌲 Un bruit vient du creux du pin.
👂 Toc, toc…
🦄 Lumi frappe deux fois.
🌲 Toc, toc !
😮 Qui lui répond dans le noir ?
🦉 Un hibou chante.
🍃 Une feuille craque.
💧 Une goutte danse.
🦄 Lumi frappe trois fois.
🌲 Toc, toc, toc !
🌙 La lune éclaire le trou.
🐦 Un petit pic sort la tête.
🎵 Lumi tape du pied.
🐦 Le pic suit le rythme.
🎵 Quel joli concert !
💤 Lumi ferme les yeux.
👂 Un dernier toc, tout doux.`
],
knight: [
`Le petit pont
🏰 Arthur sort du fort.
🌊 Le pont est cassé.
🌊 La pluie a tout emporté.
👂 Un cri monte de la rive.
🐜 Une fourmi attend.
🐜 Son bébé dort en face.
🪵 Arthur cherche une planche.
🏰 Le fort est bien trop loin.
💨 Le vent fait voler sa cape.
🍃 Une feuille colle à son nez.
🍃 Arthur pose une feuille.
🌊 La feuille part au fil de l’eau !
🖐️ Arthur la rattrape.
🪨 Il bloque les deux bouts.
🐜 Une patte, puis deux…
🐜 La fourmi passe.
🐜 Puis cent fourmis !
🐜 Le bébé ouvre un œil.
🌉 Quel monde sur ce petit pont !`,
`Le casque qui miaule
🪖 Arthur prend son casque.
🐱 Miaou !
👀 Arthur regarde.
🪖 Le casque est vide.
👂 Miaou !
👢 Le bruit vient de sa botte.
🐭 Arthur secoue sa botte.
🍂 Une feuille tombe.
🪖 Son casque bouge tout seul !
👣 Il avance sur quatre pattes.
🪖 Puis il se pose.
👀 Arthur le soulève tout doucement.
🐈 Un chat dort dedans.
🥱 Le chat bâille.
🧺 Arthur prend un panier.
🪖 Le chat garde le casque !
🧺 Et Arthur porte le panier !`,
`La clé du roi
👑 Le roi perd sa clé.
🏰 Arthur fouille la cour.
🍰 Le gâteau est sous clé !
🕛 Le bal va commencer.
🐕 Le chien flaire le sol.
🌹 Il fonce vers les roses.
🐕 Le chien creuse.
🦴 Il sort un os.
👑 Le roi pousse un soupir.
👂 Un petit bruit tinte.
🦴 Arthur tape sur l’os.
🤔 Rien du tout.
🐕 Le chien gratte le sol.
🔔 Le bruit revient !
🎀 Un ruban dépasse de la terre.
🐕 Il creuse encore.
🔑 Voilà la clé !
🦴 À lui le bel os !
🍰 Et au roi, la dernière part !`,
`Le cheval timide
🐴 Le cheval tremble.
🌉 Le pont est haut.
🤝 Arthur tend la main.
🐴 Un pas, puis deux.
🪵 Une planche craque.
🐴 Le cheval ne bouge plus.
👂 Un petit cri monte du pont.
🐈 Un chaton se cache là !
🐾 Sa patte est prise.
🤲 Arthur écarte les planches.
🐈 Le chaton grimpe sur la selle.
🌊 En bas, tout brille.
🐟 Un poisson bondit.
🐈 Le chaton a peur à son tour.
🐴 Le cheval baisse la tête.
💕 Son nez touche le petit museau.
🐴 Le cheval trottine.
🏰 Les voilà au fort !
🐈 Le chaton dort sur la selle.`,
`Un drôle de défi
🏰 Au fort, on joue.
👑 Le roi lance un défi.
🪶 Qui peut porter une plume ?
🏁 Il faut passer la ligne.
🤴 Le prince prend la plume.
💨 Le vent la chasse.
👑 Le roi rattrape la plume.
🎩 Il la glisse sous son chapeau.
🌬️ Le vent emporte le chapeau !
🧤 Arthur tend son gant.
🪶 La plume file encore.
🌊 La voilà au ras de l’eau.
👀 Tout le monde se penche.
🪶 Plus de plume…
🐦 Un bec sort des roseaux.
🐦 Un merle la prend.
🏁 Il passe la ligne en vol.
🏆 Le merle a gagné !
🪶 Son prix, une seconde plume !`,
`Le géant du mur
🌒 Le soir arrive.
🏰 Une ombre couvre le mur.
😮 Un géant se dresse !
👤 Il a deux grandes oreilles.
🖐️ Arthur lève la main.
👤 Le géant ne répond pas.
🧀 Il pointe le nez vers le repas.
👂 Un bruit de dents résonne.
🥖 Le pain se met à bouger.
🕯️ Arthur approche à pas de loup.
🕯️ Arthur lève sa lampe.
👤 Le géant devient petit.
🕯️ Arthur baisse sa lampe.
👤 Deux géants cette fois !
🐭 Une souris se montre.
🐭 Puis sa petite sœur !
🧀 Arthur offre du fromage.
🐭 Le géant grignote.
🧀 Sa sœur mange le reste.`
],
princess: [
`La couronne de Mia
👑 Alma pose sa couronne.
🐈 Mia la pousse.
🌀 Elle roule.
🛏️ Elle passe sous le lit.
👑 Alma regarde sous le lit.
🧦 Une chaussette, deux chaussettes…
🔍 Pas de couronne !
🐾 Des traces vont vers la porte.
🚪 La porte bouge.
👂 Un petit cri monte du lit.
🛏️ Une bosse glisse sous le drap.
👑 Une pointe en or dépasse.
🐭 Une souris sort de sa cachette.
🐾 Elle fait une révérence.
🐈 Mia sort du lit.
👑 Voici la reine Mia !
🐭 La souris lui offre une chaussette.
🐈 Mia lui fait une place.`,
`La soupe rose
🥣 Alma fait une soupe.
🥕 Elle coupe une carotte.
🥔 Elle met une patate.
🌹 Il manque du rose.
🌹 Alma cherche dans le jardin.
🐇 Un lapin file sous un chou.
👃 Son nez est tout rose.
🐾 Ses pattes aussi !
🔍 Alma suit les traces roses.
🌱 Elles mènent à trois feuilles.
🤲 Alma tire sur les feuilles.
🐇 Le lapin tire avec elle.
💥 Boum, tous les deux par terre !
💡 Alma a une idée.
🥗 Une betterave !
🥣 Alma ajoute un petit bout.
🥄 Un tour de louche, puis deux…
🥣 La soupe est rose.
🐇 Le lapin en veut encore.`,
`Le bal en chaussettes
🎻 Le bal débute.
👠 Alma a mal aux pieds.
🥿 Elle ôte ses souliers.
🎻 Le violon se tait.
👀 Tous les yeux suivent Alma.
🧦 Une chaussette glisse sur le sol.
🧦 Puis l’autre part toute seule !
🪄 Quel drôle de sort !
🐾 Deux petites queues dépassent.
🐭 Deux souris font la course.
🎻 Le violon repart.
🧦 Alma prend une autre paire.
🧦 Elle glisse en chaussettes.
👑 Le roi fait pareil.
💃 La reine tourbillonne.
🐭 Les souris font un grand saut.
👑 Elles atterrissent sur la couronne !
🧦 Vive le bal en chaussettes !`,
`Un toit pour le roi
🌧️ Il pleut dans le palais.
🛏️ Le lit du roi est trempé.
🪣 Alma pose un seau.
💧 Ploc, ploc, ploc !
⛺ Elle tend un grand drap.
🛌 Le roi se glisse dessous.
💧 Ploc !
👑 Une goutte tombe sur son nez.
🔍 Alma cherche le trou.
🐾 Une patte passe par le drap.
🐈 Un chaton trempé se glisse dedans.
💧 Il secoue ses poils !
🌧️ Il pleut sous la tente !
🧣 Alma sèche le petit chat.
🐈 Il se roule sur le roi.
👑 Le roi ne bouge plus.
🌙 Il dort sous la tente.
💧 La pluie le berce.`,
`Le jardin de poche
🌱 Alma sème une graine.
🪴 Le pot reste vide.
👂 Un matin, le pot fait toc.
🪴 Le pot fait un petit bond.
👀 Alma regarde de près.
🌱 Rien, pas même une feuille !
💧 Alma verse de l’eau.
☀️ Le soleil revient.
🪴 Le pot se fend.
🌱 Un fil vert se déroule.
🌱 Une tige pointe.
🌻 La fleur dépasse Alma !
🪟 Elle passe par la fenêtre.
🏰 Elle dépasse le toit !
🐦 Un merle vient voir Alma.
🌻 Il porte un petit sac.
🎒 Que cache le sac ?
🌻 La fleur y glisse cent graines.
🐦 Le merle en garde une.
👝 Tout un jardin en poche !`,
`La lettre bleue
✉️ Alma reçoit une lettre.
💙 Un cœur bleu la décore.
🔍 Pas un mot !
🐾 Mais une petite patte bleue…
🐾 Alma suit les traces.
🚪 Elles filent sous une porte.
👂 Un petit cri, puis plus rien.
🗝️ La porte est fermée.
💌 Alma glisse la lettre dessous.
💙 Elle revient avec deux cœurs !
🎨 Alma dessine une clé.
📩 La lettre disparaît à nouveau.
🔑 Une vraie clé glisse dehors.
🚪 Alma ouvre la porte.
🎨 Un chiot lèche son nez.
🐶 Son nez est bleu !
🎨 Il tient encore le pinceau.
💌 Alma lui dessine un cœur.
🐾 Le chiot signe avec sa patte.`
],
pirate: [
`Le trésor rond
🗺️ Malo lit la carte.
🌴 Il va au palmier.
🌴 Il y a trois palmiers !
🗺️ Malo retourne la carte.
🌙 Une lune est dessinée au dos.
🏝️ Malo attend sur le sable.
🌙 La lune monte dans le ciel.
🌴 Trois ombres se croisent.
❌ Elles forment une croix !
🏝️ Il creuse le sable.
⚪ Un trésor tout rond !
👂 Toc, toc…
👂 Malo colle son oreille au trésor.
🥚 Toc, toc, toc !
🥚 Un œuf se fend.
🐢 Coucou, petite tortue !
🌊 La petite file vers la mer.
🏝️ Dans le sable, cent petits coups !`,
`La voile rayée
⛵ Malo lève la voile.
🕳️ Un trou !
🌧️ Un gros nuage approche.
🏝️ La plage est encore loin.
💨 Le vent passe à travers.
🏴‍☠️ Malo tend son chapeau.
💨 Le chapeau passe par le trou !
🦜 Le perroquet le rattrape.
🎒 Malo vide son sac.
🧵 Une aiguille, mais pas de tissu.
🦜 Le perroquet lui pince le pied.
🧦 Malo regarde ses rayures.
🧵 Malo prend du fil.
🧦 Il coud sa chaussette.
🌧️ La pluie frappe le pont.
⛵ La couture va tenir ?
⛵ Le bateau file.
🦶 Malo a froid au pied !
🎩 Son chapeau lui sert de chausson !`,
`Le mousse à plumes
🦜 Un ara monte à bord.
🏴‍☠️ Malo crie fort.
🗣️ Une voix lui répond.
🏴‍☠️ Malo ne voit personne.
📦 Il regarde dans une caisse.
🍌 Rien que des bananes.
⚓ Il tente une ruse.
⚓ Levez l’ancre !
🦜 Levez l’ancre !
⚓ Mais l’ancre ne bouge pas.
👂 La voix vient du grand mât.
🦜 Une plume tombe.
🔭 Malo lève les yeux.
🤫 Malo parle tout bas.
🍌 Qui veut une banane ?
🤫 Pas un bruit sur le mât.
🦜 Moi, moi, moi !
🦜 Trois becs sortent de la voile !
🍌 Malo coupe la banane en trois.`,
`Une île qui bouge
🔭 Malo voit une île.
🏝️ Elle est toute grise.
🗺️ Elle manque sur la carte.
🌴 Pas un arbre, pas une fleur.
🏴‍☠️ Malo veut poser le pied dessus.
🌊 Mais la rive recule !
⛵ Malo fait le tour.
💨 Un grand souffle le décoiffe.
🎩 Son chapeau tombe sur l’île.
🏴‍☠️ Malo tend le bras.
👀 La terre se met à trembler…
👁️ Un œil s’ouvre.
💦 Un jet d’eau jaillit.
🐋 L’île est une baleine !
🎩 Et le chapeau de Malo ?
🌊 Une vague soulève le bateau.
🌊 La baleine plonge sous les vagues.
🏴‍☠️ Malo est tout mouillé.
🐋 Au loin, un jet monte.
🎩 Le chapeau retombe sur sa tête !`,
`La carte à croquer
🗺️ Malo trace une carte.
🍫 Il dessine au chocolat.
🌴 Un palmier par ici.
🏝️ Une île par là.
🗺️ Une croix marque le trésor.
🌙 Malo laisse sécher la carte.
🐭 Une souris passe.
🔍 Où est le palmier ?
🏝️ Et où est passée l’île ?
🍫 Un chemin brun traverse la table.
📦 Malo le suit derrière une caisse.
👂 Cric, crac…
🗺️ Il ne reste que la croix !
🐭 La souris se lèche.
🗺️ Vite, cachons le reste !
🐭 La souris grimpe sur la carte.
🐾 Elle laisse des traces en chocolat.
🗺️ Voilà une toute nouvelle carte !
🧀 Elle mène droit au fromage.`,
`Le phare éteint
🌙 Malo rentre de nuit.
🌫️ La brume cache le port.
🔭 Le phare est éteint.
🌊 Les vagues cachent les rochers.
🦜 Même le perroquet se tait.
🌫️ Une lueur perce la brume.
🔭 Malo regarde de près.
🐟 Ce sont des poissons qui brillent !
🔔 Une cloche sonne au loin.
🔔 Un coup, deux coups, trois coups.
🤫 Puis le silence.
🏴‍☠️ Malo tape sur sa coque.
🔔 La cloche répond trois fois !
👂 Malo tend l’oreille.
⛵ Il suit le son.
🐕 Un petit chien aboie au loin.
⚓ Le voilà au port !
🐕 Un chien tire sur la corde !
🔔 Merci, petite cloche !
🦴 Merci, petit gardien du port !`
],
mermaid: [
`La perle perdue
🧜‍♀️ Naya cherche sa perle.
🐚 Le coquillage est vide.
🌀 Un tourbillon a tout emporté.
🧜‍♀️ Naya suit un fil de bulles.
🪸 Un point blanc brille au loin.
🦷 Une dent de requin !
🫧 Les bulles filent sous un rocher.
👂 Naya entend de petits coups.
🪨 Toc, toc, toc…
💭 Qui joue sous la roche ?
🦀 Un crabe passe.
⚪ Il pousse une balle.
⚪ La balle roule vers un trou.
🧜‍♀️ Naya plonge juste à temps.
✨ La balle brille dans sa main.
🧜‍♀️ Ma perle !
🦀 On joue à deux ?
🐚 Deux coquillages servent de buts.`,
`Le poisson lune
🌙 La lune brille.
🐟 Un poisson la fixe.
💭 Il veut la toucher.
🐟 Il prend son élan.
💦 Plouf, il retombe dans l’eau !
🐬 Un dauphin le lance en l’air.
☁️ Il touche presque un nuage.
🌙 La lune est encore trop loin.
🧜‍♀️ Naya lui fait signe.
🪨 Elle le guide vers une crique.
🌊 Ici, pas une vague.
🤫 Naya lui demande le silence.
🌙 Une lumière glisse sous son nez.
🌊 La mer est lisse.
🌕 La lune flotte sur l’eau.
🐟 Le poisson l’embrasse.
💋 Un rond se forme sur l’eau.
🌕 La lune lui rend son bisou.`,
`La danse du crabe
🦀 Un crabe danse.
➡️ Un pas à droite.
⬅️ Un pas à gauche.
🦀 Il tape trois fois des pinces.
🪨 Un rocher lui répond.
🧜‍♀️ Naya soulève le rocher.
🔍 Rien que du sable !
🦀 Le crabe recommence.
👂 Cette fois, le sable chante.
🧜‍♀️ Naya imite le crabe.
🌀 Elle fait un tour.
🌀 Un rond se creuse dans le sable.
🦀 Des yeux sortent du sable.
🦀 Deux, quatre, six…
🦀 Dix petits crabes entrent en piste !
🦀 Le crabe fait un tour.
😵 Tout tourne autour !
👏 Vingt pinces applaudissent Naya.`,
`Le doudou de la pieuvre
🐙 La pieuvre pleure.
🧸 Son doudou a filé.
🧜‍♀️ Naya plonge.
🐟 Un poisson a vu du bleu.
🧸 Le doudou est bleu !
🪸 Elle fouille le corail.
🧦 Une chaussette bleue…
🐚 Un coquillage bleu…
🧸 Pas de doudou !
👂 Pourtant, un petit son résonne.
🎵 C’est la chanson du doudou !
🧜‍♀️ Naya nage vers la pieuvre.
🐙 La pieuvre lève les bras.
🐙 Un, deux, trois, quatre…
🐙 Cinq, six, sept…
❓ Où est le dernier ?
🧸 Le doudou est là !
🐙 Sous le huitième bras !
🤗 Huit bras pour un câlin.
🧸 Le doudou couine de joie.`,
`Le taxi des mers
🐢 Une tortue passe.
🧜‍♀️ Naya monte sur son dos.
🐟 Un poisson les suit.
🦐 Une crevette monte aussi.
🐌 Puis un escargot.
🐢 Le taxi file entre les algues.
🫧 Une bulle monte, puis deux.
🐢 Tout à coup, plus de bulles.
🐢 La tortue ne bouge plus !
🧜‍♀️ Naya inspecte la nageoire.
🌿 Un long fil vert la retient.
🦐 La crevette tire sur le fil.
🐌 L’escargot grignote le dernier bout.
💨 Le taxi repart en trombe !
🪸 Arrêt au corail !
🐢 Tout le monde descend.
🐌 Sauf le petit escargot…
🐌 Il descend à son rythme.
💤 Le taxi fait la sieste.`,
`Le chant du large
🎵 Naya chante un air.
🌊 Une voix lui répond.
🧜‍♀️ Naya cherche derrière les algues.
🐠 Pas un seul poisson.
🎵 Elle chante une fausse note.
🎶 La voix fait la même faute !
🧜‍♀️ Naya chante plus haut.
🎶 La voix monte aussi.
🪨 Une bulle sort de la grotte.
🧜‍♀️ Naya approche de l’entrée.
🤫 Naya se tait.
🌊 La voix se tait.
🧜‍♀️ Naya murmure son nom.
👂 Naya, Naya, Naya…
💡 Naya comprend enfin !
🪨 La grotte répète tout !
🎵 Bonjour, écho !
👂 Écho, écho, écho…`
],
dragon: [
`Le gros hoquet
🐉 Pico a le hoquet.
🔥 Une flamme sort.
🎂 La fête va commencer.
🎈 Les ballons tremblent à chaque hoquet.
💧 Pico boit.
🔥 Encore une flamme !
🙈 Pico se cache derrière un rideau.
🐭 Une souris lui fait une grimace.
🐉 Le hoquet cesse enfin.
🌑 Tout à coup, il fait noir !
🕯️ Le vent a tout éteint.
🐉 Pico ouvre la bouche.
🤫 Rien…
🐭 La souris crie dans le noir.
😮 Hic !
🎂 Vite, le gâteau !
🕯️ Les bougies brillent.
🐭 La souris ouvre la bouche.
😮 Hic !`,
`La boule de neige
❄️ La neige tombe.
🐉 Pico fait une boule.
⛄ Il lui fait un nez.
🌙 Le soir, un bruit le réveille.
👣 Des traces vont vers la boule.
🐉 Pico sort dans la neige.
⛄ Le nez a changé de place !
🐾 Deux petites pattes dépassent.
🐇 Un lapin renifle le nez.
🥶 Le nez est gelé.
🔥 Pico souffle dessus.
💧 Le nez fond !
🥕 Vite, une carotte !
🐇 Le lapin croque la carotte.
⛄ Encore un nez en moins !
💡 Pico a une idée.
🥕 Il plante deux carottes.
🐇 Une pour le lapin…
⛄ Et une pour son ami !`,
`Le nid tout chaud
🥚 Pico trouve un œuf.
🌬️ Le vent est froid.
👂 Un petit coup vient de l’œuf.
🐉 Pico répond avec sa griffe.
🥚 Deux petits coups !
🐉 Pico tape deux fois.
🥚 Soudain, plus rien.
🐉 Pico ouvre son aile.
🥚 L’œuf est au chaud.
🌙 Pico veille toute la nuit.
🌤️ Le jour se lève.
🥚 Une ligne traverse la coquille.
👀 Deux yeux regardent Pico.
🐣 Une tête sort.
🐥 Un poussin bâille.
🐉 Bonjour, papa !
🐉 Pico cherche derrière lui.
🐥 Le poussin suit sa queue.
💕 Ah, c’est moi, papa ?`,
`La course des nuages
☁️ Pico défie un nuage.
🏁 La course démarre.
🐉 Pico bat des ailes.
☁️ Le nuage prend la tête.
🐉 Pico passe sous le nuage.
🌫️ Il ne voit plus rien !
⛰️ Où est le sommet ?
🌬️ Pico souffle de toutes ses forces.
🌬️ Le vent pousse le nuage.
⛰️ Le mont est tout près.
🏁 Un dernier coup d’aile…
💧 Une goutte touche le mont.
🐉 La patte de Pico se pose.
🏆 Qui a gagné ?
🌧️ Le nuage fond en pluie.
🌈 Le ciel prend des couleurs.
🌈 Un arc relie les deux amis.
💧 La goutte glisse sur son nez.
🐉 On a gagné tous les deux !
🐉 Pico vole dans le bleu !`,
`Les grains qui sautent
🌽 Pico a du maïs.
🥣 Il verse les grains.
🔥 Une flamme lui échappe.
💥 Un grain saute !
🐉 Pico se baisse.
👂 Le grain retombe sur le sol.
🔍 À sa place, une fleur blanche !
🌽 Un autre grain se met à danser.
🥣 Le bol tremble.
👀 Pico se cache sous la table.
🍿 Puis dix, puis cent !
🍿 Une montagne blanche grandit.
🚪 Elle bloque la porte !
🐭 Une souris creuse un tunnel.
🍿 Elle croque un bout du mur.
🐉 Pico ouvre la bouche.
🍿 Un grain tombe dedans.
😋 Quel bon goûter !
🐭 Ils croquent un passage vers la sortie.`,
`La grotte aux étoiles
🪨 Pico entre dans la grotte.
🌑 Il fait tout noir.
👂 Une goutte tombe au fond.
🐉 Pico fait un pas.
👣 Puis un autre…
🪨 Le chemin tourne dans le noir.
🐉 Où est la sortie ?
✨ Un point vert brille.
✨ Puis mille points dansent.
🌑 Pico souffle, tout disparaît !
🤫 Il retient son souffle.
✨ Les points reviennent un à un.
🐉 Pico croit voir le ciel.
🔎 Il regarde de près.
🟢 Une étoile grimpe sur sa patte.
🐉 Elle lui chatouille le nez.
🐛 Des vers luisants !
✨ Ils tracent un chemin vers la lune.
🌙 Pico retrouve enfin l’entrée.
🌌 Pico dort sous les étoiles.`
]
};

const covers = {
  unicorn: '☁️ 🌙 🎀 🌷 🐾 🦉',
  knight: '🌉 🪖 🔑 🐴 🪶 🐭',
  princess: '👑 🥣 🧦 ⛺ 🌻 ✉️',
  pirate: '🥚 ⛵ 🦜 🐋 🗺️ 🔔',
  mermaid: '🐚 🐟 🦀 🧸 🐢 🎵',
  dragon: '🎂 ⛄ 🐣 ☁️ 🍿 ✨'
};

export const library = Object.fromEntries(Object.entries(stories).map(([id, lines]) =>
  [id, lines.map((line, index) => {
    const [title, ...scenes] = line.split('\n');
    const pages = scenes.map(scene => {
      const [art, ...tokens] = scene.split(' ');
      const words = tokens.filter(token => /\p{L}/u.test(token))
        .map(token => writtenParts(token.replace(/[.,!?…]/g,'')));
      return { art, words, sentence: tokens.join(' ') };
    });
    return { key: id + '-' + index, title, pages, cover:covers[id].split(' ')[index] };
  })]
));
