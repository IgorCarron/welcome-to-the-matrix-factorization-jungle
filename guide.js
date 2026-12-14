'use strict';
function saveMatrix(data,k){
  const u=URL.createObjectURL(new Blob([data.map(r=>r.map(x=>+x.toPrecision(14)).join(',')).join('\n')],{type:'text/csv'}));
  const a=document.createElement('a');a.download='rank-'+k+'.csv';a.href=u;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);
}
async function showGuide(){
  modal('Help me choose','Decision guide','<p class="lead">What do you need to do, and what do you know about the data?</p><div id="guideOptions">Loading guide…</div>');
  const box=$('#guideOptions');
  try{
    const groups=await (await fetch('guide.json')).json();
    if(!box.isConnected)return;
    const label=(title,id)=>'<label for="'+id+'">'+title+'</label><select id="'+id+'"></select>';
    box.innerHTML=label('I want to','guideGoal')+label('What I have','condition')+'<section class="block note" id="advice" aria-live="polite"></section>';
    const goal=$('#guideGoal'),condition=$('#condition');
    groups.forEach((g,i)=>goal.add(new Option(g.task,i)));
    function recommend(){
      const choice=groups[goal.value].options[condition.value],ids=choice.methods;
      $('#advice').innerHTML='<h3>Start with '+esc(byId[ids[0]].short)+'</h3><p>'+esc(choice.reason)+'</p><div class="guide-list">'+ids.map(id=>'<a class="out" href="#'+id+'">'+tile(byId[id])+esc(byId[id].name)+'</a>').join('')+'</div><a class="btn primary" href="#compare='+ids.join(',')+'">Compare these methods</a>';
    }
    function choose(){
      condition.innerHTML='';
      groups[goal.value].options.forEach((opt,i)=>condition.add(new Option(opt.condition,i)));
      recommend();
    }
    goal.onchange=choose;condition.onchange=recommend;choose();
  }catch{box.innerHTML='The guide is unavailable. Use the engineering task filter in the explorer.'}
}
function spikeMarkup(){
  return '<section class="block note"><h3>When does a signal emerge from noise?</h3>'+
    '<p>Consider p sensors and n independent Gaussian snapshots. One population covariance eigenvalue is 1 + β. The others equal 1. Move the sliders to see the limiting top sample eigenvalue.</p>'+
    '<div id="curve"></div>'+
    '<div class="slider"><label for="ratio">p / n = <b id="aspect"></b></label><input id="ratio" type="range" min="0.05" max="4" value="0.5" step="0.05"></div>'+
    '<div class="slider"><label for="spike">Spike β = <b id="strength"></b></label><input id="spike" type="range" min="0" max="4" value="2" step="0.05"></div>'+
    '<div id="limit" class="stats" aria-live="polite"></div>'+
    '<details><summary>Model and threshold</summary><p>As p and n grow with p/n approaching γ, the noise edge is (1 + √γ)². Above β = √γ the top eigenvalue converges to (1 + β)(1 + γ/β). At or below that threshold it stays at the edge. Finite samples fluctuate around these limits.</p>'+external('https://arxiv.org/abs/math/0408165','Baik and Silverstein · Spiked covariance eigenvalues')+'</details></section>';
}
function startSpike(){
  const ratio=$('#ratio'), spike=$('#spike');
  const update=()=>{
    const c=+ratio.value,b=+spike.value,t=Math.sqrt(c),edge=(1+t)**2;
    const limit=x=>x<=t?edge:(1+x)*(1+c/x);
    const x=v=>52+v*113, y=v=>172-145*(v-edge)/(limit(4)-edge);
    const line=Array.from({length:161},(_,i)=>(i?'L':'M')+x(i/40)+' '+y(limit(i/40))).join(' ');
    $('#aspect').textContent=c.toFixed(2);$('#strength').textContent=b.toFixed(2);
    [ratio,spike].forEach(r=>r.style.setProperty('--pos',(+r.value-r.min)/(+r.max-r.min)*100+'%'));
    $('#curve').innerHTML='<svg role="img" aria-label="The leading sample eigenvalue stays at the noise edge until the spike exceeds '+t.toFixed(2)+', then rises." viewBox="0 0 530 219" style="width:100%;font-size:15px;fill:#375d4e">'+
      '<path stroke="#b6cec4" fill="none" d="M52 22V172H504 M52 27H504"/>'+
      '<path stroke="#73988d" stroke-dasharray="4 4" d="M'+x(t)+' 29V172"/><text x="'+(x(t)+8)+'" y="46">Threshold</text>'+
      '<text x="45" y="32" text-anchor="end">'+limit(4).toFixed(2)+'</text><text x="45" y="177" text-anchor="end">'+edge.toFixed(2)+'</text>'+
      [0,1,2,3,4].map(v=>'<text x="'+x(v)+'" y="194" text-anchor="middle">'+v+'</text>').join('')+
      '<text x="280" y="214" text-anchor="middle">Spike strength β</text>'+
      '<path fill="none" d="'+line+'" stroke="#00815c" stroke-width="3"/><circle cx="'+x(b)+'" cy="'+y(limit(b))+'" fill="#0b412e" stroke="white" stroke-width="2" r="7"/></svg>';
    $('#limit').innerHTML='<div>Critical β<strong>'+t.toFixed(3)+'</strong></div><div>Top eigenvalue<strong>'+limit(b).toFixed(3)+'</strong></div><div>Regime<strong>'+(b>t?'Separated':'At edge')+'</strong></div>';
  };
  ratio.oninput=spike.oninput=update;update();
}
function inNotation(record,mode='standard'){
  if(!['standard','dx'].includes(mode))throw Error('Use standard or dx notation.');
  const {dx,...source}=record;
  return {...source,...(mode==='dx'?dx:{}),notation:mode};
}
function registerAgentTools(){
  const scheme={type:'string',enum:['standard','dx'],description:'Use standard symbols or the A = DX convention. Defaults to standard.'};
  const registry=document.modelContext || navigator.modelContext;
  if(typeof registry?.registerTool!=='function')return;
  const controller=new AbortController();
  window.addEventListener('pagehide',e=>{if(!e.persisted)controller.abort()});
  const allIds=methods.map(m=>m.id);
  const register=(name,description,properties,required,execute)=>{
    const def={name,description,inputSchema:{type:'object',properties,required,additionalProperties:false},annotations:{readOnlyHint:true},execute:async input=>{
      if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!Object.hasOwn(properties,k)))throw Error('Invalid input fields');
      return execute(input);
    }};
    try{Promise.resolve(registry.registerTool(def,{signal:controller.signal})).catch(e=>console.warn(e))}catch(e){console.warn(e)}
  };
  const filters=Object.fromEntries(pcKeys.map(k=>['pc_'+k,{type:'string',enum:[...new Set(records.filter(r=>r.preconditioner).map(r=>r.preconditioner[k]))]}]));
  const selection={constraint:{type:'string',enum:['imposed',...constraintTags(records)]},blas:{type:'string',enum:['1','2','3','other']},sort:{type:'string',enum:['common','az','family','imposed']}};
  register('search_methods','Search the Advanced Matrix Factorization Jungle catalog by method, engineering problem, keywords or formula. Search Jun Lu for the 29 mapped topics or Procrustes for orthogonal alignment. Use LoRA family for weight adapters with trainable symbols and parameter counts, all methods for a filtered catalog or original table for Igor Carron’s original selection. Default order starts with the 24 original Jungle techniques, imposed constraints first within each group. Use by structure for the 30-entry guide or matrix equations for Sylvester, Lyapunov, Stein and Riccati. Follow structure.connections and equation.connections to related IDs. Each factorization is a technique with algorithms and their software implementations. Each unknown appears in the formula. Known lists the supplied inputs. Unknown lists everything to compute, including intermediate factors and final results. Read history for dated milestones with a source per event. Use fast products for exact transforms, hierarchical approximations and random maps. Use random projections for PHD, SRHT, Fastfood, SORF and CountSketch. BLAS levels match any listed algorithm.',
    {...filters,...selection,scope:{type:'string',enum:Object.keys(scopes),description:'matrix for matrix products, tensor for tensor and Kronecker products, related for other methods. Defaults to all.'},goal:{type:'string',enum:goals},notation:scheme,query:{type:'string',minLength:1,maxLength:160},family:{type:'string',enum:Object.keys(families)}},['query'],({query,family,notation,goal,scope,constraint,blas,sort,...options})=>{
      if(typeof query!=='string'||!query.trim()||query.length>160||(family!==undefined&&(typeof family!=='string'||!Object.hasOwn(families,family))))throw Error('Provide a query and a valid optional family.');
      if(goal!==undefined&&!goals.includes(goal))throw Error('Invalid objective.');
      if(scope!==undefined&&!Object.hasOwn(scopes,scope))throw Error('Invalid mathematical scope.');
      for(const [key,value] of Object.entries({constraint,blas,sort}))
        if(value!==undefined&&!selection[key].enum.includes(value))throw Error('Invalid '+key+' filter.');
      const pc={};
      for(const [key,value] of Object.entries(options)){
        if(!filters[key]?.enum.includes(value))throw Error('Invalid preconditioner filter.');
        pc[key.slice(3)]=value;
      }
      const matches=findMethods({value:query,pc,goal,scope,constraint,blas,sort,group:family,pool:records.map(m=>inNotation(m,notation))});
      return {total:matches.length,results:matches.map(({id,short,name,family,scope,form_kind,factor_target,original_order,imposed_constraints,algorithms,common_order,formula,loss,known,unknown,roles,indices,constraints,constraint_lines,calculation,symbols,notation,use,goals,preconditioner,multipole,fast_product,adapter,lu_figures,structure,equation,history,reference,citation})=>({id,short,name,family,scope,form_kind,factor_target,original_order,imposed_constraints,algorithms,common_order,formula,loss,known,unknown,roles,indices,constraints,constraint_lines,calculation,symbols,notation,use,goals,preconditioner,multipole,fast_product,adapter,lu_figures,structure,equation,history,reference,citation}))};
    });
  register('get_methods','Read up to three Advanced Matrix Factorization Jungle methods for comparison. Includes inputs, all unknowns to compute, constraints, algorithms with nested implementations, sources and phase-transition evidence.',
    {notation:scheme,ids:{type:'array',items:{type:'string',enum:allIds},minItems:1,maxItems:3,uniqueItems:true}},['ids'],({ids,notation})=>{
      if(!Array.isArray(ids)||ids.length<1||ids.length>3||new Set(ids).size!==ids.length||ids.some(i=>typeof i!=='string'||!allIds.includes(i)))throw Error('Use one to three distinct known method IDs.');
      return {methods:ids.map(i=>inNotation(records.find(m=>m.id===i),notation))};
    });
}
