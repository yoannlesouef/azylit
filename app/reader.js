import { sentenceMarkup } from './sentence-reading.js';
import { detailedGroups, isolatedWord, spokenParts } from './pronunciation.js';
import { library } from './books.js';
import { companionArt, navigationPicture as picture } from './companions.js';

// Every page ends with a separate, fluent reading of the whole sentence.
export function position(book, offset = 0) {
  let index = offset;
  for (const [page, scene] of book.pages.entries()) {
    if (index <= scene.words.length) return { page, scene, index, parts:scene.words[index] };
    index -= scene.words.length + 1;
  }
  return { done:true };
}

// Keep the same bookmark in both modes. Group two sentences per page,
// including a third on the last page when the story has an odd length.
export function bookPage(book, sceneIndex) {
  const count = Math.max(1, Math.floor(book.pages.length / 2));
  const number = Math.min(Math.floor(sceneIndex / 2), count - 1);
  const first = number * 2;
  const end = number === count - 1 ? book.pages.length : first + 2;
  const offset = index => book.pages.slice(0,index).reduce((sum,scene)=>sum + scene.words.length + 1,0);
  return {number, count, scenes:book.pages.slice(first,end), previous:offset(Math.max(0,first-2)), next:offset(end)};
}

function modeSelector(pageMode) {
  return `<div class="reading-modes" role="group" aria-label="Mode de lecture">
    <button data-action="reading-mode" data-value="page" aria-pressed="${pageMode}" aria-label="Livre, écouter toute la page" title="Livre">${picture('stories')}</button>
    <button data-action="reading-mode" data-value="words" aria-pressed="${!pageMode}" aria-label="Mot à mot, déchiffrer les syllabes" title="Mot à mot">${picture('magnify')}</button>
  </div>`;
}

function control(action, icon, label, disabled = false) {
  return `<button data-action="${action}" aria-label="${label}" title="${label}" ${disabled?'disabled':''}>${picture(icon)}</button>`;
}

function readingTools(unit, first, last, audio, nextLabel) {
  return `<div class="book-tools" role="group" aria-label="Lecture">
    ${control('previous-'+unit,'arrow',unit==='page'?'Page précédente':'Retour',first)}
    ${control('listen-book','sound',audio ? (unit==='page'?'Réécouter la page':'Réécouter') : 'Écouter')}
    ${control('next-'+unit,last?'star':'arrow',last?'Terminer le livre':nextLabel)}
  </div>`;
}

function illustratedPage(page, hero, title, audio) {
  const lines = page.scenes.map((scene,i)=>`<button class="story-line" data-action="read-line" data-value="${i}" aria-label="Écouter la phrase. ${scene.sentence}">${sentenceMarkup(scene,i+'-')}</button>`);
  return `<article class="story-sheet" aria-label="${title}">
    <div class="scene" aria-hidden="true">${companionArt(hero,true)}<span id="story-picture">${page.scenes[0].art}</span></div>
    <div class="story-lines">${lines.join('')}</div>
    <div class="folio" aria-hidden="true">— ${page.number+1} —</div>
  </article>
  ${readingTools('page',page.number===0,page.number+1===page.count,audio,'Page suivante')}`;
}

export function shelf(profile, hero) {
  const covers = library[hero.id].map((book, i) => {
    const offset = profile.bookmarks[book.key] || 0;
    const {page, done} = position(book, offset);
    const sheet = profile.pageMode && !done ? bookPage(book,page) : null;
    const label = done ? 'Relire' : offset ? 'Reprendre · p. ' + ((sheet?.number ?? page) + 1) : (sheet?.count ?? book.pages.length) + ' pages';
    const status = done ? picture('star') : offset ? '🔖' : picture('play');
    return `<button data-action="open-book" data-value="${i}" aria-label="${book.title}. ${label}">
      <span class="cover" aria-hidden="true">${book.cover}</span>
      <strong>${book.title}</strong><small aria-hidden="true">${status}</small></button>`;
  }).join('');
  return `<main id="main" tabindex="-1" class="books">
    <h1>Lire avec ${hero.name}</h1>${modeSelector(profile.pageMode)}<div class="shelf">${covers}</div></main>`;
}

export function detailedWord(parts) {
  let color = 0;
  return detailedGroups(parts).map((groups, i) => {
    const letters = groups.map(({text, muted}) => {
      const ending = muted ? `<span class="silent-letter">${muted}</span>` : '';
      return `<span class="book-part color-${color++ % 2}">${text}${ending}</span>`;
    }).join('');
    return `<span id="part-${i}" class="spoken-part">${letters}</span>`;
  }).join('');
}

export function reader(book, offset, hero, audio, pageMode = true) {
  const {done, scene, parts, page, index} = position(book, offset);
  const back = control('library','bookshelf','Choisir une autre histoire');
  if (done) return `<main id="main" tabindex="-1" class="books finish">
    ${companionArt(hero,true,'cheer')}<h1>Bravo, tu as lu tout le livre !</h1>
    <p>⭐ ${book.title}</p><div class="book-tools">${back}${control('restart-book','retry','Relire depuis le début')}</div></main>`;
  const sheet = pageMode ? bookPage(book,page) : null;
  const total = sheet?.count ?? book.pages.length;
  const number = (sheet?.number ?? page) + 1;
  const header = `<main id="main" tabindex="-1" class="books">
    <div class="book-bar">${back}${modeSelector(pageMode)}<span>${number} / ${total}</span></div>`;
  if (sheet) return header + illustratedPage(sheet,hero,book.title,audio) + '</main>';
  const next = parts ? index + 1 === scene.words.length ? 'La phrase' : 'Mot suivant'
    : 'Page suivante';
  const content = parts ? detailedWord(parts) : sentenceMarkup(scene);
  return `${header}
    <progress aria-label="Pages" value="${page+1}" max="${total}"></progress>
    <div class="scene" aria-hidden="true">${companionArt(hero,true)}<span>${scene.art}</span></div>
    <h1 class="book-text" aria-label="${parts ? parts.join('') : scene.sentence}" aria-live="polite">${content}</h1>
    <div class="word-track" aria-hidden="true">${scene.words.map((_,i)=>i<index?'●':i===index?'◆':'○').join(' ')} ${parts?'☆':'⭐'}</div>
    ${readingTools('word',offset===0,!parts && page+1===total,audio,next)}</main>`;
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
