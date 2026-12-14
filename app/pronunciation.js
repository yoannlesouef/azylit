// Written groups are kept separate from the cues sent to French speech engines.
// Each entry is indexed by the intact word, so all stories use the same cuts.
const groups = `
a/ra a/vance al/ma a/rrive a/rrêt ar/thur a/ttend au/tour
au/ssi ba/leine ba/nane ba/teau bette/rave bon/dit bon/jour bou/gies
ca/chons ca/rotte ca/ssé cham/pi/gnon chau/ssette chau/ssettes che/val cho/co/lat
co/qui/llage co/rail con/cert cou/cou cou/leurs cou/ronne cre/vette câ/lin
de/dans de/ssous de/vient des/cend de/ssine de/ssus dou/dou dé/bute
dé/core dé/fi dé/fie dé/marre dé/passe en/core es/car/got fi/lé
four/mi four/mis fro/mage ga/gné ge/lé goû/ter gre/nouille gri/gnote
gâ/teau gé/ant hi/bou ho/quet hui/tième i/ci i/dée i/mite
jail/lit jar/din jo/li le/vez lu/mi lui/sants l’em/brasse l’o/reille
ma/lo ma/ïs mer/ci mi/a mi/aou mouil/lé na/ya nu/age
pa/lais pa/nier pa/pa pa/reil pa/tate pal/mier pe/tit pe/tite
pi/co poi/sson por/ter pou/ssin re/garde re/vient re/çoit ru/ban
ré/pond ré/pète sa/lue so/leil sou/liers sou/ris ta/xi tor/tue
tou/cher tour/bi/llonne tra/vers trem/pé tro/ttine tré/sor voi/ci voi/là
é/chappe é/cho é/coute é/teint é/toile é/toiles
`.trim().split(/\s+/);
const dictionary = new Map(groups.map(entry => [entry.replaceAll('/',''), entry.split('/')]));

export function writtenParts(word, fallback = [word]) {
  const parts = dictionary.get(word.toLowerCase());
  if (!parts) return fallback;
  let start = 0;
  return parts.map(part => {
    const end = start + part.length;
    const group = word.slice(start, end);
    start = end;
    return group;
  });
}

// Keep these four cues available to games that submit raw syllables to speech.
const isolated = { fu:'fut', to:'tôt', lo:'lot', pa:'pas' };
export function speechCue(text) {
  if (typeof text !== 'string') return text;
  const key = text.trim().toLowerCase();
  return Object.hasOwn(isolated,key) ? isolated[key] : text;
}

const sounds = {
  chi:'chie', lis:'lit', til:'ti', let:'lait', vet:'vais', rêt:'raie', mat:'ma',
  can:'quand', bam:'banc', chan:'champ', gan:'gant', ter:'té', ler:'lé', mer:'mé',
  noi:'noix', tion:'sion', man:'m’en', pin:'pain', tin:'tain', din:'daim', sin:'saint',
  lon:'l’on', pis:'pi', bot:'bo', lot:'lo', lat:'la', gat:'ga', ssin:'saint',
  gi:'ji', ge:'je', xy:'gzi', lli:'li', quai:'ké', che:'cheu', teau:'tôt',
  reau:'rot', deau:'dos', meau:'mot', phar:'far', zage:'zage', zine:'zine', zette:'zette',
  qua:'ka', zé:'zé',
  trem:'tran', age:'âge', ban:'banc', car:'quart', core:'corps', co:'qu’au',
  ho:'eau', quet:'quai', cho:'chaud', bou:'bout', tou:'tout', cou:'coup',
  ci:'si', sou:'sous', dou:'doux', lais:'lait', ra:'rat', es:'esse', got:'go',
  cert:'serre', ris:'riz', por:'port', ant:'an', tit:'ti', sé:'ces', chau:'chaud',
  ssettes:'sept', ssette:'sept', çoit:'soit', sor:'sort', vers:'verre', chons:'chon',
  'l’o':'lot', 'l’em':'lent', cend:'sang', xi:'ksi', ïs:'isse', sants:'sang',
  leil:'leille', con:'qu’on', gâ:'gars', mis:'mi', jar:'jarre', li:'lit',
  ssous:'sous', ssus:'su', ssé:'cé', ssi:'si', sson:'son', ttend:'temps',
  ttine:'tine', rrive:'rive', rrêt:'raie', poi:'poids', cham:'champ', gies:'ji'
};

export function syllableSound(part) {
  const key = part.toLowerCase();
  return Object.hasOwn(sounds,key) ? sounds[key] : speechCue(part);
}

// Overrides apply only inside a given word, never to the full spoken sentence.
const wordSounds = {
  dessine:['dé','sine'], descend:['dé','sang'], jaillit:['jaille','i'],
  toucher:['tout','ché'], goûter:['goût','té'], merci:['mer','si'],
  coquillage:['qu’au','qui','yage'], tourbillonne:['tour','bi','yonne'],
  mouillé:['mouille','é'], écho:['é','qu’au'], levez:['le','vé']
};
export function spokenParts(parts) {
  const word = parts.join('').toLowerCase();
  return Object.hasOwn(wordSounds,word) ? wordSounds[word] : parts.map(syllableSound);
}

// A word read on its own may lose cues supplied by the surrounding sentence.
export function isolatedWord(word, next) {
  if (word === 'plus' && next === 'haut') return 'plu';
  const silentEndings = {penchent:'penche', dansent:'danse', brillent:'brille'};
  return Object.hasOwn(silentEndings,word) ? silentEndings[word] : word;
}
