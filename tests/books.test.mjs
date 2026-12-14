import test from 'node:test';
import assert from 'node:assert/strict';
import {library} from '../app/books.js';
import {position,narration} from '../app/reader.js';
import {heroes} from '../app/data.js';
import {parseProfile} from '../app/state.js';

test('36 livres distincts, un mot à la fois puis une phrase par page',()=>{
  const titles = new Set();
  for (const hero of heroes) {
    assert.equal(library[hero.id].length,6);
    for (const book of library[hero.id]) {
      titles.add(book.title);
      assert.ok(book.pages.length >= 16 && book.pages.length <= 20);
      let offset = 0;
      for (const scene of book.pages) {
        assert.ok(scene.art && scene.words.length && scene.words.length <= 7);
        assert.equal(scene.words.flat().join(''),scene.sentence.replace(/[^\p{L}’]/gu,''));
        for (const word of scene.words) {
          const queue = narration(position(book,offset++));
          if (word.length > 1) assert.equal(queue.at(-1).text,word.join(''));
          assert.ok(queue.every(item=>item.text.length > 0));
          assert.deepEqual(queue.filter(item=>item.highlight!==undefined).map(item=>item.highlight),word.map((_,i)=>i));
        }
        assert.equal(narration(position(book,offset++))[0].text,scene.sentence);
      }
      assert.ok(position(book,offset).done);
      assert.equal(parseProfile(JSON.stringify({bookEdition:2,bookmarks:{[book.key]:offset}})).bookmarks[book.key],offset);
    }
  }
  assert.equal(titles.size,36);
});

test('les aides de prononciation laissent les mots entiers intacts',()=>{
  for (const [parts,expected] of [
    [['nu','age'],['nu','âge','nuage']],
    [['en','core'],['en','corps','encore']],
    [['de','ssus'],['de','su','dessus']],
    [['de','ssine'],['dé','sine','dessine']],
    [['des','cend'],['dé','sang','descend']]
  ]) assert.deepEqual(narration({parts}).map(item=>item.text),expected);
});

test('Un toit pour le roi : trem se lit comme tran et le p commence pé',()=>{
  const page = library.princess.find(book=>book.title==='Un toit pour le roi').pages[1];
  const parts = page.words.at(-1);
  assert.deepEqual(parts,['trem','pé']);
  assert.deepEqual(narration({parts}),[
    {text:'tran',highlight:0}, {text:'pé',highlight:1}, {text:'trempé'}
  ]);
  assert.equal(page.sentence,'Le lit du roi est trempé.');
});

test('Un toit pour le roi : de · ssous se prononce de puis sous',()=>{
  const page = library.princess.find(book=>book.title==='Un toit pour le roi').pages[5];
  const parts = page.words.at(-1);
  assert.deepEqual(parts,['de','ssous']);
  assert.deepEqual(narration({parts}),[
    {text:'de',highlight:0}, {text:'sous',highlight:1}, {text:'dessous'}
  ]);
  assert.equal(page.sentence,'Le roi se glisse dessous.');
});

test('les groupes affichés et les sons restent alignés dans tous les livres',()=>{
  const examples = new Map([
    ['de/ssus','de/su'], ['de/ssine','dé/sine'], ['au/ssi','au/si'],
    ['poi/sson','poids/son'], ['ca/ssé','ca/cé'], ['pou/ssin','pou/saint'],
    ['a/ttend','a/temps'], ['tro/ttine','tro/tine'], ['por/ter','port/té'],
    ['goû/ter','goût/té'], ['tou/cher','tout/ché'], ['co/qui/llage','qu’au/qui/yage'],
    ['tour/bi/llonne','tour/bi/yonne'], ['mer/ci','mer/si']
  ]);
  const seen = new Set();
  for (const book of Object.values(library).flat()) {
    for (const scene of book.pages) {
      for (const parts of scene.words) {
        const key = parts.join('/').toLowerCase();
        if (!examples.has(key)) continue;
        seen.add(key);
        const cues = narration({parts}).slice(0,-1).map(item=>item.text);
        assert.equal(cues.join('/'),examples.get(key),key);
      }
    }
  }
  assert.deepEqual(seen,new Set(examples.keys()));
});

test('les mots isolés tiennent compte de la phrase et les terminaisons restent visibles',()=>{
  const expected = new Map([['plus','plu'],['dansent','danse'],['penchent','penche'],['brillent','brille']]);
  const seen = new Set();
  for (const book of Object.values(library).flat()) {
    for (const scene of book.pages) {
      scene.words.forEach((parts,index)=>{
        const word = parts.join('');
        if(!expected.has(word)) return;
        seen.add(word);
        assert.equal(narration({scene,parts,index})[0].text,expected.get(word));
        assert.ok(narration({scene})[0].text.includes(word));
      });
    }
  }
  assert.deepEqual(seen,new Set(expected.keys()));
});

