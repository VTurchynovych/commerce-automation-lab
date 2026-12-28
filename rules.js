'use strict'
// All prices are integer cents. Round the simulated 10% fee to the nearest cent.
function bundle(price,qty,cost){
  if(![price,qty,cost].every(Number.isSafeInteger)||qty<1||qty>99||price<0||cost<0||price>9999900||cost>9999900)return null
  const fee=Math.round(price/10)
  const contribution=price-fee-500-cost*qty
  return {fee,contribution}
}
function reconcile(received,refunded,credit){
  return [received,refunded,credit].flatMap((ok,i)=>ok?[]:[['receipt','refund','credit'][i]])
}
function carrier(result,dispatched){
  if(dispatched)return 'trace'
  return result==='found'?'reuse':result==='absent'?'check':'wait'
}
if(typeof module!=='undefined')module.exports={bundle,reconcile,carrier}