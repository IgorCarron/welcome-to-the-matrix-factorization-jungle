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
assert.deepEqual([...methods].sort((a,b)=>a.common_order-b.common_order).slice(0,common.length).map(m=>m.id),common);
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
  'for (let m of methods) indexes[m.id]+= " "+plain(kernelText(m));\n'+read('guide.js')+'\nregisterAgentTools();',mock);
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
assert.equal((await tools.search_methods.execute({query:'A = DX',notation:'dx'})).results[0].id,'nmf');
await assert.rejects(tools.get_methods.execute({ids:['svd'],notation:'invalid'}));
assert.equal((await tools.get_methods.execute({ids:['svd']})).methods[0].unknown,'U, Σ, V');
for(const query of ['FMM','Fast Multipole Methods']){
  const out=await tools.search_methods.execute({query});
  assert.equal(out.results[0].id,'fmm');
  assert.ok(out.results.some(m=>m.id==='ifmm'));
}
const category=await tools.search_methods.execute({query:'Preconditioners & Fast Multipole Methods'});
assert.equal(category.total,15);
assert.equal(category.results.filter(m=>m.multipole).length,8);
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
assert.equal(pc[0].id,'ilu');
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
const home=read('index.html');
const hero=home.slice(home.indexOf('<section class="hero"'),home.indexOf('<section id="catalog"'));
assert.match(hero,/Why a Jungle/);
assert.match(hero,/images\/matrix-jungle\.webp/);
assert.match(hero,/archive\.html#introduction/);
assert.match(archive,/id="introduction"/);
for(const id of ['sparse-pca','compressed-sensing','phases'])assert.ok(hero.includes('href="#'+id+'"'));
assert.doesNotMatch(hero,/svd|rank-demo|<canvas|wave-controls/i);
assert.doesNotMatch(read('rank.js'),/document\.|^const demo=/m);
assert.ok(home.includes('href="#lab"')&&app.includes('function showLab()'));
const archiveImages=[...archive.matchAll(/<img src="([^"]+)"/g)].map(v=>v[1]);
assert.deepEqual(archiveImages.sort(),credits.filter(e=>e.displayed&&!e.page).map(e=>e.file).sort());
for(const c of credits){
  assert.ok(existsSync(base+c.file));
  if(c.displayed){
    const page=c.page?read(c.page):archive;
    assert.ok(c.authors&&page.includes(c.source)&&page.includes(c.file));
  }
  assert.ok(read('credits.html').includes(c.source));
}
assert.ok(credits.some(c=>c.page==='index.html'&&c.displayed&&c.file==='images/matrix-jungle.webp'));
console.log('Verified the Jungle introduction, illustration credit and separate SVD lab.');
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
  assert.equal(m.unknown,notation==='dx'?'D, X, uᵢⱼ':'Uᵢ,θ, Kᵢⱼ,θ, Vⱼ,θ, uᵢⱼ');
  assert.equal(m.roles.uᵢⱼ,'field from j at i');
  assert.match(m.symbols,/θ indexes the cone/);
}
console.log('Verified directional multipole indices in both notations.');

