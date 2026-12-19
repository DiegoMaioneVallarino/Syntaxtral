const assert=require('node:assert/strict');const {progression}=require(process.argv[2]);
const m={id:'a',instruments:['source','symbols']};const e={id:1,at:'2026-12-03T10:00:00Z',area:'Misiones',message:'Revisión documentada a · ejemplo · rejected'};
assert.equal(progression([],[]).milestones.filter(x=>x.done).length,0);
assert.equal(progression([m,m],[e,e]).milestones.filter(x=>x.done).length,4);
assert.equal(progression([m],[e,e]).days,1);
assert.equal(progression([],[{...e,message:'Revisión a · interesting'}]).milestones[3].done,false);
console.log('progression PASS');
