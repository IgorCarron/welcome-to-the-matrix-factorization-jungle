'use strict';
// A single deterministic weight and nested factors make every slider setting reproducible.
function adapterMatrices(width){
  const n=8;
  const matrix=(rows,cols,f)=>Array.from({length:rows},(_,i)=>Array.from({length:cols},(_,j)=>f(i,j)));
  let state=431;
  const draw=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/2147483648-1);
  const W=matrix(n,n,draw);
  function product(){
    const left=matrix(n,4,draw),right=matrix(4,n,draw);
    return matrix(n,n,(i,j)=>right.slice(0,width).reduce((sum,row,l)=>sum+left[i][l]*row[j],0));
  }
  const low=product(),second=product();
  const hadamard=matrix(n,n,(i,j)=>low[i][j]*second[i][j]);
  const directions=matrix(n,n,(i,j)=>W[i][j]+low[i][j]);
  const norm=(a,j)=>Math.hypot(...a.map(row=>row[j]));
  const magnitudes=W.map((_,j)=>norm(W,j)*(.76+j*.07));
  const dora=matrix(n,n,(i,j)=>directions[i][j]*magnitudes[j]/norm(directions,j)-W[i][j]);
  return [['lora',low,16*width],['loha',hadamard,32*width],['dora',dora,16*width+8]].map(([id,values,parameters])=>{
    const sv=decompose(values).singular;
    return {id,values,parameters,rank:sv.filter(s=>s>sv[0]*1e-10).length};
  });
}
let adapterWidth=2;
function adapterLink(){
  return '<a class="familyLink" href="#lora-family">Explore the LoRA family →</a>';
}
function adapterBudget(m){
  return '<span class="adapterBudget"><strong>Train '+esc(m.adapter.trainable.join(', '))+'</strong><span>'+esc(m.adapter.parameters.replace(/^(.*?)( before | after | per |$)/,'$1 parameters$2'))+'</span></span>';
}
function adapterNav(m){
  const related={
    lora:['loha','dora'],dora:['lora','loha'],loha:['lora','dora'],lokr:['compacter','loha'],
    compacter:['lokr'],boft:['oft','butterfly'],oft:['boft'],fourierft:['fft','lora'],
    ia3:['vera','dora'],pissa:['lora-xs','lora'],'lora-fa':['lora','vera'],
    randlora:['vera','lora'],adalora:['lora','sora'],sora:['adalora','lora']
  };
  const others=related[m.id]?.map(id=>byId[id])||methods.filter(o=>o.adapter?.branch===m.adapter.branch&&o.id!==m.id).slice(0,2);
  const ids=[m,...(others.length?others:[byId[m.id==='lora'?'dora':'lora']])];
  const peers=ids.map(x=>esc(x.short)).join(' · ');
  return '<div class="resourceLinks">'+adapterLink()+'<a class="out" href="#compare='+ids.map(o=>o.id).join(',')+'">Compare '+peers+'</a><a class="out" href="#timeline/lora-family">Adapter timeline</a></div>';
}
function adapterGraphic(){
  const math=notation==='dx'?'DX':'BA';
  const descriptions={lora:'One thin product '+math,loha:'Two products, entry by entry',dora:'Rescale column lengths'};
  const measurements=adapterMatrices(adapterWidth);
  return measurements.map(({id,values,rank,parameters})=>{
    const peak=Math.max(...values.flat().map(Math.abs));
    const cells=values.flat().map((v,i)=>'<rect x="'+(i%8)*10+'" y="'+Math.floor(i/8)*10+'" width="9" height="9" rx="1.25" fill="'+(v>0?'#008760':'#4457be')+'" fill-opacity="'+(.07+.93*Math.abs(v)/peak).toFixed(3)+'"/>').join('');
    return '<a class="updateMap" href="#'+id+'"><svg viewBox="0 0 79 79" aria-hidden="true">'+cells+'</svg><span><b>'+esc(byId[id].short)+' <em>↗</em></b><small>'+descriptions[id]+'</small><strong>Rank '+rank+' <i>of 8</i></strong><span>'+parameters+' parameters</span></span></a>';
  }).join('');
}
function updateAdapterExample(width){
  adapterWidth=width;
  document.querySelectorAll('[data-width-choice]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.widthChoice===width)));
  document.getElementById('updateExamples').innerHTML=adapterGraphic();
}
function adapterGuide(matches){
  const sections=new Map();
  for(const m of matches){
    const group=m.adapter.branch;
    if(!sections.has(group))sections.set(group,[]);
    sections.get(group).push('<a href="#'+m.id+'">'+esc(m.short)+'</a>');
  }
  const links=[...sections].map(([group,members])=>'<div><b>'+esc(group)+'</b><span>'+members.join(' · ')+'</span></div>').join('');
  const all=matches.length===methods.filter(m=>m.adapter).length;
  return '<section class="adapterGuide" aria-labelledby="adapterTitle"><div class="row">'+
    '<h3 id="adapterTitle">LoRA and related adapters</h3><div><a class="out" href="#timeline/lora-family">Timeline ↗</a><button class="text-btn" data-reset>Clear all</button></div></div>'+
    '<p>A weight has <b>d</b> outputs and <b>k</b> inputs. The factor width <b>r</b> counts the inner channels. What limits the rank of the change?</p>'+
    '<div class="adapterLinks">'+links+'</div>'+
    (all?'<div class="updateLab"><div class="row"><h4>How many directions change in an 8 × 8 weight matrix?</h4><div class="widthControl" role="group" aria-label="Factor width"><b>Width r</b>'+
    [1,2,3,4].map(r=>'<button data-width-choice="'+r+'" aria-pressed="'+(r===adapterWidth)+'">'+r+'</button>').join('')+'</div></div>'+
    '<div id="updateExamples" aria-live="polite" aria-atomic="true">'+adapterGraphic()+'</div>'+
    '<div class="updateNote"><details><summary>How to read these examples</summary><p>Each grid shows the change ΔW. Green is positive and blue is negative. Intensity is relative to each grid’s largest absolute entry. Rank counts singular values above 10⁻¹⁰ times the largest.</p>'+
    '<p>These are synthetic weights with fixed random factors and a unit scale. LoRA uses one product. LoHa multiplies it entry by entry with a second product, allowing up to r² directions. DoRA adds the first product to the base and rescales each column to between 76% and 125% of its original length. That last step can give a full-rank change.</p>'+
    '<p>The examples use equal width. The parameter counts differ. Click a method for its formula, paper and implementations.</p></details>'+
    '<a class="out" href="#compare=lora,loha,dora">Compare the equations ↗</a></div></div>'+
    '<div class="trainingLinks"><b>Same product, different training</b> <a href="#implementation/lora/loraplus">LoRA+ · learning rates</a><a href="#implementation/lora/rslora">rsLoRA · scaling</a><a href="#implementation/lora/dylora">DyLoRA · nested ranks</a></div><details class="adapterContext"><summary>How do gradient projections fit in?</summary><p><a class="out" href="https://arxiv.org/abs/2403.03507">GaLore (Zhao et al., 2024)</a> projects gradients to reduce optimizer memory. The accumulated weight change can span more directions as the gradient basis changes. See also <a class="out" href="https://arxiv.org/abs/2012.13255">Aghajanyan, Zettlemoyer and Gupta (2020)</a> on fine-tuning in a low-dimensional parameter space.</p></details>':'')+'</section>';
}
