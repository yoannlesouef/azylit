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
jail/lit jar/din jo/li le/vez lo/la lui/sants l’em/brasse l’o/reille
ma/lo ma/ïs mer/ci mi/a mi/aou mouil/lé na/ya nu/age
pa/lais pa/nier pa/pa pa/reil pa/tate pal/mier pe/tit pe/tite
pi/co poi/sson por/ter pou/ssin re/garde re/vient re/çoit ru/ban
ré/pond ré/pète sa/lue so/leil sou/liers sou/ris ta/xi tor/tue
tou/cher tour/bi/llonne tra/vers trem/pé tro/ttine tré/sor voi/ci voi/là
é/chappe é/cho é/coute é/teint é/toile é/toiles
co/qui/llages bé/bé sé/cher in/specte co/quille a/boie ai/guille a/joute a/mi a/mis a/pplau/dissent a/pproche a/tchoum
a/tte/rrissent a/vec ba/llons ba/nanes bi/sou bou/ger bui/sson ca/chette
ca/rottes chan/gé chan/son cha/peau cha/ton cha/touille che/min
chu/chote co/mmen/cer com/prend cou/ture cô/té dan/ser dau/phin de/hors
de/mande der/nier der/nière de/rrière de/ssi/née di/spa/raît douce/ment
dé/coiffe dé/passent dé/roule em/porte em/por/té en/fin en/tend fe/nêtre
fer/mée ga/lop gar/dien gran/dit gri/mace gé/ants la/pin li/corne lu/eur
lu/mière l’en/trée l’es/car/got ma/tin me/ner mon/tagne mur/mure mu/seau
na/geoire nou/veau nou/velle o/reille o/reilles pal/miers par/fum par/mi
pa/sser pa/ssée per/ro/quet per/sonne pe/tites pe/tits pin/ceau poi/ssons
po/ser pour/tant ra/ttrape ra/yures re/co/mmence re/cule re/gardent re/lie
re/mue re/nifle re/part re/pas re/quin re/tient re/tombe re/tourne re/trouve
re/viennent ri/deau ro/cher ro/chers ro/seaux ré/sonne ré/u/nir ré/veille
ré/vé/rence se/cond se/conde se/coue se/cret si/lence so/mmet sor/tie
sou/dain sou/lève sou/pir tam/bour te/nir ti/ssu tour/bi/llon tra/verse
tu/nnel vio/lon vo/ler é/carte é/claire é/lan trem/bler chau/sson pa/ssage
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
  ttine:'tine', rrive:'rive', rrêt:'raie', poi:'poids', cham:'champ', gies:'ji',
  ger:'gé', ser:'sé', sser:'sé', bler:'blé', ner:'né',
  mier:'mié', miers:'mié', nier:'nié', ment:'ment', née:'né',
  seaux:'zo', ttrape:'trappe', pproche:'proche',
  fum:'fin', tant:'temps', part:'par', mmence:'mence', cond:'gon',
  nnel:'nelle', raît:'raie', ssons:'son', ssée:'cé',
  llons:'long', phin:'fin', lop:'lot', tam:'temps', pir:'pire', mmet:'mais', llon:'yon', ssu:'su', plau:'plot', tte:'té'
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
  mouillé:['mouille','é'], écho:['é','qu’au'], levez:['le','vé'],
  second:['se','gon'], seconde:['se','gonde'], côté:['côte','té'],
  coquillages:['qu’au','qui','yage'], commencer:['qu’on','ment','cé'],
  recommence:['re','qu’on','mence'],
  disparaît:['di','spa','raie'], doucement:['douce','ment'],
  sécher:['sé','ché'], derrière:['dès','rière'], applaudissent:['a','plau','disse'],
  atterrissent:['a','té','risse'], perroquet:['père','rot','quai'],
  passage:['pas','sage'], poser:['peau','zé'],
  rochers:['rot','ché'], rocher:['rot','ché'], dehors:['de','or'],
  repart:['re','par'], secret:['se','cré'], roseaux:['rot','zo'],
  retient:['re','tient'], dessinée:['dé','si','née'],
  coquille:['qu’au','quille'], dépassent:['dé','passe'], regardent:['re','garde'],
  museau:['mu','zo'], tourbillon:['tour','bi','yon'], comprend:['qu’on','prend'],
  résonne:['ré','zone'], 'l’escargot':['laisse','quart','go'],
  rayures:['rai','yure'], géants:['gé','an'], petits:['pe','ti'],
  reviennent:['re','vienne'], grandit:['grand','dit'], pinceau:['pain','seau']
};
export function spokenParts(parts) {
  const word = parts.join('').toLowerCase();
  return Object.hasOwn(wordSounds,word) ? wordSounds[word] : parts.map(syllableSound);
}

const silentVerbs = new Set(`
penchent dansent brillent cachent croisent croquent entrent figent filent
flottent forment montent mènent servent sortent suivent tracent tremblent
`.trim().split(/\s+/));

// A word read on its own may lose cues supplied by the surrounding sentence.
export function isolatedWord(word, next) {
  if (word.toLowerCase() === 'plus' && (!next || ['haut','du','de','rien'].includes(next))) return 'plu';
  if (silentVerbs.has(word.toLowerCase())) return word.slice(0,-2);
  return word;
}

