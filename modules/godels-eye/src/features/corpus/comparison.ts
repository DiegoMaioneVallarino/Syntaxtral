import type {DependencyResult} from './dependencyReport'
export function compareReferences(a:DependencyResult,b:DependencyResult,mode:'type'|'value',excluded:readonly string[]=[]){
 if(a.id===b.id||a.status!=='extracted'||b.status!=='extracted')throw Error('Se requieren dos extracciones distintas y exitosas')
 const skip=new Set(excluded), A=new Set(a[mode].filter(x=>!skip.has(x))),B=new Set(b[mode].filter(x=>!skip.has(x)))
 const shared=[...A].filter(x=>B.has(x)).sort(),onlyA=[...A].filter(x=>!B.has(x)).sort(),onlyB=[...B].filter(x=>!A.has(x)).sort();const union=shared.length+onlyA.length+onlyB.length
 return {shared,onlyA,onlyB,union,jaccard:union?shared.length/union:null}
}
export function frequencies(results:readonly DependencyResult[],mode:'type'|'value'){
 const counts=new Map<string,number>();for(const r of results.filter(r=>r.status==='extracted'))for(const n of new Set(r[mode]))counts.set(n,(counts.get(n)??0)+1)
 return [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
}
