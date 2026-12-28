const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname, 'stock.html'),'utf8');
const core=html.split('<script>')[1].split('const langPack=')[0];
new Function(html.split('<script>')[1].split('</script>')[0]);
const lib=new Function(core+';return {a:sampleA,b:sampleB,parse,check,corrected,counts,csv}')();
const r=lib.check(lib.a,lib.b), q=lib.csv(r);
assert.deepEqual(lib.counts(r),[13,8,3,7]);
let fixed=lib.corrected(lib.b,r[0]);assert.equal(r[0].sku,'BAG-02');
assert.deepEqual(lib.counts(lib.check(lib.a,fixed)),[13,2,3,8]);
assert.equal(lib.check(lib.a,lib.b).length,13);
assert.equal(r.find(x=>x.type==='under').gap,-3);
for (let item of r.filter(x=>x.category==='hold')){assert.equal(item.gap,null);assert.throws(()=>lib.corrected(lib.b,item));}
for(let s of ['sku,qty\n=x,2','sku;qty\nzzz;-1','sku,qty\nzzz,','sku,qty\nx,0.2','sku,qty\nab,1,1','sku,qty\n', 'sku,qty\n'+('a,10\n').repeat(2001)])assert.throws(()=>lib.parse(s,'ERP'));
const test=lib.check('sku,qty\nA,0\nB,0','sku;qty\na;3\nB;0');assert.deepEqual(lib.counts(test),[3,0,2,1]);
assert.equal(q.trim().split('\r\n').length,14);
assert(q.includes('"POT-06","5 | 3","8","","duplicate"'));
assert.equal(q,lib.csv(lib.check(lib.a,lib.b)));
assert.equal(q.replace(/\r\n/g,'\n').trim(),fs.readFileSync(require('node:path').join(__dirname,'expected.csv'),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trim());
console.log(JSON.stringify({scanned:r.length,qty:lib.counts(r),preview:lib.counts(lib.check(lib.a,fixed)),ok:true}));