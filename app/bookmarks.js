// Migration from the original short stories. Each pair is an old cursor
// position and the cumulative number of steps inserted before that point.
// The last entry preserves completion, even when a new ending was added.
const additions = {
  'unicorn-0': [[13,23], [26,69]],
  'unicorn-1': [[23,48], [31,63]],
  'unicorn-2': [[13,19], [24,60], [29,61], [33,69]],
  'unicorn-3': [[19,45], [33,62], [39,62]],
  'unicorn-4': [[20,40], [38,71]],
  'unicorn-5': [[14,26], [26,59], [35,65]],
  'knight-0': [[10,13], [14,45], [19,68], [27,81]],
  'knight-1': [[10,46], [30,52]],
  'knight-2': [[11,23], [20,60], [34,67]],
  'knight-3': [[19,40], [28,61], [37,68]],
  'knight-4': [[17,12], [22,31], [32,54], [37,61], [42,67]],
  'knight-5': [[15,45], [25,55], [30,60], [39,66]],
  'princess-0': [[18,58], [28,71]],
  'princess-1': [[20,54], [28,67], [33,73]],
  'princess-2': [[15,50], [29,63], [35,63]],
  'princess-3': [[34,58], [45,58]],
  'princess-4': [[10,25], [19,36], [28,64], [33,72], [39,72]],
  'princess-5': [[26,52], [37,58], [43,65]],
  'pirate-0': [[10,41], [20,55], [29,69]],
  'pirate-1': [[8,11], [14,52], [24,63], [34,70]],
  'pirate-2': [[10,26], [16,48], [26,55], [30,69]],
  'pirate-3': [[10,25], [15,49], [29,61], [35,62], [40,75]],
  'pirate-4': [[20,12], [29,42], [39,68]],
  'pirate-5': [[16,30], [22,53], [31,60], [36,67], [40,73]],
  'mermaid-0': [[10,48], [19,68], [27,74]],
  'mermaid-1': [[14,31], [19,56], [34,70]],
  'mermaid-2': [[14,32], [24,57], [34,62]],
  'mermaid-3': [[12,12], [17,42], [23,56], [39,62]],
  'mermaid-4': [[24,57], [33,68], [39,68]],
  'mermaid-5': [[10,24], [20,36], [29,49], [37,53]],
  'dragon-0': [[9,12], [16,60], [24,68]],
  'dragon-1': [[15,38], [32,71]],
  'dragon-2': [[10,26], [20,48], [31,64]],
  'dragon-3': [[14,30], [26,52], [38,73], [44,73]],
  'dragon-4': [[19,37], [24,60], [38,68]],
  'dragon-5': [[11,27], [21,44], [32,57], [36,70], [42,70]]
};

export function expandedBookmark(key, offset) {
  let shift = 0;
  for (const [from, delta] of additions[key] ?? []) {
    if (offset < from) break;
    shift = delta;
  }
  return offset + shift;
}
