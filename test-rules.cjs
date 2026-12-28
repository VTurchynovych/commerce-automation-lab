const assert=require('node:assert/strict')
const {bundle,reconcile,carrier}=require('./rules.js')
for(const [p,q,c,v] of [[3600,3,1000,-260],[4000,3,1000,100],[500,1,1,-51],[4055,1,3000,149],[1000,1,400,0]])assert.equal(bundle(p,q,c).contribution,v)
for(const v of [[-1,1,1],[10,0,1],[1,1,-3],[2,1.3,1],[1,100,1],[NaN,1,1]])assert.equal(bundle(...v),null)
for(let i=0;i<8;i++){
 const a=reconcile(!!(i&1),!!(i&2),!!(i&4))
 assert.deepEqual(a,['receipt','refund','credit'].filter((_,j)=>!(i&(1<<j))))
}
for(const [k,v] of [['found','reuse'],['absent','check'],['unknown','wait'],['invalid','wait']]){
 assert.equal(carrier(k,false),v)
 assert.equal(carrier(k,true),'trace')
}
console.log('11 bundle checks + 8 return states + 8 carrier checks passed')