// A solver goal alone must never qualify a method as a matrix factorization.
const matrixIds = new Set(('svd pca qr lu cholesky eigen nmf kmeans bss-ica sparse-pca dictionary-learning recommender randnla schur polar ldl rrqr cur kernel wiener-hopf polynomial-wh smith smith-mcmillan fejer-riesz spectral-factorization inner-outer coprime blaschke-potapov ldu fmm kernel-independent-multipole black-box-multipole directional-multipole periodic-multipole ilu icc h-matrix h2 hss fft fwht phd fastfood srht sorf butterfly qz hessenberg id takagi williamson kmedians gen-mf archetypal binary-mf plsi ilu0 iluk ilut ilutp milu fsai ainv schur-pc h-lu nystrom-pc rpcholesky blendenpik lsrn neural-ic neural-ilu sweeping lora qlora dora adalora lora-fa vera sora moslora lora-xs tinylora loha randlora pissa lq-lora boft cr strong-rrqr lq two-sided-orthogonal utv rank-factorization jordan biconjugate complete-pivot-lu rrlu psd-cholesky rr-cholesky spectral tridiagonal bidiagonal cauchy displacement-rank hankel-realization sparse-product monarch kaleidoscope graph-fourier countsketch cosine-sine nufft chirp-z spherical-harmonics legendre-chebyshev toeplitz-product wavelet-lifting gsvd cosine-sine-decomposition symmetric-definite zca').split(' '));
const tensorIds=new Set(['tensor','tensor-train','tucker','kronecker','kronecker-pc','lokr','compacter']);
for(const notation of ['standard','dx']){
  const rows=await queryCatalog('all methods',{notation});
  assert.equal(rows.length,methods.length);
  for(const row of rows){
    const scope=matrixIds.has(row.id)?'matrix':tensorIds.has(row.id)?'tensor':'related';
    assert.equal(row.scope,scope,row.id);
    assert.ok(row.form_kind);
    assert.equal(row.goals.includes('Factorize'),scope!=='related',row.id);
    assert.equal(!!row.factor_target,scope!=='related',row.id);
    assert.equal(row.constraint_lines.join(' '),row.constraints);
    if(scope==='matrix')assert.match(row.formula,/[≈=]/,row.id);
  }
  assert.deepEqual(new Set((await queryCatalog('matrix factorizations',{notation})).map(x=>x.id)),matrixIds);
  const related=await queryCatalog('preconditioners',{scope:'related',notation});
  const factors=await queryCatalog('preconditioners',{scope:'matrix',notation});
  const kron=await queryCatalog('preconditioners',{scope:'tensor',notation});
  assert.equal(related.length+factors.length+kron.length,pc.length);
  assert.ok(factors.some(m=>m.id==='sweeping')&&factors.some(m=>m.id==='schur-pc'));
  assert.ok(related.some(m=>m.id==='dsa')&&related.some(m=>m.id==='amg'));
  assert.equal((await queryCatalog('dsa',{scope:'matrix',notation})).length,0);
  assert.equal((await queryCatalog('dsa',{scope:'related',notation}))[0].id,'dsa');
  assert.equal((await queryCatalog('compressed sensing',{scope:'related',notation})).length,3);
  assert.equal((await queryCatalog('matrices of functions',{scope:'matrix',notation})).length,9);
  assert.ok((await queryCatalog('Factorize',{notation})).every(x=>x.factor_target));
}
await assert.rejects(queryCatalog('preconditioners',{scope:'invalid'}));
// Evaluate the very entries displayed in each exact block product using noncommuting blocks.
const times=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((sum,v,i)=>sum+v*B[i][j],0)));
const minus=(A,B)=>A.map((row,i)=>row.map((x,j)=>x-B[i][j]));
const I=[[1,0],[0,1]],zero=[[0,0],[0,0]],F=[[1,2],[0,1]],inv=[[1,-2],[0,1]],C=[[0,1],[3,1]],G=[[1,3],[2,1]],D=[[2,0],[5,4]];
for(const id of ['schur-pc','dsa']){
  const b=mock.byId[id].block_identity;
  const terms={'0':zero,I,F,G,C,D,T:F,'−C':minus(zero,C),'−W':minus(zero,G),'−WT⁻¹':minus(zero,times(G,inv)),'−T⁻¹C':minus(zero,times(inv,C)),'CF⁻¹':times(C,inv),'F⁻¹G':times(inv,G),S:minus(D,times(C,times(inv,G))),H:minus(I,times(G,times(inv,C)))};
  const expand=rows=>rows.flatMap(([l,r])=>terms[l].map((v,i)=>[...v,...terms[r][i]]));
  assert.deepEqual(times(times(expand(b.lower),expand(b.diagonal)),expand(b.upper)),expand(b.matrix));
  assert.ok(ids.has(b.related));
}
console.log('Verified every classification, agent filtering and both block LDU identities.');

