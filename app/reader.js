import { isolatedWord, spokenParts } from './pronunciation.js';
import { library } from './books.js';
import { companionArt } from './companions.js';

// Every page ends with a separate, fluent reading of the whole sentence.
export function position(book, offset = 0) {
  let index = offset;
  for (const [page, scene] of book.pages.entries()) {
    if (index <= scene.words.length) return { page, scene, index, parts:scene.words[index] };
    index -= scene.words.length + 1;
  }
  return { done:true };
}

export function shelf(profile, hero) {
  const covers = library[hero.id].map((book, i) => {
    const offset = profile.bookmarks[book.key] || 0;
    const {page, done} = position(book, offset);
    const label = done ? '⭐ Relire' : offset ? 'Reprendre · p. ' + (page + 1) : book.pages.length + ' pages';
    return `<button data-action="open-book" data-value="${i}">
      <span class="cover" aria-hidden="true">${book.cover}</span>
      <strong>${book.title}</strong><small>${label}</small></button>`;
  }).join('');
  return `<main id="main" tabindex="-1" class="books">
    <h1>Lire avec ${hero.name}</h1><div class="shelf">${covers}</div></main>`;
}

export function reader(book, offset, hero, audio) {
  const {done, scene, parts, page, index} = position(book, offset);
  const back = '<button data-action="library">📚 Livres</button>';
  if (done) return `<main id="main" tabindex="-1" class="books finish">
    ${companionArt(hero,true,'cheer')}<h1>Bravo, tu as lu tout le livre !</h1>
    <p>⭐ ${book.title}</p><div class="book-tools">${back}<button data-action="restart-book">↻ Relire</button></div></main>`;
  const total = book.pages.length;
  const next = parts ? index + 1 === scene.words.length ? 'La phrase' : 'Mot suivant'
    : page + 1 === total ? 'Fin ⭐' : 'Page suivante';
  const content = parts ? parts.map((part,i) =>
    `<span id="part-${i}" class="book-part">${part}</span>`).join('') : scene.sentence;
  return `<main id="main" tabindex="-1" class="books">
    <div class="book-bar">${back}<strong>${book.title}</strong><span>${page+1} / ${total}</span></div>
    <progress aria-label="Pages" value="${page+1}" max="${total}"></progress>
    <div class="scene" aria-hidden="true">${companionArt(hero,true)}<span>${scene.art}</span></div>
    <h1 class="book-text" aria-live="polite">${content}</h1>
    <div class="word-track" aria-hidden="true">${scene.words.map((_,i)=>i<index?'●':i===index?'◆':'○').join(' ')} ${parts?'☆':'⭐'}</div>
    <div class="book-tools">
      <button data-action="previous-word" aria-label="Retour" ${offset?'':'disabled'}>←</button>
      <button data-action="listen-book">${audio?'↻ Réécouter':'🔊 Écouter'}</button>
      <button data-action="next-word">${next} →</button>
    </div></main>`;
}

export function narration({scene, parts, index}) {
  if (!parts) return [{text:scene.sentence}];
  const whole = {text:parts.join('')};
  if (parts.length === 1) {
    const next = scene?.words[index + 1]?.join('');
    return [{text:isolatedWord(whole.text, next), highlight:0}];
  }
  const syllables = spokenParts(parts).map((text, highlight) => ({text, highlight}));
  return [...syllables, whole];
}
