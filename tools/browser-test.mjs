import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
  const slugs=['dispatch-queue','connection-margin','platform-switch'];
  const tags=slugs.map(s=>'monsoon-'+s);
  const captured=[];
  for(const cfg of [{width:1024,height:840,reducedMotion:'no-preference'},{width:390,height:830,reducedMotion:'reduce',hasTouch:true}]){
    const page=await browser.newPage({viewport:{width:cfg.width,height:cfg.height},reducedMotion:cfg.reducedMotion,hasTouch:Boolean(cfg.hasTouch)});
    const faults=[];page.on('pageerror',e=>faults.push(e.message));page.on('response',r=>{if(r.status()>=400)faults.push(r.status()+' '+r.url());});
    assert.equal((await page.goto(origin+'/')).status(),200);
    for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    for(const slug of slugs){
      assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
      const tag='monsoon-'+slug,widget=page.locator(tag);
      await widget.locator('svg').waitFor();
      assert.deepEqual(await page.evaluate(t=>t.filter(n=>customElements.get(n)),tags),[tag]);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.evaluate(()=>{window.events=[];document.addEventListener('monsoon-change',e=>events.push({target:e.target.localName,bubbles:e.bubbles,composed:e.composed,detail:e.detail}));});
      const last=()=>page.evaluate(()=>events.at(-1));
      if(slug==='dispatch-queue'){
        const snapshot=()=>widget.evaluate(el=>el.value);
        const check=async(ids)=>{const q=await snapshot();assert.deepEqual(q.map(v=>v.id),ids);assert.deepEqual(q.map(v=>v.status),ids.map((_,i)=>i===0?'Ready':'Waiting'));};
        const box=widget.locator('.case');
        await check(['R14','G20','N06']);
        if(process.env.MONSOON_QA&&!cfg.hasTouch)captured.push(await box.screenshot());
        await widget.getByRole('combobox',{name:'Service',exact:true}).selectOption('A31');
        await widget.getByRole('combobox',{name:'Insert position',exact:true}).selectOption('front');
        const insert=widget.getByRole('button',{name:'Insert service'});
        if(cfg.hasTouch)await insert.tap();else{await insert.focus();await insert.press('Enter');}
        await check(['A31','R14','G20','N06']);
        const first=await last();
        assert(first.bubbles&&first.composed&&first.target===tag);
        assert.equal(first.detail.action,'insert');assert.equal(first.detail.service,'A31');
        assert.equal(await insert.getAttribute('aria-disabled'),'true');
        if(cfg.reducedMotion==='reduce'){
          assert.equal(await widget.locator('.half').count(),0);
          // Tap the native dispatch button before the separate raw CDP drag session.
          await widget.getByRole('button',{name:'Dispatch first service'}).tap();
          await page.waitForFunction(()=>events.at(-1)?.detail.action==='dispatch',undefined,{timeout:2200});
          assert.equal((await last()).detail.departed,'A31');
          await widget.evaluate(el=>el.value=['A31','R14','G20','N06']);
          const touch=await page.context().newCDPSession(page);
          const src=await widget.locator('[data-id=N06] .grip').boundingBox(),dst=await widget.locator('[data-id=R14]').boundingBox();
          const a={x:src.x+src.width/2,y:src.y+src.height/2},b={x:a.x,y:dst.y+dst.height/2};
          await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[a]});
          for(let i=1;i<=10;i++)await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a.x,y:a.y+(b.y-a.y)*i/10}]});
          assert.equal(await widget.locator('[data-id=R14]').getAttribute('data-target'),'');
          await check(['A31','R14','G20','N06']);
          await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await touch.detach();
          await check(['A31','N06','R14','G20']);
          assert.equal((await last()).detail.action,'move');
        }else{
          const frame=widget.locator('.frame').first();
          const phase=async(t)=>frame.evaluate((node,ms)=>{
            const fx=node.getAnimations({subtree:true});
            for(const a of fx){a.pause();a.currentTime=ms;}
            const old=node.querySelector('.before'),hold=node.querySelector('.hold'),future=node.querySelector('.after'),glow=node.querySelector('.pulse');
            return {old:old.textContent,now:future.textContent,transform:getComputedStyle(old).transform,hold:Number(getComputedStyle(hold).opacity),flash:Number(getComputedStyle(glow).opacity),effects:fx.length};
          },t);
          const a=await phase(147),b=await phase(346);
          assert.equal(a.effects,4);assert(a.old.includes('R14')&&a.now.includes('A31'));
          assert.equal(a.hold,1);assert.equal(b.hold,0);assert.notEqual(a.transform,b.transform);assert(b.flash>.65);
          if(process.env.MONSOON_QA)captured.push(await box.screenshot());
          await widget.evaluate(el=>{for(const a of el.shadowRoot.querySelector('.case').getAnimations({subtree:true}))a.play();});
          await page.waitForFunction(()=>document.querySelector('monsoon-dispatch-queue').shadowRoot.querySelectorAll('.half').length===0,undefined,{timeout:2100});
          if(process.env.MONSOON_QA)captured.push(await box.screenshot());
          const down=widget.getByRole('button',{name:'Move A31 down'});await down.focus();await down.press('Enter');
          await check(['R14','A31','G20','N06']);
          assert(await widget.getByRole('button',{name:'Move A31 down'}).evaluate(b=>b===b.getRootNode().activeElement));
          const src=await widget.locator('[data-id=G20] .grip').boundingBox(),dst=await widget.locator('[data-id=R14]').boundingBox();
          const x=src.x+src.width/2,y=src.y+src.height/2;
          await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,dst.y+dst.height/2,{steps:8});
          assert.equal(await widget.locator('[data-id=R14]').getAttribute('data-target'),'');
          await page.mouse.up();await check(['G20','R14','A31','N06']);
          const before=await page.evaluate(()=>events.length);
          const grip=widget.locator('[data-id=N06] .grip');
          await grip.evaluate(n=>n.addEventListener('pointerdown',e=>window.gid=e.pointerId,{once:true}));
          const lower=await grip.boundingBox(),upper=await widget.locator('[data-id=G20]').boundingBox();
          await page.mouse.move(lower.x+lower.width/2,lower.y+lower.height/2);await page.mouse.down();await page.mouse.move(lower.x+lower.width/2,upper.y+upper.height/2,{steps:7});
          const pointerId=await page.evaluate(()=>gid);await grip.dispatchEvent('pointercancel',{pointerId});await page.mouse.up();
          await check(['G20','R14','A31','N06']);assert.equal(await page.evaluate(()=>events.length),before);
        }
        const expected=(await snapshot())[0].id,dispatch=widget.getByRole('button',{name:'Dispatch first service'});
        await dispatch.focus();await dispatch.press('Enter');
        await page.waitForFunction(()=>events.at(-1)?.detail.action==='dispatch',undefined,{timeout:2200});
        const out=await last();assert.equal(out.detail.action,'dispatch');assert.equal(out.detail.departed,expected);
        assert.notEqual((await snapshot())[0].id,expected);
        const count=await page.evaluate(()=>events.length);
        await widget.evaluate(el=>el.value=['R14','R14','BAD','S22']);
        await check(['R14','S22']);assert.equal(await page.evaluate(()=>events.length),count);
      }
      if(slug==='connection-margin'){
        const gap=widget.getByRole('slider',{name:'Minutes before departure'});
        await gap.focus();await gap.press('Home');
        assert.deepEqual((await last()).detail,{interval:2,walk:8,margin:-8});
        assert((await widget.locator('output').textContent()).includes('8 min short'));
      }
      if(slug==='platform-switch'){
        const picker=widget.getByRole('combobox',{name:'Stage a platform'}),confirm=widget.getByRole('button',{name:'Confirm switch'}),cancel=widget.getByRole('button',{name:'Cancel preview'});
        await picker.selectOption('C');
        assert.equal(await widget.evaluate(el=>el.value),'A');assert.equal(await page.evaluate(()=>events.length),0);
        await cancel.focus();await cancel.press('Enter');assert.equal(await picker.inputValue(),'A');
        await picker.selectOption('B');
        if(cfg.hasTouch)await confirm.tap();else{await confirm.focus();await confirm.press('Enter');}
        await page.waitForFunction(()=>events.at(-1)?.detail.platform==='B',undefined,{timeout:2200});
        assert.deepEqual((await last()).detail,{platform:'B',previous:'A'});
      }
    }
    assert.deepEqual(faults,[]);
    console.log('Monsoon Terminal '+cfg.width+' px ('+cfg.reducedMotion+'): gallery + 3 isolated routes, native actions, pointer reorder/cancel, split-flap phases and reduced-motion output');
    await page.close();
  }
  if(process.env.MONSOON_QA){
    const page=await browser.newPage({viewport:{width:1480,height:464}});
    const caps=['Original dispatch order','Split-flaps at contact','A31 ready after insertion'];
    await page.setContent('<style>*{box-sizing:border-box}body{margin:0;padding:30px;background:#27333a;color:#f5efd9;font:18px/1.45 system-ui}h1,p{margin:.2em 0 .8em}main{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}figure{margin:0;padding:9px;border:1px solid #a9a89a;border-radius:12px;background:#3a454d}img{width:100%;display:block;border-radius:7px}figcaption{margin:7px 3px;color:#e1e5cc}</style><h1>Monsoon Terminal · split-flap dispatch</h1><p>Real Chromium samples from inserting a service at the front of the queue.</p><main>'+captured.map((b,i)=>'<figure><img src="data:image/png;base64,'+b.toString('base64')+'"><figcaption>'+caps[i]+'</figcaption></figure>').join('')+'</main>');
    await page.screenshot({path:process.env.MONSOON_QA,fullPage:true});
  }
}finally{await browser?.close();server.close();}
