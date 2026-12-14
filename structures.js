'use strict';
function pathwayPanel(q,matches){
  const eq=equationQuery(q),title=eq?'Matrix equations':'Explore by structure';
  const base=eq?'Matrix equations':'By structure';
  const selected=eq?eqKind(q):structureGroups.find(g=>plain(g)===q);
  const dx=notation==='dx';
  const choices=eq?[
    ['Sylvester','Continuous, discrete and generalized forms.','AX + XB = C'],
    ['Lyapunov','Continuous Lyapunov and discrete Stein.','AX + XAᵀ + Q = 0'],
    ['Riccati','Continuous control, discrete control and transport.','XCX − XE − AX + B = 0']
  ]:[
    [structureGroups[0],'DCT, NUFFT, spherical harmonics and more.',dx?'A = DX':'A = RFE'],
    [structureGroups[1],'Cauchy, Toeplitz and Vandermonde matrices.',dx?'LA − AR = DX':'LA − AR = GHᵀ'],
    [structureGroups[2],'GSVD, canonical correlations and whitening.',dx?'A = DX, B = YX':'A = UCH, B = VSH'],
    [structureGroups[3],'Wahba, Kabsch and Procrustes variants.',dx?'DX ≈ B':'AR ≈ B'],
    [structureGroups[4],'Hankel, Loewner and balanced truncation.',dx?'A ≈ DX, J ≈ DFX':'H ≈ OR'],
    [structureGroups[5],'Monarch, Kaleidoscope and CountSketch.',dx?'A = DX, Y = AB':'A ≈ PᵀLPR']
  ];
  const back=selected?'<button class="text-btn" data-path="'+base+'">'+(eq?'All equations':'All six groups')+'</button>':'';
  const tiles=choices.map(([g,why,form])=>{
    const active=g===selected;
    const topic=eq?g+' equations':g;
    const n=records.filter(m=>eq?m.equation?.kind===g:m.structure?.group===g).length;
    return '<button class="routeTile" data-path="'+(active?base:topic)+'" aria-pressed="'+active+'"><b>'+g+'<span>'+n+'</span></b><em>'+form+'</em><span>'+why+'</span></button>';
  }).join('');
  const selection=matches.length>=2?'<a class="out" href="#compare='+matches.slice(0,3).map(m=>m.id).join(',')+'">Compare '+matches.slice(0,3).map(m=>esc(m.short)).join(' · ')+'</a>':'';
  const first=eq?'Solve for X. A Schur or generalized Schur (QZ) factorization can reduce the problem to a simpler one.':'Choose an engineering task. Each group shows one example of the structure you can use.';
  const other=eq?'<a class="out" href="#structures">Explore by structure</a>':'<a class="out" href="#matrix-equations">Matrix equations</a>';
  const reading=eq?'<p>'+external('https://doi.org/10.1137/130912839','Valeria Simoncini · Linear matrix equations')+' · '+external('https://doi.org/10.1137/0902010','Paul Van Dooren · Riccati equations')+' · '+external(byId['transport-riccati'].reference,'Bini, Meini & Poloni · Transport')+'</p>':
    '<p>'+external('https://arxiv.org/abs/2104.08669','Edelman & Jeong · Fifty Three Matrix Factorizations')+' · '+external('https://www.routledge.com/Transforms-and-Applications-Handbook/Poularikas/p/book/9781420066524','Poularikas · Transforms and Applications Handbook')+' · '+external('https://spiral.net/doc/usermanual/spiral_objects/spl.html','SPIRAL · Transform algorithms')+' · '+external('https://www-user.tu-chemnitz.de/~potts/nfft/generalisations.php','TU Chemnitz · NFFT')+' · '+external('https://procrustes.qcdevs.org/','QC-Devs · Procrustes')+' · '+external('https://faustgrp.gitlabpages.inria.fr/faust/last-doc/html/index.html','Inria · FAµST')+'</p>';
  return '<section class="pathPanel"><div class="row"><h3>'+title+'</h3><div>'+back+' <button data-reset class="text-btn">Clear all</button></div></div><p>'+first+'</p><div class="routeGrid">'+tiles+'</div>'+
    '<div class="pathLinks">'+(selected?selection:(eq?'<a class="out" href="#compare=care,dare,transport-riccati">Compare three Riccati equations</a>':'<a class="out" href="#compare=fft,nufft,fmm">Compare FFT, NUFFT and fast multipole</a>'))+other+'<a class="out" href="#timeline/'+(eq?'matrix-equations':'structures')+'">Timeline</a></div>'+
    '<details><summary>Sources and further reading</summary>'+reading+'</details></section>';
}
function connections(m){
  if(!m.equation&&!m.structure)return '';
  const relatives=[...new Set([...(m.equation?.connections||[]),...(m.structure?.connections||[])])];
  return '<section class="pathRelated"><div class="pathLinks">'+(m.equation?'<a href="#matrix-equations" class="out">Matrix equations</a>':'')+(m.structure?'<a href="#structures" class="out">Explore by structure</a>':'')+
    relatives.map(id=>'<a class="out" href="#'+id+'">'+esc(byId[id].short)+'</a>').join('')+'</div></section>';
}
function matrixExample(m){
  const syl=m.id==='sylvester';
  if(!syl&&m.id!=='cauchy')return '';
  const title=syl?'When does the solution disappear?':'Full rank, yet cheap to apply';
  const desc=syl?'Take diagonal matrices A = diag(2, 5) and B = diag(b, 4). Every entry of C is one. Each entry of X is one divided by the sum of its two diagonal coefficients.':'Evaluate 1/(μ + s) at twelve distinct nodes μ and twelve shifts s. The square block has rank 12. Multiplying each entry by μ + s gives a matrix of ones with rank 1.';
  const inputs=syl?'<label>First diagonal entry b <output id="bValue"></output><input type="range" min="-3" max="1" value="-1" step=".05" data-slider="b"></label><button class="btn" data-preset="-2">Try b = −2</button><button class="btn" data-preset="-1">Reset</button>':
    '<label>Separation ratio ρ <output id="rhoValue"></output><input type="range" min=".05" max=".95" value=".50" step=".05" data-slider="rho"></label><label>Terms p <output id="pValue"></output><input type="range" min="1" max="10" value="4" step="1" data-slider="p"></label>';
  const source=syl?'An original example of diagonal Sylvester equations. With these coefficients the singular case is inconsistent. A zero forcing in the singular position would instead leave that entry free.':
    'Node values run uniformly from 0 to 1. Shifts run uniformly from 1 − ρ to 1 + ρ. For each integer k from 0 to p − 1 add the outer product (1 + μ)⁻ᵏ⁻¹ (1 − s)ᵏ. Each term costs two length-12 vectors. The exact geometric remainder gives a maximum entrywise relative error of ρᵖ. Colors are normalized separately within each matrix.';
  return '<section class="equationLab" data-example="'+m.id+'"><h3>'+title+'</h3><p>'+desc+'</p><div class="exampleSliders">'+inputs+'</div><div class="exampleOutput" aria-live="polite"></div><details><summary>Calculation and attribution</summary><p>'+source+'</p>'+external(m.reference,m.citation)+'</details></section>';
}
function separatedBlock(rho,p){
  const exact=[],approx=[],errors=[];
  for(let i=0;i<12;i++){
    const u=i/11;
    for(let j=0;j<12;j++){
      const s=1+rho*(2*j/11-1);
      const a=1/(u+s);
      let term=1/(u+1),sum=0;
      for(let k=0;k<p;k++){sum+=term;term*=(1-s)/(u+1)}
      exact.push(a);approx.push(sum);errors.push(Math.abs(sum/a-1));
    }
  }
  return {exact,approx,errors,max:Math.max(...errors),bound:rho**p};
}
function diagonalSylvester(b){
  const sums=[2+b,6,5+b,9];
  return {sums,entries:sums.map(v=>v===0?null:1/v)};
}
function updateMatrixExample(root){
  if(!root)return;
  const val=name=>{
    const slider=root.querySelector('[data-slider="'+name+'"]');
    const x=+slider.value;
    root.querySelector('#'+name+'Value').textContent=name==='p'?x:x.toFixed(2).replace('-','−');
    slider.style.setProperty('--pos',100*(x-slider.min)/(slider.max-slider.min)+'%');
    return x;
  };
  const out=root.querySelector('.exampleOutput');
  if(root.dataset.example==='sylvester'){
    const {entries,sums}=diagonalSylvester(val('b'));
    const matrix=(title,values)=>'<div><b>'+title+'</b><div class="twoByTwo">'+values.map(x=>'<span>'+(x===null?'∄':Number(x.toFixed(3)))+'</span>').join('')+'</div></div>';
    out.innerHTML='<div class="exampleMatrices">'+matrix('Pairwise sums',sums)+matrix(entries[0]===null?'No solution':'Solution X',entries)+'</div><p>'+(entries[0]===null?'<b>No solution.</b> The first equation is 0 × X₁₁ = 1.':'<b>Unique solution.</b> X₁₁ = 1 / (2 + b). Move b toward −2 to see the sensitivity.')+'</p>';
  }else{
    const p=val('p'),res=separatedBlock(val('rho'),p);
    const grid=(title,array)=>{
      const mx=Math.max(...array);
      return '<div><b>'+title+'</b><svg viewBox="0 0 120 120" role="img" aria-label="'+title+'"><g fill="'+(array===res.errors?'#b64f1b':'#006848')+'">'+array.map((v,i)=>'<rect x="'+(10*(i%12))+'" y="'+(10*Math.floor(i/12))+'" width="9" height="9" opacity="'+(.055+.945*Math.sqrt(v/mx))+'"><title>'+v.toPrecision(4)+'</title></rect>').join('')+'</g></svg></div>';
    };
    out.innerHTML='<div class="exampleMatrices">'+grid('Exact block',res.exact)+grid('Rank ≤ '+p,res.approx)+grid('Relative error',res.errors)+'</div><p>Max. relative error per entry <b>'+res.max.toExponential(3)+'</b> · Geometric bound ρᵖ <b>'+res.bound.toExponential(3)+'</b></p>';
  }
}
document.addEventListener('input',e=>{if(e.target.matches('[data-slider]'))updateMatrixExample(e.target.closest('.equationLab'))});
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-preset]');
  if(b){const lab=b.closest('.equationLab');lab.querySelector('input').value=b.dataset.preset;updateMatrixExample(lab)}
});

