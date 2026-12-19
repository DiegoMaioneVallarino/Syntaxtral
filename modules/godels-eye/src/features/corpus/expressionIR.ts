// Experimental syntax only; no elaboration or type checking.
export type Expr = {kind:'name';name:string;binding:number|null}|{kind:'number';value:string}|{kind:'app'|'add'|'eq'|'arrow';left:Expr;right:Expr}|{kind:'lambda'|'forall';name:string;domain:Expr;body:Expr}
export function parseExpression(source:string):Expr {
 if(source.length>2000)throw Error('Expresión demasiado larga')
 const tokens:string[]=[];let rest=source.trim();while(rest){const m=/^(?:[A-Za-z_][A-Za-z_0-9]*|[0-9]+|=>|→|∀|λ|[()+:=,])/.exec(rest);if(!m)throw Error('Símbolo no soportado: '+rest.slice(0,12));tokens.push(m[0]);rest=rest.slice(m[0].length).trimStart()}
 let i=0;const peek=()=>tokens[i];const take=(s:string)=>{if(tokens[i++]!==s)throw Error('Se esperaba '+s)};const name=(s:string|undefined)=>!!s&&/^[A-Za-z_][A-Za-z_0-9]*$/.test(s);const atomStart=()=>name(peek())||/^\d+$/.test(peek()??'')||peek()==='(';
 function atom(env:string[]):Expr{const t=peek();if(t==='('){i++;const e=expr(env);take(')');return e}if(name(t)){i++;const b=env.lastIndexOf(t);return {kind:'name',name:t,binding:b<0?null:env.length-1-b}}if(/^\d+$/.test(t??'')){i++;return {kind:'number',value:t}}throw Error('Se esperaba expresión')}
 function app(env:string[]):Expr{let e=atom(env);while(atomStart())e={kind:'app',left:e,right:atom(env)};return e}
 function add(env:string[]):Expr{let e=app(env);while(peek()==='+'){i++;e={kind:'add',left:e,right:app(env)}}return e}
 function eq(env:string[]):Expr{let e=add(env);if(peek()==='='){i++;e={kind:'eq',left:e,right:add(env)}}return e}
 function expr(env:string[]):Expr{if(peek()==='λ'||peek()==='∀'){const kind=peek()==='λ'?'lambda':'forall';i++;const n=peek();if(!name(n))throw Error('Nombre de variable requerido');i++;take(':');const domain=expr(env);take(kind==='lambda'?'=>':',');return {kind,name:n,domain,body:expr([...env,n])}}let e=eq(env);if(peek()==='→'){i++;e={kind:'arrow',left:e,right:expr(env)}}return e}
 const result=expr([]);if(i!==tokens.length)throw Error('Tokens restantes');return result
}
export function expressionPacket(source:string,declaredType:string){return {schema:'godels-eye/expression/1',source,declaredType,expression:parseExpression(source),typeExpression:declaredType.trim()?parseExpression(declaredType):null,formalValidity:'not-verified'}}
export function readExpression(raw:unknown){const p=raw as ReturnType<typeof expressionPacket>;if(!p||p.schema!=='godels-eye/expression/1'||typeof p.source!=='string'||typeof p.declaredType!=='string')throw Error('Paquete incompatible');return expressionPacket(p.source,p.declaredType)}