test('Livre regroupe deux ou trois phrases sans perte et partage le marque-page',async()=>{
  const {bookPage}=await import('../app/reader.js');
  assert.equal(parseProfile('{"pageMode":true}').pageMode,true);
  assert.equal(parseProfile('{"pageMode":"false"}').pageMode,true);
  for (const book of Object.values(library).flat()) {
    let offset=0, previous=0;
    const scenes=[];
    while (!position(book,offset).done) {
      const page=bookPage(book,position(book,offset).page);
      assert.ok([2,3].includes(page.scenes.length));
      assert.equal(page.previous,previous);
      assert.ok(page.next>offset);
      for(let word=offset;word<page.next;word++) {
        const step=position(book,word);
        assert.equal(bookPage(book,step.page).number,page.number);
        assert.ok(page.scenes.includes(step.scene));
      }
      scenes.push(...page.scenes);
      previous=offset;
      offset=page.next;
    }
    assert.deepEqual(scenes,book.pages);
  }
});

test('les syllabes écrites gardent les lettres muettes sans ajouter de son',async()=>{
  const {detailedGroups,writtenParts}=await import('../app/pronunciation.js');
  const {detailedWord}=await import('../app/reader.js');
  for(const [word,expected] of [
    ['perle','per/l(e)'], ['lune','lu/n(e)'], ['porte','por/t(e)'],
    ['table','ta/bl(e)'], ['pomme','pom/m(e)'], ['robe','ro/b(e)'],
    ['dansent','dan/s(ent)'], ['vent','ven(t)'], ['le','le'], ['os','os'],
    ['nuage','nu/a/g(e)'], ['trempé','trem/pé'], ['dessous','de/ssou(s)']
  ]){
    const parts=writtenParts(word);
    const groups=detailedGroups(parts).flat();
    assert.equal(groups.map(g=>g.text+(g.muted?'('+g.muted+')':'')).join('/'),expected);
  }
  for(const book of Object.values(library).flat()){
    for(const scene of book.pages){
      for(const parts of scene.words){
        const html=detailedWord(parts);
        assert.equal(html.replace(/<[^>]+>/g,''),parts.join(''));
        assert.equal(html.match(/class="spoken-part"/g).length,parts.length);
        assert.ok(detailedGroups(parts).flat().every(group=>group.text));
      }
    }
  }
});

test('la perle de Naya est lue en une seule fois dans les deux modes',async()=>{
  const {reader}=await import('../app/reader.js');
  const hero=heroes.find(h=>h.id==='mermaid');
  const book=library.mermaid[0];
  const step=position(book,3);
  assert.deepEqual(narration(step),[{text:'perle',highlight:0}]);
  const detail=reader(book,3,hero,true,false);
  assert.match(detail,/>per<\/span><span class="book-part color-1">l<span class="silent-letter">e<\/span>/);
  const page=reader(book,3,hero,true,true);
  assert.match(page,/class="sentence-part">perle<\/span>/);
  assert.doesNotMatch(page,/silent-letter/);
});

test('les commandes illustrées présentent le livre en premier et conservent le choix de la loupe',async()=>{
  const {reader,shelf}=await import('../app/reader.js');
  const profile=parseProfile('{}');
  assert.equal(profile.pageMode,true);
  assert.equal(parseProfile('{"pageMode":false}').pageMode,false);
  const hero=heroes[0],book=library[hero.id][0];
  const libraryView=shelf(profile,hero);
  assert.match(libraryView,/data-value="page" aria-pressed="true"[^]*data-value="words" aria-pressed="false"/);
  const last=book.pages.reduce((total,page)=>total+page.words.length+1,0)-1;
  for(const mode of [true,false]){
    const firstView=reader(book,0,hero,true,mode);
    assert.match(firstView,/aria-label="Réécouter[^"]*"[^>]*><svg/);
    assert.match(firstView,/aria-label="(?:Page suivante|Mot suivant)"[^>]*><svg/);
    assert.doesNotMatch(firstView, />(Livre|Mot à mot|Relire|Fin|Page suivante|Mot suivant)</);
    assert.match(reader(book,last,hero,true,mode),/aria-label="Terminer le livre"[^>]*><svg[^]*#ffda59/);
    assert.match(reader(book,last+1,hero,true,mode),/aria-label="Relire depuis le début"[^>]*><svg/);
  }
});

test('les anciennes lectures reprennent au même passage, sans décaler deux fois le marque-page',()=>{
  const book=library.unicorn[0];
  const profile=parseProfile(JSON.stringify({bookmarks:{'unicorn-0':13,'dragon-5':42}}));
  const resumed=position(book,profile.bookmarks[book.key]);
  assert.equal(resumed.scene.sentence,'Lumi la goûte.');
  assert.deepEqual(resumed.parts,['Lu','mi']);
  assert.equal(position(library.dragon[5],profile.bookmarks['dragon-5']).done,true);
  assert.deepEqual(parseProfile(JSON.stringify(profile)).bookmarks,profile.bookmarks);
});
