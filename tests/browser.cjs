const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site");
const prefix="/column-flow-proof-press/";
const files=fs.readdirSync(root,{recursive:true});
const known=new Set(files.filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok) file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function fit(page,width,motion) {
  const f=await page.evaluate(()=>{
    const offenders=[...document.querySelectorAll("body *")].filter(e=>{
      const r=e.getBoundingClientRect();
      return r.width>0&&r.height>0&&r.right>innerWidth+.5;
    }).slice(0,10).map(e=>({tag:e.tagName,id:e.id,
      right:Math.round(e.getBoundingClientRect().right)}));
    return {ok:document.documentElement.scrollWidth<=innerWidth,
      viewport:innerWidth,scroll:document.documentElement.scrollWidth,offenders};
  });
  assert.equal(f.ok,true,"Viewport "+width+" "+motion+" "+JSON.stringify(f));
}
async function journey(browser,url,width,motion) {
  const ctx=await browser.newContext({
    viewport:{width,height:850},hasTouch:width<=390,reducedMotion:motion
  });
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]) {
    assert.equal((await page.goto(url+route)).status(),200);
    assert.equal(await page.locator("main h1").count(),1);
    await fit(page,width,motion);
    for(const img of await page.locator("main img").all()){
      await img.waitFor({state:"visible"});
      assert.ok(await img.evaluate(x=>x.complete&&x.naturalWidth>0));
    }
  }
  assert.equal((await page.goto(url+"bench.html")).status(),200);
  const l=id=>page.locator("#"+id);
  const text=async(id,x)=>assert.equal(await l(id).textContent(),String(x));
  async function geometry(count,gap,keep){
    const flow=l("flow");
    const g=await flow.evaluate(e=>{
      const b=e.getBoundingClientRect(),css=getComputedStyle(e);
      const blocks=[...e.querySelectorAll(".proof-block")];
      return {width:b.width,height:b.height,count:css.columnCount,gap:css.columnGap,
        fill:css.columnFill,blocks:blocks.map(q=>({key:q.dataset.key,
          breakInside:getComputedStyle(q).breakInside,
          rects:[...q.getClientRects()].filter(r=>r.width>0&&r.height>0).map(r=>({
            left:r.left-b.left,top:r.top-b.top,width:r.width,height:r.height
          }))}))};
    });
    assert.equal(g.count,String(count));assert.equal(g.gap,gap+"px");
    assert.equal(g.fill,"balance");assert.equal(g.blocks.length,8);
    const pitch=(g.width+gap)/count,w=pitch-gap;
    const occupancy=Array(count).fill(0);
    let total=0;
    for(const block of g.blocks){
      assert.equal(block.breakInside,keep?"avoid":"auto");
      assert.ok(block.rects.length>0);
      for(const r of block.rects){
        const starts=Array.from({length:count},(_,i)=>({i,d:Math.abs(i*pitch-r.left)}));
        const q=starts.sort((a,b)=>a.d-b.d||a.i-b.i)[0];
        assert.ok(q.d<1.6,"Unaligned fragment "+JSON.stringify({r,gap,count,q}));
        assert.ok(Math.abs(r.width-w)<1.6&&r.height>0);
        assert.ok(r.top>=-1.6&&r.top+r.height<=g.height+1.6);
        occupancy[q.i]++;total++;
      }
    }
    assert.ok(occupancy.filter(x=>x>0).length>=2);
    await text("column-width",((g.width-gap*(count-1))/count).toFixed(1)+" px");
    await text("count",total);await text("outside",0);
    await text("occupied",occupancy.filter(n=>n>0).length+" / "+count);
    assert.deepEqual(await l("occupancy").locator("li").allTextContents(),
      occupancy.map((n,i)=>"Column "+(i+1)+": "+n+" fragments"));
    await text("applied",count+" / "+gap+"px / "+(keep?"keep":"allow"));
    return g;
  }
  await geometry(2,16,false);
  await l("columns").focus();await page.keyboard.press("End");
  await l("gap").selectOption("24");
  await text("draft-status","Draft not applied");await geometry(2,16,false);
  if(width<=390)await l("apply").tap();else await l("apply").click();
  const before=await geometry(4,24,false);
  const newWidth=width<768?width+45:width-80;
  await page.setViewportSize({width:newWidth,height:850});
  await page.waitForFunction(({width,count,gap})=>{
    const b=document.getElementById("flow").getBoundingClientRect();
    const expected=((b.width-gap*(count-1))/count).toFixed(1)+" px";
    return b.width!==width&&document.getElementById("column-width").textContent===expected;
  },{width:before.width,count:4,gap:24});
  const resized=await geometry(4,24,false);
  assert.ok(Math.abs(resized.width-before.width)>5);
  await fit(page,newWidth,motion);
  await page.setViewportSize({width,height:850});
  await page.waitForFunction(({width})=>{
    const b=document.getElementById("flow").getBoundingClientRect();
    const expected=((b.width-24*3)/4).toFixed(1)+" px";
    return Math.abs(b.width-width)<.1&&document.getElementById("column-width").textContent===expected;
  },{width:before.width});
  await geometry(4,24,false);
  await l("keep").focus();await page.keyboard.press("Space");
  await l("apply").click();await geometry(4,24,true);
  await l("undo").click();await geometry(4,24,false);
  await l("reset").click();await geometry(2,16,false);
  assert.equal(await l("undo").isDisabled(),true);
  await fit(page,width,motion);
  assert.equal((await page.goto(url+"work.html")).status(),200);
  await page.locator('a[href="bench.html?study=held"]').click();
  await geometry(3,16,true);
  await fit(page,width,motion);
  assert.equal((await page.goto(url+"missing")).status(),404);
  assert.equal(await page.locator("main h1").count(),1);
  await fit(page,width,motion);assert.deepEqual(errors,[]);
  await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])
      for(const motion of ["reduce","no-preference"])await journey(browser,url,width,motion);
    console.log("Eight hosted native multicolumn journeys passed.");
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