const imposed=methods.filter(m=>m.imposed_constraints.length);
assert.deepEqual(methods.slice(0,24),methods.filter(m=>m.original_order));
assert.equal(methods[23].id,'svd');
assert.equal(methods[24].id,'compressed-sensing');
const extensions=methods.filter(m=>!m.original_order);
const imposedExtensions=extensions.filter(m=>m.imposed_constraints.length);
assert.deepEqual(extensions.slice(0,imposedExtensions.length),imposedExtensions);
assert.deepEqual(methods.slice(0,4).map(m=>m.id),['nmf','dictionary-learning','sparse-pca','plsi']);
const originalIds='svd plsi nmf dictionary-learning sparse-pca kmeans kmedians subspace-clustering mmv bss-ica recommender lora autoencoders nonconvex tensor graph-matching gen-mf archetypal mcs kernel self-attention rpca matrix-completion spcp'.split(' ');
const firstGroup=new Set(originalIds.slice(1));
assert.deepEqual(new Set(methods.slice(0,firstGroup.size).map(m=>m.id)),firstGroup);
assert.ok(methods.slice(0,firstGroup.size).every(m=>m.imposed_constraints.length&&m.algorithms.length));
assert.deepEqual(methods.filter(m=>m.original_order).sort((a,b)=>a.original_order-b.original_order).map(m=>m.id),originalIds);
assert.ok(home.includes('data-scope="all" aria-pressed="true"'));
for(const notation of ['standard','dx']){
  const original=await queryCatalog('original table',{notation});
  assert.equal(original.length,originalIds.length);
  assert.deepEqual(Array.from(original).sort((a,b)=>a.original_order-b.original_order).map(m=>m.id),originalIds);
  assert.equal(original.at(-1).id,'svd');
  assert.equal((await queryCatalog('original table',{notation,constraint:'imposed'})).length,originalIds.length-1);
  const full=await queryCatalog('all methods',{notation});
  assert.deepEqual(Array.from(full,x=>x.id),Array.from(ids));
  assert.deepEqual(new Set(full.slice(0,24).map(m=>m.id)),new Set(originalIds));
  const allImposedFirst=await queryCatalog('all methods',{notation,sort:'imposed'});
  assert.deepEqual(Array.from(allImposedFirst.slice(0,imposed.length),m=>m.id),imposed.map(m=>m.id));
  const priority=await queryCatalog('all methods',{notation,constraint:'imposed'});
  assert.deepEqual(new Set(priority.slice(0,firstGroup.size).map(m=>m.id)),firstGroup);
  for(const [id,tag] of [['rpca','Sparsity'],['mmv','Joint row sparsity'],['mcs','Rank limit'],['lora','Rank limit'],['matrix-completion','Low rank'],['graph-matching','Permutation'],['autoencoders','Bottleneck dimension']]){
    assert.ok((await queryCatalog('all methods',{notation,constraint:tag,scope:id==='lora'?'matrix':'related'})).some(m=>m.id===id),id);
  }
}
console.log('Verified the constrained opening group and all 24 entries of the original quick reference.');
assert.equal(new Set(methods.map(m=>m.common_order)).size,methods.length);
for(const id of ['svd','qr','lu'])assert.deepEqual(mock.byId[id].imposed_constraints,[]);
for(const m of methods){
  if(m.scope!=='related'||m.original_order)assert.ok(m.algorithms.length,m.id);
  for(const a of m.algorithms){
    assert.ok(a.blas_levels.every(l=>[1,2,3].includes(l)),m.id);
    assert.ok(a.kernels.length&&a.lapack.every(r=>/^[DZ][A-Z0-9]+$/.test(r)),m.id);
    for(const k of ['name','arithmetic','storage','parallelism','gpu','communication','citation','reference'])assert.ok(a[k]?.trim(),m.id+' missing '+k);
    assert.equal(new URL(a.reference).protocol,'https:',m.id);
  }
}
for(const notation of ['standard','dx']){
  const rows=await queryCatalog('all methods',{notation,constraint:'imposed',scope:'matrix'});
  assert.deepEqual(Array.from(rows,r=>r.id),imposed.filter(m=>m.scope==='matrix').map(m=>m.id));
  const commonResults=await queryCatalog('all methods',{notation,sort:'common'});
  assert.deepEqual(Array.from(commonResults.slice(0,common.length),r=>r.id),common);
  const sparse=await queryCatalog('all methods',{notation,constraint:'Sparsity',blas:'3'});
  assert.ok(sparse.some(m=>m.id==='dictionary-learning'));
  assert.ok(sparse.every(m=>m.imposed_constraints.includes('Sparsity')&&m.algorithms.some(a=>a.blas_levels.includes(3))));
  const [lu]=await queryCatalog('DGETRF',{notation,blas:'1'});
  assert.equal(lu.id,'lu');
  assert.deepEqual(new Set(lu.algorithms.flatMap(a=>a.blas_levels)),new Set([1,2,3]));
  for(const level of [1,2,3]){
    const filtered=await queryCatalog('all methods',{blas:String(level),notation});
    assert.ok(filtered.some(m=>m.id==='lu'));
    assert.deepEqual(Array.from(await queryCatalog('BLAS level '+level,{notation}),m=>m.id),Array.from(filtered,m=>m.id));
  }
  const sparseKernels=await queryCatalog('preconditioners',{blas:'other',notation});
  assert.ok(sparseKernels.some(m=>m.id==='ilu'));
  assert.ok(!sparseKernels.some(m=>m.id==='dsa'));
}
for(const params of [{constraint:'random'},{blas:'4'},{sort:'invalid'}])await assert.rejects(queryCatalog('all methods',params));
console.log('Verified imposed constraints, familiarity order and '+methods.flatMap(m=>m.algorithms).length+' algorithm profiles in both notations.');

