import { cpSync, mkdirSync, readdirSync, chmodSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root=fileURLToPath(new URL('.',import.meta.url));
const output=process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(output,{recursive:true});
try{cpSync(join(root,'game'),join(output,'game'),{recursive:true});}
catch(error){console.error(`copy game/ failed: ${error instanceof Error?error.message:String(error)}`);process.exitCode=1;}
try{cpSync(join(root,'screenshots'),join(output,'screenshots'),{recursive:true});}
catch(error){console.error(`copy screenshots/ failed: ${error instanceof Error?error.message:String(error)}`);process.exitCode=1;}
const caps:DossierCaps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000};
try{
  writeFileSync(join(output,'dossier.json'),buildDossier(output,caps));
  try{JSON.parse(readFileSync(join(output,'dossier.json'),'utf8'));}
  catch(error){console.error(`dossier.json verification failed: ${error instanceof Error?error.message:String(error)}`);process.exitCode=1;}
}catch(error){if(error instanceof DossierError){console.error(error.message);process.exitCode=1;}else{console.error(`dossier.json write failed: ${error instanceof Error?error.message:String(error)}`);process.exitCode=1;}}
function normalize(path:string){
  try{
    for(const entry of readdirSync(path,{withFileTypes:true})){
      const child=join(path,entry.name);
      if(entry.isDirectory()){
        normalize(child);
        try{chmodSync(child,0o755);}catch{}
      }else if(entry.isFile()){
        try{chmodSync(child,0o644);}catch{}
      }
    }
  }catch{}
}
normalize(output);
