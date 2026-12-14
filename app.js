'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
  x:'M6 6l12 12M6 18 18 6',code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  menu:'M3 6h18M3 12h18M3 18h18',play:'M7 4.5v15L19 12Z',pause:'M8 5v14M16 5v14',
  tree:'M3 3h6v5H3zM15 10h6v4h-6zM15 18h6v4h-6zM6 8v12h9M6 12h9',
  sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M3 5h18M3 12h18M3 19h18',
  plus:'M5 12h14M12 5v14',check:'m4 12 5 5L20 6',up:'m5 15 7-7 7 7',
  copy:'M9 9h12v12H9zM15 5V3H3v12h2',link:'M9 15l6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2M7 10l-2 2a5 5 0 0 0 7 7l2-2',
  github:'M12 .7a11.6 11.6 0 0 0-3.68 22.61c.58.1.8-.25.8-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.03 1.78 2.72 1.26 3.38.96.11-.75.41-1.26.74-1.55-2.58-.3-5.29-1.3-5.29-5.74 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.84 0c2.22-1.51 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.71 5.44-5.3 5.73.42.36.79 1.06.79 2.14v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z'
};
function icon(key){
  const fill=['play','github'].includes(key);
  return '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="'+(key==='github'?'none':'currentColor')+'" stroke-width="'+(key==='pause'?3:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>';
}
$$('[data-icon]').forEach(n=>n.outerHTML=icon(n.dataset.icon));
const fastTitle='Preconditioners & Fast Multipole Methods';
const fastQuery=q=>['fast solvers','preconditioners fast multipole methods','preconditioners and fast multipole methods','preconditioners fmm','preconditioners and fmm'].includes(q);
const goals=['Factorize','Invert','Precondition','Accelerate application','Decompose','Model','Cluster','Align','Solve a matrix equation'];
const scopes={
  matrix:'The factors reproduce or approximate the target named below each equation. A target can be a whole matrix, a block or a matrix function.',
  tensor:'These forms use tensor contractions, outer products or Kronecker products.',
  related:'These equations describe recovery problems, additive decompositions, learned models and solver operations.',
  all:'Each equation names its target or its role. Search covers all three groups.'
};
const pcQuery=q=>['precondition','preconditioner','preconditioners','preconditioning','preconditionners','preconditionner'].includes(q);
const fnQuery=q=>['matrix functions','matrices of functions','matrix of functions','matrix valued functions','matrix valued function','function matrices','matrix function factorizations'].includes(q);
const mpQuery=q=>['fmm','multipole','multipoles','multipole methods','fast multipole','fast multipoles','fast multipole method','fast multipole methods'].includes(q);
const adapterTitle='LoRA family';
const adapterQuery=q=>['lora','loras','lora family','lora variants','lora like','lora like factorizations','lora like factorization','lora factorizations','low rank adaptation','peft','adapters','weight adapters','parameter efficient fine tuning'].includes(q);
const adapterAlgorithm=q=>({__proto__:null,loraplus:'lora/loraplus','lora plus':'lora/loraplus',rslora:'lora/rslora','rs lora':'lora/rslora',dylora:'lora/dylora','dy lora':'lora/dylora',loftq:'lq-lora/loftq'})[q];
const adapterKey=q=>({__proto__:null,'ia3':'ia3','ia 3':'ia3','lora fa':'lora-fa','lora xs':'lora-xs',lorafa:'lora-fa',loraxs:'lora-xs','lq lora':'lq-lora',lqlora:'lq-lora','q lora':'qlora','ada lora':'adalora','tiny lora':'tinylora','rand lora':'randlora','mos lora':'moslora','fourier ft':'fourierft'})[q];
const productsTitle='Fast matrix–vector products';
const projectionsTitle='Random projections';
const productQuery=q=>['fast products','fast transforms','fast operators','fast matvec','fast matvecs','fast structured transforms','fast linear transforms','fast matrix vector multiplication','fast matrix vector product','fast matrix vector products','fast structured matrix vector products','structured matrix vector products','structured operators','fft and fmm','fft fmm','fft and fast multipole methods','fft vs fmm','fmm and fft','fft and multipole','fft and fast multipole method'].includes(q);
const projectionQuery=q=>/^(?:(?:fast |structured )*(?:random |randomized )(?:projections?|embeddings?|transforms?|projections? and features)|structured projections?|fast projections?)$/.test(q);
const isProjection=m=>['Random embeddings','Random features'].includes(m.fast_product?.branch);
const mapAlias=q=>({__proto__:null,'phd':'phd','p h d':'phd','fjlt':'phd','fast jl':'phd','fast johnson lindenstrauss transform':'phd','fast food':'fastfood','fastfood':'fastfood','srht':'srht','sorf':'sorf','fwht':'fwht','fht':'fwht','wht':'fwht','hadamard':'fwht','fast hadamard transform':'fwht','walsh hadamard':'fwht','fast walsh hadamard transform':'fwht'})[q];
const fftQuery=q=>['fft','dft','fourier','fourier matrix','fourier transform','fast fourier transform','discrete fourier transform','fourier matrix factorization','fourier factorization'].includes(q);
const gramQuery=q=>/^(?:kernel(?: matrix)?|gram(?: matrix)?)(?: factori[sz]ations?)?$/.test(q);
const luAliases=q=>({__proto__:null,
 'procrustes':'procrustes','orthogonal procrustes':'procrustes','orthogonal procrustes problem':'procrustes',
 'full rank':'rank-factorization','full rank decomposition':'rank-factorization','rank':'rank-factorization','rank decomposition':'rank-factorization','rank factorization':'rank-factorization','cr':'cr','lq':'lq',
 'two sided':'two-sided-orthogonal','two sided orthogonal':'two-sided-orthogonal','two sided orthogonal decomposition':'two-sided-orthogonal',
 'qr with column pivoting':'rrqr','cpqr':'rrqr','rrqr':'strong-rrqr','rank revealing qr':'strong-rrqr','strong rank revealing qr':'strong-rrqr','strong rrqr':'strong-rrqr',
 'rrlu':'rrlu','rank revealing lu':'rrlu','complete pivoting':'complete-pivot-lu','complete pivoting lu':'complete-pivot-lu','lu with complete pivoting':'complete-pivot-lu','plu':'lu',
 'semidefinite':'psd-cholesky','semidefinite decomposition':'psd-cholesky','semidefinite cholesky':'psd-cholesky','psd cholesky':'psd-cholesky','rank revealing semidefinite':'rr-cholesky','rank revealing cholesky':'rr-cholesky','rank revealing semidefinite decomposition':'rr-cholesky',
 'utv':'utv','ulv':'utv','urv':'utv','spectral':'spectral','spectral factorization':'spectral-factorization','spectral theorem':'spectral','spectral decomposition':'spectral','jordan':'jordan','jordan decomposition':'jordan','jordan canonical form':'jordan',
 'bidiagonal':'bidiagonal','bidiagonal decomposition':'bidiagonal','tridiagonal':'tridiagonal','tridiagonal decomposition':'tridiagonal','biconjugate':'biconjugate','biconjugate decomposition':'biconjugate','bunch kaufman':'ldl','als':'recommender'
})[q];
const mapsQuery=q=>['jun lu','world map','world maps','jun lu maps','jun lu taxonomy','classical decompositions','matrix decomposition world map'].includes(q);
const structureGroups=['Apply a transform','Exploit structure','Compare matrices','Align observations','Model a system','Design fast maps'];
const structureQuery=q=>['by structure','explore by structure','structure guide','transform guide','matrix transforms','transformations','matrix transformations','beyond jun lu'].includes(q)||structureGroups.some(g=>plain(g)===q);
const equationQuery=q=>['matrix equations','matrix equation','matrix equation solvers','solve matrix equations','sylvester equations','sylvester','riccati equations','riccati equation','riccati','ricatti','ricatti equations','ricatti equation','algebraic riccati','algebraic riccati equation','lyapunov','lyapunov equations','linear matrix equations','nonlinear matrix equations'].includes(q);
const eqKind=q=>q.startsWith('sylvester')?'Sylvester':q.startsWith('lyapunov')?'Lyapunov':/ricc?at|nonlinear/.test(q)?'Riccati':q==='linear matrix equations'?'Linear':'';
const eqMatches=(m,q)=>!!m.equation&&(!eqKind(q)||(eqKind(q)==='Linear'?m.equation.kind!=='Riccati':m.equation.kind===eqKind(q)));
const guideAlias=q=>({__proto__:null,'cauchy':'cauchy','cauchy matrix':'cauchy','dct':'cosine-sine','dst':'cosine-sine','czt':'chirp-z','nfft':'nufft','nufft':'nufft','sht':'spherical-harmonics','dwt':'wavelet-lifting','csd':'cosine-sine-decomposition','cs decomposition':'cosine-sine-decomposition','gsvd':'gsvd','cca':'cca','kabsch':'wahba','wahba':'wahba','generalised procrustes':'generalized-procrustes','era':'hankel-realization','ho kalman':'hankel-realization','prony':'matrix-pencil','esprit':'matrix-pencil','gft':'graph-fourier','faust':'sparse-product','count sketch':'countsketch','countsketch':'countsketch','toeplitz':'toeplitz-product','hankel':'hankel-realization','sylvester equation':'sylvester','sylvestre':'sylvester','lyapunov equation':'lyapunov','discrete lyapunov':'stein','discrete lyapunov equation':'stein','stein equation':'stein','continuous riccati':'care','discrete riccati':'dare','continuous ricatti':'care','discrete ricatti':'dare','transport ricatti':'transport-riccati','transport riccati':'transport-riccati','nare':'transport-riccati','care':'care','dare':'dare','continuous algebraic riccati':'care','discrete algebraic riccati':'dare'})[q];

const originalQuery=q=>['original jungle','original jungle page','original table','original list','original quick reference'].includes(q);
const constraintTags=pool=>[...new Set(pool.flatMap(m=>m.imposed_constraints))].sort();
const kernelText=m=>[...m.imposed_constraints,...m.algorithms.flatMap(a=>[a.name,...a.implementations.map(c=>c.name),...a.kernels,...a.lapack,...a.blas_levels.map(l=>'BLAS '+l+' BLAS level '+l)])].join(' ');
const hasLevel=(a,level)=>level==='other'?!a.blas_levels.length:a.blas_levels.includes(Number(level));
const pcLabels={group:'Method family',system:'System',access:'Matrix access',gpu:'GPU execution',setup:'Setup cost',apply:'Cost per application'};
const pcKeys=Object.keys(pcLabels);
const families={'Classical':'#059669','Low-rank':'#3677e8','Sparse':'#9261dd','Structured':'#e47b22','Operators':'#009aa4','Tensor':'#de5688','Learning':'#5462cd'};
const esc=s=>String(s??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[k]));
const plain=s=>String(s).toLowerCase().replace(/lora\s*\+/g,'loraplus').replace(/ia³/g,'ia3').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9α-ω]+/g,' ').trim();
const color=m=>'style="--accent:'+families[m.family]+'"';
const badge=m=>'<span class="badge" '+color(m)+'><span class="dot"></span>'+m.family+'</span>';
function formulaText(value){
  return pretty(value)
    .replace(/([A-Z])([ᵢⱼ]+)(,θ)(\*)?/g,(_,letter,boxes,cone,star)=>
      letter+'<sub>'+boxes.replace('ᵢ','i').replace('ⱼ','j')+cone+'</sub>'+(star?'<sup>∗</sup>':''));
}
const indexKey=m=>m.indices?'<span class="indexKey">'+Object.entries(m.indices).map(([k,desc])=>
  '<span><b>'+esc(k)+'</b> '+esc(desc)+'</span>').join('')+'</span>':'';
