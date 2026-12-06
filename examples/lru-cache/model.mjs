// Queue is MRU-first. This is a pedagogical cache-state model; it does not simulate wall-clock performance.
export const accessSequence=['A','B','C','B','D','A','E'];
export function simModel(params,variant,t=0){
 const cap=Math.max(1,Math.floor(Number(params.capacity??3)));
 const end=Math.max(0,Math.min(accessSequence.length-1,Math.floor(Number(params.accessIndex??0))));
 let queue=[],lastAccess=null,event='initial';
 for(let i=0;i<=end;i++){
  const key=accessSequence[i],hit=queue.includes(key);
  queue=queue.filter(x=>x!==key);queue.unshift(key);
  let evicted=null;if(queue.length>cap)evicted=queue.pop();
  lastAccess=key;event=hit?'hit':evicted?`miss · evicted ${evicted}`:'miss · free slot';
 }
 const nextQueue=queue.filter(x=>x!=='E');nextQueue.unshift('E');const nextEvicted=nextQueue.length>cap?nextQueue.pop():null;
 return {capacity:cap,index:end,queue,lastAccess,event,sequence:accessSequence.slice(0,end+1),nextKey:'E',nextEvicted};
}
