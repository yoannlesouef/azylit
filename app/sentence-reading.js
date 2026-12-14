// Character positions use the exact string passed to SpeechSynthesisUtterance.
export function sentenceParts({sentence, words}) {
  const parts = [];
  let cursor = 0;
  words.forEach((word, wordIndex) => {
    cursor = sentence.indexOf(word.join(''), cursor);
    for (const text of word) {
      parts.push({text, start:cursor, wordIndex});
      cursor += text.length;
    }
  });
  return parts;
}

export function sentenceMarkup(scene, prefix = '') {
  let cursor = 0;
  const html = sentenceParts(scene).map(({start,text}, i) => {
    const gap = scene.sentence.slice(cursor,start);
    cursor = start + text.length;
    return gap + `<span id="part-${prefix}${i}" class="sentence-part">${text}</span>`;
  }).join('');
  return html + scene.sentence.slice(cursor);
}

// Most voices report words, not syllables. Interpolate within each word,
// and run the same clock across words when no boundaries are available.
export function sentenceTracker(scene, highlight) {
  const parts = sentenceParts(scene);
  let timer, current = -1, anchor = -1, anchorTime = 0;
  let interval = 285; // Initial estimate in ms at the reader's 0.7 speech rate.
  let reportsWords = false;
  function show(index) {
    clearTimeout(timer);
    if (current !== index) highlight(index);
    current = index;
    const next = parts[index + 1];
    if (!next || (reportsWords && next.wordIndex !== parts[index].wordIndex)) return;
    const gap = scene.sentence.slice(parts[index].start, next.start);
    timer = setTimeout(()=>show(index + 1), interval + (gap.includes(',') ? 180 : 0));
  }
  return {
    start() { show(0); },
    boundary({charIndex, name}) {
      if (name === 'sentence' || !Number.isInteger(charIndex)) return;
      const index = parts.findIndex(p => charIndex >= p.start && charIndex < p.start + p.text.length);
      if (index <= anchor) return;
      const now = performance.now();
      if (anchor >= 0) {
        const measured = (now - anchorTime) / (index - anchor);
        if (measured >= 100 && measured <= 550) interval = (interval + measured) / 2;
      }
      anchor = index;
      anchorTime = now;
      if (parts[index].wordIndex > 0) reportsWords = true;
      show(index);
    },
    stop() { clearTimeout(timer); }
  };
}
