import test from 'node:test';
import assert from 'node:assert/strict';
import {library} from '../app/books.js';
import {sentenceMarkup, sentenceParts, sentenceTracker} from '../app/sentence-reading.js';

test('le surlignage conserve la ponctuation et les positions dans les 36 histoires',()=>{
  for (const book of Object.values(library).flat()) {
    for (const scene of book.pages) {
      const html = sentenceMarkup(scene);
      assert.equal(html.replace(/<[^>]+>/g,''),scene.sentence);
      sentenceParts(scene).forEach(({start,text},i)=>{
        assert.equal(scene.sentence.slice(start,start+text.length),text);
        assert.ok(html.includes(`id="part-${i}" class="sentence-part">${text}</span>`));
      });
    }
  }
});

test('la voix recale la lecture à chaque mot et les syllabes avancent entre les repères',t=>{
  const scene=library.unicorn[0].pages[0]; // Lumi voit un nuage.
  const history=[];
  const tracker=sentenceTracker(scene,i=>history.push(scene.words.flat()[i]));
  let scheduled;
  t.mock.method(globalThis,'setTimeout',callback=>scheduled=callback);
  t.mock.method(globalThis,'clearTimeout',()=>{scheduled=null;});
  tracker.start();
  tracker.boundary({name:'word',charIndex:0});
  scheduled();
  tracker.boundary({name:'word',charIndex:5});
  assert.equal(scheduled,null);
  tracker.boundary({name:'word',charIndex:10});
  tracker.boundary({name:'word',charIndex:13});
  scheduled();
  assert.deepEqual(history,['Lu','mi','voit','un','nu','age']);
  assert.equal(scheduled,null);
});

test('sans repères vocaux, le suivi avance et peut être arrêté',t=>{
  let scheduled;
  t.mock.method(globalThis,'setTimeout',callback=>scheduled=callback);
  t.mock.method(globalThis,'clearTimeout',()=>{scheduled=null;});
  const history=[];
  const tracker=sentenceTracker(library.unicorn[0].pages[0],i=>history.push(i));
  tracker.start();
  scheduled();
  scheduled();
  assert.deepEqual(history,[0,1,2]);
  tracker.stop();
  assert.equal(scheduled,null);
});
