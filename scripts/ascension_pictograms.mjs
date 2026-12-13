// Original ORPHEUS pictograms. No external assets, fonts, or network.
import {mkdir,writeFile} from 'node:fs/promises';
const shapes={
 person:'<circle cx="32" cy="19" r="9"/><path d="M14 53v-6c0-10 8-17 18-17s18 7 18 17v6z"/>',
 computer:'<rect x="7" y="10" width="50" height="35" rx="3"/><path d="M32 45v9M20 54h24"/>',
 server:'<rect x="9" y="7" width="46" height="50" rx="4"/><path d="M9 24h46M9 40h46M20 15h1M20 32h1M20 49h1M30 15h15M30 32h15M30 49h15"/>',
 mail:'<rect x="7" y="13" width="50" height="38" rx="4"/><path d="m8 16 24 19 24-19"/>',
 lock:'<rect x="13" y="28" width="38" height="29" rx="5"/><path d="M21 28V18a11 11 0 0 1 22 0v10M32 39v7"/>',
 folder:'<path d="M7 18h20l6 7h24v28H7z"/>',
 shield:'<path d="M32 6 53 14v16c0 12-8 22-21 28C19 52 11 42 11 30V14z"/><path d="m21 32 8 8 15-17"/>',
 clock:'<circle cx="32" cy="32" r="24"/><path d="M32 16v17l12 8"/>',
 file:'<path d="M15 6h23l12 12v40H15zM38 6v13h12M23 30h19M23 39h19M23 48h12"/>',
 check:'<path d="m12 32 13 13 27-29"/>',
 network:'<rect x="25" y="5" width="14" height="14" rx="2"/><rect x="5" y="45" width="14" height="14" rx="2"/><rect x="45" y="45" width="14" height="14" rx="2"/><path d="M32 19v13M12 45V32h40v13"/>',
 globe:'<circle cx="32" cy="32" r="25"/><ellipse cx="32" cy="32" rx="11" ry="25"/><path d="M7 32h50M12 18h40M12 46h40"/>'
};
const colors={ink:'#25383d',white:'#ffffff',teal:'#306e62',red:'#b74e3d'};
export const iconNames=Object.keys(shapes);
export function iconAsset(name,tone='ink'){
 if(!Object.hasOwn(shapes,name)||!Object.hasOwn(colors,tone))throw Error('Unknown pictogram '+name+'/'+tone);
 return 'picto-'+name+'-'+tone;
}
export const iconAssets=iconNames.flatMap(name=>Object.keys(colors).map(tone=>({id:iconAsset(name,tone),kind:'prop',path:'ascension-icons/'+name+'-'+tone+'.svg',source:'ORPHEUS original geometric artwork',license:'Original project fixture',credit:'ORPHEUS'})));
export async function preparePictograms(){
 await mkdir('public/ascension-icons',{recursive:true});
 for(const name of iconNames)for(const [tone,color] of Object.entries(colors)){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g fill="none" stroke="'+color+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+shapes[name]+'</g></svg>';
 await writeFile('public/ascension-icons/'+name+'-'+tone+'.svg',svg);
 }
}
