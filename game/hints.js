import {WORDS} from './words.js';
const key=s=>[...s].sort().join('');
export const ANAGRAM_INDEX=new Map();
for(const word of WORDS){const k=key(word);if(!ANAGRAM_INDEX.has(k))ANAGRAM_INDEX.set(k,[]);ANAGRAM_INDEX.get(k).push(word)}
export function wordsFromTray(letters){const found=new Set();for(let mask=1;mask<(1<<letters.length);mask++){let s='';for(let i=0;i<letters.length;i++)if(mask>>i&1)s+=letters[i];for(const w of ANAGRAM_INDEX.get(key(s))||[])found.add(w)}return [...found]}
export const findHint=(letters,valid)=>wordsFromTray(letters).find(valid)||null;
