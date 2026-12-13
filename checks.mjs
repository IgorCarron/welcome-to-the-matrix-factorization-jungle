// Run from the repository root with Node 18 or newer.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const base = existsSync('dist/index.html') ? 'dist/' : '';
const read = f => readFileSync(base + f, 'utf8');
const data = f => JSON.parse(read(f + '.json'));
const { methods } = data('methods');
const ids = new Set(methods.map(m => m.id));
assert.equal(ids.size, methods.length);
const common=['svd','pca','qr','lu','cholesky','eigen','nmf','compressed-sensing','rpca','matrix-completion'];
assert.deepEqual(methods.slice(0,common.length).map(m=>m.id),common);
const resources = data('resources');
const required = data('schema').properties.methods.items.required;
const archive = read('archive.html');
for(const m of methods) {
  for(const k of ['known','unknown','constraints','assumptions']) assert.ok(m[k]?.trim(),m.id+' missing '+k);
  for (const k of required) assert.ok(Object.hasOwn(m,k), m.id+' missing '+k);
  for(const view of [m,{...m,...m.dx}]){
    for(const symbol of (view.known+', '+view.unknown).split(', '))assert.ok(view.roles[symbol]?.trim(),m.id+' missing role for '+symbol);
  }
  for(const fig of m.figures||[]) assert.ok(existsSync(base+fig.src));
  if(m.resource_group) {
    assert.ok(resources[m.resource_group]);
    assert.ok(archive.includes('id="'+m.resource_group+'"'));
  }
  for(const u of [m.reference,m.implementation,m.phase_transition?.evidence].filter(Boolean)){
    assert.equal(new URL(u).protocol,'https:');
  }
}
for(const g of data('guide')) for(const r of g.options){
  assert.ok(r.methods.length>=2&&r.methods.length<=3);
  assert.ok(r.methods.every(id=>ids.has(id)));
}
const math = {};
runInNewContext(read('rank.js').split('function paint(')[0], math);
for(const A of [math.exampleMatrix(), [[4,0],[0,3]], [[1,2,3],[2,4,6]], [[1,2],[4,5],[0,3]]]){
  const sv=math.decompose(A);
  const norm=M=>Math.hypot(...M.flat());
  for(let k=1;k<=sv.count;k++){
    const {data:B,error}=sv.truncate(k);
    const residual=norm(A.map((r,i)=>r.map((v,j)=>v-B[i][j])))/norm(A);
    assert.ok(Math.abs(error-residual)<1e-10);
    if(k===sv.count)assert.ok(residual<1e-10);
  }
}
assert.equal(math.decompose([[4,0],[0,3]]).truncate(1).energy,64);
const tools={};
const mock={
  document:{ modelContext:{registerTool:t=>{tools[t.name]=t}} },
  window:{addEventListener(){}}, AbortController, console,
  records:methods, methods, byId:Object.fromEntries(methods.map(m=>[m.id,m])),
  indexes:Object.fromEntries(methods.map(m=>[m.id,(m.name+' '+m.keywords).toLowerCase()]))
};
const app=read('app.js');
runInNewContext(app.slice(app.indexOf('const fastTitle='),app.indexOf('const esc='))+
  app.slice(app.indexOf('const plain='),app.indexOf('const color='))+
  app.slice(app.indexOf('function findMethods'),app.indexOf('function render('))+
  read('guide.js')+'\nregisterAgentTools();',mock);
assert.equal((await tools.search_methods.execute({query:'Hopf Wiener'})).results[0].id,'wiener-hopf');
assert.equal((await tools.get_methods.execute({ids:['wiener-hopf','svd']})).methods[1].id,'svd');
assert.deepEqual(Array.from(mock.findMethods({}),m=>m.id),Array.from(ids));
const cs=(await tools.search_methods.execute({query:'CS'})).results[0];
assert.equal(cs.id,'compressed-sensing');
for (const k of ['known','unknown','constraints']) assert.equal(cs[k],mock.byId[cs.id][k]);
for (const query of ['compressed sensing','compressive sensing']){
  const cases=await tools.search_methods.execute({query});
  assert.equal(cases.results[0].id,cs.id);
  assert.deepEqual(Array.from(cases.results,m=>m.id).sort(),['compressed-sensing','mcs','mmv']);
}
await assert.rejects(tools.get_methods.execute({ids:['not-a-method']}));
await assert.rejects(tools.search_methods.execute({query:'',unknown:true}));
const dx=await tools.get_methods.execute({ids:['svd','nmf','kmeans'],notation:'dx'});
for(const m of dx.methods) {
  assert.equal(m.formula,'A = DX');
  assert.equal(m.unknown,'D, X');
  assert.ok(m.loss && m.constraints && m.symbols);
}
assert.equal((await tools.search_methods.execute({query:'A = DX',notation:'dx'})).results[0].id,'svd');
await assert.rejects(tools.get_methods.execute({ids:['svd'],notation:'invalid'}));
assert.equal((await tools.get_methods.execute({ids:['svd']})).methods[0].unknown,'U, Σ, V');
for(const query of ['FMM','Fast Multipole Methods']){
  const out=await tools.search_methods.execute({query});
  assert.equal(out.results[0].id,'fmm');
  assert.ok(out.results.some(m=>m.id==='ifmm'));
}
const category=await tools.search_methods.execute({query:'Preconditioners & Fast Multipole Methods'});
assert.equal(category.total,10);
for(const notation of ['standard','dx']){
  const [pca,fmm]= (await tools.get_methods.execute({ids:['pca','fmm'],notation})).methods;
  assert.equal(pca.roles.r,'number of components to keep');
  assert.match(fmm.short,/Multipole/);
  assert.equal(fmm.figures.length,2);
}
for(const query of ['preconditioner','preconditioners']){
  const out=await tools.search_methods.execute({query});
  assert.ok(out.results.some(m=>m.id==='ilu'));
  assert.ok(out.results.some(m=>m.id==='spai'));
}
console.log('Catalog links, SVD reconstructions and mock agent calls passed.');