assert.ok(home.includes('data-view="tree"')&&hero.includes('id="jungleTree"'));
const invitationIndex=home.indexOf('Here is a long and rich list');
assert.ok(invitationIndex>home.indexOf('id="jungleTree"') && invitationIndex<home.indexOf('Technique explorer'));
assert.equal(data('methods').version,data('schema').properties.version.const);
for(const m of methods){
  assert.equal(new Set(m.algorithms.map(a=>a.id)).size,m.algorithms.length,m.id);
  for(const a of m.algorithms){
    assert.match(a.id,/^[a-z0-9-]+$/);
    assert.ok(a.implementations.length,m.id+' '+a.id);
    for(const impl of a.implementations){
      assert.ok(impl.name.trim()&&impl.detail.trim(),m.id);
      assert.notEqual(!!impl.url,!!impl.code,m.id);
      if(impl.url)assert.equal(new URL(impl.url).protocol,'https:');
      else assert.ok(impl.code.trim());
    }
  }
}
for(const notation of ['standard','dx']){
  const nmfMatch=(await queryCatalog('Nimfa',{notation})).find(m=>m.id==='nmf');
  for(const [id,pkg] of [['multiplicative-frobenius','Nimfa'],['coordinate-descent','NMF.jl']]){
    const a=nmfMatch.algorithms.find(n=>n.id===id);
    for(const name of ['scikit-learn',pkg])assert.ok(a.implementations.some(c=>c.name===name&&c.url),name);
  }
}
console.log('Verified the invitation, technique tree, nested implementation links and software search.');

