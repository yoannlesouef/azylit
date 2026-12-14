import { writtenParts } from './pronunciation.js';

const stories = {
unicorn: [
'Le nuage rose|☁️ Lumi voit un nuage.|🩷 Il est rose.|💧 Une goutte tombe.|👅 Lumi la goûte.|🍓 Ça sent la fraise !|🥛 Vite, un verre !',
'La lune au bain|🌙 La lune brille.|🦄 Lumi la voit.|🪷 Elle flotte sur la mare.|🐸 Une grenouille saute.|💦 La lune se brise !|🌕 Tout se calme.|✨ La lune revient.',
'Le ruban du vent|🎀 Lumi porte un ruban.|🌬️ Le vent souffle.|🪁 Le ruban vole.|🌳 Il pend à une branche.|🐦 Un merle le tire.|🪺 Il fait un nid.|🎀 Quel joli nid !',
'Le bal des fleurs|🌷 Une fleur se penche.|🦄 Lumi la salue.|🌻 Deux fleurs se penchent.|🤔 Que font les fleurs ?|🎶 Le vent joue un air.|💃 Les fleurs dansent !|🦄 Lumi tourne aussi.|🌼 Le pré est en fête.',
'La trace en or|🐾 Une trace brille.|🦄 Lumi la suit.|🌲 Elle passe sous un pin.|🍄 Elle longe un gros champignon.|🐌 Un escargot avance.|✨ Son dos luit.|🌟 Il dessine une étoile.|🦄 Lumi fait un vœu.',
'La nuit sans bruit|🌌 La nuit tombe.|🦄 Lumi ne dort pas.|👂 Elle écoute le bois.|🦉 Un hibou chante.|🍃 Une feuille craque.|💧 Une goutte danse.|🎵 Quel joli concert !|💤 Lumi ferme les yeux.'
],
knight: [
'Le petit pont|🏰 Arthur sort du fort.|🌊 Le pont est cassé.|🐜 Une fourmi attend.|🍃 Arthur pose une feuille.|🐜 La fourmi passe.|🐜 Puis cent fourmis !',
'Le casque qui miaule|🪖 Arthur prend son casque.|🐱 Miaou !|👀 Arthur regarde.|🐈 Un chat dort dedans.|🥱 Le chat bâille.|🧺 Arthur prend un panier.|🪖 Le chat garde le casque !',
'La clé du roi|👑 Le roi perd sa clé.|🏰 Arthur fouille la cour.|🐕 Son chien creuse.|🦴 Il sort un os.|🐕 Il creuse encore.|🔑 Voilà la clé !|🦴 À lui le bel os !',
'Le cheval timide|🐴 Le cheval tremble.|🌉 Le pont est haut.|🤝 Arthur tend la main.|🐴 Un pas, puis deux.|🌊 En bas, tout brille.|🐟 Un poisson bondit.|🐴 Le cheval trottine.|🏰 Les voilà au fort !',
'Un drôle de défi|🏰 Au fort, on joue.|👑 Le roi lance un défi.|🪶 Qui peut porter une plume ?|💨 Le vent la chasse.|🧤 Arthur tend son gant.|🪶 La plume file encore.|🐦 Un merle la prend.|🏆 Le merle a gagné !',
'Le géant du mur|🌒 Le soir arrive.|🏰 Une ombre couvre le mur.|😮 Un géant se dresse !|🕯️ Arthur lève sa lampe.|👤 Le géant devient petit.|🐭 Une souris se montre.|🧀 Arthur offre du fromage.|🐭 Le géant grignote.'
],
princess: [
'La couronne de Mia|👑 Alma pose sa couronne.|🐈 Mia la pousse.|🌀 Elle roule.|🛏️ Elle passe sous le lit.|🐈 Mia sort du lit.|👑 Voici la reine Mia !',
'La soupe rose|🥣 Alma fait une soupe.|🥕 Elle coupe une carotte.|🥔 Elle met une patate.|🌹 Il manque du rose.|💡 Alma a une idée.|🥗 Une betterave !|🥣 La soupe est rose.',
'Le bal en chaussettes|🎻 Le bal débute.|👠 Alma a mal aux pieds.|🥿 Elle ôte ses souliers.|🧦 Elle glisse en chaussettes.|👑 Le roi fait pareil.|💃 La reine tourbillonne.|🧦 Vive le bal en chaussettes !',
'Un toit pour le roi|🌧️ Il pleut dans le palais.|🛏️ Le lit du roi est trempé.|🪣 Alma pose un seau.|💧 Ploc, ploc, ploc !|⛺ Elle tend un grand drap.|🛌 Le roi se glisse dessous.|🌙 Il dort sous la tente.|💧 La pluie le berce.',
'Le jardin de poche|🌱 Alma sème une graine.|🪴 Le pot reste vide.|💧 Alma verse de l’eau.|☀️ Le soleil revient.|🌱 Une tige pointe.|🌻 La fleur dépasse Alma !|🌻 Elle donne cent graines.|👝 Tout un jardin en poche !',
'La lettre bleue|✉️ Alma reçoit une lettre.|💙 Un cœur bleu la décore.|🔍 Pas un mot !|🐾 Mais une petite patte bleue…|🐾 Alma suit les traces.|🎨 Un chiot lèche son nez.|🐶 Son nez est bleu !|💌 Alma lui dessine un cœur.'
],
pirate: [
'Le trésor rond|🗺️ Malo lit la carte.|🌴 Il va au palmier.|🏝️ Il creuse le sable.|⚪ Un trésor tout rond !|🥚 Un œuf se fend.|🐢 Coucou, petite tortue !',
'La voile rayée|⛵ Malo lève la voile.|🕳️ Un trou !|💨 Le vent passe à travers.|🧵 Malo prend du fil.|🧦 Il coud sa chaussette.|⛵ Le bateau file.|🦶 Malo a froid au pied !',
'Le mousse à plumes|🦜 Un ara monte à bord.|🏴‍☠️ Malo crie fort.|⚓ Levez l’ancre !|🦜 Levez l’ancre !|🤫 Malo parle tout bas.|🍌 Qui veut une banane ?|🦜 Moi, moi, moi !',
'Une île qui bouge|🔭 Malo voit une île.|🏝️ Elle est toute grise.|⛵ Malo fait le tour.|👁️ Un œil s’ouvre.|💦 Un jet d’eau jaillit.|🐋 L’île est une baleine !|🌊 Elle plonge sous les vagues.|🏴‍☠️ Malo est tout mouillé.',
'La carte à croquer|🗺️ Malo trace une carte.|🍫 Il dessine au chocolat.|🌴 Un palmier par ici.|🏝️ Une île par là.|🐭 Une souris passe.|🔍 Où est le palmier ?|🐭 La souris se lèche.|🗺️ Vite, cachons le reste !',
'Le phare éteint|🌙 Malo rentre de nuit.|🌫️ La brume cache le port.|🔭 Le phare est éteint.|🔔 Une cloche sonne au loin.|👂 Malo tend l’oreille.|⛵ Il suit le son.|⚓ Le voilà au port !|🔔 Merci, petite cloche !'
],
mermaid: [
'La perle perdue|🧜‍♀️ Naya cherche sa perle.|🐚 Le coquillage est vide.|🦀 Un crabe passe.|⚪ Il pousse une balle.|🧜‍♀️ Ma perle !|🦀 On joue à deux ?',
'Le poisson lune|🌙 La lune brille.|🐟 Un poisson la fixe.|💭 Il veut la toucher.|🧜‍♀️ Naya lui fait signe.|🌊 La mer est lisse.|🌕 La lune flotte sur l’eau.|🐟 Le poisson l’embrasse.',
'La danse du crabe|🦀 Un crabe danse.|➡️ Un pas à droite.|⬅️ Un pas à gauche.|🧜‍♀️ Naya imite le crabe.|🌀 Elle fait un tour.|🦀 Le crabe fait un tour.|😵 Tout tourne autour !',
'Le doudou de la pieuvre|🐙 La pieuvre pleure.|🧸 Son doudou a filé.|🧜‍♀️ Naya plonge.|🪸 Elle fouille le corail.|🐙 La pieuvre lève les bras.|🧸 Le doudou est là !|🐙 Sous le huitième bras !|🤗 Huit bras pour un câlin.',
'Le taxi des mers|🐢 Une tortue passe.|🧜‍♀️ Naya monte sur son dos.|🐟 Un poisson les suit.|🦐 Une crevette monte aussi.|🐌 Puis un escargot.|🪸 Arrêt au corail !|🐢 Tout le monde descend.|💤 Le taxi fait la sieste.',
'Le chant du large|🎵 Naya chante un air.|🌊 Une voix lui répond.|🧜‍♀️ Naya chante plus haut.|🎶 La voix monte aussi.|🤫 Naya se tait.|🌊 La voix se tait.|🪨 La grotte répète tout !|🎵 Bonjour, écho !'
],
dragon: [
'Le gros hoquet|🐉 Pico a le hoquet.|🔥 Une flamme sort.|💧 Pico boit.|🔥 Encore une flamme !|🎂 Vite, le gâteau !|🕯️ Les bougies brillent.',
'La boule de neige|❄️ La neige tombe.|🐉 Pico fait une boule.|⛄ Il lui fait un nez.|🥶 Le nez est gelé.|🔥 Pico souffle dessus.|💧 Le nez fond !|🥕 Vite, une carotte !',
'Le nid tout chaud|🥚 Pico trouve un œuf.|🌬️ Le vent est froid.|🐉 Pico ouvre son aile.|🥚 L’œuf est au chaud.|🐣 Une tête sort.|🐥 Un poussin bâille.|🐉 Bonjour, papa !',
'La course des nuages|☁️ Pico défie un nuage.|🏁 La course démarre.|🐉 Pico bat des ailes.|🌬️ Le vent pousse le nuage.|⛰️ Le mont est tout près.|🌧️ Le nuage fond en pluie.|🌈 Le ciel prend des couleurs.|🐉 Pico vole dans le bleu !',
'Les grains qui sautent|🌽 Pico a du maïs.|🥣 Il verse les grains.|🔥 Une flamme lui échappe.|💥 Un grain saute !|🍿 Puis dix, puis cent !|🐉 Pico ouvre la bouche.|🍿 Un grain tombe dedans.|😋 Quel bon goûter !',
'La grotte aux étoiles|🪨 Pico entre dans la grotte.|🌑 Il fait tout noir.|✨ Un point vert brille.|✨ Puis mille points dansent.|🐉 Pico croit voir le ciel.|🔎 Il regarde de près.|🐛 Des vers luisants !|🌌 Pico dort sous les étoiles.'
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
    const [title, ...scenes] = line.split('|');
    const pages = scenes.map(scene => {
      const [art, ...tokens] = scene.split(' ');
      const words = tokens.filter(token => /\p{L}/u.test(token))
        .map(token => writtenParts(token.replace(/[.,!?…]/g,'')));
      return { art, words, sentence: tokens.join(' ') };
    });
    return { key: id + '-' + index, title, pages, cover:covers[id].split(' ')[index] };
  })]
));