const formLabel=m=>'<span class="formLabel scope-'+m.scope+'">'+(m.scope==='matrix'?'Target · '+esc(m.factor_target):esc(m.form_kind))+'</span>';
function formBody(m){
  return m.formula.split('\n').map(line=>{
    const block=/^([AM]) = \[(\S+) (\S+); (\S+) (\S+)\]$/.exec(line);
    const math=block?block[1]+' = '+matrix2([block.slice(2,4),block.slice(4,6)]):formulaText(line);
    return '<span class="equationLine">'+math+'</span>';
  }).join('\n');
}
const formula=m=>'<div class="formula '+(m.formula.split('\n').some(x=>x.length>18)?'long':'')+'"><span>'+formBody(m)+'</span> '+indexKey(m)+' '+formLabel(m)+'</div>';
let methods=[], resources={}, byId={}, indexes={}, family='',view='list',selected=[],loaded=false;
const search=$('#q'),dialog=$('#dialog'),panel=$('#panel');
const searchParams=new URLSearchParams(location.search);
search.value=searchParams.get('q')||'';
let scopeChoice=Object.hasOwn(scopes,searchParams.get('scope'))?searchParams.get('scope'):'';
function chooseScope(all){
  const scope=scopeChoice||'all';
  const counts={all:all.length,matrix:0,tensor:0,related:0};
  for(const m of all)counts[m.scope]++;
  for(const b of $$('[data-scope]')){
    const name=b.dataset.scope;
    b.setAttribute('aria-pressed',String(name===scope));
    b.querySelector('span').textContent=counts[name];
    b.disabled=counts[name]===0&&name!=='all'&&name!==scope;
  }
  const visible=scope==='all'?all:all.filter(m=>m.scope===scope);
  const original=originalQuery(plain(search.value));
  const shortcut=$('[data-original]');
  shortcut.setAttribute('aria-pressed',String(original));
  const phrase=plain(search.value);
  for(const tab of $$('.junglePaths [data-path]'))tab.setAttribute('aria-pressed',String(tab.dataset.path==='By structure'?structureQuery(phrase):equationQuery(phrase)));
  let hint=scopes[scope];
  const ordered=!$('#sort').value&&!search.value.trim()&&!$('#constraint').value;
  if(scope==='all'&&ordered&&visible.length===records.length){
    const fromOriginal=visible.filter(m=>m.original_order&&m.imposed_constraints.length).length;
    hint='Start with Igor Carron’s original 24 techniques. The '+fromOriginal+' with imposed constraints come first, followed by full SVD. Single-vector compressed sensing opens the extended list.';
  }else if(equationQuery(phrase)){
    hint='The unknown is the solution matrix. Use the residual to check it, then verify the conditions in the last column.';
  }else if(structureQuery(phrase)){
    hint='Select a technique for its algorithms, implementations and links to related problems.';
  }else if(scope==='all'&&adapterQuery(plain(search.value))){
    hint='The target identifies the matrix being factored. The rank limit may apply to just one part of the change.';
  }else if(original){
    hint='Igor Carron’s original quick reference includes matrix products, recovery problems, learned models, tensors and additive decompositions.';
  }else if(scope==='all'&&$('#constraint').value==='imposed'){
    hint='These techniques impose structure on the unknowns or their representation. The form column identifies each model.';
  }
  $('#scopeHint').textContent=hint;
  return visible;
}
let pendingControl=null;
let catalogVersion='',records=[],notation=searchParams.get('notation')==='dx'?'dx':'standard';
function setNotation(mode){
  notation=mode;
  methods=records.map(m=>inNotation(m,mode));
  byId=Object.fromEntries(methods.map(m=>[m.id,m]));
  $$('[data-notation]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.notation===mode)));
  $('#notationNote').hidden=mode!=='dx';
}
function notationChoice(){
  return '<div class="notation inPanel">'+$('#notation').innerHTML+'</div>';
}
function changeNotation(mode){
  if(mode===notation||!loaded)return;
  const opened=dialog.open;
  const prior=opened?dialog.scrollTop:0;
  setNotation(mode);
  render();
  if(opened){
    route();
    dialog.scrollTop=prior;
    dialog.querySelector('[data-notation="'+mode+'"]')?.focus({preventScroll:true});
  }
}
function evidence(m){
  return m.phase_transition?'<a class="evidence" href="#'+m.id+'" data-phase="'+m.id+'" aria-label="Phase transition for '+esc(m.short)+'">Phase transition</a>':'';
}
let jumpToEvidence=false;
function tile(m){
  const key=methods.indexOf(m);
  let squares='';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const seed=Math.abs(Math.sin(17*i+39*j+key*87+1)*4591.111)%1;
    let a=seed*.82+.16;
    if(m.id==='svd') a=i===j?1:.08+.61*Math.exp(-Math.abs(i-j)/1.3);
    else if(m.id==='nmf') a=i<3?(j<3?.93:.22):(j>=3?.72:.4),a+=seed*.23-.115;
    else if(m.id==='fft')a=(i===j||Math.abs(i-j)===3)?1:.12;
    else if(m.family==='Sparse')a=seed>.72?.52+seed*.48:.12;
    else if(m.family==='Operators')a=.15+.85*((i-j+6)%6)/5;
    else if(['cholesky','lu','qr','rrqr','ldl'].includes(m.id))a=(m.id==='cholesky'?i>=j:j>=i)?1-.09*Math.abs(i-j):.1;
    else if(m.family==='Tensor')a=((i%3)*3+j%3+1)/10+.07;
    else if(m.family==='Structured')a=(i+j)%3===0?1:.25;
    squares+='<rect x="'+(8*j)+'" y="'+(8*i)+'" width="6.8" height="6.8" rx=".9" opacity="'+a.toFixed(2)+'"/>';
  }
  return '<span class="tile" aria-hidden="true"><svg viewBox="0 0 47 47" fill="var(--accent)">'+squares+'</svg></span>';
}
function add(m){
  const chosen=selected.includes(m.id),msg=(chosen?'Remove '+m.short+' from':'Add '+m.short+' to')+' comparison';
  return '<button class="icon add" data-add="'+m.id+'" aria-label="'+msg+'" title="'+msg+'" aria-pressed="'+chosen+'">'+icon(chosen?'check':'plus')+'</button>';
}
const visibleFields={loss:'Loss / error',known:'Known',unknown:'Unknown',constraints:'Constraints'};
const sensingIds=['compressed-sensing','mmv','mcs'];
const pretty=value=>esc(value).replace(/‖²F/g,'‖<sup>2</sup><sub>F</sub>').replace(/‖F/g,'‖<sub>F</sub>').replace(/‖²₂/g,'‖<sup>2</sup><sub>2</sub>').replace(/softmax_rows/g,'softmax<sub>rows</sub>').replace(/_([QKd])/g,'<sub>$1</sub>').replace(/z\^κⱼ/g,'z<sup>κⱼ</sup>');
function explain(m,key){
  if(key==='formula')return formBody(m)+' '+indexKey(m)+' '+formLabel(m);
  if(key==='goals')return m.goals.map(esc).join(' · ');
  if(key==='pc')return pcDetails(m);
  if(key==='algorithms')return m.algorithms.length?m.algorithms.map(a=>'<div class="compareKernel"><a class="out" href="#implementation/'+m.id+'/'+a.id+'">'+esc(a.name)+'</a><br>'+a.implementations.map(c=>esc(c.name)).join(' · ')+'<br>'+levelLabel(a.blas_levels)+' · '+esc(a.kernels.join(', '))+'<br>'+esc(a.arithmetic)+'<br>'+esc(a.storage)+'</div>').join('')+implLink(m):'—';

  if(key==='constraints')return '<span class="conditions" role="list">'+m.constraint_lines.map(line=>'<span class="condition" role="listitem">'+pretty(line)+'</span>').join(' ')+'</span>';
  if(key==='loss')return pretty(m.loss).replaceAll('\n','<br>');
  if(key!=='known'&&key!=='unknown')return pretty(m[key]||'—');
  const symbols=m[key].split(', ');
  return (key==='unknown'&&m.adapter?adapterBudget(m):'')+symbols.map(symbol=>'<span class="term"><b>'+formulaText(symbol)+'</b> '+esc(m.roles[symbol])+'</span>').join(' ')||'—';
}
const subtitle=m=>m.id==='fft'?'Fast Fourier Transform':m.id==='kernel'?'Positive semidefinite Gram matrix':m.id==='dsa'?'Particle transport · DSA':m.id==='fmm'?'Classical expansion · FMM':m.id==='ifmm'?'Approximate solve · IFMM':m.id==='compressed-sensing'?'Single measurement vector (SMV)':esc(m.name);
function pcDetails(m){
  const p=m.preconditioner;
  if(!p)return '—';
  return '<span class="pcInfo"><b>'+esc(p.group)+'</b><span>'+esc(p.system)+' · '+esc(p.access)+'</span><span>GPU pattern · '+esc(p.gpu)+'</span><span><b>Setup · '+p.setup+'</b> '+esc(p.build)+'</span><span><b>Apply · '+p.apply+'</b> '+esc(p.action)+'</span></span>';
}
function pcNote(m){
  const p=m.preconditioner;
  return p?'<span class="pcNote">'+esc(p.group)+'<span>Setup '+p.setup.toLowerCase()+' · Apply '+p.apply.toLowerCase()+'</span></span>':'';
}
const levelLabel=levels=>levels.length?'BLAS '+levels.join(' / '):'Other kernels';
function implLink(m,includeFamily=true){
  if(!m.algorithms.length)return '';
  const familyLink=includeFamily&&m.id==='fmm'?'<a class="familyLink" href="#multipole">5 forward methods + related solvers →</a>':'';
  const levels=[...new Set(m.algorithms.flatMap(a=>a.blas_levels))].sort();
  const label=levels.length?' · BLAS '+levels.join('/'):'';
  const count=m.algorithms.length;
  const parent=includeFamily&&['fft','fmm','phd','fastfood','fwht'].includes(m.id)?'<a class="familyLink" href="#fast-products">Fast matrix–vector products →</a>':'';
  return (includeFamily&&m.id==='lora'&&!adapterQuery(plain(search.value))?adapterLink():'')+parent+familyLink+'<a class="implLink" href="#implementation/'+m.id+'" aria-label="Algorithms and implementations for '+esc(m.short)+label+'">'+icon('tree')+'<span>'+count+(count===1?' algorithm':' algorithms')+'</span>'+(levels.length?'<span class="kernelTag">BLAS '+levels.join('/')+'</span>':'')+'</a>';
}
function card(m){
  const facts=Object.entries(visibleFields).map(([field,label])=>'<dt>'+label+'</dt><dd>'+explain(m,field)+'</dd>').join('');
  return '<article class="card" '+color(m)+'><div class="card-top">'+tile(m)+'<div class="card-main"><h3><a class="open" href="#'+m.id+'">'+esc(m.short)+'</a></h3><div class="subtitle">'+subtitle(m)+'</div>'+implLink(m)+'</div>'+add(m)+'</div>'+formula(m)+'<dl class="facts">'+facts+'</dl><p class="desc">'+esc(m.use)+pcNote(m)+'</p><div class="card-end">'+badge(m)+(evidence(m)||'<span class="task">'+m.task+'</span>')+'</div></article>';
}
function quickTable(matches){
  const rows=matches.map(m=>'<tr '+color(m)+'><th scope="row"><a class="methodLink" href="#'+m.id+'">'+tile(m)+'<span><b>'+esc(m.short)+'</b><span class="subtitle">'+subtitle(m)+'</span></span></a>'+implLink(m)+evidence(m)+pcNote(m)+'</th><td class="expression">'+formula(m)+'</td>'+
  Object.entries(visibleFields).map(([key,title])=>'<td class="field '+key+'"><span class="field-label">'+title+'</span><span>'+explain(m,key)+'</span></td>').join('')+
  '<td class="pick">'+add(m)+'</td></tr>').join('');
  return '<table class="quick" aria-label="Techniques, knowns, unknowns and constraints"><thead><tr><th scope="col">Technique</th><th scope="col">Form</th><th scope="col">Loss / error</th><th scope="col">Known <small>given</small></th><th scope="col">Unknown <small>to compute</small></th><th scope="col">Constraints</th><th scope="col" aria-label="Add to comparison"></th></tr></thead><tbody>'+rows+'</tbody></table>';
}
const pcActive=()=>$('#goal').value==='Precondition'||pcQuery(plain(search.value));
function pcOptions(members,key){
  return ['apply','setup'].includes(key)?['Low','Moderate','High']:[...new Set(members.filter(m=>m.preconditioner).map(m=>m.preconditioner[key]))];
}
function setupFilters(){
  for(const name of constraintTags(records))$('#constraint').add(new Option(name,name));
  $('#computeTools').onchange=render;
  for(const name of goals)$('#goal').add(new Option(name,name));
  $('#pcFilters').innerHTML=pcKeys.map(k=>'<label>'+pcLabels[k]+'<select id="pc-'+k+'"><option value="">Any</option></select></label>').join('');
  for(const k of pcKeys){
    const select=$('#pc-'+k);
    for(const v of pcOptions(records,k))select.add(new Option(v,v));
    const requested=searchParams.get('pc-'+k);
    if(requested&&[...select.options].some(o=>o.value===requested))select.value=requested;
  }
  $('#pcFilters').onchange=render;
}
function clearPC(){
  pcKeys.forEach(k=>$('#pc-'+k).value='');
}
function queryUrl(){
  const url=new URL(location.href);
  const fields={scope:scopeChoice,goal:$('#goal').value,...Object.fromEntries(pcKeys.map(k=>['pc-'+k,pcActive()?$('#pc-'+k).value:''])),notation:notation==='dx'?'dx':'',q:search.value,family,task:$('#task').value,sort:$('#sort').value,constraint:$('#constraint').value,blas:$('#blasLevel').value,phase:$('#phase').checked?'1':'',code:$('#examples').checked?'1':'',view:view==='list'?'':view};
  for(let [k,v] of Object.entries(fields)) v?url.searchParams.set(k,v):url.searchParams.delete(k);
  return url;
}
function findMethods({value='',group='',task='',goal='',scope='all',pc={},phase=false,examples=false,sort='',constraint='',blas='',pool=methods}){
  const q=plain(value.replace(/factori[sz]ation/ig,'factorization').replace(/compressive sensing/ig,'compressed sensing'));
  const structure=structureQuery(q),equation=equationQuery(q),mapped=guideAlias(q),groupId=structureGroups.find(g=>plain(g)===q);
  const luHit=luAliases(q)||luAliases(q.replace(/ (?:decomposition|factorization)$/,''));
  const adapterHit=adapterAlgorithm(q)?.split('/')[0]||adapterKey(q)||pool.find(m=>m.adapter&&plain(m.short)===q)?.id;
  const words=q.split(' ').filter(x=>!['a','of','the','for','to','my','with','and','is'].includes(x));
  const topic=fastQuery(q);
  const kernel=gramQuery(q);
  const intent=goals.find(g=>plain(g)===q);
  const scopeQuery={'matrix factorization':'matrix','matrix factorizations':'matrix','factorization':'matrix','factorizations':'matrix','related methods':'related','tensor and kronecker':'tensor','tensor kronecker':'tensor','all methods':'all','all techniques':'all','matrix techniques':'matrix'};
  const requestedScope=Object.hasOwn(scopeQuery,q)?scopeQuery[q]:null;
  const pre=pcQuery(q)||goal==='Precondition'||Object.values(pc).some(Boolean);
  const level=/^blas(?: level)? ([123])$/.exec(q)?.[1];
  const uses=m=>{
    if(constraint&&(constraint==='imposed'?!m.imposed_constraints.length:!m.imposed_constraints.includes(constraint)))return false;
    if(blas&&!m.algorithms.some(a=>hasLevel(a,blas)))return false;
    if(scope!=='all'&&m.scope!==scope)return false;
    if(goal&&!m.goals.includes(goal))return false;
    if(pre&&(!m.preconditioner||pcKeys.some(k=>pc[k]&&m.preconditioner[k]!==pc[k])))return false;
    if(level)return m.algorithms.some(a=>hasLevel(a,level));
    if(q==='blas')return m.algorithms.some(a=>a.blas_levels.length);
    if(q==='lapack')return m.algorithms.some(a=>a.lapack.length);
    if(equation)return eqMatches(m,q);
    if(structure)return !!m.structure&&(!groupId||m.structure.group===groupId);
    if(mapped)return m.id===mapped;
    if(originalQuery(q))return !!m.original_order;
    if(requestedScope)return requestedScope==='all'||requestedScope===m.scope;
    if(intent)return m.goals.includes(intent);
    if(topic)return m.resource_group==='fast-solvers'||!!m.multipole;
    if(q==='classical decompositions')return m.family==='Classical';
    if(mapsQuery(q))return !!m.lu_figures;
    if(luHit)return m.id===luHit;
    if(adapterQuery(q))return !!m.adapter;
    if(adapterHit)return m.id===adapterHit;
    if(productQuery(q))return !!m.fast_product;
    if(projectionQuery(q))return isProjection(m);
    if(mapAlias(q))return mapAlias(q)===m.id;
    if(fftQuery(q))return m.id==='fft';
    if(kernel&&q!=='kernel')return m.id==='kernel';
    if(pcQuery(q))return true;
    if(fnQuery(q))return !!m.function_order;
    if(mpQuery(q))return !!m.multipole;
    if(q==='cs')return m.id==='compressed-sensing';
    if(['a dx','dx'].includes(q))return records.find(r=>r.id===m.id)?.dx?.formula?.split('\n').includes('A = DX');
    if(q==='h2'||value.trim().toLowerCase()==='h²')return m.id==='h2';
    return words.every(w=>indexes[m.id].includes(w));
  };
  const matches=pool.filter(m=>(!group||m.family===group)&&(!task||m.task===task)&&(!phase||m.phase_transition)&&(!examples||m.example||m.algorithms.some(a=>a.implementations.some(c=>c.code)))&&uses(m));
  const score=m=>Number((kernel||['nystrom','nystroem','kernel pca'].includes(q))&&m.id==='kernel')*30+(['fmm','multipole','fast multipole','fast multipole method','fast multipole methods'].includes(q)&&m.id==='fmm')*25+(m.id==='compressed-sensing'&&['cs','compressed sensing','sparse recovery','basis pursuit'].includes(q))*20+(plain(m.formula)===q)*12+ +(plain(m.short)===q)*10+Number(plain(m.name).includes(q))*5+Number(plain(m.short).startsWith(q))*3+Number(plain(m.task+' '+m.keywords).includes(q));
  const priority=(a,b)=>Number(!!b.imposed_constraints.length)-Number(!!a.imposed_constraints.length);
  const curated=(a,b)=>Number(!!b.original_order)-Number(!!a.original_order)||priority(a,b);
  if(sort==='imposed')matches.sort(priority);
  else if(sort==='common')matches.sort((a,b)=>a.common_order-b.common_order);
  else if(sort)matches.sort((a,b)=>(sort==='family'?a.family.localeCompare(b.family):0)||a.short.localeCompare(b.short));
  else if(structure)matches.sort((a,b)=>a.structure.order-b.structure.order);
  else if(equation)matches.sort((a,b)=>a.equation.order-b.equation.order);
  else if(originalQuery(q))matches.sort(priority);
  else if(adapterQuery(q))matches.sort((a,b)=>a.adapter.order-b.adapter.order);
  else if(productQuery(q)||projectionQuery(q))matches.sort((a,b)=>a.fast_product.order-b.fast_product.order);
  else if(topic)matches.sort((a,b)=>(a.multipole?.order||100)-(b.multipole?.order||100));
  else if(mpQuery(q))matches.sort((a,b)=>a.multipole.order-b.multipole.order);
  else if(fnQuery(q))matches.sort((a,b)=>a.function_order-b.function_order);
  else if(pre&&(!q||pcQuery(q)))matches.sort((a,b)=>priority(a,b)||a.preconditioner.order-b.preconditioner.order);
  else if(q&&!topic&&!intent&&!requestedScope&&!level&&!['a dx','dx','blas','lapack'].includes(q))matches.sort((a,b)=>score(b)-score(a)||curated(a,b));
  else matches.sort(curated);
  return matches;
}
function render(){
  if(!loaded)return;
  const phrase=plain(search.value);
  const functions=fnQuery(plain(search.value))&&!family;
  const adapters=adapterQuery(plain(search.value))&&!family;
  const products=productQuery(plain(search.value))&&!family;
  const projections=projectionQuery(plain(search.value))&&!family;
  const fft=fftQuery(plain(search.value))&&!family;
  const gram=gramQuery(plain(search.value))&&!family&&plain(search.value)!=='kernel';
  const pc=pcActive(),multi=mpQuery(plain(search.value))&&!family;
  $('#pcPanel').hidden=!pc;
  const goal=$('#goal').value;
  const picked=pc?Object.fromEntries(pcKeys.map(k=>[k,$('#pc-'+k).value])):{};
  const count=+!!goal + Object.values(picked).filter(Boolean).length + +$('#phase').checked + +$('#examples').checked + +!!$('#task').value;
  $('#applied').hidden=!count;$('#applied').textContent=count;
  $('#emptySearch').hidden=!search.value;$('kbd').hidden=!!search.value;
  const sensing=plain(search.value)==='compressed sensing'&&!family;
  const fast=fastQuery(plain(search.value))&&!family;
  $$('.chip').forEach(el=>el.setAttribute('aria-pressed',el.hasAttribute('data-sensing')?sensing:el.hasAttribute('data-adapters')?adapters:el.hasAttribute('data-products')?products:el.hasAttribute('data-projections')?projections:el.hasAttribute('data-fft')?fft:el.hasAttribute('data-kernel')?gram:el.hasAttribute('data-pc')?pc:el.hasAttribute('data-multipole')?multi:el.hasAttribute('data-functions')?functions:el.dataset.family===family&&!adapters&&!products&&!projections&&!fft&&!gram&&!sensing&&!fast&&!multi&&!functions&&(!pc||!!family)));
  $$('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
  const candidates=findMethods({goal,pc:picked,value:search.value,group:family,task:$('#task').value,phase:$('#phase').checked,examples:$('#examples').checked,sort:$('#sort').value,constraint:$('#constraint').value,blas:$('#blasLevel').value});
  const matches=chooseScope(candidates);
  const results=$('#results');
  results.className='results '+view;
  results.innerHTML=matches.length?(view==='tree'?techniqueTree(matches):view==='list'?quickTable(matches):matches.map(card).join('')):'<section class="noresult"><h3>No matching techniques</h3><p>Try a shorter query or clear the selected filters.</p><button class="text-btn" data-reset>Show all techniques</button></section>';
  results.setAttribute('aria-busy','false');
  $('#num').textContent=matches.length;
  const constraint=$('#constraint').value,blas=$('#blasLevel').value;
  const summary=$('#summary');summary.hidden=!(count||search.value||family||constraint||blas);
  summary.innerHTML='<span>'+[search.value?'“'+esc(search.value)+'”':'',family,goal,$('#task').value,constraint==='imposed'?'Imposed constraints':esc(constraint),blas==='other'?'Other kernels':blas?'BLAS '+esc(blas):'',$('#phase').checked?'Phase transition':'',$('#examples').checked?'Code example':''].filter(Boolean).join(' · ')+'</span><button class="text-btn" data-reset>Clear all</button>';
  if(family==='Classical'||mapsQuery(plain(search.value)))summary.insertAdjacentHTML('beforeend','<a class="out" href="#maps">Jun Lu’s world maps</a><a class="out" href="#maps/conditions">Choose by matrix structure</a>');
  if(equationQuery(phrase)||structureQuery(phrase)){
    summary.innerHTML=pathwayPanel(phrase,matches);
  }else if(adapters&&matches.length){
    summary.innerHTML=adapterGuide(matches);
  }else if(matches.length===1&&matches[0].adapter){
    const target=adapterAlgorithm(plain(search.value));
    if(target)summary.insertAdjacentHTML('beforeend','<a class="out" href="#implementation/'+target+'">'+esc(matches[0].algorithms.find(a=>a.id===target.split('/')[1]).name)+'</a>');
    summary.insertAdjacentHTML('beforeend',adapterLink());
  }else if(products||projections){
    summary.innerHTML=productGuide(projections);
  }else if(mapAlias(plain(search.value))&&matches.length&&isProjection(matches[0])){
    summary.insertAdjacentHTML('beforeend',productLinks(matches[0])+projectionDemo(matches[0].id));
  }else if(fft||multi||family==='Structured'||goal==='Accelerate application'||mapAlias(plain(search.value))==='fwht'){
    summary.insertAdjacentHTML('beforeend',productLinks());
  }
  if(fft&&candidates.length)summary.insertAdjacentHTML('beforeend','<a class="out" href="#fft">Fourier matrix and algorithms</a><a class="out" href="#compare=fft,butterfly">Compare FFT and butterfly factorization</a>'+fftDemo());
  if(gram&&candidates.length)summary.insertAdjacentHTML('beforeend','<a class="out" href="#implementation/kernel">Explore kernel algorithms</a><a class="out" href="archive.html#kernel">Original kernel references</a>');
  if(sensing&&candidates.length===3)summary.insertAdjacentHTML('beforeend','<a class="text-btn" href="#compare='+sensingIds.join(',')+'">Compare all three</a>');
  if(pc&&!constraint&&!blas&&!family&&!$('#task').value&&!$('#phase').checked&&!$('#examples').checked&&(!search.value||pcQuery(plain(search.value))))summary.hidden=true;
  if(functions){
    summary.innerHTML=functionTopic();
    drawShift(shiftPower);
  }
  if(multi){
    summary.innerHTML='<div id="fastTopic"><div class="row"><h3>Fast Multipole Methods</h3><button class="text-btn" data-reset>Clear all</button></div>'+
      productLinks(byId.fmm)+'<p>Five forward methods evaluate kernel products. H² describes the shared matrix structure. The two inverse methods approximate a solve.</p>'+
      '<div class="resourceLinks"><a class="out" href="#compare=fmm,ifmm,h2">Compare forward, inverse and H²</a><a class="out" href="#preconditioners">Explore preconditioners →</a></div></div>';
  }
  if(fast){
    summary.innerHTML='<div id="fastTopic"><div class="row"><h3>'+esc(fastTitle)+'</h3><button class="text-btn" data-reset>Clear all</button></div>'+
      '<p>The fast multipole method evaluates a dense kernel product. The inverse fast multipole method approximates a solve. Preconditioners aim to reduce the work of an iterative solver.</p>'+
      '<div class="resourceLinks"><a class="out" href="#compare=fmm,ifmm,h2">Compare multipole methods and H²</a><a class="out" href="#compare=ilu,icc,spai">Compare sparse preconditioners</a><a class="out" href="archive.html#fast-solvers">Original section and figures</a><a class="out" href="#preconditioners">All preconditioners</a></div></div>';
  }
  if(!products&&(fast||multi||search.value.trim())&&candidates.some(m=>m.id==='fmm')&&(fast||multi||/multipole|\bfmm\b/i.test(search.value))){
    summary.insertAdjacentHTML('beforeend',multipoleFamily()+multipoleFigures(byId.fmm));
  }
  history.replaceState(history.state,'',queryUrl());
}
function reset(scope=''){
  scopeChoice=scope;clearPC();$('#goal').value='';search.value='';family='';$('#task').value='';$('#sort').value=$('#constraint').value=$('#blasLevel').value='';$('#phase').checked=$('#examples').checked=false;render();
}
function updateTray(){
  const n=selected.length;
  $('#navcount').textContent=n;$('#navcount').hidden=!n;
  try{localStorage.setItem('mj-compare',JSON.stringify(selected))}catch{}
  const tray=$('#tray');tray.hidden=!n;
  tray.innerHTML='<div class="tray-items">'+selected.map(id=>'<button data-add="'+id+'" aria-label="Remove '+esc(byId[id].short)+'">'+esc(byId[id].short)+icon('x')+'</button>').join('')+'</div><a class="btn" href="#compare">Compare ('+n+')</a><button class="icon" aria-label="Clear comparison" data-clear>'+icon('x')+'</button>';
  $$('[data-add].add').forEach(b=>{const el=byId[b.dataset.add];if(el&&selected.includes(el.id)!==(b.getAttribute('aria-pressed')==='true')){const a=document.createElement('div');a.innerHTML=add(el);b.replaceChildren(a.firstChild.firstChild);for(const attr of ['aria-label','title','aria-pressed'])b.setAttribute(attr,a.firstChild.getAttribute(attr))}});
}
function switchSelected(id){
  if(selected.includes(id))selected=selected.filter(s=>s!==id);
  else if(selected.length>=3){toast('Choose up to three techniques. Remove one to add another.');return}
  else selected.push(id);
  updateTray();
  if(dialog.open && location.hash.startsWith('#compare'))comparePanel();
}
function menu(show){$('#menu').setAttribute('aria-expanded',show);$('#nav').classList.toggle('show',show)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('show'));
$('#backTop').onclick=()=>{window.scrollTo(0,0);search.focus({preventScroll:true})};
$('#filtersBtn').onclick=e=>{const box=$('#filters');box.hidden=!box.hidden;e.currentTarget.setAttribute('aria-expanded',!box.hidden)};
$('#filters').onchange=e=>{if(['goal','task'].includes(e.target.id))scopeChoice='';render()};
search.oninput=()=>{scopeChoice='';render()};$('#emptySearch').onclick=()=>{scopeChoice='';search.value='';render();search.focus()};
search.onkeydown=e=>{if(e.key==='Enter'){const alg=adapterAlgorithm(plain(search.value));if(alg&&$('#results [href="#'+alg.split('/')[0]+'"]')){location.hash='implementation/'+alg;return}const m=$('#results a');if(m)m.click()}};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false);
  if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();search.focus();search.select()}
});
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu'))menu(false);
  if(e.target.closest('[data-phase]'))jumpToEvidence=true;
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(!loaded&&b.closest('#catalog')&&b!==$('#filtersBtn')&&b!==$('#emptySearch')){
    pendingControl=b;
    return;
  }
  if('notation' in d)changeNotation(d.notation);
  if('scope' in d){scopeChoice=d.scope;render()}
  if('path' in d){
    const wasOn=b.getAttribute('aria-pressed')==='true';
    const inPanel=!!b.closest('.pathPanel');
    if(!inPanel)reset();
    search.value=wasOn&&!inPanel?'':d.path;
    render();
    if(inPanel){
      $('#summary').scrollIntoView({block:'start'});
      $('#summary [aria-pressed="true"]')?.focus({preventScroll:true});
    }else $('#catalog').scrollIntoView();
  }
  if('original' in d){
    const active=originalQuery(plain(search.value));
    reset();
    if(!active){search.value='Original Jungle';render()}
    $('#catalog').scrollIntoView();
  }
  if('family' in d){
    scopeChoice='';
    if(!d.family){family='';render();return}
    if(adapterQuery(plain(search.value))||productQuery(plain(search.value))||projectionQuery(plain(search.value))||fftQuery(plain(search.value))||gramQuery(plain(search.value))||plain(search.value)==='compressed sensing'||fastQuery(plain(search.value))||mpQuery(plain(search.value))||fnQuery(plain(search.value)))search.value='';
    family=d.family;render();
  }
  if('widthChoice' in d)updateAdapterExample(+d.widthChoice);
  if('shift' in d)drawShift(+d.shift);
  if('pcReset' in d){scopeChoice='';clearPC();family='';render()}
  if('adapters' in d||'products' in d||'projections' in d||'sensing' in d||'kernel' in d||'fft' in d||'pc' in d||'multipole' in d||'functions' in d){
    const wasOn=b.getAttribute('aria-pressed')==='true';
    reset();
    if(!wasOn){
      if('pc' in d)$('#goal').value='Precondition';
      else search.value='adapters' in d?adapterTitle:'products' in d?productsTitle:'projections' in d?projectionsTitle:'fft' in d?'FFT':'kernel' in d?'Kernel factorization':'functions' in d?'Matrices of functions':'multipole' in d?'Fast Multipole Methods':'compressed sensing';
      render();
    }
    $('#catalog').scrollIntoView();
  }
  if('view' in d){view=d.view;render()}
  if('reset' in d)reset('all');
  if('add' in d)switchSelected(d.add);
  if('clear' in d){selected=[];updateTray();if(dialog.open)comparePanel()}
  if('close' in d)closePanel();
  if('copy' in d)copyValue(d.copy,b);
});
async function start(){
  const res=await Promise.all(['methods','resources'].map(async name=>(await fetch(name+'.json',{cache:'no-cache'})).json()));
  catalogVersion=res[0].version;records=res[0].methods;resources=res[1];setNotation(notation);
  for(let m of records){
    let extras=(resources[m.resource_group]?.items||[]).map(r=>r.name+' '+r.languages.join(' ')).join(' ');
    indexes[m.id]=plain([kernelText(m),m.form_kind,m.factor_target,m.goals.join(' '),m.multipole?.choice,m.preconditioner?.group,m.preconditioner?.system,m.preconditioner?.access,m.structure?.group,m.structure?.idea,m.equation?.kind,m.equation?.domain,m.id,m.short,m.name,m.formula,m.use,m.family,m.known,m.unknown,m.task,m.keywords,m.constraints,m.loss,m.symbols,m.calculation,...Object.values(m.roles),...Object.values(m.dx?.roles||{}),m.dx?.formula,m.dx?.constraints,m.dx?.symbols,m.dx?.loss,m.assumptions,m.example?.language,extras].join(' '));
  }
  $('#families').innerHTML=['',...Object.keys(families)].map(f=>'<button class="chip" data-family="'+f+'" style="--accent:'+families[f]+'">'+(f?'<span class="dot"></span>'+f:'All families')+'</button>').join('');
  for(let t of [...new Set(methods.map(m=>m.task))].sort())$('#task').add(new Option(t,t));
  family=Object.hasOwn(families,searchParams.get('family'))?searchParams.get('family'):'';
  view=['grid','tree'].includes(searchParams.get('view'))?searchParams.get('view'):'list';
  setupFilters();
  drawJungleTree();startHistory();
  for(const key of ['task','sort','goal','constraint','blas']){
    const select=$(key==='blas'?'#blasLevel':'#'+key),value=searchParams.get(key);
    if(value&&[...select.options].some(o=>o.value===value))select.value=value;
  }
  $('#examples').checked=searchParams.get('code')==='1';$('#phase').checked=searchParams.get('phase')==='1';
  try{selected=JSON.parse(localStorage.getItem('mj-compare')||'[]').filter(x=>Object.hasOwn(byId,x)).slice(0,3)}catch{}
  loaded=true;render();updateTray();route();
  pendingControl?.click();pendingControl=null;
  try{registerAgentTools()}catch(e){console.warn('Optional browser tools unavailable',e)}
}
const external=(url,label)=>'<a class="out" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+'</a>';
function labelUrl(uri){const host=new URL(uri).hostname.replace(/^www\./,'');return host==='arxiv.org'?'arXiv · '+uri.split('/abs/').at(-1):host}
let toastTimer;
function toast(message){
  const node=$('#toast');
  if(node.parentNode!==(dialog.open?dialog:document.body))(dialog.open?dialog:document.body).append(node);
  node.textContent=message;node.hidden=false;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>node.hidden=true,3200);
}
function copyBtn(key,text){return '<button class="btn" data-copy="'+key+'">'+icon('copy')+text+'</button>'}
async function copyValue(key,b){
  const id=location.hash.startsWith('#implementation/')?location.hash.split('/')[1]:location.hash.slice(1);
  let txt=key==='link'?location.href:key==='json'?JSON.stringify(byId[id],null,2):key==='compare'?JSON.stringify(selected.map(id=>byId[id]),null,2):$('#'+key).textContent;
  try{await navigator.clipboard.writeText(txt);toast('Copied to clipboard')}
  catch{
    const t=document.createElement('textarea');t.value=txt;b.after(t);t.select();
    if(document.execCommand('copy')){t.remove();toast('Copied to clipboard')}else toast('Copy the selected text with your keyboard.');
  }
}
let labTimer=null;
function stopLab(){clearInterval(labTimer);labTimer=null}
function modal(title,kicker,content,mode=''){
  stopLab();
  dialog.className=mode;
  panel.innerHTML='<div class="modal-top"><span class="over">'+kicker+'</span><button class="icon" data-close aria-label="Close">'+icon('x')+'</button></div><div class="modal-body"><h2 id="modalHeading">'+title+'</h2>'+content+'</div>';
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;document.body.classList.add('locked');$('[data-close]').focus({preventScroll:true});
}
function closePanel(){
  stopLab();mapReturn=0;
  history.replaceState(null,'',location.pathname+location.search);
  dialog.close();document.body.classList.remove('locked');
}
dialog.oncancel=e=>{e.preventDefault();closePanel()};
dialog.onclick=e=>{if(e.target===dialog){const a=dialog.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)closePanel()}};
const labels={...visibleFields,form_kind:'Form type',factor_target:'Factorization target',goals:'Objective',pc:'Preconditioning',calculation:'Calculation',symbols:'Symbols',assumptions:'Assumptions',objective:'How to solve',check:'What to check'};
function links(m){
  const entries=[external(m.reference,m.citation)];
  if(m.implementation&&m.implementation!==m.reference&&!m.algorithms.some(a=>a.implementations.some(c=>c.url===m.implementation)))entries.push(external(m.implementation,(m.id==='wiener-hopf'?'Polynomial case':'Related software')+' · '+m.software));
  for(const entry of m.sources||[])entries.push(external(entry.reference,entry.citation));
  if(m.family==='Classical'||m.lu_figures)entries.push('<a class="out" href="#maps">Jun Lu’s world maps</a>');
  if(isProjection(m))entries.push('<a class="out" href="#fwht">Fast Walsh–Hadamard transform</a>');
  if(m.function_order)entries.push('<a class="out" href="#matrix-functions">Matrices of functions</a>');
  if(m.preconditioner)entries.push('<a class="out" href="credits.html#preconditioning">Classification and sources</a>');
  if(m.resource_group)entries.push('<a class="out" href="archive.html#'+m.resource_group+'">Original notes</a>');
  return '<div class="resourceLinks">'+entries.join('')+'</div>';
}
const related=(items)=>items.map(r=>'<div class="resource">'+external(r.url,r.name)+'<span>'+esc([r.citation||r.description,...r.languages].filter(Boolean).join(' · ')||labelUrl(r.url))+'</span></div>').join('');
function multipoleFigures(m){
  if(!m.figures)return '';
  return '<div class="multipoleFigures">'+m.figures.map((fig,i)=>{
    const caption=notation!=='dx'?fig.caption:i===0?'In the full operator, group the factors as D = UK and X = Vᵀ. The near field S stays separate.':'This illustration uses a single well-separated block. Its local factors are B̃ and C, with P + 1 expansion coefficients at order P.';
    return '<figure><h4>'+esc(fig.title)+'</h4><a class="enlarge" href="'+esc(fig.src)+'" target="_blank" rel="noopener" title="Open full-size diagram"><img src="'+esc(fig.src)+'" alt="'+esc(fig.alt)+'">'+icon('expand')+'</a><figcaption>'+esc(caption)+(fig.source?' '+'<span class="credit">'+external(fig.source,fig.credit)+' · '+esc(fig.work)+'</span>':'')+'</figcaption></figure>';
  }).join('')+'</div>';
}
function multipoleFamily(active){
  const list=methods.filter(m=>m.multipole).sort((a,b)=>a.multipole.order-b.multipole.order);
  const groups=[...new Set(list.map(m=>m.multipole.group))];
  return '<nav class="mpFamily" aria-label="Fast multipole methods by purpose">'+groups.map(group=>
    '<div><h4>'+group+' · '+list.filter(m=>m.multipole.group===group).length+'</h4>'+list.filter(m=>m.multipole.group===group).map(m=>
      '<a href="#'+m.id+'" '+(active?.id===m.id?'aria-current="page"':'')+'><b>'+esc(m.short)+'</b><span>'+esc(m.multipole.choice)+'</span></a>').join('')+'</div>').join('')+'</nav>';
}
function smithExample(){
  return '<section class="block note"><h3>A diagonal matrix can be rectangular</h3>'+
    '<p>For a system with two outputs and three inputs, D(z) has two rows and three columns. Only the two positions on the main diagonal can be nonzero.</p>'+
    '<div class="math smithExample" aria-label="Two by three diagonal matrix with entries one over z plus two squared, and z minus one over z plus two. All other entries are zero.">D(z) = <span class="matrix wideMatrix"><span class="fraction"><span>1</span><span>(z + 2)²</span></span><span>0</span><span>0</span><span>0</span><span class="fraction"><span>z − 1</span><span>z + 2</span></span><span>0</span></span></div>'+
    '<p><b>Numerators</b> · 1 divides z − 1.</p><p><b>Denominators</b> · z + 2 divides (z + 2)².</p><p>Both fractions are reduced. See '+external(byId['smith-mcmillan'].reference,'Stephen Boyd · Smith–McMillan form, p. 4')+' for the general conditions.</p></section>';
}
function fastLinks(m){
  if(m.preconditioner||m.multipole)return '<section class="block resourceLinks"><a class="out" href="#preconditioners">Preconditioner explorer</a><a class="out" href="#multipole">Fast Multipole Methods</a></section>';
  return m.resource_group==='fast-solvers'?'<section class="block"><a class="out" href="#fast-solvers">'+esc(fastTitle)+'</a></section>':'';
}
function matrix2(rows){
  return '<span class="matrix blockMatrix">'+rows.flat().map(cell=>'<span>'+esc(cell)+'</span>').join('')+'</span>';
}
function blockIdentity(m){
  const b=m.block_identity;
  if(!b)return '';
  const row=key=>b[key].map(r=>r.join(', ')).join(' then ');
  const alt='Block rows '+row('matrix')+' equal the product of matrices with block rows '+['lower','diagonal','upper'].map(row).join(' times ')+'.';
  const ref=m;
  return '<section class="block note elimination"><h3>'+esc(b.heading)+'</h3><p>'+esc(b.intro)+'</p>'+
    '<div class="math product" role="img" aria-label="'+esc(alt)+'"><span>'+matrix2(b.matrix)+' = </span><span>'+
    matrix2(b.lower)+matrix2(b.diagonal)+matrix2(b.upper)+'</span></div>'+
    '<div class="schurLine">'+esc(b.schur)+'</div><p>'+esc(b.note)+'</p>'+
    '<div class="resourceLinks"><a class="out" href="#'+esc(b.related)+'">'+esc(b.link)+'</a></div>'+
    '<small class="credit">'+external(ref.reference,ref.citation)+'</small></section>';
}
// One row describes a technique. Software is attached to one algorithm at a time.
function drawJungleTree(){
  const m=byId.nmf;
  const branch=(id,title,examples)=>{
    const a=m.algorithms.find(v=>v.id===id);
    const leaves=examples.map(name=>{
      const c=a.implementations.find(item=>item.name===name);
      return '<li><a href="'+esc(c.url)+'" target="_blank" rel="noopener noreferrer" title="'+esc(c.detail)+'">'+esc(name)+'</a></li>';
    }).join('');
    return '<li class="twig"><a href="#implementation/nmf/'+id+'">'+title+'</a><ul>'+leaves+'</ul></li>';
  };
  $('#jungleTree').innerHTML='<div class="treeLabels" aria-hidden="true"><span>Technique</span><span>Algorithm</span><span>Implementation</span></div>'+
    '<div class="treeExample"><a class="rootName" href="#nmf" title="Nonnegative matrix factorization">NMF<span>Frobenius loss</span></a><ul>'+
    branch('multiplicative-frobenius','Multiplicative updates',['scikit-learn','Nimfa'])+
    branch('coordinate-descent','Coordinate descent',['scikit-learn','NMF.jl'])+'</ul></div>';
}
function software(c){
  const info='<span>'+esc(c.detail)+'</span>';
  if(c.url)return external(c.url,c.name)+info;
  return '<details class="localExample"><summary>'+esc(c.name)+' · Python code</summary>'+info+'<pre tabindex="0">'+esc(c.code)+'</pre><small>Illustrative implementation for small inputs. Generated with ChatGPT and tested on a small example.</small></details>';
}
function techniqueTree(matches){
  return '<div class="treeHelp"><b>Each row is a technique.</b> Expand it to see the algorithms, then follow a software link or open a code example.</div>'+
    matches.map((m,i)=>{
      const count=m.algorithms.length;
      const title='<span class="techTreeName">'+tile(m)+'<span><b>'+esc(m.short)+'</b><span class="subtitle">'+subtitle(m)+'</span></span></span>';
      if(!count)return '<div class="treeRow relatedRow" '+color(m)+'><a href="#'+m.id+'">'+title+'</a><span>'+esc(m.form_kind)+'</span></div>';
      return '<details class="treeRow" '+color(m)+(i===0?' open':'')+'><summary>'+title+'<span class="treeCount">'+count+(count===1?' algorithm':' algorithms')+'</span></summary>'+
        '<div class="treeInfo"><a class="out" href="#'+m.id+'">Technique and constraints</a><span>'+formBody(m)+indexKey(m)+'</span>'+(m.id==='fmm'?'<a class="out" href="#multipole">Browse the multipole family</a>':'')+'<a class="out" href="#implementation/'+m.id+'">Open separately</a></div>'+
        profiles(m,'tree')+'</details>';
    }).join('');
}
function profiles(m,mode='inline',focus=''){
  if(!m.algorithms.length)return '';
  const level=$('#blasLevel').value||/^blas(?: level)? ([123])$/.exec(plain(search.value))?.[1];
  const query=plain(search.value);
  const target=m.algorithms.find(a=>a.id===focus)||m.algorithms.find(a=>query&&[...a.lapack,...a.kernels,a.name,...a.implementations.map(c=>c.name)].some(v=>plain(v)===query))||m.algorithms.find(a=>level&&hasLevel(a,level));
  const summary=mode==='inline'?'<div class="row"><h3>Algorithms and implementations</h3><a class="out" href="#blas">BLAS &amp; LAPACK guide</a></div>':'';
  const content=m.algorithms.map(a=>{
    const routines=a.lapack.map(code=>external('https://netlib.org/lapack/lapack_routine/'+code.toLowerCase()+'.f',code)).join(' · ');
    const rows=[['Kernels',esc(a.kernels.join(' · '))],['LAPACK routines',routines||'No LAPACK routine listed for this variant.'],['Arithmetic',esc(a.arithmetic)],['Storage',esc(a.storage)],['Parallelism',esc(a.parallelism)],['GPU',esc(a.gpu)],['Communication',esc(a.communication)]];
    const open=mode==='standalone'&&(a===target||(!target&&m.algorithms.length===1));
    const ref=external(a.reference,a.citation);
    const als=a.id==='alternating-least-squares-with-optional-ridge-penalty'?
      '<p class="lead">In '+external('https://arxiv.org/pdf/2201.00145#page=211','Jun Lu’s Chapter 12')+', the model is A ≈ WZ. Hold Z fixed and solve for W by least squares, then reverse their roles. For ratings, fit only observed entries. The two factors here are U and Vᵀ.</p>':'';
    return '<li class="algorithmNode" data-algorithm="'+a.id+'"><div class="algoTitle"><div><small>Algorithm</small><a class="algoName" href="#implementation/'+m.id+'/'+a.id+'">'+esc(a.name)+'</a></div><span class="levelLabel">'+levelLabel(a.blas_levels)+'</span></div>'+
      als+'<div class="childLinks"><small>Implementations</small><ul>'+a.implementations.map(c=>'<li>'+software(c)+'</li>').join('')+'</ul></div>'+
      '<details class="variant"'+(open?' open':'')+'><summary>Computational details</summary><dl>'+rows.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl><p class="kernelNote">Unless specified, m × n is the input size, n is the order of a square matrix and r is the target rank. Storage counts scalar entries. LAPACK routines can cover a single step. GPU guidance is qualitative.</p></details>'+
      '<div class="algoRef">Algorithm reference · '+ref+'</div></li>';
  }).join('');
  return '<section class="block implementations">'+summary+'<ul class="algorithmForest">'+content+'</ul></section>';
}
function showImplementation(m,focus=''){
  modal(esc(m.short)+' · Algorithms and implementations',mapBack()+'Technique · '+esc(m.name),
    (m.adapter?adapterNav(m):'')+(m.multipole?multipoleFamily(m):'')+'<div class="resourceLinks"><a class="out" href="#'+m.id+'">Technique and constraints</a><a class="out" href="#blas">BLAS &amp; LAPACK guide</a>'+copyBtn('json','Copy JSON')+copyBtn('link','Copy link')+'</div>'+
    (m.imposed_constraints.length?'<p class="priorityText"><b>Imposed constraints</b> '+m.imposed_constraints.map(esc).join(' · ')+'</p>':'')+profiles(m,'standalone',focus));
  const found=[...panel.querySelectorAll('.algorithmNode')].find(el=>el.dataset.algorithm===focus);
  if(found)dialog.scrollTop+=found.getBoundingClientRect().top-dialog.getBoundingClientRect().top-85;
}
function showBlas(){
  const rows=[
    ['1','Vector operations','AXPY adds a scaled vector to another vector.','LINPACK DGEFA updates one column at a time.'],
    ['2','Matrix–vector operations','GEMV multiplies by a vector. GER adds an outer product.','DGETF2 updates the trailing matrix after each pivot.'],
    ['3','Matrix–matrix operations','GEMM multiplies matrices. TRSM solves triangular systems with several right-hand sides.','DGETRF groups columns into panels and updates a block at a time.']
  ];
  modal('BLAS &amp; LAPACK','Implementation guide',
    '<p class="lead">The catalog describes techniques. An algorithm specifies how to compute the factors or recover the unknowns. An implementation is the code that runs the algorithm. The Basic Linear Algebra Subprograms (BLAS) group numerical operations into three levels. The Linear Algebra Package (LAPACK) combines these operations into routines for factorizations and solves. One factorization can use several BLAS levels.</p>'+
    '<section class="block"><h3>One LU factorization, three ways to update it</h3><p>For a dense square matrix of order n, each version takes about 2n³/3 floating-point operations. Blocking lets the processor reuse more data before fetching it again.</p>'+
    rows.map(([l,name,operation,example])=>'<div class="levelExample"><span class="levelLabel">BLAS '+l+'</span><div><b>'+name+'</b><p>'+operation+'</p><p>'+example+'</p></div></div>').join('')+
    '<div class="resourceLinks"><a class="out" href="#implementation/lu">Compare LU variants including CALU →</a><a class="out" href="#implementation/qr">Explore tall-skinny QR →</a></div></section>'+
    '<section class="block"><h3>Reading the implementation profiles</h3><p>The filter matches any listed algorithm with the selected level. Two levels indicate mixed work. “Other kernels” covers algorithms where dense BLAS poorly describes the main work, including sparse elimination and polynomial arithmetic.</p>'+
    '<p>Routine links open the Netlib source. A D prefix denotes real double precision and Z denotes complex double precision. A routine can solve a subproblem within a larger algorithm.</p>'+
    '<p>Costs describe the specified algorithm and stage. GPU and communication notes are engineering estimates. Actual performance depends on shape, sparsity, precision, hardware and data movement.</p></section>'+
    '<section class="block"><h3>Sources and further reading</h3><div class="resourceLinks">'+[
      ['https://www.netlib.org/blas/','Netlib · BLAS'],
      ['https://www.netlib.org/lapack/lug/node65.html','LAPACK Users’ Guide · BLAS levels'],
      ['https://www.netlib.org/lapack/lug/node66.html','LAPACK Users’ Guide · Blocking'],
      ['https://netlib.org/lapack/lapack_routine/','LAPACK sources'],
      ['https://netlib.org/linpack/dgefa.f','LINPACK · DGEFA'],
      ['https://www.netlib.org/lapack/lawnspdf/lawn226.pdf','Grigori, Demmel & Xiang · CALU'],
      ['https://arxiv.org/abs/0806.2159','Demmel et al. · Communication-avoiding QR and tall-skinny reductions'],
      ['https://docs.nvidia.com/cuda/cublas/','NVIDIA · cuBLAS'],
      ['https://docs.nvidia.com/cuda/cusparse/','NVIDIA · cuSPARSE']
    ].map(([url,name])=>external(url,name)).join('')+'</div></section>');
}
// An entry is an eighth-root exponent, or null for a structural zero.
// With zero-based indices, F[k,l] = exp(-2πi k l/8).
function fourierFactors(){
  const matrix=fn=>Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>fn(r,c)));
  const reverse=k=>((k&1)<<2)|(k&2)|(k>>2);
  const F=matrix((r,c)=>r*c%8),P=matrix((r,c)=>reverse(r)===c?0:null);
  const stages=[2,4,8].map(width=>matrix((r,c)=>{
    const half=width/2;
    if(Math.floor(r/width)!==Math.floor(c/width)||r%half!==c%half)return null;
    if(c%width<half)return 0;
    return ((r%half)*8/width+(r%width>=half?4:0))%8;
  }));
  return [P,...stages,F];
}
function fourierTrace(matrices,sample){
  const apply=(M,x)=>M.map(row=>row.reduce(([real,imag],e,col)=>{
    if(e===null)return [real,imag];
    const a=-Math.PI*e/4,c=Math.cos(a),s=Math.sin(a),[u,v]=x[col];
    return [real+c*u-s*v,imag+s*u+c*v];
  },[0,0]));
  const x=Array.from({length:8},(_,i)=>[+(i===sample),0]);
  const trace=[x];
  for(const M of matrices.slice(0,4))trace.push(apply(M,trace.at(-1)));
  const direct=apply(matrices[4],x);
  const error=Math.max(...direct.map(([a,b],k)=>Math.hypot(a-trace[4][k][0],b-trace[4][k][1])));
  return {trace,error};
}
function fftDiagram(step=4,sample=1){
  const mats=fourierFactors(),{trace,error}=fourierTrace(mats,sample);
  const colors=['#047350','#106c9d','#4547a6','#7f44a1','#b53155','#b74e11','#956304','#4d7516'];
  const phases=['1','(1−i)/√2','−i','(−1−i)/√2','−1','(−1+i)/√2','i','(1+i)/√2'];
  const dx=notation==='dx',perm=dx?'X':'P';
  const names=[perm,'B₁','B₂','B₃','F₈'];
  const caption=['Reverse the three bits of each sample index. This only reorders the entries.','Mix neighboring pairs. Each input now contributes to two positions.','Combine the pairs into groups of four. Each input now contributes to four positions.','Combine the two halves. Every input now contributes to all eight frequencies.','The dense Fourier matrix gives the same output as the three stages after the permutation.'];
  function matrix(i){
    const M=mats[i],entries=M.flat(),active=i===step;
    const squares=entries.map((e,j)=>'<rect x="'+(j%8*10+1)+'" y="'+(Math.floor(j/8)*10+1)+'" rx="1" width="8" height="8" fill="'+(e===null?'#e7efec':colors[e])+'"><title>Row '+Math.floor(j/8)+', column '+j%8+' · '+(e===null?'0':phases[e])+'</title></rect>').join('');
    const count=entries.filter(e=>e!==null).length;
    return '<button class="fftGrid" data-fftstage="'+i+'" aria-label="'+names[i]+', '+count+' nonzeros" aria-pressed="'+active+'"><b>'+names[i]+'</b><svg viewBox="0 0 80 80" aria-hidden="true">'+squares+'</svg><span>'+count+'</span></button>';
  }
  const format=([a,b])=>{
    if(Math.hypot(a,b)<1e-10)return '<span class="fftZero">0</span>';
    const e=(Math.round(-Math.atan2(b,a)*4/Math.PI)+8)%8;
    return '<span style="color:'+colors[e]+'" title="'+phases[e]+'">'+(e%2?'ω'+['⁰','¹','²','³','⁴','⁵','⁶','⁷'][e]:phases[e])+'</span>';
  };
  const vector=trace[Math.min(step+1,4)];
  const explanation=step===4?'y':step===0?perm+'x':['','B₁','B₂ B₁','B₃ B₂ B₁'][step]+' '+perm+'x';
  return '<h3>One dense matrix, three sparse stages</h3>'+
    '<p>Select a matrix. Read from right to left, starting with '+perm+'. Numbers below the grids count nonzero entries. Gray cells are zero. Colors show complex phase.</p>'+
    '<div class="fftLine">'+matrix(4)+'<b>=</b>'+matrix(3)+matrix(2)+matrix(1)+matrix(0)+'</div>'+
    (dx?'<p class="fftGroup">D = B₃ B₂ B₁ &nbsp; · &nbsp; X is the bit-reversal permutation.</p>':'')+
    '<div class="fftSample"><span>Unit input at index</span><div role="group" aria-label="Input index">'+Array.from({length:8},(_,i)=>'<button data-fftsample="'+i+'" aria-pressed="'+(i===sample)+'">'+i+'</button>').join('')+'</div></div>'+
    '<div aria-live="polite" class="fftReadout"><b>'+names[step]+'</b> · '+caption[step]+'<div class="fftValues"><b>'+explanation+'</b><div>'+vector.map(format).join('')+'</div></div>'+
    '<small>ω = exp(−2πi/8). The other seven input values are zero. Maximum difference between dense and factored outputs '+(error<1e-12?'&lt; 10⁻¹²':error.toExponential(2))+'.</small></div>'+
    '<p class="fftCredit">Original diagram calculated from the eight-point DFT. '+external(byId.fft.reference,'Cooley & Tukey (1965)')+' · '+external(byId.fft.sources[2].reference,'MIT 6.300 · FFT as a matrix factorization')+'</p>';
}
function fftDemo(){
  return '<section class="fftDemo" data-step="4" data-sample="1">'+fftDiagram()+'</section>';
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-fftstage],button[data-fftsample]');
  if(!button)return;
  const root=button.closest('.fftDemo'),stage=button.hasAttribute('data-fftstage');
  const step=Number(button.dataset.fftstage??root.dataset.step);
  const sample=Number(button.dataset.fftsample??root.dataset.sample);
  root.dataset.step=step;root.dataset.sample=sample;
  root.innerHTML=fftDiagram(step,sample);
  root.querySelector(stage?'[data-fftstage="'+step+'"]':'[data-fftsample="'+sample+'"]').focus({preventScroll:true});
});
function procrustesStep(){
  const [source,map]=notation==='dx'?['D','X']:['A','R'];
  return '<section class="procrustesStep"><h3>One optimal alignment</h3>'+
    '<p>Take the singular value decomposition of the cross-product of the matched coordinates.</p>'+
    '<div class="math"><span>'+source+'ᵀB = UΣVᵀ</span><span aria-hidden="true">→</span><span>'+map+' = UVᵀ</span></div>'+
    '<p>Apply '+map+' to each row of '+source+'. This preserves distances and allows reflections.</p></section>';
}
function showMethod(m){
  let group=resources[m.resource_group],details=Object.entries(labels).filter(([k])=>m[k]||k==='pc'&&m.preconditioner).map(([k,v])=>'<dt>'+v+'</dt><dd>'+explain(m,k)+'</dd>').join('');
  let example=m.example?'<section class="block"><div class="row"><h3>'+m.example.language+' example</h3>'+copyBtn('snippet','Copy code')+'</div><pre id="snippet">'+esc(m.example.code)+'</pre></section>':'';
  let more=group?.items.length?'<details class="block"><summary>'+group.items.length+' related resources · '+esc(group.title)+'</summary>'+related(group.items)+'</details>':'';
  const actions='<div class="actions">'+add(m)+'<button class="text-btn" data-add="'+m.id+'">Compare</button><button class="btn" data-copy="link">'+icon('link')+'Copy link</button>'+copyBtn('json','Copy JSON')+implLink(m,false)+'</div>';
  modal(esc(m.name),mapBack()+'<span '+color(m)+'>'+badge(m)+'</span> · '+m.task+' '+methodDate(m),
    '<p class="lead">'+esc(m.use)+'</p>'+notationChoice()+'<div '+color(m)+'>'+formula(m)+'</div>'+actions+blockIdentity(m)+
    connections(m)+
    (m.id==='procrustes'?procrustesStep()+'<div class="resourceLinks"><a class="out" href="#compare=procrustes,polar,svd">Compare Procrustes, polar and SVD</a></div>':'')+
    (['rrqr','strong-rrqr'].includes(m.id)?'<div class="resourceLinks"><a class="out" href="#compare=rrqr,strong-rrqr,rrlu">Compare ordinary pivoted QR, strong RRQR and RRLU</a></div>':'')+
    (m.function_order||m.id==='ldu'?'<div class="resourceLinks"><a class="out" href="#matrix-functions">Matrices of functions · Explore the shifts</a><a class="out" href="#compare=ldu,wiener-hopf,smith">Compare LDU, Wiener–Hopf &amp; Smith</a></div>':'')+
    (m.adapter?adapterNav(m):'')+(m.fast_product?productLinks(m):'')+(isProjection(m)?projectionDemo(m.id):'')+
    (m.multipole?'<div class="resourceLinks familyJump"><a class="out" href="#multipole">All 8 entries in a table →</a><a class="out" href="#compare=fmm,kernel-independent-multipole,black-box-multipole">Compare three forward methods</a></div>':'')+
    (m.id==='fft'?fftDemo()+'<div class="resourceLinks"><a class="out" href="#compare=fft,butterfly">Compare FFT and butterfly factorization</a></div>':m.id==='butterfly'?'<div class="resourceLinks"><a class="out" href="#fft">See an exact Fourier matrix factorization</a></div>':'')+
    (m.multipole?multipoleFamily(m):'')+multipoleFigures(m)+'<dl>'+details+'</dl>'+matrixExample(m)+profiles(m)+(m.id==='smith-mcmillan'?smithExample():'')+(m.id==='wiener-hopf'?whDemo():'')+
    (sensingIds.includes(m.id)?'<a class="out" href="#compare=compressed-sensing,mmv,mcs">Compare compressed sensing, MMV and matrix sensing</a>':'')+
    (m.id==='compressed-sensing'?sensingDemo():'')+
    (['svd','randnla','pca'].includes(m.id)?'<a href="#lab" class="btn primary">Try truncated SVD in the lab</a>':'')+
    (m.phase_transition?'<section class="block note" id="phaseStudy"><h3>Phase transition</h3><p>'+esc(m.phase_transition.scope)+'</p>'+external(m.phase_transition.evidence,m.phase_citation)+'</section>':'')+
    fastLinks(m)+example+'<section class="block"><h3>Further reading and software</h3>'+links(m)+'</section>'+more,(m.multipole||m.id==='fft'||isProjection(m))?'wide':'');
  updateMatrixExample(panel.querySelector('.equationLab'));
  if(jumpToEvidence){
    jumpToEvidence=false;
    $('#phaseStudy')?.scrollIntoView({block:'center'});
  }
  if(m.id==='compressed-sensing')startSensing();
  if(m.id==='wiener-hopf'){
    const update=()=>{
      const power=+$('#epsilon').value;
      $('#epsilonVal').textContent=power===-6?'0':(10**power).toFixed(-power);
      $('#epsilon').setAttribute('aria-valuetext',$('#epsilonVal').textContent);
      $('#epsilon').style.setProperty('--pos',(power+6)/6*100+'%');
      $('#indices').textContent=power===-6?'−1, +1':'0, 0';
      $('#gain').textContent=power===-6?'Not recoverable':(10**(-power)).toLocaleString('en-US')+'×';
    };
    $('#epsilon').oninput=update;update();
  }
}
function sensingDemo(){
  return '<section class="block note"><h3>Two measurements, three unknowns</h3>'+
    '<p>The known matrix A adds the third coefficient to each of the first two. Both measurements equal 1.</p>'+
    '<div class="math senseMath">A = <span class="matrix wideMatrix"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>1</span></span> y = <span class="matrix vector"><span>1</span><span>1</span></span></div>'+
    '<p>Every x(t) = (1 − t, 1 − t, t)ᵀ fits Ax = y. Which one would you keep if only one coefficient could be nonzero?</p>'+
    '<div class="slider"><label for="parameter">t = <b id="tvalue"></b></label><input id="parameter" type="range" min="-60" max="180" value="80" aria-label="Free parameter t in the solution"></div>'+
    '<div class="actions"><button class="btn" id="denseFit">Minimum ℓ₂</button><button class="btn" id="sparseFit">Minimum ℓ₁</button></div>'+
    '<div id="sensingExample" aria-live="polite"></div>'+
    '<p>The minimum ℓ₂ solution spreads the signal over three coefficients. Here, minimizing ‖x‖₁ selects the only one-sparse solution. This example does not guarantee recovery for every sensing matrix.</p></section>';
}
function startSensing(){
  const p=$('#parameter');
  const update=()=>{
    const t=Number(p.value)/120,x=[1-t,1-t,t],k=x.filter(v=>v!==0).length;
    p.style.setProperty('--pos',(Number(p.value)+60)/2.4+'%');
    const fmt=v=>Math.abs(v-1/3)<1e-10?'⅓':Math.abs(v-2/3)<1e-10?'⅔':String(+v.toFixed(3));
    $('#tvalue').textContent=fmt(t);p.setAttribute('aria-valuetext',fmt(t));
    $('#sensingExample').innerHTML='<div class="math">x = ('+x.map(fmt).join(', ')+')ᵀ</div><div class="stats"><div>Nonzeros<strong>'+k+'</strong></div><div>‖x‖₁<strong>'+fmt(x.reduce((s,v)=>s+Math.abs(v),0))+'</strong></div><div>‖Ax − y‖₂<strong>0</strong></div></div><b>'+(k===1?'Satisfies the one-sparse constraint.':'Fits the data but violates the one-sparse constraint.')+'</b>';
  };
  p.oninput=update;
  $('#denseFit').onclick=()=>{p.value=80;update()};
  $('#sparseFit').onclick=()=>{p.value=120;update()};
  update();
}
// Each cell in a triangular picture represents one potentially nonzero block.
let shiftPower=1;
function toeplitzTiles(which,power=0){
  let cells='';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const d=i-j, on=which==='minus'?d<=0:which==='plus'?d>=0:d===power;
    cells+='<rect x="'+(j*14+1)+'" y="'+(i*14+1)+'" width="12" height="12" rx="1.8" fill="'+(on?'currentColor':'#eaf0ed')+'" opacity="'+(on&&which!=='middle'?1-Math.abs(d)*.11:1)+'"/>';
  }
  return '<svg viewBox="0 0 84 84" aria-hidden="true">'+cells+'</svg>';
}
function drawShift(power){
  shiftPower=power;
  const n=Math.abs(power), exp=['⁻²','⁻¹','⁰','¹','²'][power+2];
  const prefix=power<0?'Advance by ':power>0?'Delay by ':'Identity';
  $('#shiftGrid').innerHTML=toeplitzTiles('middle',power);
  $('#shiftName').textContent='T(z'+exp+')';
  $('#shiftCaption').textContent=prefix+(n?n:'');
  $$('[data-shift]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.shift===power)));
  const samples=['a','b','c','d','e','f','g','h'];
  $('#shiftSequence').textContent='(a, b, c, d, …)  →  ('+Array.from({length:4},(_,i)=>samples[i-power]||'0').join(', ')+', …)';
  $('#shiftMeaning').textContent=power<0?(n===1?'The first sample is lost.':'The first two samples are lost.'):power>0?(n===1?'The output starts with one zero.':'The output starts with two zeros.'):'Every sample stays in place.';
}
function functionTopic(){
  return '<section class="fnTopic" aria-labelledby="fnHeading">'+
    '<div class="row"><h3 id="fnHeading">Matrices of functions</h3><button class="text-btn" data-reset>Show all techniques</button></div>'+
    '<p>Each entry of G(z) is a function. Write G(z) = ∑ₖ Aₖ zᵏ, where each Aₖ is a constant matrix. Wiener–Hopf splits G into two factors and a diagonal matrix of shifts. One factor and its inverse are analytic outside the unit circle. The other pair is analytic inside.</p>'+
    '<div class="whLab"><div class="whProduct"><h4>G(z) = G₋(z) D(z) G₊(z)</h4>'+
    '<div class="whTiles"><div class="minus"><b>T(G₋)</b>'+toeplitzTiles('minus')+'<span>Upper blocks</span><small>Powers ≤ 0</small></div>'+
    '<div class="middle"><b id="shiftName"></b><span id="shiftGrid"></span><span id="shiftCaption"></span><small>One channel</small></div>'+
    '<div class="plus"><b>T(G₊)</b>'+toeplitzTiles('plus')+'<span>Lower blocks</span><small>Powers ≥ 0</small></div></div>'+
    '<p>Here T(G)ᵢⱼ = Aᵢ₋ⱼ for i, j ≥ 0. For example, A₁ sits one block below the diagonal. The diagrams show the first six block rows and columns.</p></div>'+
    '<div class="whControls"><h4>Shift one channel</h4><p>D(z) = diag(z<sup>κⱼ</sup>). Choose a partial index κ for a signal that starts at time zero.</p>'+
    '<div class="powers" role="group" aria-label="Partial index">'+[-2,-1,0,1,2].map(n=>'<button data-shift="'+n+'" aria-label="Partial index '+n+'">'+(n>0?'+':'')+n+'</button>').join('')+'</div>'+
    '<div aria-live="polite"><div id="shiftSequence"></div><p id="shiftMeaning"></p></div>'+
    '<a class="out" href="#wiener-hopf">Try the two-channel example →</a></div></div>'+
    '<details><summary>How far does the LDU analogy go?</summary>'+
    '<p><b>Numeric LDU.</b> In A = LDU, elimination produces triangular factors with unit diagonals. D stores numerical pivots. A separate permutation records row exchanges.</p>'+
    '<p><b>Wiener–Hopf.</b> Under the convention above the semi-infinite product is T(G) = T(G₋) T(D) T(G₊). The order is upper, channel shifts, lower. The factors G₋(z) and G₊(z) themselves can be dense at a given z. A shift can discard information, while a permutation is reversible. Multiplying finite crops can introduce an extra boundary error.</p>'+
    '<p><b>Polynomial operations.</b> Unimodular row and column reductions give Smith form. Wiener–Hopf also requires the inverses to be analytic in specified domains. For example, z − a has partial index 1 if |a| &lt; 1 and 0 if |a| &gt; 1. One polynomial Wiener–Hopf algorithm uses kernels of finite block Toeplitz matrices.</p>'+
    '<p>'+external(byId.ldu.reference,'Jun Lu · LDU')+' · '+external(byId.smith.reference,'Stephen Boyd · Smith form')+' · '+external(byId['polynomial-wh'].reference,'Adukov, Adukova & Mishuris · ExactMPF')+'</p></details>'+
    '<div class="resourceLinks"><a class="out" href="#compare=ldu,wiener-hopf,smith">Compare LDU, Wiener–Hopf &amp; Smith</a><a class="out" href="#compare=fejer-riesz,spectral-factorization,inner-outer">Compare spectral factors</a></div>'+
    '<small class="credit">Diagram drawn for the Jungle. See '+external(byId['wiener-hopf'].sources[0].reference,'van der Mee, Rodriguez & Seatzu · Toeplitz factorizations')+' and '+external(byId['wiener-hopf'].sources[1].reference,'Groenewald, Kaashoek & Ran · Partial indices')+'.</small></section>';
}
function whDemo(){
  return '<section class="block note"><h3>Can you recover the first sample?</h3><p>Interactive example for this guide. See the <a class="out" href="https://doi.org/10.1098/rspa.2021.0533">review by Kisil, Abrahams, Mishuris and Rogosin</a> for partial indices and their stability.</p>'+
    '<p>Let z be a one-sample delay on the half-line. The first channel advances f by one sample. The second mixes εf with a delayed g. The determinant stays at 1 for every ε.</p>'+
    '<div class="math">G<sub>ε</sub>(z) = <span class="matrix"><span>z⁻¹</span><span>0</span><span>ε</span><span>z</span></span></div>'+
    '<div class="slider"><label for="epsilon">Coupling ε = <b id="epsilonVal"></b></label><input id="epsilon" type="range" min="-6" max="0" value="-2" aria-label="Log coupling, with zero at far left"></div>'+
    '<div class="stats" aria-live="polite"><div>Partial indices<strong id="indices"></strong></div><div>Noise gain on f[0]<strong id="gain"></strong></div></div>'+
    '<p>Drag all the way left. At ε = 0 the advance loses f[0]. For any nonzero ε, f[0] = y₂[0] / ε. Smaller coupling amplifies measurement noise.</p>'+
    '<details><summary>Verify the factors</summary><p>When ε ≠ 0, the following exterior and interior factors both have determinant 1. Multiply them in this order to obtain G with D = I.</p>'+
    '<div class="math">G₋ = <span class="matrix"><span>z⁻¹</span><span>−1/ε</span><span>ε</span><span>0</span></span> G₊ = <span class="matrix"><span>1</span><span>z/ε</span><span>0</span><span>1</span></span></div>'+
    '<p>At ε = 0, take G₋ = G₊ = I and D = diag(z⁻¹,z). The sum of the indices remains zero in both cases.</p></details></section>';
}
function comparePanel(){
  const cols=selected.map(k=>byId[k]);
  history.replaceState(null,'',location.pathname+location.search+'#compare'+(selected.length?'='+selected.join(','):''));
  const opts=methods.filter(m=>!selected.includes(m.id)).sort((a,b)=>a.short.localeCompare(b.short)).map(m=>'<option value="'+m.id+'">'+esc(m.short)+' · '+esc(m.name)+'</option>').join('');
  const head='<p class="lead">Compare up to three methods by the evidence you have and the result you need.</p>'+notationChoice()+'<div class="actions">'+(cols.length<3?'<select id="choose" aria-label="Add a method"><option value="">Add a method…</option>'+opts+'</select>':'')+
  (cols.length?copyBtn('compare','Copy JSON')+'<button class="btn" data-copy="link">'+icon('link')+'Copy link</button><button class="text-btn" data-clear>Clear</button>':'<button id="sample" class="text-btn">Try SVD, NMF and RPCA</button>')+'</div>';
  const fields={formula:'Form',...visibleFields,use:'Use for',...labels,algorithms:'Algorithms and software',phase_transition:'Transition',reference:'Resources'};
  if(!cols.some(m=>m.algorithms.length))delete fields.algorithms;
  if(!cols.some(m=>m.preconditioner))delete fields.pc;
  if(!cols.some(m=>m.factor_target))delete fields.factor_target;
  if(!cols.some(m=>m.calculation))delete fields.calculation;
  const body=cols.length?'<div class="scroll"><table><thead><tr><th>Technique</th>'+cols.map(m=>'<th><div class="row"><a class="out" href="#'+m.id+'">'+esc(m.short)+'</a><button class="icon" data-add="'+m.id+'" aria-label="Remove '+esc(m.short)+'">'+icon('x')+'</button></div>'+badge(m)+'</th>').join('')+'</tr></thead><tbody>'+Object.entries(fields).map(([key,title])=>'<tr><th>'+title+'</th>'+cols.map(m=>'<td>'+(key==='phase_transition'?(m.phase_transition?esc(m.phase_transition.scope)+' '+external(m.phase_transition.evidence,m.phase_citation):'No scoped result listed'):key==='reference'?links(m):explain(m,key))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'';
  modal('Compare techniques','Comparison',head+body,'wide');
  if($('#choose'))$('#choose').onchange=e=>{if(e.target.value)switchSelected(e.target.value)};
  if($('#sample'))$('#sample').onclick=()=>{selected=['svd','nmf','rpca'];updateTray();comparePanel()};
}
function showAgents(){
  const path=new URL('methods.json',location.href).href;
  const local=location.hostname.endsWith('chatgpt.site');
  modal('For agents','Machine-readable reference',
  '<p class="lead">Read the same records used by the explorer. Use <code>scope</code> to separate matrix products, tensor products and related methods. For matrix factorizations, request <code>scope</code> set to <code>matrix</code> and check <code>factor_target</code>. The roles object explains known inputs and unknowns. Read each line of <code>formula</code> as an equation. Use <code>known</code> for the supplied inputs and <code>unknown</code> for everything to compute, including intermediate factors and the final result. The optional <code>calculation</code> field explains the steps. The optional <code>indices</code> object identifies labels on blocks and factors. Each record has a stable ID. For the A = DX view, overlay the optional <code>dx</code> fields on the standard record. For preconditioners, filter <code>goals</code> by Precondition and inspect <code>preconditioner</code> for system, access and cost. Both browser tools accept <code>notation</code> set to <code>standard</code> or <code>dx</code>.</p>'+
  '<p class="lead">Each factorization record describes a technique. Follow <code>algorithms[]</code> and then <code>implementations[]</code> for its software and examples. A package can appear under several algorithms. The first 24 records are Igor Carron’s original selection. Sort them by <code>original_order</code> for the historical sequence. Search <code>by structure</code> for the transform guide and <code>matrix equations</code> for matrix unknowns. Follow <code>structure.connections</code> or <code>equation.connections</code> to related records. Read <code>imposed_constraints</code> for the priority group and <code>algorithms</code> for costs, kernels and sources. Try <code>search_methods</code> with <code>{"query":"all methods","constraint":"Sparsity","blas":"3"}</code>. Use <code>common_order</code> for the familiarity ranking.</p>'+
  '<div class="datafiles">'+[['methods.json',methods.length+' catalog records · v'+esc(catalogVersion)],['schema.json','JSON Schema · 2020-12'],['guide.json','Engineering decisions and candidate IDs'],['resources.json','Reading list and implementations by group'],['credits.json','Image provenance and source links'],['llms.txt','Retrieval guide for agents']].map(([file,desc])=>'<a href="'+file+'"><b>'+file+'</b><span>'+desc+'</span></a>').join('')+'</div>'+
  '<section class="block"><div class="row"><h3>Retrieve Wiener–Hopf</h3>'+copyBtn('query','Copy')+'</div><pre id="query">'+esc(local?"jq '.methods[] | select(.id == \"wiener-hopf\")' methods.json":"curl -fsSL '"+path+"' | jq '.methods[] | select(.id == \"wiener-hopf\")'")+'</pre>'+(local?'<p>Save <a class="out" href="methods.json" download>methods.json</a> from this site before running the example.</p>':'')+'<p>For more papers and software, use the method’s <code>resource_group</code> as a key in <code>resources.json</code>. A null phase transition means this guide has no scoped entry for that method.</p></section>'+
  '<section class="block"><h3>Browser tools</h3><p>Browsers with WebMCP can call <code>search_methods</code> and <code>get_methods</code> while this page is open. Both are read-only. Use the JSON files for an independent client. Use <code>history[]</code> for dated milestones, contributors and sources. Search for <code>fast products</code> and group results by <code>fast_product.branch</code>. Search for <code>random projections</code> to compare embeddings and kernel features.</p></section>'+
  '<section class="block"><h3>Deep links</h3><p>Append a method ID to the page URL as a fragment, as in <a class="out" href="#wiener-hopf">#wiener-hopf</a>. A comparison also has a shareable URL.</p></section>');
}
function showReferences(){
  const keys=Object.keys(resources).filter(k=>resources[k].items.length);
  const count=keys.reduce((s,k)=>s+resources[k].items.length,0);
  modal('References','The Advanced Matrix Factorization Jungle · Since 2011','<p class="lead">Search '+count+' paper and software entries from Igor Carron’s collection. Search by author, title, algorithm or project. The source index includes figure-level credits.</p>'+
    '<div class="actions"><a class="btn primary" href="credits.html">Sources &amp; credits</a><a class="btn" href="#timeline">Technique timeline</a><a class="btn" href="archive.html">Original edition</a><a class="btn" href="credits.html#structures">Transforms and matrix equations</a><a class="btn" href="#preconditioners">Preconditioners</a><a class="btn" href="#multipole">Fast Multipole Methods</a><a class="btn" href="archive.html#self-attention">Attention notes</a><a class="btn" href="https://github.com/IgorCarron/welcome-to-the-matrix-factorization-jungle/issues/new/choose">Suggest a paper</a></div>'+
    '<div class="search">'+icon('search')+'<input type="search" placeholder="Search papers, code or languages…" id="refs" aria-label="Search references"></div><div id="reading"></div>');
  const load=()=>{
    const q=plain($('#refs').value);let html='';
    const cited=methods.filter(m=>plain([m.short,m.name,m.citation,m.software,m.phase_citation,m.preconditioner?.group].join(' ')).includes(q));
    if(cited.length)html+='<details class="block" '+(q?'open':'')+'><summary>Method sources ('+cited.length+')</summary>'+cited.map(m=>'<div class="cited"><a class="out" href="#'+m.id+'">'+esc(m.short)+'</a>'+links(m)+(m.phase_transition?'<div class="resourceLinks">'+external(m.phase_transition.evidence,m.phase_citation)+'</div>':'')+'</div>').join('')+'</details>';
    for(const k of keys){
      const group=resources[k],items=group.items.filter(r=>plain([group.title,r.name,r.citation,r.description,r.languages,r.url].join(' ')).includes(q));
      if(items.length)html+='<details class="block" '+(q?'open':'')+'><summary>'+esc(group.title)+' ('+items.length+')</summary>'+related(items)+'</details>';
    }
    $('#reading').innerHTML=html||'<p class="lead">No matching references. Try an acronym or language.</p>';
  };
  $('#refs').oninput=load;load();
}
function showPhases(){
  modal('Phase transitions','Recovery and estimation',
  '<p class="lead">A small increase in measurements can turn near-certain failure into reliable recovery. The boundary depends on the data model, noise and algorithm.</p>'+
  spikeMarkup()+
  '<section class="block"><h3>Three questions to ask</h3><dl><dt>Identifiability</dt><dd>Can two admissible signals produce the same data?</dd><dt>Computation</dt><dd>At what sample size does a particular solver succeed with high probability?</dd><dt>Evidence</dt><dd>Is the curve an asymptotic prediction, a proven bound or a measurement on finite problems?</dd></dl>'+
  '<figure class="phasefig"><a href="images/krzakala-phase-diagram.png"><img alt="Phase diagram for the sparse reconstruction model of Krzakala and colleagues" src="images/krzakala-phase-diagram.png"></a><figcaption>Probabilistic reconstruction of sparse signals · '+external('https://arxiv.org/pdf/1109.4424#page=3','Florent Krzakala, Marc Mézard, François Sausset, Yifan Sun & Lenka Zdeborová · Statistical physics-based reconstruction in compressed sensing, Fig. 2')+'</figcaption></figure></section>'+
  '<section class="block"><h3>Results by model</h3>'+methods.filter(m=>m.phase_transition).map(m=>'<article class="phase"><a class="out" href="#'+m.id+'">'+esc(m.name)+'</a><p>'+esc(m.phase_transition.scope)+'</p>'+external(m.phase_transition.evidence,m.phase_citation)+'</article>').join('')+'</section>');
  startSpike();
}
let labDemo,labRank=5;
function showLab(){
  const demo=labDemo??=decompose(exampleMatrix());
  modal('SVD reconstruction','Interactive lab',(notation==='dx'?'<p class="math">Aₖ = DX, D = Uₖ, X = ΣₖVₖᵀ</p>':'<p class="math">Aₖ = UₖΣₖVₖᵀ</p>')+'<p class="lead">Change the number of singular values kept in Aₖ. Height shows magnitude. Green marks positive entries and blue marks negative ones.</p>'+
    '<canvas id="surface" width="1320" height="780" role="img" aria-label="Matrix approximation"></canvas>'+
    '<div class="slider"><button class="icon play" id="labPlay" title="Animate rank" aria-label="Animate rank">'+icon('play')+'</button><label for="k">Rank <b id="klabel"></b></label><input type="range" id="k" min="1" max="32" value="'+labRank+'"></div>'+
    '<div id="metrics" class="stats" aria-live="polite"></div><p class="explain" id="explain"></p><button class="text-btn" id="downloadMatrix">Download reconstruction as CSV</button>'+
    '<details class="block"><summary>Try your own matrix</summary><p>Paste a rectangular array of 2 to 64 rows and columns. Use commas, tabs or spaces between real numbers, one row per line. All computations stay in this browser.</p>'+
    '<textarea id="array" rows="4" spellcheck="false" maxlength="180000" aria-label="Matrix values">1, 2, 3, 4\n2, 4, 6, 8\n0, 1, 0, 1\n3, 6, 9, 12</textarea><div class="actions"><button id="analyze" class="btn primary">Compute SVD</button><button class="btn" id="restore">Restore demo</button></div><p role="alert" id="issue"></p></details>'+
    '<details class="block"><summary>How the numbers are calculated</summary><p>The demo uses a synthetic 32 × 32 height field. A one-sided Jacobi SVD gives the singular vectors and singular values. Energy is the retained sum of squared singular values divided by the total. Relative error is ‖A − Aₖ‖F / ‖A‖F. '+(notation==='dx'?'The two factors D and X store k(m + n) numbers.':'The factors store k(m + n + 1) numbers including a vector of singular values.')+' Compare this with mn entries in A.</p><a class="out" href="#svd">Read the SVD entry</a></details>');
  let model=demo;
  const slider=$('#k');
  function draw(){
    const k=+slider.value, out=paint($('#surface'),model,k);
    $('#downloadMatrix').onclick=()=>saveMatrix(out.data,k);
    slider.style.setProperty('--pos',(k-1)/(model.count-1)*100+'%');$('#klabel').textContent=k+' / '+model.count;
    const pct=v=>v<.001&&v>0?'<0.001%':v.toFixed(3)+'%';
    const dense=model.m*model.n;
    if(notation==='dx')out.size=k*(model.m+model.n);
    $('#metrics').innerHTML=[['Energy kept',pct(out.energy)],['Relative error',esc(pct(out.error*100))],['Factor entries',out.size+' / '+dense]].map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('');
    $('#explain').textContent=model.m+' × '+model.n+' matrix. '+(out.size<dense?'The factors save '+(dense-out.size)+' entries.':out.size===dense?'The storage counts are equal.':'The factors use '+(out.size-dense)+(out.size-dense===1?' more entry':' more entries')+' than the original.');
    if(model===demo)labRank=k;
  }
  const play=$('#labPlay');
  function setPlayback(active){
    stopLab();
    play.title=active?'Pause animation':'Animate rank';
    play.setAttribute('aria-label',play.title);
    play.innerHTML=icon(active?'pause':'play');
    if(!active)return;
    slider.value=1;draw();
    labTimer=setInterval(()=>{
      slider.value=+slider.value+1;draw();
      if(+slider.value>=model.count)setPlayback(false);
    },480);
  }
  play.onclick=()=>setPlayback(!labTimer);
  function load(matrix){setPlayback(false);model=matrix;slider.max=model.count;slider.value=Math.min(5,model.count);$('#issue').textContent='';draw();dialog.scrollTop=0}
  $('#restore').onclick=()=>load(demo);
  $('#analyze').onclick=()=>{
    const rows=$('#array').value.trim().split(/\r?\n/).map(x=>x.trim().split(/\s*,\s*|\s+/).map(y=>y?Number(y):NaN));
    if(rows.length<2||rows.length>64||rows[0].length<2||rows[0].length>64||rows.some(r=>r.length!==rows[0].length||r.some(x=>!Number.isFinite(x)||Math.abs(x)>1e100))||!rows.flat().some(Boolean)){
      $('#issue').textContent='Enter a nonzero rectangular matrix with 2–64 rows and columns, finite entries up to 10¹⁰⁰ in magnitude and no missing values.';return;
    }
    load(decompose(rows));
  };
  slider.oninput=()=>{setPlayback(false);draw()};draw();
}
// Link coordinates are in the unmodified source figures' pixel grids.
const luMaps=[
  {width:674,height:794,title:'Matrix Decomposition World Map',
    alt:'Jun Lu’s relationships among elimination, rank factorizations, orthogonal reductions and spectral methods.',
    regions:[
      ['rr-cholesky',73,51,106,41],['psd-cholesky',303,51,84,41],['spectral',494,51,81,41],
      ['rank-factorization',303,121,82,42],['schur',548,119,82,41],
      ['cr',303,186,82,42],['id',191,214,89,41],['cur',412,214,82,41],
      ['lu',86,282,81,41],['cholesky',521,282,82,41],
      ['ldl',471,345,148,23],['two-sided-orthogonal',126,353,83,41],['nmf',430,369,57,27],
      ['biconjugate',303,390,82,41],['polar',521,404,81,41],
      ['lq',58,420,82,41],['utv',200,420,81,41],['recommender',433,424,50,27],
      ['qr',86,499,81,41],['svd',521,499,82,41],['hessenberg',303,580,82,41],
      ['eigen',521,594,82,41],['tridiagonal',303,689,82,41],
      ['bidiagonal',86,702,81,41],['jordan',521,702,81,41]]},
  {width:689,height:741,title:'Matrix Decomposition World Map Under Conditions',
    alt:'Jun Lu’s decision tree by matrix shape, symmetry, definiteness, rank and intended use.',
    regions:[
      ['qr',420,241,114,59],['svd',542,240,114,41],['polar',542,286,114,42],
      ['lq',420,306,114,42],['cholesky',33,317,114,42],['eigen',161,319,113,42],
      ['hessenberg',287,316,114,46],['bidiagonal',542,334,114,42],
      ['psd-cholesky',33,367,114,41],['schur',161,365,113,43],['tridiagonal',287,370,114,44],
      ['utv',542,382,114,41],['rr-cholesky',33,414,114,43],['jordan',161,417,113,41],
      ['cr',420,427,114,42],['strong-rrqr',542,426,114,43],
      ['ldl',33,462,114,42],['rank-factorization',420,474,114,42],
      ['lu',288,493,112,30,'LU'],['ldu',288,523,112,20],['lu',288,543,112,20,'Permuted LU'],
      ['cur',420,518,114,41],['two-sided-orthogonal',161,536,113,42],
      ['id',420,564,114,41],['rrlu',287,570,114,41],['spectral',33,586,114,45],
      ['recommender',420,611,114,41],['complete-pivot-lu',287,618,114,61],['nmf',420,656,114,39]]}
];
const luLabels={ldl:'Bunch–Kaufman',recommender:'Alternating least squares (ALS)',cr:'CR decomposition',utv:'UTV · ULV and URV',
  id:'Interpolative decomposition',cur:'Skeleton (CUR)',eigen:'Eigendecomposition',rrlu:'Rank-revealing LU',
  'rr-cholesky':'Rank-revealing semidefinite', 'complete-pivot-lu':'Complete pivoting LU', 'strong-rrqr':'Rank-revealing QR'};
const luDest={ldl:'implementation/ldl/bunch-kaufman-pivoting',recommender:'implementation/recommender/alternating-least-squares-with-optional-ridge-penalty'};
const luLabel=id=>luLabels[id]||byId[id].short;
const luPath=id=>luDest[id]||id;
let mapReturn=0;
const mapPosition={};
function mapBack(){
  if(!mapReturn)return '';
  return '<a class="out mapBack" href="#maps'+(mapReturn===2?'/conditions':'')+'">Back to Figure '+mapReturn+'</a>';
}
function showMaps(n){
  const fig=luMaps[n-1],src='images/jun-lu-figure'+n+'.png';
  const restored=mapReturn===n?mapPosition[n]:null;
  mapReturn=0;
  const tabs=luMaps.map((f,i)=>'<a class="mapTab" '+(n===i+1?'aria-current="page"':'')+' href="#maps'+(i?'/conditions':'')+'"><img src="images/jun-lu-figure'+(i+1)+'.png" alt=""><span>Figure '+(i+1)+'<b>'+(i?'By matrix structure':'By decomposition')+'</b></span></a>').join('');
  const jump=(id,extra='')=>'<a class="out" data-lu="'+id+'" href="#'+luPath(id)+'">'+esc(extra||luLabel(id))+'</a>';
  const regions=fig.regions.map(([id,x,y,w,h,alias])=>{
    const title='Open '+(alias||luLabel(id));
    return '<a class="mapTarget" data-lu="'+id+'" href="#'+luPath(id)+'" title="'+esc(title)+'" aria-label="'+esc(title)+'" style="left:'+100*x/fig.width+'%;top:'+100*y/fig.height+'%;width:'+100*w/fig.width+'%;height:'+100*h/fig.height+'%"></a>';
  }).join('');
  const annotations=n===1?[['rrqr',74,213,38,19,'CPQR'],['strong-rrqr',127,213,39,19,'RRQR']].map(([id,x,y,w,h,label])=>
    '<a class="mapTarget mapAnnotation" data-lu="'+id+'" href="#'+id+'" title="Open '+label+'" aria-label="Open '+label+'" style="left:'+100*x/fig.width+'%;top:'+100*y/fig.height+'%;width:'+100*w/fig.width+'%;height:'+100*h/fig.height+'%"></a>').join(''):'';
  const all=methods.filter(m=>m.lu_figures).map(m=>m.id).sort((a,b)=>luLabel(a).localeCompare(luLabel(b)));
  const visible=new Set(fig.regions.map(r=>r[0]));
  const others=all.filter(id=>!visible.has(id));
  const otherLinks=others.map(id=>jump(id)).join('');
  const index=all.concat('procrustes').sort((a,b)=>luLabel(a).localeCompare(luLabel(b))).map(id=>'<option value="'+id+'">'+esc(luLabel(id))+'</option>').join('');
  modal('Jun Lu’s taxonomy of classical matrix decompositions','Matrix Decomposition and Applications',
    '<div class="mapLayout"><aside><div class="mapTabs">'+tabs+'</div>'+
    '<p>Select a marked method to open its equations, constraints and algorithms.</p>'+
    '<div class="mapActions"><button class="btn" id="mapZoom" aria-pressed="false">Zoom in</button>'+external(src,'Full image')+'</div>'+
    '<div class="mapSelect"><label for="mapIndex">Find a technique</label><select id="mapIndex"><option value="">All 29 topics + Procrustes</option>'+index+'</select></div>'+
    '<div class="mapRoutes"><div class="mapPeek" id="mapPeek"></div>'+
    '<div class="mapLinks"><h4>From Figure '+(n===1?'2':'1')+'</h4>'+otherLinks+'</div>'+
    '<div class="mapLinks"><h4>Related alignment problem</h4>'+jump('procrustes','Orthogonal Procrustes')+'</div>'+
    '<p class="mapCredit">Original figure by Jun Lu · '+external('https://arxiv.org/abs/2201.00145','Matrix Decomposition and Applications')+' · '+external('https://arxiv.org/pdf/2201.00145#page='+(n+4),'View source page')+'</p></div></aside>'+
    '<figure><figcaption>Figure '+n+' · '+fig.title+'</figcaption><div class="mapWindow" tabindex="0" aria-label="Scrollable map"><div class="mapSheet" style="--original:'+fig.width+'px"><img width="'+fig.width+'" height="'+fig.height+'" src="'+src+'" alt="'+fig.alt+'">'+regions+annotations+'</div></div></figure></div>','wide luViewer');
  const box=panel.querySelector('.mapWindow'),zoom=$('#mapZoom'),sheet=panel.querySelector('.mapSheet'),peek=$('#mapPeek');
  const inspect=id=>{
    const m=byId[id];
    const purpose=id==='recommender'?'Fix one factor and solve for the other by least squares. Swap roles and repeat.':m.use;
    peek.innerHTML='<b>'+esc(luLabel(id))+'</b><span class="math">'+formBody(m)+'</span><span>'+esc(purpose)+'</span>';
    peek.scrollTop=0;
  };
  if(restored)inspect(restored.id);
  else peek.innerHTML='<b>Explore Figure '+n+'</b><span>'+(n===1?'Follow the arrows between decompositions.':'Start with the shape of your matrix and follow its properties down the tree.')+'</span><span>Hover over a green dot or use Tab to preview a formula.</span>';
  const zoomTo=active=>{
    box.classList.toggle('zoomed',active);
    zoom.setAttribute('aria-pressed',String(active));zoom.textContent=active?'Fit map':'Zoom in';
    if(!active)box.scrollTo(0,0);
  };
  const remember=(id,label)=>{
    mapReturn=n;
    mapPosition[n]={id,label,zoom:box.classList.contains('zoomed'),x:box.scrollLeft,y:box.scrollTop,top:dialog.scrollTop};
  };
  if(restored){
    zoomTo(restored.zoom);
    box.scrollTo(restored.x,restored.y);
    dialog.scrollTop=restored.top;
    const prior=restored.label?sheet.querySelector('[aria-label="'+restored.label+'"]'):null;
    (prior||panel.querySelector('[data-lu="'+restored.id+'"]')||$('#mapIndex')).focus({preventScroll:true});
  }
  zoom.onclick=()=>zoomTo(!box.classList.contains('zoomed'));
  for(const a of panel.querySelectorAll('a[data-lu]')){
    a.onfocus=a.onpointerenter=()=>inspect(a.dataset.lu);
    a.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey)remember(a.dataset.lu,a.getAttribute('aria-label'))};
  }
  $('#mapIndex').onchange=e=>{
    if(!e.target.value)return;
    remember(e.target.value);
    location.hash=luPath(e.target.value);
  };
}

function route(){
  if(!loaded)return;
  const mode=new URLSearchParams(location.search).get('notation')==='dx'?'dx':'standard';
  if(mode!==notation){setNotation(mode);render()}
  const hash=location.hash.slice(1);
  if(hash==='timeline'||hash.startsWith('timeline/'))return timelinePanel(hash.split('/')[1]);
  if(hash==='maps'||hash==='maps/conditions')return showMaps(hash==='maps/conditions'?2:1);
  if(hash==='fjlt'||hash==='fast-food'||hash==='hadamard')return showMethod(byId[mapAlias(plain(hash))]);
  if(['dft','fourier','fourier-transform'].includes(hash))return showMethod(byId.fft);
  if(adapterAlgorithm(plain(hash)))return showImplementation(byId[adapterAlgorithm(plain(hash)).split('/')[0]],adapterAlgorithm(plain(hash)).split('/')[1]);
  if(!Object.hasOwn(byId,hash)&&luAliases(plain(hash)))return showMethod(byId[luAliases(plain(hash))]);
  if(guideAlias(plain(hash))&&!Object.hasOwn(byId,hash))return showMethod(byId[guideAlias(plain(hash))]);
  if(hash==='blas')return showBlas();
  if(hash.startsWith('implementation/')){
    const [,id,algorithm]=hash.split('/');
    const m=byId[id];
    if(m?.algorithms?.length)return showImplementation(m,algorithm);
  }
  if(Object.hasOwn(byId,hash))return showMethod(byId[hash]);
  if(hash==='compare'||hash.startsWith('compare=')){
    if(hash.includes('=')){selected=[...new Set(hash.slice(8).split(',').filter(id=>Object.hasOwn(byId,id)))].slice(0,3);updateTray()}
    return comparePanel();
  }
  if(hash==='guide')return showGuide();
  if(hash==='agents')return showAgents();
  if(hash==='phases')return showPhases();
  if(hash==='references')return showReferences();
  if(hash==='lab')return showLab();
  if(dialog.open){stopLab();dialog.close();document.body.classList.remove('locked')}
  if(['original','original-jungle','structures','matrix-equations','riccati','ricatti','lora-family','fast-products','random-projections','fast-solvers','preconditioners','multipole','matrix-functions','matrices-of-functions'].includes(hash)){
    history.replaceState(null,'',location.pathname+location.search+'#catalog');
    reset();
    if(hash==='preconditioners')$('#goal').value='Precondition';
    else search.value=hash==='structures'?'By structure':hash==='matrix-equations'?'Matrix equations':hash==='riccati'||hash==='ricatti'?'Riccati':hash.startsWith('original')?'Original Jungle':hash==='lora-family'?adapterTitle:hash==='fast-products'?productsTitle:hash==='random-projections'?projectionsTitle:hash.endsWith('functions')?'Matrices of functions':hash==='multipole'?'Fast Multipole Methods':fastTitle;
    render();$('#catalog').scrollIntoView();return;
  }
  if(hash==='catalog')$('#catalog').scrollIntoView();
}
window.addEventListener('hashchange',route);
start().catch(e=>{console.error(e);$('#results').innerHTML='<div class="noresult">Unable to load the catalog. <a class="out" href="archive.html">Read the original edition</a> or <a class="out" href="./">retry</a>.</div>'});
