// Declarative timed actions compiled to the existing timeline; no runtime execution.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const int=Number.isSafeInteger;
const id=v=>typeof v==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(v);
function keys(o,names){check(obj(o)&&Object.keys(o).every(k=>names.includes(k)),'Invalid flow fields');}
// Charge each copied node and string BEFORE allocating expanded output.
// Literal arguments are copied, not interpreted as template expressions.
function budget(maxNodes=100000,maxChars=8000000){return {nodes:maxNodes,chars:maxChars};}
function charge(b,v,depth){
 check(depth<=64&&--b.nodes>=0,'Template data expansion limit');
 if(typeof v==='string'){b.chars-=v.length;check(b.chars>=0,'Template text expansion limit');}
}
function copy(v,b,args,depth=0){
 charge(b,v,depth);
 if(Array.isArray(v))return v.map(x=>copy(x,b,args,depth+1));
 if(!obj(v))return v;
 if(args&&Object.hasOwn(v,'$arg')){
  check(Object.keys(v).length===1&&typeof v.$arg==='string'&&Object.hasOwn(args,v.$arg),'Unknown template parameter '+v.$arg);
  return copy(args[v.$arg],b,null,depth+1);
 }
 return Object.fromEntries(Object.entries(v).map(([k,x])=>{charge(b,k,depth+1);return [k,copy(x,b,args,depth+1)];}));
}
export function boundedScriptCopy(v){return copy(v,budget(500000,16000000),null);}
function substitute(v,args,b){return copy(v,b,args);}
export function compileFlows(input,templates,anchor,duration){
 const result={motionTracks:[],effects:[],visualEffects:[],audio:[]};
 if(input===undefined)return result;
 check(Array.isArray(input)&&input.length<=64,'Invalid flows');
 const library=templates??{};
 check(obj(library)&&Object.keys(library).length<=100,'Invalid template library');
 for(const [name,t] of Object.entries(library)){
  check(id(name),'Invalid template name');keys(t,['params','body']);
  check(Array.isArray(t.params)&&t.params.length<=32&&t.params.every(id)&&new Set(t.params).size===t.params.length&&obj(t.body),'Invalid template definition '+name);
 }
 const expansion=budget();
 let count=0,serial=0;
 function walk(n,start,stack=[],depth=0){
  check(++count<=4000&&depth<=32&&obj(n),'Flow expansion limit');
  const next=(node,at)=>walk(node,at,stack,depth+1);
  const within=end=>{check(int(end)&&end>=start&&end<=duration,'Flow exceeds timeline');return end;};
  const frames=v=>{check(int(v)&&v>=0&&v<=duration,'Invalid flow frames');return v;};
  switch(n.op){
   case 'sequence':case 'parallel':case 'stagger':{
    keys(n,n.op==='stagger'?['op','steps','stepFrames']:['op','steps']);
    check(Array.isArray(n.steps)&&n.steps.length>0&&n.steps.length<=200,'Invalid flow steps');
    let end=start;
    for(const [i,s] of n.steps.entries()){
     const at=n.op==='sequence'?end:n.op==='stagger'?start+i*frames(n.stepFrames):start;
     end=Math.max(end,next(s,at));
    }
    return within(end);
   }
   case 'repeat':{
    keys(n,['op','count','body']);check(int(n.count)&&n.count>=1&&n.count<=120,'Invalid repeat count');
    let end=start;for(let i=0;i<n.count;i++)end=next(n.body,end);return within(end);
   }
   case 'wait':keys(n,['op','frames']);return within(start+frames(n.frames));
   case 'cue':{
    keys(n,['op','at','body']);const at=anchor(n.at);
    check(int(at)&&at>=start&&at<=duration,'Cue cannot move backwards');
    return within(next(n.body,at));
   }
   case 'call':{
    keys(n,['op','name','args']);const t=Object.hasOwn(library,n.name)?library[n.name]:null;
    check(t&&!stack.includes(n.name),'Unknown or cyclic flow template '+n.name);
    const args=n.args??{};check(obj(args)&&Object.keys(args).length===t.params.length&&t.params.every(k=>Object.hasOwn(args,k)),'Template argument mismatch '+n.name);
    return within(walk(substitute(t.body,args,expansion),start,[...stack,n.name],depth+1));
   }
   case 'motion':case 'effect':case 'visual':case 'audio':{
    keys(n,['op','frames','data']);const end=within(start+frames(n.frames));check(end>start&&obj(n.data)&&!['from','to','id'].some(k=>Object.hasOwn(n.data,k)),'Invalid flow action data');
    const k={motion:'motionTracks',effect:'effects',visual:'visualEffects',audio:'audio'}[n.op];
    result[k].push({...copy(n.data,expansion,null),...(n.op==='motion'?{}:{id:'flow-'+serial++}),from:start,to:end});return end;
   }
   default:throw Error('Unknown flow op '+n.op);
  }
 }
 for(const f of input){
  keys(f,['from','body']);const from=f.from===undefined?0:anchor(f.from);
  check(int(from)&&from>=0&&from<duration,'Invalid flow start');walk(f.body,from);
 }
 return result;
}

export function expandSceneTemplates(script){
 if(script.sceneTemplates===undefined&&!script.scenes.some(s=>s&&Object.hasOwn(s,'template')))return script;
 const library=script.sceneTemplates??{};
 check(obj(library)&&Object.keys(library).length<=100,'Invalid scene template library');
 for(const [name,t] of Object.entries(library)){
  check(id(name),'Invalid scene template name');keys(t,['params','body']);
  check(Array.isArray(t.params)&&t.params.length<=32&&t.params.every(id)&&new Set(t.params).size===t.params.length&&obj(t.body)&&!Object.hasOwn(t.body,'template'),'Invalid scene template definition '+name);
 }
 const expansion=budget();
 return {...script,scenes:script.scenes.map(s=>{
  if(!s||!Object.hasOwn(s,'template'))return s;
  keys(s,['template','args']);const t=Object.hasOwn(library,s.template)?library[s.template]:null;
  check(t,'Unknown scene template '+s.template);
  const args=s.args??{};check(obj(args)&&Object.keys(args).length===t.params.length&&t.params.every(k=>Object.hasOwn(args,k)),'Scene template argument mismatch');
  return substitute(t.body,args,expansion);
 })};
}
