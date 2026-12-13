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

const queryCatalog=async (query,params={})=>(await tools.search_methods.execute({query,...params})).results;
const pc=await queryCatalog('preconditioners');
assert.equal(pc.length,55);
assert.equal(new Set(pc.map(m=>m.preconditioner.group)).size,12);
assert.equal(pc[0].id,'jacobi');
assert.ok(pc.every(m=>m.goals.includes('Precondition')&&m.citation&&m.reference));
assert.deepEqual(Array.from(await queryCatalog('preconditioners',{pc_access:'Matrix-free',pc_setup:'Low'}),m=>m.id),['neumann','chebyshev']);
assert.deepEqual(Array.from(await queryCatalog('Precondition',{pc_group:'Physics-based methods'}),m=>m.id),['dsa','shifted-laplacian','sweeping','ams','calderon']);
assert.ok((await queryCatalog('Accelerate application')).some(m=>m.id==='fmm'));
await assert.rejects(queryCatalog('preconditioners',{pc_setup:'N/A'}));
const functions=await queryCatalog('matrices of functions');
assert.equal(functions.length,9);
assert.equal(functions[0].id,'wiener-hopf');
assert.equal(functions[1].id,'polynomial-wh');
assert.equal(mock.byId['wiener-hopf'].toeplitz.plus,'block lower triangular');
for(const notation of ['standard','dx']){
  const [rec]=(await tools.get_methods.execute({ids:['recommender'],notation})).methods;
  assert.deepEqual(Array.from(rec.constraint_lines),['U and V have r columns.','rank(UVᵀ) ≤ r.','Fit only the observed entries.']);
}
for(const m of methods){
  assert.ok(m.citation&&m.goals.length);
  if(m.phase_transition)assert.ok(m.phase_citation);
  for(const record of [m,{...m,...m.dx}]){
    assert.equal(record.constraint_lines.join(' '),record.constraints);
    assert.ok(record.constraint_lines.every(x=>x.trim()&&!/\.\s+/.test(x)));
  }
  for(const f of m.figures||[])assert.ok(f.source&&f.credit&&f.work);
}
const credits=data('credits').images;
const archiveImages=[...archive.matchAll(/<img src="([^"]+)"/g)].map(v=>v[1]);
assert.deepEqual(archiveImages.sort(),credits.filter(e=>e.displayed).map(e=>e.file).sort());
for(const c of credits){
  assert.ok(existsSync(base+c.file));
  if(c.displayed)assert.ok(c.authors&&archive.includes(c.source));
  assert.ok(read('credits.html').includes(c.source));
}
const tiles={};
runInNewContext(app.slice(app.indexOf('function toeplitzTiles'),app.indexOf('function drawShift')),tiles);
for(let k=-2;k<=2;k++){
  const cells=[...tiles.toeplitzTiles('middle',k).matchAll(/fill="([^"]+)"/g)];
  assert.equal(cells.length,36);
  cells.forEach(([_,fill],i)=>assert.equal(fill==='currentColor',Math.floor(i/6)-i%6===k));
}
console.log('Verified operator shifts, source links, constraints, topic counts and preconditioner filters.');
const multipoles=await queryCatalog('Fast Multipole Methods');
assert.equal(multipoles.length,8);
assert.equal(multipoles.filter(m=>m.multipole.group==='Forward products').length,5);
for(const [i,m] of multipoles.entries())assert.equal(m.multipole.order,i+1);
const [smithMc]=(await tools.get_methods.execute({ids:['smith-mcmillan']})).methods;
for(const c of ['D(z) is diagonal.','U(z) is polynomial.','V(z) is polynomial.','det U ≠ 0.','det V ≠ 0.','nⱼ divides nⱼ₊₁.','dⱼ₊₁ divides dⱼ.'])assert.ok(smithMc.constraint_lines.includes(c));
for(const m of methods)for(const v of [m,m.dx].filter(Boolean)){
  for(const line of v.constraint_lines)assert.ok(line.length<=36,m.id+' long constraint: '+line);
}
console.log('Verified multipole family navigation and individual Smith–McMillan conditions.');
for(const notation of ['standard','dx']){
  const [m]=await queryCatalog('theta',{notation});
  assert.equal(m.id,'directional-multipole');
  assert.deepEqual(m.indices,{i:'target box',j:'source box',θ:'cone index for j → i'});
  assert.equal(m.unknown,'u');
  assert.match(m.symbols,/θ indexes the cone/);
}
console.log('Verified directional multipole indices in both notations.');
