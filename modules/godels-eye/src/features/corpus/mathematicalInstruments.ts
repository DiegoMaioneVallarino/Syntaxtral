export type Mode = 'rotation' | 'linear'
export function inspectPath(t:number,mode:Mode){
 if(!Number.isFinite(t)||t<0||t>1||!['rotation','linear'].includes(mode))throw Error('Parámetro inválido')
 const x=mode==='rotation'?Math.cos(Math.PI*t):1-2*t
 const y=mode==='rotation'?Math.sin(Math.PI*t):0
 return {x,y,norm:Math.hypot(x,y),deviation:Math.abs(Math.hypot(x,y)-1)}
}
export function inspectScale(s:number,preserve:boolean){
 if(!Number.isFinite(s)||s<0.5||s>2||typeof preserve!=='boolean')throw Error('Escala inválida')
 const vertical=preserve?1/s:1
 return {horizontal:s,vertical,areaRatio:s*vertical}
}
