export const SHOT=new URLSearchParams(location.search).get('shot')||'';
export function shotState(state){if(!SHOT)return state;state.paused=true;
 if(SHOT==='cover'){state.day=2;state.left=72;state.score=2480;state.streak=4;state.peakStreak=5;state.served=3;state.customers=3;state.currentOrder={name:'Mbak Sari',constraint:{type:'contains',value:'R',label:'5 huruf berhuruf R'},patience:12,initialPatience:60,base:240};state.orders=[state.currentOrder];state.tray=['m','a','n','i','s','r','e'];state.price=320;state.selected=['s','e','r','a','m'];state.feedback='JERUK +357 · 5 huruf · J langka +40 · pesanan tepat +50';state.words=[{word:'JERUK',score:357},{word:'PASAR',score:277},{word:'MANIS',score:277},{word:'REMPAH',score:331}];}
 if(SHOT==='howto')state.screen='howto';
 if(SHOT==='wordbook'){state.screen='book';state.words=[{word:'REMPAH',score:331},{word:'PASAR',score:277},{word:'MANIS',score:277},{word:'KELAPA',score:331},{word:'SOTO',score:226}];state.day=2;state.streak=4;state.peakStreak=5;}
 if(SHOT==='results'){state.screen='results';state.day=2;state.left=0;state.words=[{word:'REMPAH',score:331},{word:'PASAR',score:277},{word:'MANIS',score:277},{word:'SOTO',score:226}];state.score=6720;state.best='REMPAH';state.streak=4;state.peakStreak=5;state.served=4;state.customers=4;state.earned=1850;}
 return state;}
