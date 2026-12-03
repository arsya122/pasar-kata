import {WORDS,WORD_SET,LETTER_FREQ,CATEGORIES} from './words.js';import {findHint,wordsFromTray} from './hints.js';import {orderAccepts} from './orders.js';
const weighted=Object.entries(LETTER_FREQ).flatMap(([c,n])=>Array(n).fill(c));
export function makeTray(openOrders,rng){let tray=[];for(let i=0;i<7;i++)tray.push(weighted[Math.floor(rng()*weighted.length)]);const valid=w=>WORD_SET.has(w)&&openOrders.some(o=>orderAccepts(o,w,wordPoints(w),CATEGORIES));let candidates=wordsFromTray(tray).filter(valid);if(!candidates.length){const possible=WORDS.filter(w=>w.length<=7&&valid(w));const target=possible[Math.floor(rng()*Math.max(1,possible.length))]||'pasar';tray=[...target];while(tray.length<7)tray.push(weighted[Math.floor(rng()*weighted.length)]);tray=tray.slice(0,7);}
 return tray;}
export function wordPoints(w){return w.length*35+[...w].filter(c=>'qzxjv'.includes(c)).length*40;}
export function solvable(tray,orders){return wordsFromTray(tray).some(w=>orders.some(o=>orderAccepts(o,w,wordPoints(w),CATEGORIES)))}
export function hintFor(tray,orders){return findHint(tray,w=>orders.some(o=>orderAccepts(o,w,wordPoints(w),CATEGORIES)))}
