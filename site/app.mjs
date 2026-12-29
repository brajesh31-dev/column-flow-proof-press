import {defaults,presets,classify} from "./model.mjs";
const $=id=>document.getElementById(id),flow=$("flow");
let applied={...defaults},history=[];
function read(){
  return {count:Number($("columns").value),gap:Number($("gap").value),keep:$("keep").checked};
}
function draft(){
  const s=read();
  $("draft-status").textContent=JSON.stringify(s)===JSON.stringify(applied)?
    "Applied settings":"Draft not applied";
}
function set(s){
  $("columns").value=s.count;$("gap").value=s.gap;$("keep").checked=s.keep;draft();
}
function measure(){
  const bounds=flow.getBoundingClientRect(),fragments=[];
  for(const block of flow.querySelectorAll(".proof-block")){
    for(const r of block.getClientRects()){
      fragments.push({key:block.dataset.key,left:r.left-bounds.left,
        width:r.width,height:r.height});
    }
  }
  const result=classify(bounds.width,applied.count,applied.gap,fragments);
  $("column-width").textContent=result.columnWidth.toFixed(1)+" px";
  $("count").textContent=result.total;
  $("occupied").textContent=result.occupied+" / "+applied.count;
  $("outside").textContent=result.outside.length;
  const ul=$("occupancy");
  ul.replaceChildren();
  result.occupancy.forEach((n,i)=>{
    const li=document.createElement("li");
    li.textContent="Column "+(i+1)+": "+n+" fragments";
    ul.append(li);
  });
}
function render(){
  flow.style.columnCount=applied.count;flow.style.columnGap=applied.gap+"px";
  flow.classList.toggle("keep",applied.keep);
  $("applied").textContent=applied.count+" / "+applied.gap+"px / "+
    (applied.keep?"keep":"allow");
  $("undo").disabled=history.length===0;
  set(applied);measure();
}
for(const k of ["columns","gap","keep"])$(k).addEventListener("input",draft);
$("apply").addEventListener("click",()=>{
  const s=read();
  if(JSON.stringify(s)!==JSON.stringify(applied)){history.push({...applied});applied=s}
  render();
});
$("undo").addEventListener("click",()=>{if(history.length)applied=history.pop();render()});
$("reset").addEventListener("click",()=>{history=[];applied={...defaults};render()});
const chosen=new URL(location.href).searchParams.get("study");
if(Object.hasOwn(presets,chosen))applied={...presets[chosen]};
render();
const observer=new ResizeObserver(measure);observer.observe(flow);
