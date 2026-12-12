export function irasutoyaUsage(credits,thumbnail=[]){
 const keys=new Set(),ids=new Set(),uncertain=[];
 for(const a of [...credits,...thumbnail]){
  let official=false;try{official=['www.irasutoya.com','irasutoya.com'].includes(new URL(a.source).hostname);}catch{}
  if(a.provider!=='irasutoya'&&!official)continue;
  ids.add(a.id);
  if(typeof a.sourceAssetKey==='string'&&/^[0-9a-f]{64}$/.test(a.sourceAssetKey))keys.add(a.sourceAssetKey);
  else {keys.add('id:'+a.id);if(!uncertain.includes(a.id))uncertain.push(a.id);}
 }
 return {count:keys.size,assetIds:[...ids],uncertain,freeCommercialLimit:20,overLimit:keys.size>20};
}
