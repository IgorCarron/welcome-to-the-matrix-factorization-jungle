// A compact one-sided Jacobi SVD for the small real matrices in the lab.
function decompose(input){
  const m=input.length,n=input[0].length,wide=m<n;
  const scale=Math.max(...input.flat().map(Math.abs)) || 1;
  const count=Math.min(m,n), length=Math.max(m,n);
  const vectors=Array.from({length:count},(_,j)=>({
    a:Float64Array.from({length},(_,i)=>(wide?input[j][i]:input[i][j])/scale),
    v:Float64Array.from({length:count},(_,i)=>+(i===j))
  }));
  function dot(a,b){let sum=0;for(let i=0;i<a.length;i++)sum+=a[i]*b[i];return sum}
  function rotate(x,y,c,s){
    for(let i=0;i<x.length;i++){
      const a=x[i], b=y[i]; x[i]=c*a-s*b;y[i]=s*a+c*b;
    }
  }
  for(let sweep=0;sweep<70;sweep++){
    let done=true;
    for(let j=1;j<count;j++)for(let i=0;i<j;i++){
      const x=vectors[i],y=vectors[j],aa=dot(x.a,x.a),bb=dot(y.a,y.a),ab=dot(x.a,y.a);
      if(Math.abs(ab)<=1e-14*Math.sqrt(aa)*Math.sqrt(bb))continue;
      done=false;
      const t=(bb-aa)/(2*ab),u=(t>=0?1:-1)/(Math.abs(t)+Math.hypot(1,t));
      const c=1/Math.hypot(1,u),s=c*u;
      rotate(x.a,y.a,c,s); rotate(x.v,y.v,c,s);
    }
    if(done)break;
  }
  for (const x of vectors) x.weight=dot(x.a,x.a);
  vectors.sort((x,y)=>y.weight-x.weight);
  const sum=vectors.reduce((a,x)=>a+x.weight,0);
  function truncate(k){
    const keep=vectors.slice(0,k), lost=vectors.slice(k).reduce((a,x)=>a+x.weight,0);
    const data=input.map((row,i)=>row.map((_,j)=>keep.reduce((a,x)=>a+(wide?x.v[i]*x.a[j]:x.v[j]*x.a[i]),0)*scale));
    return {data,energy:sum?100*(1-lost/sum):100,error:sum?Math.sqrt(lost/sum):0,size:k*(m+n+1)};
  }
  return {truncate,m,n,count,scale,singular:vectors.map(x=>Math.sqrt(x.weight)*scale)};
}
function exampleMatrix(){
  const peak=(x,y,c,d,s,t)=>Math.exp(-(((x-c)/s)**2)-((y-d)/t)**2);
  return Array.from({length:32},(_,i)=>Array.from({length:32},(_,j)=>{
    const x=(i-j)/31,y=(i+j-31)/31;
    const crest=y+.09+.27*Math.sin(x*5+.32);
    const wave= (0.25+.84*Math.exp(-(((x-.18)/.35)**2))+.42*Math.exp(-(((x+.51)/.22)**2))) * Math.exp(-((crest/.28)**2));
    return .025 + wave + .35*peak(x,y,-.55,-.25,.25,.23) + .36*peak(x,y,.4,.32,.34,.23) + .055*(1+Math.sin(17*x+12*y*y)*Math.cos(14*y-4*x*x));
  }));
}
function paint(canvas,model,k){
  const out=model.truncate(k);
  const g=canvas.getContext('2d');
  const W=660,H=390;
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  g.clearRect(0,0,W,H);
  const colors=[[1,62,55],[1,99,81],[0,143,101],[9,180,112],[70,215,119],[166,239,94],[221,253,123]];
  const neg=[[9,62,100],[21,99,175],[91,150,225],[155,172,255]];
  function color(z,lit){
    const stops=z<0?neg:colors;
    const v=Math.min(.99999,Math.pow(Math.abs(z),.82))*(stops.length-1);
    const a=Math.floor(v),t=v-a;
    return 'rgb('+stops[a].map((x,i)=>Math.round((x*(1-t)+stops[a+1][i]*t)*lit)).join(',')+')';
  }
  function poly(points,fill,line,width=.5){
    g.beginPath(); for(const [x,y] of points)g.lineTo(x,y);g.closePath();
    if(fill){g.fillStyle=fill;g.fill()}
    if(line){g.lineWidth=width;g.strokeStyle=line;g.stroke()}
  }
  function cross(x,y){
    g.beginPath(); g.moveTo(x-4,y);g.lineTo(x+4,y);g.moveTo(x,y-4);g.lineTo(x,y+4);g.strokeStyle='#599880aa';g.lineWidth=1;g.stroke();
  }
  for(let [x,y] of [[50,90],[566,53],[621,272],[102,324]])cross(x,y);
  const {m,n,scale}=model,dx=576/(m+n),dy=dx*.395;
  const coord=(i,j,z=0)=>[330+dx*(i-j-(m-n)/2),223+dy*(i+j-(m+n)/2)-z];
  const base=(i,j)=>coord(i,j,-2);
  g.save();g.filter='blur(12px)';g.translate(0,10);
  poly([base(0,0),base(0,n),base(m,n),base(m,0)],'#12473239');
  g.restore();
  const pad=Math.min(1.6,14/dx);
  g.setLineDash([3,5]);
  poly([base(-pad,-pad),base(-pad,n+pad),base(m+pad,n+pad),base(m+pad,-pad)],null,'#76a994aa',.9);
  g.setLineDash([]);
  let height=157;
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){
    const mag=Math.abs(out.data[i][j]/scale);
    if(mag>0)height=Math.min(height,(coord(i,j)[1]-12)/mag);
  }
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){
    const [x,y]=coord(i+.5,j+.5),v=out.data[i][j]/scale;
    const w=dx*.943, h=dy*.943,top=y-6-Math.abs(v)*height;
    const l=[x-w,top],r=[x+w,top],f=[x,top+h],b=[x,top-h];
    const edge='rgba(2,59,48,.22)';
    poly([l,f,[x,y+h],[x-w,y]],color(v,.83),edge);
    poly([r,f,[x,y+h],[x+w,y]],color(v,.61),edge);
    poly([l,b,r,f],color(v,1.04),'rgba(234,255,235,.60)',.65);
  }
  return out;
}
const demo=decompose(exampleMatrix());
const rankInput=document.getElementById('rank'), playButton=document.getElementById('play');
let timer;
function drawRank(){
  let k=Number(rankInput.value);
  const out=paint(document.getElementById('wave'),demo,k);
  document.getElementById('rankvalue').textContent=k;
  document.getElementById('energy').textContent=(out.energy>99.95&&k<demo.count?'>99.9':out.energy.toFixed(1))+'%';
  rankInput.style.setProperty('--pos',(k-1)/31*100+'%');
}
function stopRank(){
  clearInterval(timer);timer=null;
  playButton.innerHTML=icon('play');playButton.setAttribute('aria-label','Animate rank');playButton.title='Animate rank';
}
playButton.onclick=()=>{
  if(timer)return stopRank();
  playButton.title='Pause animation';playButton.setAttribute('aria-label','Pause animation');playButton.innerHTML=icon('pause');
  rankInput.value=1;drawRank();
  timer=setInterval(()=>{rankInput.value=+rankInput.value+1;drawRank();if(+rankInput.value===demo.count)stopRank()},480);
};
rankInput.oninput=()=>{stopRank();drawRank()};
drawRank();
