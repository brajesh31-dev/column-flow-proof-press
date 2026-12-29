export const defaults={count:2,gap:16,keep:false};
export const presets={
  broad:{...defaults},
  narrow:{count:3,gap:8,keep:false},
  held:{count:3,gap:16,keep:true},
  generous:{count:4,gap:24,keep:false}
};
export function geometry(width,count,gap){
  if(!Number.isFinite(width)||![2,3,4].includes(count)||![8,16,24].includes(gap)||
    width<=gap*(count-1))throw new RangeError("Invalid bounded columns");
  const columnWidth=(width-gap*(count-1))/count;
  return {columnWidth,pitch:columnWidth+gap};
}
export function classify(width,count,gap,fragments){
  const {columnWidth,pitch}=geometry(width,count,gap);
  const occupancy=Array(count).fill(0),outside=[];
  for(const f of fragments){
    if(f.width<=0||f.height<=0)continue;
    const index=Math.round(f.left/pitch);
    if(index<0||index>=count){outside.push(f.key);continue}
    occupancy[index]++;
  }
  return {columnWidth,occupancy,outside,
    total:occupancy.reduce((a,b)=>a+b,0)+outside.length,
    occupied:occupancy.filter(n=>n>0).length};
}
