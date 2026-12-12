import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {compileScript} from '../src/script_compiler.mjs';
const [source='episodes/script-proof.json',manifest='assets/manifest.json']=process.argv.slice(2);
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const {episode,plan}=compileScript(await read(source),await read(manifest));
await mkdir('out',{recursive:true});
await writeFile('out/script-dialogue.json',JSON.stringify(episode,null,2)+'\n');
await writeFile('out/script-stage.json',JSON.stringify(plan,null,2)+'\n');
console.log('Compiled',plan.layoutScenes.length,'scenes and',episode.scenes.length,'utterances');
