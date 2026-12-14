'use strict';
function datedMethods(pool){
  return pool.flatMap(m=>m.history.map(h=>({...h,id:m.id,technique:m.short,family:m.family,branch:m.fast_product?.branch||m.adapter?.branch||''})))
    .sort((a,b)=>a.year-b.year||a.technique.localeCompare(b.technique));
}
function methodDate(m){
  const years=m.history.map(h=>h.year).join(' · ');
  return '<a class="methodDate" href="#timeline/'+m.id+'" title="Open the timeline for '+esc(m.short)+'">'+years+' ↗</a>';
}
function startHistory(){
  const milestones=datedMethods(methods);
  const counts=Array.from({length:23},(_,i)=>milestones.filter(r=>Math.floor(r.year/10)===180+i).length);
  $('#eraChart').innerHTML=counts.map(n=>'<i style="height:'+Math.max(1,Math.round(n*44/Math.max(...counts)))+'px"></i>').join('');
  $('#eraSpan').textContent=milestones[0].year+' – '+milestones.at(-1).year+' ↗';
}
function timelineColumns(rows,decade){
  const span=decade===null?10:1;
  const start=decade??1800;
  const groups=Array.from({length:decade===null?23:10},(_,i)=>{
    const date=start+span*i;
    const entries=rows.filter(r=>r.year>=date&&r.year<date+span);
    return {date,entries};
  });
  return groups;
}
function timelinePanel(topic=''){
  const single=Object.hasOwn(byId,topic)?topic:'';
  const filterList=[['','All techniques'],['original','Original Jungle'],['structures','Explore by structure'],['matrix-equations','Matrix equations'],['lora-family','LoRA family'],['fast-products','Fast products'],['random-projections','Random projections'],['multipole','Multipole family'],['functions','Matrices of functions'],['preconditioners','Preconditioners'],...Object.keys(families).map(name=>[name,name])];
  if(single)filterList.splice(1,0,[single,byId[single].short]);
  const options=list=>list.map(([value,name])=>'<option value="'+esc(value)+'">'+esc(name)+'</option>').join('');
  modal('When did these techniques appear?','Matrix factorization · Timeline',
    '<p class="historyIntro">Each mark is a documented milestone. A technique can appear more than once. Early work may precede the modern name. A variant or a reference dates only the specific work cited.</p>'+
    '<div class="historyOptions"><label>Techniques<select id="historySet">'+options(filterList)+'</select></label>'+
    '<label>Milestone<select id="historyKind">'+options([['','All milestones'],...['Early work','Formulation','Publication','Variant','Reference'].map(k=>[k,k])])+'</select></label>'+
    '<label>Search the timeline<input id="historySearch" type="search" placeholder="FFT, 1987, Greengard…" autocomplete="off"></label>'+
    '<button class="btn" id="historyReset">Reset</button></div>'+
    '<div id="historyChart"></div><div class="historyHeadline"><h3 id="historyN" aria-live="polite"></h3><button class="text-btn" id="historyCSV">Download CSV ↓</button></div>'+
    '<div id="historyList"></div>','wide timeline');
  const group=$('#historySet'),type=$('#historyKind'),query=$('#historySearch'),chart=$('#historyChart');
  group.value=filterList.some(([key])=>key===topic)?topic:'';
  let decade=group.value==='lora-family'?2020:null,year=null,listed=[];
  function renderHistory(){
    const filter=group.value;
    const all=datedMethods(methods.filter(m=>!filter||m.id===filter||m.family===filter||
      (filter==='original'&&m.original_order)||(filter==='structures'&&m.structure)||(filter==='matrix-equations'&&m.equation)||(filter==='lora-family'&&m.adapter)||(filter==='fast-products'&&m.fast_product)||(filter==='random-projections'&&isProjection(m))||
      (filter==='preconditioners'&&m.preconditioner)||(filter==='multipole'&&m.multipole)||(filter==='functions'&&m.function_order)));
    const words=plain(query.value).split(' ').filter(Boolean);
    const rows=all.filter(h=>(!type.value||h.kind===type.value)&&words.every(part=>plain([h.year,h.technique,h.credit,h.event,h.id,h.branch,byId[h.id].name].join(' ')).includes(part)));
    listed=rows.filter(r=>(decade===null||r.year>=decade&&r.year<decade+10)&&(year===null||r.year===year));
    const groups=timelineColumns(rows,decade);
    const max=Math.max(1,...groups.map(g=>g.entries.length));
    const height=Math.min(18,Math.floor(230/max)),label=decade===null?'decade':'year';
    const used=Object.keys(families).filter(f=>rows.some(h=>h.family===f));
    const marks=groups.map(({date,entries})=>{
      const n=entries.length;
      const title=date+(decade===null?'s':'')+' · '+n+' milestone'+(n===1?'':'s');
      const dots=entries.map(r=>'<i style="background:'+families[r.family]+'" title="'+esc(r.year+' · '+r.technique+' · '+r.credit)+'"></i>').join('');
      return '<button class="eraColumn" data-era="'+date+'" '+(!n?'disabled':'')+' aria-label="'+title+'" aria-pressed="'+(date===year)+'" title="'+title+'"><span>'+(n||'')+'</span>'+dots+'<em>'+date+'</em></button>';
    }).join('');
    chart.innerHTML=rows.length?'<div class="chartHead"><b>'+(decade===null?'Milestones by decade':decade+'–'+(decade+9)+' · Milestones by year')+'</b>'+
      (decade===null?'<span>Choose a decade to see individual years.</span>':'<button class="text-btn" data-overview>← All decades</button>')+'</div>'+
      '<div class="eraColumns" style="--step:'+height+'px;--graph:'+Math.max(84,max*height+30)+'px">'+marks+'</div>'+
      '<div class="eraLegend">'+used.map(f=>'<span style="--accent:'+families[f]+'"><i class="dot"></i>'+f+'</span>').join('')+'</div>':'';
    $('#historyN').textContent=new Set(listed.map(r=>r.id)).size+' technique'+(new Set(listed.map(r=>r.id)).size===1?'':'s')+' · '+listed.length+' milestone'+(listed.length===1?'':'s')+(year!==null?' in '+year:'');
    $('#historyCSV').disabled=!listed.length;
    $('#historyList').innerHTML=listed.length?listed.map(r=>'<article class="eventLine" style="--accent:'+families[r.family]+'">'+
      '<time>'+r.year+'</time><div><a class="out" href="#'+r.id+'">'+esc(r.technique)+'</a><small>'+esc(r.kind)+'</small></div><div><b>'+esc(r.credit)+'</b><p>'+esc(r.event)+'</p></div>'+
      '<a class="out eventRef" href="'+esc(r.source)+'" target="_blank" rel="noopener noreferrer" aria-label="Source for '+esc(r.technique)+' in '+r.year+'">Source ↗</a></article>').join(''):
      '<p>No matching milestones. Try another name, date or family.</p>';
  }
  const restart=()=>{decade=year=null;renderHistory()};
  type.onchange=query.oninput=restart;
  group.onchange=()=>{decade=group.value==='lora-family'?2020:null;year=null;renderHistory()};
  $('#historyReset').onclick=()=>{type.value=query.value=group.value='';restart()};
  chart.onclick=e=>{
    if(e.target.closest('[data-overview]')){restart();return}
    const b=e.target.closest('button[data-era]');
    if(!b||b.disabled)return;
    const d=+b.dataset.era;
    if(decade===null)decade=d;else year=year===d?null:d;
    renderHistory();
    chart.querySelector(year===null?'[data-overview]':'[data-era="'+year+'"]')?.focus({preventScroll:true});
  };
  $('#historyCSV').onclick=()=>{
    const fields=['year','technique','id','family','branch','kind','credit','event','source'];
    const csv=[fields,...listed.map(row=>fields.map(k=>row[k]))].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
    const blob=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
    const anchor=document.createElement('a');anchor.href=blob;anchor.download='matrix-factorization-timeline.csv';anchor.click();
    setTimeout(()=>URL.revokeObjectURL(blob),3000);
  };
  renderHistory();
}
