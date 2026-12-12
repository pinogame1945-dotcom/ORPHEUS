import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {compileScript} from '../src/script_compiler.mjs';
const [source='episodes/script-proof.json',manifest='assets/manifest.json',library,sceneLibrary]=process.argv.slice(2);
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const script=await read(source);
if(library){const external=await read(library);if(!external||typeof external!=='object'||Array.isArray(external))throw Error('Invalid template file');for(const key of Object.keys(external))if(Object.hasOwn(script.flowTemplates??{},key))throw Error('Duplicate template '+key);script.flowTemplates={...external,...script.flowTemplates};}
if(sceneLibrary){const external=await read(sceneLibrary);if(!external||typeof external!=='object'||Array.isArray(external))throw Error('Invalid scene template file');for(const key of Object.keys(external))if(Object.hasOwn(script.sceneTemplates??{},key))throw Error('Duplicate scene template '+key);script.sceneTemplates={...external,...script.sceneTemplates};}
const {episode,plan}=compileScript(script,await read(manifest));
await mkdir('out',{recursive:true});
await writeFile('out/script-dialogue.json',JSON.stringify(episode,null,2)+'\n');
await writeFile('out/script-stage.json',JSON.stringify(plan,null,2)+'\n');
console.log('Compiled',plan.layoutScenes.length,'scenes and',episode.scenes.length,'utterances');