// Extra written groups within the last spoken syllable. Keep the spoken
// boundaries intact so a silent e never triggers a separate utterance.
const writtenEndings = new Map(`
a/ge ai/le ai/les bal/le ber/ce bleue bou/che bou/le bran/che bra/sse
brille brillent bri/se bru/me bu/te bâille ca/che cal/me car/te cas/que
chan/te cha/ppe cha/sse cher/che clo/che co/re cou/pe cour/se cou/te
cou/vre cra/be cra/que creu/se crie dan/se dan/sent don/ne dre/sse droi/te
dée el/le en/tre fer/me feuille fie fi/le fi/xe flam/me flot/te fouille
frai/se fê/te gar/de gau/che gies gli/sse gno/te gout/te goû/te grai/ne
grai/nes gri/se grot/te joue lam/pe lan/ce lei/ne let/tre li/sse lla/ge
llon/ne lon/ge lue lu/ne lè/che lè/ve l’an/cre l’î/le ma/ge man/que ma/rre
ma/re mer/le mil/le mi/te mon/de mon/te mon/tre na/ne nei/ge nouille of/fre
om/bre ou/vre par/le pa/sse pat/te pen/che pen/chent per/le pha/re pieu/vre
pleu/re plon/ge pluie plu/me po/che poin/te pom/me por/te po/se pou/sse
pè/te ra/ve reille rei/ne ren/tre res/te ro/be ron/ne ro/se rot/te rou/le
rri/ve sa/ble sau/te sies/te si/gne son/ne souf/fle sou/pe sset/te sset/tes
ssi/ne sè/me s’ou/vre ta/ble ta/te ten/te ti/ge ti/re ti/te tiè/me toi/le
toi/les tom/be tour/ne tou/te tra/ce tra/ces trem/ble trou/ve tti/ne tue
tê/te u/ne va/gues van/ce ver/re ver/se vet/te vi/de vi/te vi/ve voi/le
vo/le î/le ô/te
al/gues ar/bre au/tre bai/sse blan/che blo/que bo/sse bot/te bul/le bul/les
ca/chent cai/sse ca/pe ce/sse cet/te cha/que cho/se col/le co/que cor/de
coui/ne cra/bes cri/que croi/sent cro/que cro/quent d’ai/le el/les en/trent
fa/ce fau/sse fau/te feuilles fi/gent fi/lent flai/re flot/tent fon/ce for/ces
for/me for/ment frap/pe fuient gran/de gran/des grat/te grif/fe grim/pe gui/de
joie jus/te lai/sse li/gne lou/che l’au/tre man/ge mar/que mon/tent mè/ne
mè/nent mê/me na/ge no/te om/bres pai/re pat/tes per/ce pier/re pin/ce
pin/ces pis/te pla/ce pla/ge plan/che plan/ches plan/te pres/que prin/ce
pri/se qua/tre quel/que queue queues ri/re ri/ve ro/che ro/ses ru/se ryth/me
rê/ve sel/le ser/vent seu/le sor/tent sui/vent sè/che ta/pe tau/pe ter/re tin/te
tou/che tou/tes tra/cent trem/blent trom/be va/gue veille vraie mous/se quille
spec/te
boie guille jou/te dis/sent ppro/che rris/sent na/nes chet/te rot/tes touille
tu/re man/de niè/re rriè/re née coiffe pa/ssent rou/le nê/tre mée ma/ce
cor/ne miè/re trée ta/gne mu/re geoire vel/le reilles son/ne ti/tes ttra/pe
yu/res mmen/ce cu/le gar/dent lie mue ni/fle vien/nent son/ne veille ren/ce
con/de coue len/ce tie lè/ve ver/se clai/re ssa/ge
`.trim().split(/\s+/).map(entry => [entry.replace('/',''), entry.split('/')[0].length]));

// Only mark endings known to be silent in the stories, e.g. "ent" in
// "dansent" but not in "vent", or "s" in "bras" but not in "os".
const silentFinals = new Set(`
arrêt attend aux bas bat bois boit bondit bord bras cachons cent chat chaud
chiot chocolat concert coud couleurs croit dans dedans dessous dessus descend
devient deux dort dos drap escargot fait fend fleurs fourmis gros géant
fond font fort froid gant grand grains haut jet lit luit mais met
hoquet jaillit mont mot nid nuit palais pas pend perd petit peut pleut plus
point pied pont port pot prend près puis reçoit revient répond
rond sent sort souliers souris sous suit tait tend tout travers vent vers vert veut éteint
voit voix yeux
amis ballons becs blanc bond bout bouts brun chemin comprend coup coups court
cœurs dent doux droit entend faut fois grandit long part poils prix rend repart repas retient saut sont
tient trois trop tronc vingt vont poissons palmiers rochers
`.trim().split(/\s+/));

export function detailedGroups(parts) {
  const word = parts.join('').toLowerCase();
  const last = parts.at(-1).toLowerCase();
  const cut = writtenEndings.get(last);
  let silent = 0;
  if (word === 'fuient') silent = 3;
  else if (cut !== undefined) silent = last.endsWith('ent') ? 3 : last.endsWith('es') ? 2 : 1;
  else if (silentFinals.has(word)) silent = 1;
  else if (['points','pieds','luisants','petits','géants'].includes(word)) silent = 2;

  return parts.map((part,index) => {
    if (index < parts.length - 1) return [{text:part, muted:''}];
    const end = part.length - silent;
    const muted = part.slice(end);
    if (!cut || cut >= end) return [{text:part.slice(0,end), muted}];
    return [{text:part.slice(0,cut), muted:''}, {text:part.slice(cut,end), muted}];
  });
}
