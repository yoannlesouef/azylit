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
      assert.ok(book.pages.length > 0 && book.pages.length <= 20);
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
      assert.equal(parseProfile(JSON.stringify({bookmarks:{[book.key]:offset}})).bookmarks[book.key],offset);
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
