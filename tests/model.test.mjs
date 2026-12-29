import assert from "node:assert/strict";
import test from "node:test";
import {geometry,classify} from "../site/model.mjs";
test("Bounded widths, counts, gaps and independently placed mock fragments",()=>{
  let cases=0;
  for(let width=280;width<=1280;width+=5)for(const count of [2,3,4])
    for(const gap of [8,16,24]){
      const w=(width+gap)/count-gap,pitch=(width+gap)/count;
      const f=[],expected=[];
      for(let i=0;i<count;i++){
        const n=1+i%3;expected.push(n);
        for(let j=0;j<n;j++)f.push({key:"f"+i+j,left:i*pitch+.2,width:w,height:10+j});
      }
      f.push({key:"zero",left:0,width:0,height:0});
      f.push({key:"outside",left:count*pitch,width:w,height:5});
      const r=classify(width,count,gap,f);
      assert.ok(Math.abs(geometry(width,count,gap).columnWidth-w)<1e-9);
      assert.deepEqual(r.occupancy,expected);
      assert.deepEqual(r.outside,["outside"]);
      assert.equal(r.occupied,count);
      assert.equal(r.total,expected.reduce((a,b)=>a+b,0)+1);cases++;
    }
  assert.equal(cases,1809);
});
test("Sparse geometry and invalid bounds",()=>{
  const r=classify(400,2,16,[{key:"a",left:208,width:192,height:40}]);
  assert.deepEqual(r.occupancy,[0,1]);assert.equal(r.occupied,1);
  assert.throws(()=>geometry(10,4,24),RangeError);
});