// Require explicit equations for every quantity to compute in both APIs.
// Remove complete mathematical operators before matching symbols such as L, S and i.
function equationRoles(v) {
  const unknown=v.unknown.split(', '),known=v.known.split(', ');
  const all=[...known,...unknown];
  const msg=v.id+' '+v.notation;
  assert.equal(new Set(all).size,all.length,msg+' conflicting roles');
  assert.deepEqual(Object.keys(v.roles).sort(),[...known,...unknown].sort(),msg+' roles');
  for(const name of all)assert.ok(v.roles[name]?.trim(),msg+' missing role '+name);
  for(const key of ['derived','computed'])assert.ok(!(key in v),msg+' extra category '+key);
  const strip=x=>x.replace(/Re\(|cos\(|exp\(|softmax_rows|k-means|blockdiag|diag|tril|rows|V-cycle|tr\(|or |Weighted |KL| on data/g,' ');
  const eq=strip(v.formula);
  for(const name of unknown)assert.ok(eq.includes(name),msg+' missing '+name+' from '+eq);
  const loss=/^(Exact\b|No fitting loss|Task loss|ICA contrast)/.test(v.loss)?'':strip(v.loss);
  let remainder=eq+' '+loss;
  for(const symbol of all.sort((a,b)=>b.length-a.length))remainder=remainder.replaceAll(symbol,' ');
  // Indexed tensor coordinates, conjugated zero, and identity/imaginary unit.
  remainder=remainder.replace(/i₁,…,i_d|iⱼ|a̅ⱼ|I|‖²?F/g,'');
  for(const index of Object.keys(v.indices||{}))remainder=remainder.replaceAll(index,'');
  if(v.id==='shifted-laplacian')remainder=remainder.replaceAll('i','');
  assert.doesNotMatch(remainder,/[A-Za-zΑ-Ωα-ω𝒜ℒÂΦ]/u,msg+' unexplained symbol in '+remainder);
  assert.ok(!v.loss.startsWith('Outer residual'),msg);
}
for (const notation of ['standard','dx']){
  const rows=await queryCatalog('all methods',{notation});
  for(const v of rows){
    equationRoles(v);
    const [full]=(await tools.get_methods.execute({ids:[v.id],notation})).methods;
    equationRoles(full);
    for(const key of ['known','unknown','calculation','roles','formula','loss','indices','constraints'])assert.deepEqual(v[key],full[key],v.id+' '+key);
  }
  for(const text of ['kernel','Kernel factorizations','Kernel factorisation','Gram matrix','Nyström','kernel matrix factorization','kernel PCA']){
    const [k]=await queryCatalog(text,{notation});
    assert.equal(k.id,'kernel',text);
    assert.equal(k.short,'Kernel factorization');
    assert.equal(k.unknown,notation==='dx'?'D, X':'Φ');
    assert.equal(k.algorithms.length,4);
  }
  const mp=await queryCatalog('Fast Multipole Method',{notation});
  assert.equal(mp.length,8);
  assert.deepEqual(Array.from(mp.slice(0,5),m=>m.multipole.group),Array(5).fill('Forward products'));
  assert.ok(mp.slice(0,5).every(m=>m.formula.split('\n').length===2));
  assert.equal(mp[0].known,'A, q, ε');
  assert.equal(mp[0].unknown,notation==='dx'?'S, D, X, u':'S, U, K, V, u');
  const product=notation==='dx'?'DX':'UKVᵀ';
  assert.equal(mp[0].formula,'A ≈ S + '+product+'\nu = (S + '+product+')q');
  for(const row of mp.slice(0,5))assert.match(row.unknown,/, u(ᵢⱼ)?$/);
  for(const v of rows)assert.ok(!('computed' in v||'derived' in v),v.id);
  for(const k of ['h2','hss','h-matrix'])assert.ok(rows.find(m=>m.id===k).known.includes('Aᵢⱼ'));
  assert.ok(rows.find(m=>m.id==='schur-pc').known.startsWith('A, '));
  assert.ok((await queryCatalog('Jun Lu',{notation})).some(m=>m.id==='ldu'));
}
const mapTest={};
runInNewContext(app.slice(app.indexOf('const luMaps='),app.indexOf('function showMaps('))+'this.list=luMaps;',mapTest);
for(const [i,map] of mapTest.list.entries()){
  assert.ok(home.includes('images/jun-lu-figure'+(i+1)+'.png'));
  for(const [id,x,y,w,h] of map.regions){
    assert.ok(ids.has(id)&&x>=0&&y>=0&&w>0&&h>0&&x+w<=map.width&&y+h<=map.height,id);
  }
}
const addMatrices=(A,B)=>A.map((row,i)=>row.map((v,j)=>v+B[i][j]));
const near=[[2,0],[0,3]],U=[[1,4],[0,2]],K=[[1],[2]],Vt=[[2,1]],q=[[2],[-1]];
const expanded=addMatrices(times(near,q),times(U,times(K,times(Vt,q))));
const grouped=times(addMatrices(near,times(times(U,K),Vt)),q);
assert.deepEqual(expanded,grouped);
assert.deepEqual(grouped,[[31],[9]]);
console.log('Verified '+(methods.length*2)+' equation and role sets, both agent paths, multipole products and both map link sets.');

assert.doesNotMatch(app,/class="derived"|>Computed<|hasDerived/);

const fftView={};
runInNewContext(app.slice(app.indexOf('function fourierFactors'),app.indexOf('function fftDiagram')),fftView);
const factors=fftView.fourierFactors();
assert.deepEqual(Array.from(factors,m=>m.flat().filter(v=>v!==null).length),[8,16,16,16,64]);
for(let i=0;i<8;i++){
  const {trace,error}=fftView.fourierTrace(factors,i);
  assert.ok(error<1e-12);
  assert.deepEqual(Array.from(trace,t=>t.filter(([a,b])=>Math.hypot(a,b)>1e-12).length),[1,1,2,4,8]);
  for(let j=0;j<8;j++){
    const [a,b]=trace[4][j],angle=-2*Math.PI*i*j/8;
    assert.ok(Math.hypot(a-Math.cos(angle),b-Math.sin(angle))<1e-12);
  }
}
for(const notation of ['standard','dx']){
  for(const name of ['FFT','DFT','fast Fourier transform','Fourier matrix','Bluestein','Good Thomas']){
    const [match]=await queryCatalog(name,{notation});
    assert.equal(match.id,'fft',name);
    assert.equal(match.known,'n, Fₙ, x');
    assert.equal(match.unknown,notation==='dx'?'X, Bⱼ, D, y':'P, Bⱼ, y');
    assert.equal(match.algorithms.length,3);
  }
}
assert.ok(!app.includes('raw.githubusercontent.com'));
console.log('Verified all 64 entries in the Fourier matrix, every stage and both agent notation modes.');

const demo = {};
runInNewContext(read('products.js').split('function productLinks')[0],demo);
for(const irregular of [false,true]){
  for (const order of [0,4,8,12]){
    const t=demo.logProduct(irregular,order);
    const covered=new Uint8Array(64*64);
    for(const [x,y,w] of t.blocks)for(let i=x;i<x+w;i++)for(let j=y;j<y+w;j++)covered[i*64+j]++;
    assert.ok(covered.every(c=>c===1));
    if(irregular)assert.equal(t.fourier,null);else assert.ok(t.fftError<1e-13);
    assert.ok(t.mpError<({0:.3,4:.001,8:.00002,12:.000001})[order]);
  }
}
for(const notation of ['standard','dx']){
  const rows=await queryCatalog('fast matrix-vector products',{notation});
  assert.equal(rows.length,28);
  assert.deepEqual(Array.from(rows,r=>r.id).slice(0,4),['fft','fmm','phd','fastfood']);
  assert.ok(rows.every(m=>m.fast_product&&m.scope==='matrix'&&!m.preconditioner));
  const rand=await queryCatalog('random projections',{notation});
  assert.deepEqual(new Set(rand.map(m=>m.id)),new Set(['srht','fastfood','sorf','phd','countsketch']));
  for(const [query,id] of [['FJLT','phd'],['PHD','phd'],['fast food','fastfood'],['Walsh Hadamard','fwht']])assert.equal((await queryCatalog(query,{notation}))[0].id,id);
  for(const m of rand)for(let seed=1;seed<65;seed++){
    const t=demo.sampledMap(m.id,seed);
    if(m.id==='countsketch'){
      assert.equal(t.target,2);
      assert.ok([0,2,4].includes(t.observed));
      for(let j=0;j<8;j++)assert.equal(t.A.reduce((n,row)=>n+Math.abs(row[j]),0),1);
    }
    const values=t.factors.reduceRight((x,f)=>f.M.map(row=>row.reduce((s,v,i)=>s+v*x[i],0)),[1,+(m.id==='countsketch'),0,0,0,0,0,0]);
    assert.ok(t.y.every((v,i)=>Math.abs(values[i]*t.scale-v)<1e-12));
    if(m.id==='sorf'||m.id==='srht'){
      const gram=times(t.A,t.A[0].map((_,i)=>t.A.map(row=>row[i])));
      const diag=m.id==='sorf'?8:2;
      assert.ok(gram.every((r,i)=>r.every((v,j)=>Math.abs(v-(i===j?diag:0))<1e-12)));
    }
  }
}
for(const page of ['index.html','archive.html','credits.html'])assert.equal((read(page).match(/src="counter.js/g)||[]).length,1);
for(const hostname of ['igorcarron.github.io','matrix-jungle-carron.igorcarron.chatgpt.site','localhost','127.0.0.1','other.example']){
  const scripts=[],host={location:{hostname},window:{},document:{querySelector:()=>scripts[0],createElement:()=>({dataset:{}}),head:{append:x=>scripts.push(x)}}};
  for(let i=0;i<2;i++)runInNewContext(read('counter.js'),host);
  const allow=['igorcarron.github.io','matrix-jungle-carron.igorcarron.chatgpt.site'].includes(hostname);
  assert.equal(scripts.length,allow?1:0);
  if(allow){
    assert.equal(host.window.sc_project,13196972);
    assert.equal(host.window.sc_security,'68d6eb6e');
    assert.equal(scripts[0].src,'https://www.statcounter.com/counter/counter.js');
  }
}
console.log('Verified fast product examples, projection draws and Statcounter loading by hostname.');
const timeline={};
runInNewContext(read('timeline.js'),timeline);
const events=timeline.datedMethods(methods);
assert.equal(new Set(events.map(e=>e.id)).size,methods.length);
assert.ok(events.every(e=>new URL(e.source).protocol==='https:'&&e.credit&&e.event&&e.kind));
const decades=timeline.timelineColumns(events,null);
assert.equal(decades.flatMap(d=>d.entries).length,events.length);
for (const d of decades)assert.deepEqual(Array.from(timeline.timelineColumns(events,d.date).flatMap(year=>year.entries)),Array.from(d.entries));
for (const id of ['phd','fft','fmm','fastfood','wiener-hopf']){
  const record=mock.byId[id];
  const api=(await queryCatalog('all methods')).find(m=>m.id===id);
  assert.deepEqual(record.history,api.history);
  assert.ok(home.includes('href="#timeline"'));
}
assert.deepEqual(mock.byId.fft.history.map(h=>h.year),[1805,1965]);
assert.deepEqual(mock.byId['wiener-hopf'].history.map(h=>h.year),[1931,1958]);
console.log('Verified '+events.length+' milestones, decade and year counts across '+methods.length+' techniques.');

const adapters=methods.filter(m=>m.adapter);
assert.equal(adapters.length,20);
assert.ok(home.includes('data-adapters'));
assert.equal(new Set(adapters.map(m=>m.adapter.order)).size,adapters.length);
for(const notation of ['standard','dx']){
  const rows=await queryCatalog('LoRA',{notation});
  assert.equal(rows.length,adapters.length);
  assert.equal(rows[0].id,'lora');
  for(const [i,row] of rows.entries()){
    assert.equal(row.adapter.order,i+1);
    assert.ok(row.adapter.trainable.every(s=>row.unknown.split(', ').includes(s)));
    const full=(await tools.get_methods.execute({ids:[row.id],notation})).methods[0];
    assert.deepEqual(row.adapter,full.adapter);
    assert.ok(row.adapter.parameters&&row.history.length&&row.algorithms.length);
    assert.ok(row.history.every(h=>read('credits.html').includes(h.source)));
    assert.equal((await queryCatalog(row.short,{notation}))[0].id,row.id);
  }
  assert.equal(rows[0].formula.split('\n')[0],notation==='dx'?'ΔW = sDX':'ΔW = sBA');
  for(const [q,algorithm] of [['LoRA+','loraplus'],['rsLoRA','rslora'],['DyLoRA','dylora'],['LoftQ','loftq']]){
    const results=await queryCatalog(q,{notation});
    assert.equal(results.length,1,q);
    assert.ok(results[0].algorithms.some(a=>a.id===algorithm));
  }
}
runInNewContext(read('adapters.js'),math);
for(const r of [1,2,3,4]){
  const values=math.adapterMatrices(r);
  assert.deepEqual(Array.from(values,m=>m.rank),[r,Math.min(8,r*r),8]);
  assert.deepEqual(Array.from(values,m=>m.parameters),[16*r,32*r,16*r+8]);
}
console.log('Verified adapter search, trainable symbols, attributions and update ranks at all four widths.');
Object.assign(math,{methods,byId:mock.byId,esc:text=>text,notation:'standard'});
const adapterPanel=math.adapterGuide(adapters);
assert.ok(adapterPanel.includes('id="updateExamples"')&&adapterPanel.includes('href="#timeline/lora-family"'));
assert.ok(!math.adapterGuide(adapters.filter(m=>m.scope==='tensor')).includes('id="updateExamples"'));
for (const m of adapters) {
  assert.ok(adapterPanel.includes('href="#'+m.id+'"'));
  const nav=math.adapterNav(m);
  assert.ok(nav.includes('#lora-family'));
  assert.ok(nav.match(/#compare=([^"]+)/)[1].split(',').every(id=>ids.has(id)));
}
assert.ok(math.adapterNav(mock.byId.compacter).includes('#compare=compacter,lokr'));

const luTopics=methods.filter(m=>m.lu_figures);
assert.equal(luTopics.length,29);
assert.ok(ids.has('procrustes')&&!mock.byId.procrustes.lu_figures);
for(const [i,fig] of mapTest.list.entries()){
  const names=new Set(fig.regions.map(r=>r[0]));
  assert.equal(names.size,i?28:25);
  assert.deepEqual(names,new Set(luTopics.filter(m=>m.lu_figures.includes(i+1)).map(m=>m.id)));
  for(const [j,[id,x,y,w,h]] of fig.regions.entries()){
    for(const [other,u,v,s,t] of fig.regions.slice(j+1)){
      assert.ok(x+w<=u||u+s<=x||y+h<=v||v+t<=y,id+' overlaps '+other);
    }
  }
}
const mapHTML={byId:mock.byId,methods,esc:x=>x,formBody:m=>m.formula,external:(url,title)=>title,modal:(_title,_kicker,body)=>{mapHTML.body=body},
  panel:{querySelector:()=>({}),querySelectorAll:()=>[]},$:()=>({})};
runInNewContext(app.slice(app.indexOf('const luMaps='),app.indexOf('function route()')),mapHTML);
for(const n of [1,2]){
  mapHTML.showMaps(n);
  const links=[...mapHTML.body.matchAll(/data-lu="([^"]+)" href="#([^"]+)"/g)];
  const allTopics=new Set(links.map(m=>m[1]));
  for(const id of ['procrustes',...luTopics.map(m=>m.id)])assert.ok(allTopics.has(id),id+' on figure '+n);
  for(const [,id,link] of links){
    assert.ok(ids.has(id));
    if(link.startsWith('implementation/')){
      const [,method,alg]=link.split('/');
      assert.equal(id,method);
      assert.ok(mock.byId[id].algorithms.some(a=>a.id===alg));
    }else assert.equal(link,id);
  }
  assert.equal((mapHTML.body.match(/<option value="/g)||[]).length,31);
}
for(const notation of ['standard','dx']){
  const rows=await queryCatalog('Jun Lu',{notation});
  assert.deepEqual(new Set(rows.map(m=>m.id)),new Set(luTopics.map(m=>m.id)));
  assert.ok(rows.every(m=>m.lu_figures?.length));
  for (const [q,id] of Object.entries({Procrustes:'procrustes',RRQR:'strong-rrqr',CPQR:'rrqr',UTV:'utv',ULV:'utv',URV:'utv',RRLU:'rrlu',CR:'cr',LQ:'lq',ALS:'recommender',Jordan:'jordan',Biconjugate:'biconjugate','Two-sided orthogonal decomposition':'two-sided-orthogonal','Full rank decomposition':'rank-factorization','Semidefinite Cholesky':'psd-cholesky','Rank-revealing semidefinite':'rr-cholesky','Spectral decomposition':'spectral','Spectral factorization':'spectral-factorization','Complete pivoting LU':'complete-pivot-lu',Bidiagonal:'bidiagonal',Tridiagonal:'tridiagonal'})){
    assert.equal((await queryCatalog(q,{notation}))[0].id,id,q);
  }
  const [p]=await queryCatalog('orthogonal Procrustes',{notation});
  assert.equal(p.known,notation==='dx'?'D, B':'A, B');
  assert.equal(p.unknown,notation==='dx'?'X':'R');
  assert.equal(p.goals[0],'Align');
}
console.log('Verified all 29 Lu topics, map geometry, supplemental links, nested algorithm targets and Procrustes alignment.');

const structureRows=methods.filter(m=>m.structure);
const equations=methods.filter(m=>m.equation);
assert.equal(structureRows.length,30);
assert.equal(new Set(structureRows.map(m=>m.structure.group)).size,6);
assert.equal(equations.length,8);
assert.deepEqual(equations.filter(m=>m.structure).map(m=>m.id),['transport-riccati']);
for(const m of [...structureRows,...equations]){
  assert.ok(m.algorithms.length);
  assert.ok(m.history.every(h=>read('credits.html').includes(h.source)));
  for(const item of [m.structure,m.equation].filter(Boolean)){
    assert.ok(item.connections.every(id=>id!==m.id&&ids.has(id)),m.id);
  }
  if(m.equation)assert.ok(m.scope==='related'&&!m.factor_target);
}
for(const notation of ['standard','dx']){
  const grouped=await queryCatalog('by structure',{notation});
  assert.deepEqual(Array.from(grouped,m=>m.structure.order),Array.from({length:30},(_,i)=>i+1));
  for(const group of new Set(grouped.map(m=>m.structure.group)))assert.equal((await queryCatalog(group,{notation})).length,5);
  const eqs=await queryCatalog('matrix equations',{notation});
  assert.ok(eqs.find(m=>m.id==='stein').constraint_lines[0].includes('|λ| < 1'));
  assert.deepEqual(Array.from(eqs,m=>m.equation.order),[1,2,3,4,5,6,7,8]);
  for(const [q,n] of [['Sylvester',3],['Lyapunov',2],['Riccati',3],['Ricatti',3],['linear matrix equations',5],['Solve a matrix equation',8]])assert.equal((await queryCatalog(q,{notation})).length,n,q);
  for(const [q,id] of Object.entries({NARE:'transport-riccati',CARE:'care',DARE:'dare',GSVD:'gsvd',CSD:'cosine-sine-decomposition',NFFT:'nufft',ERA:'hankel-realization',DCT:'cosine-sine',Kabsch:'wahba','discrete lyapunov':'stein','CountSketch':'countsketch','original Jungle':'nmf'}))assert.equal((await queryCatalog(q,{notation}))[0].id,id,q);
}
const extra={};
runInNewContext(read('structures.js').split('document.addEventListener')[0],extra);
for(const rho of [.05,.25,.5,.95])for(let n=1;n<=10;n++){
  const block=extra.separatedBlock(rho,n);
  assert.ok(Math.abs(block.max-rho**n)<1e-12);
}
assert.equal(extra.diagonalSylvester(-2).entries[0],null);
for(const b of [-3,-2.05,-1.95,-1,1]){
 const {sums,entries}=extra.diagonalSylvester(b);
 entries.forEach((v,i)=>assert.ok(Math.abs(v*sums[i]-1)<1e-12));
}
console.log('Verified original-first order, all six structure groups, eight equations, both numerical labs and signed hashing.');
