export function seedForDate(date=new Date()){const s=`${date.getUTCFullYear()}-${date.getUTCMonth()+1}-${date.getUTCDate()}`;let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
export function random(seed){let x=seed>>>0;return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}}
export function dailyState(){const key='pasar-kata-streak',date=new Date().toISOString().slice(0,10);let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{}const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);const streak=saved.date===date||saved.date===yesterday?Number(saved.streak)||0:0;return {key,streak,date}}
export function saveDaily(key,streak,date){localStorage.setItem(key,JSON.stringify({streak,date}))}
