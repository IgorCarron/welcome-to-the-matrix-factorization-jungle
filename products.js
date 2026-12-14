'use strict';
// Demonstrations use original computations. No remote data or chart library.
function radixFFT(x,inverse=false){
  if(x.length===1)return x;
  const a=radixFFT(x.filter((_,i)=>!(i%2)),inverse),b=radixFFT(x.filter((_,i)=>i%2),inverse);
  return x.map((_,k)=>{
    const i=k%a.length,t=(inverse?2:-2)*Math.PI*k/x.length,c=Math.cos(t),s=Math.sin(t),d=inverse?2:1;
    return [(a[i][0]+b[i][0]*c-b[i][1]*s)/d,(a[i][1]+b[i][0]*s+b[i][1]*c)/d];
  });
}
function logProduct(irregular,p){
  // One point per cell, four points per leaf. Both sets use the same tree.
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const n=64,depth=4,leaf=n>>depth;
  const x=list(n,i=>(i+.5+(irregular?.43*Math.sin(2.2*i):0))/n);
  const q=list(n,i=>Math.cos(.42*i)+.6*Math.sin(.28*i));
  const kernel=(i,j)=>i===j?0:Math.log(Math.abs(x[i]-x[j]));
  const direct=list(n,i=>q.reduce((s,v,j)=>s+kernel(i,j)*v,0));
  const error=y=>Math.hypot(...y.map((v,i)=>v-direct[i]))/Math.hypot(...direct);
  let fourier=null;
  if(!irregular){
    const column=list(2*n,i=>[i===n?0:kernel(0,Math.min(i,2*n-i)),0]);
    const freq=radixFFT(column),signal=radixFFT(list(2*n,i=>[q[i]||0,0]));
    fourier=radixFFT(freq.map(([u,v],k)=>{
      const [a,b]=signal[k];return [a*u-b*v,b*u+a*v];
    }),true).slice(0,n).map(t=>t[0]);
  }
  // Powers are centered at source and target box centers. Expand
  // log|d+t-s| through total degree p in the two local offsets t,s.
  const row=()=>list(p+1,()=>0),bin=list(p+1,row);
  for(let k=0;k<=p;k++){
    bin[k][0]=bin[k][k]=1;
    for(let j=1;j<k;j++)bin[k][j]=bin[k-1][j-1]+bin[k-1][j];
  }
  const tree=list(depth+1,l=>list(1<<l,j=>({c:(j+.5)/(1<<l),M:row(),L:row()})));
  const leaves=tree[depth];
  for(let i=0;i<n;i++){
    const box=leaves[Math.floor(i/leaf)];
    for(let b=0;b<=p;b++)box.M[b]+=q[i]*(x[i]-box.c)**b;
  }
  for(let l=depth;l>2;l--)tree[l].forEach((box,i)=>{
    const par=tree[l-1][i>>1],h=box.c-par.c;
    for(let k=0;k<=p;k++)for(let b=0;b<=k;b++)par.M[k]+=bin[k][b]*h**(k-b)*box.M[b];
  });
  const blocks=[];
  for(let l=2;l<=depth;l++)tree[l].forEach((t,i)=>{
    const par=tree[l-1][i>>1],h=t.c-par.c;
    for(let k=0;k<=p;k++)for(let a=0;a<=k;a++)t.L[a]+=bin[k][a]*h**(k-a)*par.L[k];
    for(let j=Math.max(0,2*(i>>1)-2);j<Math.min(tree[l].length,2*(i>>1)+4);j++){
      if(Math.abs(i-j)<=1)continue;
      const s=tree[l][j],d=t.c-s.c,w=n>>l;
      blocks.push([j*w,i*w,w,l]);
      t.L[0]+=Math.log(Math.abs(d))*s.M[0];
      for(let k=1;k<=p;k++)for(let a=0;a<=k;a++)
        t.L[a]+=(a%2?1:-1)*bin[k][a]*s.M[k-a]/(k*d**k);
    }
  });
  leaves.forEach((_,i)=>{for(let j=Math.max(0,i-1);j<=Math.min(i+1,leaves.length-1);j++)blocks.push([j*leaf,i*leaf,leaf,0])});
  const multipole=list(n,i=>{
    const f=Math.floor(i/leaf),t=leaves[f];
    let u=t.L.reduceRight((s,c)=>s*(x[i]-t.c)+c,0);
    for(let j=Math.max(0,(f-1)*leaf);j<Math.min(n,(f+2)*leaf);j++)u+=kernel(i,j)*q[j];
    return u;
  });
  return {x,q,blocks,direct,fourier,multipole,fftError:fourier?error(fourier):null,mpError:error(multipole)};
}
function sampledMap(id,seed){
  const n=8,m=4,list=(l,fn)=>Array.from({length:l},(_,i)=>fn(i));
  let state=seed>>>0;
  const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return (state+.5)/4294967296};
  const normal=()=>Math.sqrt(-2*Math.log(random()))*Math.cos(2*Math.PI*random());
  const sign=()=>random()<.5?1:-1;
  const matrix=(f,rows=n)=>list(rows,i=>list(n,j=>f(i,j)));
  const diag=v=>matrix((i,j)=>i===j?v[i]:0);
  const signs=()=>diag(list(n,sign));
  const H=matrix((i,j)=>((i&j).toString(2).split('1').length%2?1:-1)/Math.sqrt(n));
  const perm=list(n,i=>i);
  for(let i=n-1;i>0;i--){const j=Math.floor(random()*(i+1));[perm[i],perm[j]]=[perm[j],perm[i]]}
  const selector=(i,j)=>+(perm[i]===j);
  const g=list(n,normal),S=diag(list(n,()=>Math.hypot(...list(n,normal))/Math.hypot(...g)));
  const component=(name,M,note)=>({name,M,note});
  const mix=component('H',H,'Hadamard'),flip=name=>component(name,signs(),'Sign flips');
  const embed=id==='phd'||id==='srht'||id==='countsketch';
  const scale=id==='phd'||id==='countsketch'?1:id==='srht'?Math.sqrt(n/m):Math.sqrt(n);
  const buckets=id==='countsketch'?list(n,()=>Math.floor(m*random())):[];
  const factors=id==='countsketch'?[component('H',matrix((i,j)=>+(buckets[j]===i),m),'Buckets'),flip('D')]:id==='phd'?[component('P',matrix(()=>random()<.5?normal()/Math.sqrt(.5*m):0,m),'Sparse Gaussian'),mix,flip('D')]:
    id==='srht'?[component('R',matrix(selector,m),'Row selection'),mix,flip('D')]:
    id==='fastfood'?[component('S',S,'Row scaling'),mix,component('G',diag(g),'Gaussian'),component('Π',matrix(selector),'Permutation'),mix,flip('B')]:
    [mix,flip('D₁'),mix,flip('D₂'),mix,flip('D₃')];
  const multiply=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,t,k)=>s+t*b[k][j],0)));
  const A=factors.map(t=>t.M).reduce(multiply).map(row=>row.map(v=>v*scale));
  const y=A.map(row=>row[0]+(id==='countsketch'?row[1]:0));
  return {A,factors,embed,scale,y,observed:embed?y.reduce((s,a)=>s+a*a,0):y.reduce((s,a)=>s+Math.cos(a),0)/n,target:id==='countsketch'?2:embed?1:Math.exp(-.5)};
}
function productLinks(m){
  return '<div class="resourceLinks productLinks"><a class="out" href="#timeline/fast-products">Fast products timeline</a><a class="out" href="#fast-products">Fast matrix–vector products</a>'+
    (m&&isProjection(m)?'<a class="out" href="#random-projections">Random projections and features</a><a class="out" href="#fwht">Walsh–Hadamard transform</a>':'<a class="out" href="#compare=fft,fmm,butterfly">Compare FFT, Fast Multipole and butterfly</a><a class="out" href="#random-projections">Random projections</a>')+'</div>';
}
const productScience=v=>v<1e-14?'&lt; 10<sup>−14</sup>':v.toExponential(2).replace(/e(-?)0?(\d+)/,(_,s,e)=>' × 10<sup>'+(s?'−':'')+e+'</sup>');
function kernelOutput(irregular,p){
  const {x,blocks,mpError,fftError}=logProduct(irregular,p);
  const ink=['#d67c45','','#096947','#3c967f','#8bc2ae'];
  const blocksSVG=blocks.map(([u,v,w,l])=>'<rect x="'+u+'" y="'+v+'" width="'+w+'" height="'+w+'" fill="'+ink[l]+'" stroke="#fff" stroke-width=".34"/>').join('');
  const dots='<svg viewBox="0 0 640 14" width="100%" aria-hidden="true">'+x.map(t=>'<circle cx="'+(t*632+4)+'" cy="7" r="2.6" fill="#087753"/>').join('')+'</svg>';
  return '<div class="labGraphic"><svg viewBox="0 0 64 64" role="img" aria-label="Block partition of a 64 by 64 kernel matrix. Near interactions follow the diagonal.">'+blocksSVG+'</svg><div>Orange · direct<br>Green · expansions</div></div><div class="labBody">'+dots+
    '<div class="pairStats"><div><a class="out" href="#fft">FFT convolution</a><b>'+(irregular?'Not applicable':productScience(fftError))+'</b>'+
      (irregular?'The diagonals now vary. A single circulant embedding no longer represents this matrix.':'Every diagonal is constant. Pad to length 128 and apply the circulant matrix by FFT.')+
    '</div><div><a class="out" href="#fmm">Fast Multipole</a><b>'+productScience(mpError)+'</b>Use exact nearby interactions. Expand distant blocks through degree '+p+' on a tree with 16 leaves.</div></div></div>';
}
const experiment={irregular:false,order:4,selected:'phd',seeds:{}};
function productExample(){
  const {irregular,order}=experiment;
  return '<section class="productLab"><h4>One matrix, two ways to multiply</h4><p>Place 64 charges on a line. Each off-diagonal entry is the log of the distance between two points. The diagonal is zero. Change the spacing or expansion order and compare the relative errors against direct multiplication.</p>'+
    '<div class="labControls"><button data-spacing="regular" aria-pressed="'+(!irregular)+'" >Even spacing</button><button data-spacing="irregular" aria-pressed="'+irregular+'" >Irregular spacing</button><label>Expansion order <b>'+order+'</b> <input type="range" min="0" max="12" value="'+order+'" style="--pos:'+order/12*100+'%" aria-label="Expansion order"></label></div>'+
    '<div class="labReadout" aria-live="polite">'+kernelOutput(irregular,order)+'</div>'+
    '<details><summary>Calculation and sources</summary><p>Original example. For indices i from 0 to 63 the charge is cos(0.42i) + 0.6 sin(0.28i). Each position starts at (i + ½)/64. The irregular option adds 0.43 sin(2.2i)/64. Each displayed error is the Euclidean norm of the difference divided by the norm of the direct result. The FFT uses zero padding. The multipole pass translates moments up the tree, converts them into local expansions for separated boxes and translates back down. Expansion order is the highest total degree retained in the logarithm’s Taylor expansion.</p>'+
    external('https://math.mit.edu/icg/resources/teaching/18.085-spring2015/toeplitz.pdf','Alex Townsend · FFT products')+' · '+external('https://math.nyu.edu/~greengar/shortcourse_fmm.pdf','Rick Beatson & Leslie Greengard · Multipole expansions')+'</details></section>';
}
function randomOutput(id,seed){
  const {A,factors,embed,observed,target}=sampledMap(id,seed);
  const grid=({M,name,note})=>{
    const max=Math.max(1e-9,...M.flat().map(Math.abs));
    return '<div class="miniMap"><b>'+name+'</b><svg viewBox="0 0 80 80" role="img" aria-label="'+name+', '+M.length+' rows by 8 columns">'+M.map((r,i)=>r.map((v,j)=>'<rect x="'+(10*j+1)+'" y="'+(10*i+1+(8-M.length)*5)+'" width="8" height="8" rx="1" fill="'+(v===0?'#dfe8e4':v<0?'#87326a':'#047550')+'" opacity="'+(v===0?1:.27+.73*Math.abs(v)/max)+'"><title>'+name+'['+(i+1)+', '+(j+1)+'] = '+v.toPrecision(3)+'</title></rect>').join('')).join('')+'</svg><small>'+note+'</small></div>';
  };
  if(id==='countsketch')factors[0].name='H';
  if(notation==='dx'){
    if(id==='countsketch'){factors[0].name='D';factors[1].name='X'}
    if(id==='phd'){factors[0].name='D';factors[2].name='Z'}
    if(id==='srht')factors[2].name='Z';
  }
  const prefactor=id==='phd'||id==='countsketch'?'':id==='srht'?'√2':'√8';
  const grouping=notation==='dx'?'<p class="productGrouping">'+({countsketch:'D assigns buckets. X changes signs.',phd:'D is the sparse projection. X = HZ.',srht:'D = √2 R. X = HZ.',fastfood:'D = √8 SHG. X = ΠHB.',sorf:'D = √8 HD₁. X = HD₂HD₃.'})[id]+'</p>':'';
  return grouping+'<div class="randomGrids">'+grid({M:A,name:id==='countsketch'&&notation!=='dx'?'S':'A',note:embed?'4 × 8 map':'8 × 8 map'})+'<span>= '+prefactor+'</span>'+factors.map(grid).join('')+'</div>'+
    '<p class="productLegend">Read right to left. Green is positive, purple is negative and gray is zero. Shade shows magnitude within each matrix. '+(id==='countsketch'?'Each coordinate gets one bucket and one random sign. Compare the first two columns.':id==='phd'?'Each entry of the sparse projection has a 50% chance of being retained.':id==='srht'?'Four of eight rows are kept.':'The bandwidth is 1.')+'</p>'+
    '<div class="sampleCheck"><a class="out" href="#'+id+'">'+esc(byId[id].short)+'</a><span>'+(embed?'Squared distance':'Kernel estimate')+' <b>'+observed.toFixed(4)+'</b></span><span>Target <b>'+target.toFixed(4)+'</b></span><span>Absolute error <b>'+Math.abs(observed-target).toFixed(4)+'</b></span></div>'+
    '<p class="productLegend">'+(id==='countsketch'?'The inputs differ by one in each of the first two coordinates. '+(observed===2?'Different buckets preserve the squared distance.':observed===0?'The signs cancel in the same bucket.':'The signs reinforce in the same bucket.'):
    'The inputs differ by one unit in the first coordinate. '+(embed?'Compare the squared length of the projected difference with 1.':'Compare the average cosine of the phase differences with the Gaussian kernel value.'))+' Each draw is one small example. '+external(byId[id].reference,byId[id].citation)+'</p>';
}
function projectionDemo(id='phd',picker=false){
  if(picker)id=experiment.selected;
  const seed=experiment.seeds[id]??31;
  return '<section class="productLab randomLab" data-map="'+id+'" data-seed="'+seed+'"><h4>Build a random matrix from fast factors</h4>'+
    '<div class="labControls">'+(picker?['phd','srht','countsketch','fastfood','sorf'].map(k=>'<button data-map-id="'+k+'" aria-pressed="'+(k===id)+'">'+esc(byId[k].short)+'</button>').join(''):'')+
    '<button data-draw>New draw ↻</button></div><div class="randOutput" aria-live="polite">'+randomOutput(id,seed)+'</div></section>';
}
function productGuide(random){
  const link=(id,text)=>'<a class="out" href="#'+id+'">'+text+'</a>';
  const branch=(what,why,links)=>'<div><h4>'+what+'</h4><p>'+why+'</p><div>'+links.map(([id,text])=>link(id,text)).join(' · ')+'</div></div>';
  return '<section class="productGuide"><div class="row"><h3>'+(random?'Structured random projections and features':'Fast structured matrix–vector products')+'</h3><div><a class="out" href="#timeline/'+(random?'random-projections':'fast-products')+'">View timeline ↗</a> &nbsp; <button data-reset class="text-btn">Clear all</button></div></div>'+
    (random?'<p>'+link('fast-products','Fast matrix–vector products')+' &nbsp;›&nbsp; Random maps. Draw the factors once and reuse them for all inputs. CountSketch hashes rows into buckets. The other maps mix them with the normalized '+link('fwht','Walsh–Hadamard transform')+'.</p><div class="productBranches two">'+
      branch('Preserve distances','Mix signs and coordinates. Then project with a sparse matrix or sample rows. Measure the distortion.',[['phd','PHD'],['srht','SRHT'],['countsketch','CountSketch'],['compare=phd,srht','Compare embeddings']])+
      branch('Approximate a kernel','Sample frequencies, then apply a cosine to phase differences. The error concerns the kernel estimate.',[['fastfood','Fastfood'],['sorf','SORF'],['compare=fastfood,sorf','Compare features']])+'</div>'+projectionDemo('phd',true):
    '<p>How can you apply a dense matrix to a vector without visiting every entry? The answer depends on whether the matrix is given or you get to design it.</p><div class="productBranches">'+
    branch('Apply an exact transform','The matrix is fixed. Factor it into sparse stages that mix pairs of coordinates. Each transform takes O(n log n) work for n inputs.',[['fft','Fourier (FFT)'],['fwht','Walsh–Hadamard'],['cosine-sine','DCT / DST']])+
    branch('Approximate a given operator','Compress distant interactions or selected blocks. With fixed accuracy and bounded interactions per box, multipole work can be linear.',[['multipole','Fast Multipole Methods'],['h2','H²'],['butterfly','Butterfly']])+
    branch('Design a random map','Choose the factors to preserve distances or approximate a kernel. The matrix is defined by the draw.',[['random-projections','Random projections'],['phd','PHD'],['fastfood','Fastfood']])+
    branch('Adapt the grid or basis','Match the sampling points and the geometry of the domain.',[['nufft','NUFFT'],['spherical-harmonics','Spherical harmonics'],['legendre-chebyshev','Polynomial bases']])+
    branch('Exploit local structure','Reuse translated interactions, expansions or triangular steps.',[['toeplitz-product','Toeplitz'],['cauchy','Cauchy'],['wavelet-lifting','Wavelet lifting']])+
    branch('Fit a fast operator','Constrain the support of the factors and measure application time.',[['sparse-product','FAµST'],['monarch','Monarch'],['kaleidoscope','Kaleidoscope']])+
    '</div><div class="resourceLinks">'+link('compare=fft,fmm,phd','Compare FFT, Fast Multipole and PHD')+link('compare=fft,fmm,butterfly','Compare FFT, Fast Multipole and butterfly')+'</div>'+productExample())+'</section>';
}
function changeProductLab(el){
  const lab=el.closest('.productLab');
  if(!lab)return;
  if(lab.classList.contains('randomLab')){
    if(el.hasAttribute('data-draw'))experiment.seeds[lab.dataset.map]=Number(lab.dataset.seed)+1;
    else if(el.dataset.mapId)experiment.selected=lab.dataset.map=el.dataset.mapId;
    else return;
    lab.dataset.seed=experiment.seeds[lab.dataset.map]??31;
    for(const button of lab.querySelectorAll('[data-map-id]'))button.setAttribute('aria-pressed',String(button.dataset.mapId===lab.dataset.map));
    lab.querySelector('.randOutput').innerHTML=randomOutput(lab.dataset.map,+lab.dataset.seed);
  }else{
    if(el.dataset.spacing)for(const b of lab.querySelectorAll('[data-spacing]'))b.setAttribute('aria-pressed',String(b===el));
    const order=+lab.querySelector('input').value;
    experiment.irregular=lab.querySelector('[data-spacing="irregular"]').getAttribute('aria-pressed')==='true';
    experiment.order=order;
    lab.querySelector('input').style.setProperty('--pos',order/12*100+'%');
    lab.querySelector('label b').textContent=order;
    lab.querySelector('.labReadout').innerHTML=kernelOutput(experiment.irregular,order);
  }
}
document.addEventListener('click',e=>{const el=e.target.closest('.productLab button');if(el)changeProductLab(el)});
document.addEventListener('input',e=>{if(e.target.matches('.productLab input'))changeProductLab(e.target)});

