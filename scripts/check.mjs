import {readFileSync,statSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
const read=f=>readFileSync('docs/'+f,'utf8');
const {BANK,originals,lexicon,lessons,prompts,assess}=runInNewContext(['bank.js','audio.js','mentor.js'].map(read).join('\n')+'\n;({BANK,originals,lexicon,lessons,prompts,assess});');
const all=[...BANK,...originals];
assert.equal(new Set(all.map(q=>q.id)).size,all.length);
for(const q of all){
  assert.ok(q.tag&&q.why?.length>15&&q.stem&&q.opts?.length===4&&q.opts[q.answer]&&q.type,q.id);
  if(q.ori)assert.ok(q.srcId&&q.url?.startsWith('https://')&&q.page,q.id);
}
assert.equal(originals.filter(q=>q.code==='A2025chu').map(q=>'ABCD'[q.answer]).join(''),'CCABDAADCBDCBBA');
assert.equal(originals.filter(q=>q.code==='B2025chu').map(q=>'ABCD'[q.answer]).join(''),'DBACDBACDA');
for(const [i,l] of lessons.entries()){
 assert.ok(statSync('docs/assets/listen'+i+'.mp3').size>100000);
 assert.equal(l.lines[0][0],0);
 for(const [j,[t,en,zh]] of l.lines.entries()){
  assert.ok(zh&&t<l.dur&&(!j||t>l.lines[j-1][0]));
  for(const w of en.toLowerCase().match(/[a-z]+/g))assert.ok(lexicon[w],w);
 }
}
for(const [i,p] of prompts.entries()){
 const good=assess(i,p.model);
 assert.ok(good.score>=p.max*.8&&good.score<=p.max);
 assert.ok(assess(i,'test test test').score<=2);
}
let sample=assess(3,'The ferry connected the two sides of the river in the past. When new bridges were built, fewer people crossed by boat. The old street is still very busy.');
assert.ok(sample.score<sample.max&&sample.notes[2].text.includes('渡口附近'));
assert.ok(assess(0,'He should to leave.').notes[0].text.includes('情态动词'));
const manifest=JSON.parse(read('manifest.webmanifest'));
for(const f of manifest.icons)assert.ok(statSync('docs/'+f.src).size>0);
new Script(read('app.js'));new Script(read('sw.js'));
assert.ok(!read('index.html').includes('testPhone'));
console.log('Validated',BANK.length,'exercises,',originals.length,'original paper references,',lessons.length,'recordings,',prompts.length,'rubrics and manifest icons.');


for(const src of read('index.html').matchAll(/(?:src|href)="([^"]+)"/g)){
  if (!src[1].startsWith("https:")) assert.ok(statSync('docs/'+src[1].split('?')[0]).isFile(), src[1]);
}
assert.equal(manifest.start_url,'./');
assert.equal(manifest.scope,'./');
assert.equal(BANK.filter(q=>q.source==='真题节选').length,15);
assert.equal(BANK.filter(q=>q.source==='真题改编').length,80);
assert.equal(BANK.filter(q=>q.source==='原创专项').length,26);
assert.equal(originals.length,92);
const worker = read("sw.js");
const handlers={},cached=[];
const scope="https://example.org/tingya-neccs/";
const audioBytes=readFileSync("docs/assets/listen1.mp3");
const box={
 self:{registration:{scope},addEventListener:(k,f)=>handlers[k]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}},
 Request:class{constructor(path){this.url=new URL(path,scope).href}},Response,URL,
 location:new URL(scope),caches:{open:async()=>({addAll:async entries=>cached.push(...entries.map(q=>q.url)),match:async()=>new Response(audioBytes)})}
};
runInNewContext(worker,box);
let installing;
handlers.install({waitUntil:p=>installing=p});
await installing;
for(const file of cached) {
  assert.ok(file.startsWith(scope));
  assert.ok(statSync('docs/'+file.slice(scope.length).split('?')[0]).isFile()||file===scope,file);
}
const legacyCache='tingya-neccs:'+scope+':v2',copied=[],removed=[];
const openCache=box.caches.open;
box.caches.keys=async()=>[legacyCache,'other-site-cache','tingya-neccs:'+scope+':v3'];
box.caches.open=async name=>({
  ...await openCache(name),
  keys:async()=>['papers/20p-7.webp','app.js?rev=2','../another-site/papers/15f-3.webp'].map(path=>new Request(new URL(path,scope))),
  put:async req=>copied.push(req.url)
});
box.caches.delete=async key=>removed.push(key);
let activating;
handlers.activate({waitUntil:p=>activating=p});
await activating;
assert.deepEqual(copied,[scope+'papers/20p-7.webp']);
assert.deepEqual(removed,[legacyCache]);
const fetchTest=async(range,url='assets/listen1.mp3')=>{
 let r;
 handlers.fetch({request:new Request(new URL(url,scope),{headers:{Range:range}}),respondWith:p=>r=p});
 return await r
};
const partial=await fetchTest('bytes=10-99');
assert.equal(partial.status,206);
assert.equal(partial.headers.get('content-range'),`bytes 10-99/${audioBytes.length}`);
assert.deepEqual(Buffer.from(await partial.arrayBuffer()),audioBytes.subarray(10,100));
assert.equal((await fetchTest('bytes=5000000-')).status,416);
assert.equal(await fetchTest('bytes=0-3','../another-site/'),undefined);
console.log('Tested manifest, public subpath, offline cache and MP3 range requests.');


// Exercise the actual app in an isolated session. No user records or network required.
const stubs={},groups={},stored=new Map(),handlersUI={};
const stub=sel=>stubs[sel]??={style:{},dataset:{},focus(){},value:'',classList:{toggle(){},add(){},remove(){}},
  addEventListener(){},showModal(){this.open=true},close(){this.open=false}};
const location={_page:'#papers',get hash(){return this._page},set hash(v){this._page='#'+v}};
const sandbox={
 document:{body:stub('body'),querySelector:s=>['#examScan','.testaudio'].includes(s)?null:stub(s),
   addEventListener:(k,f)=>{handlersUI[k]=f},querySelectorAll:sel=>groups[sel]||[]},
 window:{addEventListener(){},scrollTo(){}},location,navigator:{},
 localStorage:{getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)},
 setInterval(){},setTimeout(){},clearTimeout(){},console
};
const source=[...read('index.html').matchAll(/<script defer src="(.*?)"/g)].map(m=>read(m[1].split('?')[0])).join('\n');
const session=()=>runInNewContext(source+`\n;({cPapers,cQuestions,examCuts,index,examFilter,autoPaper,paperBank,bank,
  examImage,examHeader,examAnswer,examFeedback,validateData,examTypes,run,render,groupBank,
  here,stat,notes,historyPage,startTest,getState:()=>state,questionPoints,markGuide,reportTotals,isLoss,
  applyMark,syncSelfError,removeSelfError,matchingAnswers,confirmMatches,markInput,commitMark,validateMarks,
  selectedReport,selectedItems,results,save,bookPage})`,{...sandbox});
let core=session();
const {cPapers,cQuestions,examCuts,index,autoPaper}=core;
assert.equal(cPapers.length,12);
assert.equal(cQuestions.length,1166);
assert.equal(cQuestions.filter(q=>!q.self).length,470);
assert.equal(cQuestions.filter(autoPaper).length,250);
assert.equal(Object.keys(index).length,all.length+cQuestions.length);
assert.equal((stub('#app').innerHTML.match(/class="box panel c-card"/g)||[]).length,12);
const seenParts=new Set();
for(const p of cPapers){
  assert.equal(p.questions.length,p.year===2020?93:98);
  const cuts=examCuts[p.key];
  let prev=0;
  for(const q of p.questions){
    assert.equal(q.n,++prev);
    assert.ok(q.tag&&q.type&&q.stem&&q.title,q.id);
    if(q.part===1)assert.ok(q.why.length>18&&q.opts.length===(p.year===2019?5:4),q.id);
    if(!q.self)assert.equal(q.opts[q.answer],q.ref,q.id);
    if(q.opts.length&&q.self)assert.ok(q.key==='20f'&&q.part===0);
    if(q.key==='20f'&&q.part===0)assert.ok(!q.ref&&q.self);
    const [w,h]=cuts['size'+q.part], [y,dy,pp]=cuts[q.block];
    assert.ok(pp.length&&y>=0&&dy>0&&y+dy<=h&&w>1000,q.id);
    const filename='papers/'+p.key+'-'+q.part+'.webp';
    if(!seenParts.has(filename)){
      const file=readFileSync('docs/'+filename);
      assert.equal(file.subarray(8,16).toString(),'WEBPVP8L');
      const sizes=file.readUInt32LE(21);
      assert.equal(1+(sizes&16383),w,filename);
      assert.equal(1+((sizes>>>14)&16383),h,filename);
      seenParts.add(filename);
    }
    const view=core.examImage(q,true)+core.examHeader(q)+core.examAnswer(q,null,0)+core.examFeedback(q,undefined);
    assert.ok(view.includes(filename)&&!view.includes('undefined')&&!view.includes('NaN'),q.id);
  }
}
assert.equal(seenParts.size,96);
assert.ok(!!(await fetchTest('bytes=0-1','papers/20p-2.webp')));
assert.equal(await fetchTest('bytes=0-1','papers/20p-9.webp'),undefined);
const chooseField=(name,value)=>handlersUI.change({target:{dataset:{f:'exam-'+name},value}});
const act=a=>{core.run(a);core.render()};
chooseField('year','2019');chooseField('stage','初赛');chooseField('type','词汇与语法');
assert.ok(core.paperBank().includes('已选 <b>1</b> 套 · <b>15</b> 题'));
act('examStart:19p');
assert.equal(core.getState().work.ids.length,15);
act('goto:4');act('select:4:4');act('mode:sheet');
assert.ok(stub('#app').innerHTML.includes('第 5 题选 E'));
act('goto:0');act('select:0:0');act('finish');
let s=core.getState();
assert.equal(s.log[0].score,1);
assert.equal(s.log[0].max,15);
assert.equal(Object.keys(s.errors).join(),'C2019chu-31');
assert.ok(stub('#app').innerHTML.includes('参考答案　C'));
act('retry:wrong');assert.equal(s.work.ids.length,1);
act('select:0:2');act('finish');
act('examReset');act('examStart:20f');
assert.equal(s.work.ids.length,93);
act('select:0:2');act('goto:30');act('select:30:3');act('goto:92');
handlersUI.input({target:{id:'examText',value:'An essay <sample> & notes.'}});
act('nav:papers');act('nav:test');
core=session();
s=core.getState();
assert.equal(s.work.a['C2020jue-93'],'An essay <sample> & notes.');
assert.ok(stub('#app').innerHTML.includes('&lt;sample&gt;'));
act('finish');
assert.equal(s.log[0].max,15);
assert.equal(s.log[0].score,1);
assert.equal(s.log[0].done,3);
assert.equal(Object.keys(s.errors).length,1);
assert.ok(!stub('#app').innerHTML.includes('<sample>'));
const okBackup=()=>core.validateData(JSON.parse(JSON.stringify({app:'tingya-neccs',version:3,state:s})));
okBackup();
act('examStart:15p');act('goto:60');act('select:60:6');act('select:55:1');
okBackup();act('finish');
assert.equal(s.log[0].max,30);
assert.equal(s.log[0].score,1);
assert.ok(!s.errors['C2015chu-1']);
assert.equal(s.errors['C2015chu-61'].a,6);
assert.ok(core.notes().includes('七选五'));
chooseField('type','写作');act('examStart:20p');act('finish');
assert.equal(s.log[0].max,0);
assert.ok(core.historyPage().includes('自评'));
assert.equal(core.stat().possible,61);
act('choose:C');assert.ok(core.bank().includes('C 类历年真题'));
assert.ok(core.groupBank().filter(q=>q.key).length===180);
core.startTest([BANK[0],BANK[1]],'旧版题库');act('select:0:'+BANK[0].answer);act('finish');
assert.equal(s.log[0].score,1);
assert.equal(s.log[0].max,2);
assert.ok(s.errors[BANK[1].id]);
okBackup();
console.log('Verified 12 C papers, 96 image segments and 1166 prompts, including 470 scored choices. Tested filters, persistence, marking, review and backups.');


// Marking tests use real question IDs and exercise score changes, archive membership,
// mixed auto/self sessions, backups, and earlier records kept in the same browser.
const makeMark=(points,archive=true,extra={})=>({points,archive,at:Date.now(),note:'',reason:'',...extra});
const caps=[30,15,10,35,15,10,5,30];
for(const p of cPapers){
 const target=p.year===2020?[30,15,10,30,15,10,10,30]:caps;
 const r={a:{},marks:{},ids:[],scheme:'paper'};
 const parts=Array(8).fill(0);
 for(const q of p.questions){
  const cap=core.questionPoints(q);
  parts[q.part]+=cap;r.ids.push(q.id);
  r.a[q.id]=q.self?(q.opts.length?0:'answer'):q.answer;
  if(!q.self)continue;
  const ref=core.markGuide(q);
  assert.ok(ref.tip&&ref.tip.length>10,q.id);
  if(ref.parts)assert.equal(ref.parts.reduce((n,p)=>n+p[1],0),cap,q.id);
  if(q.part===7)assert.ok(ref.length&&ref.task);
  r.marks[q.id]=makeMark(cap,false);
 }
 assert.deepEqual(parts,target);
 const totals=core.reportTotals(r);
 assert.equal(totals.score,150);assert.equal(totals.max,150);
 assert.equal(totals.correct,p.count);assert.equal(totals.pending,0);
 core.validateMarks({...r,score:150,max:150});
}
const question=(k,n)=>cPapers.find(p=>p.key===k).questions[n-1];
const writing=question('20p',93),fill=question('20p',46),reading=question('20p',61),objective=question('15p',61);
const openAttempt=(qs,answers)=>{
 core.startTest(qs,'练习');
 const work=s.work;
 qs.forEach((q,i)=>{if(answers[i]!=null)work.a[q.id]=answers[i]});
 act('finish');
 return s.log[0];
};
let r=openAttempt([objective,writing,fill,reading],[objective.answer,'My essay',fill.ref,'Short answer']);
assert.equal(r.score,2);assert.equal(r.max,2);assert.equal(core.reportTotals(r).pending,3);
assert.ok(core.results().includes('开始自评'));
const openEditor=(q,action='mark')=>{
 core.run(action+':'+q.id);
 const m=r.marks?.[q.id];
 const modal=stub('#modal');
 assert.ok(modal.open&&modal.innerHTML.includes('本题得分'));
 stub('#markPoints').value=m?.points==null?'':String(m.points);
 stub('#markArchive').checked=!!m?.archive||action==='collectMark';
 stub('#markNote').value=m?.note||'';
 stub('[data-f="markReason"]').value=m?.reason||'';
 stub('[data-f="markSet"]').value=q.tag;
 groups['[data-part]']=(core.markGuide(q).parts||[]).map(([_,max],i)=>({dataset:{part:i},value:'',max}));
};
openEditor(writing);
assert.ok(stub('#modal').innerHTML.includes('至少 180 词'));
const partInputs=groups['[data-part]'];
[7,4.5,3,2].forEach((n,i)=>{partInputs[i].value=String(n);core.markInput(partInputs[i])});
assert.equal(+stub('#markPoints').value,16.5);
assert.equal(stub('#markArchive').checked,true);
stub('#markNote').value='补充理由 <unsafe> & 例子';
stub('[data-f="markReason"]').value='要点遗漏';
const newSet=stub('[data-f="markSet"]');
newSet.value='';newSet.dataset.f='markSet';
core.markInput(newSet);
assert.equal(stub('#markNewSet').hidden,false);
core.run('saveNext');
assert.ok(stub('#modal').open);
assert.equal(r.score,2);
stub('#markNewSet').value='  考前一周  ';
core.run('saveNext');
assert.ok(s.sets.includes('考前一周'));
assert.ok(stub('#modal').innerHTML.includes('语境填词'));
assert.equal(r.score,18.5);assert.equal(r.max,22);
assert.equal(s.errors[writing.id].count,1);
assert.equal(s.errors[writing.id].set,'考前一周');
assert.equal(s.errors[writing.id].reason,'要点遗漏');
assert.ok(core.results().includes('&lt;unsafe&gt;'));
assert.ok(!core.bookPage('errors').includes('<unsafe>'));
assert.ok(core.notes().includes('写作二'));
assert.ok(core.historyPage().includes('18.5 / 22'));
okBackup();
core.run('close');
openEditor(fill);
for(const v of ['-1','1.5','0.4','bad']){
 stub('#markPoints').value=v;
 core.run('saveMark');assert.ok(stub('#modal').open);
 assert.equal(r.score,18.5);
}
core.run('preset:0');core.run('saveMark');
assert.equal(r.marks[fill.id].points,0);assert.equal(r.max,23);
assert.ok(s.errors[fill.id]);
openEditor(fill);core.run('preset:1');core.run('saveMark');
assert.equal(r.score,19.5);assert.equal(r.max,23);assert.ok(!s.errors[fill.id]);
openEditor(reading,'collectMark');core.run('saveMark');
assert.equal(r.max,23);assert.equal(s.errors[reading.id].count,0);
assert.equal(core.reportTotals(r).pending,1);assert.ok(!core.isLoss(r,reading));
openEditor(reading);core.run('preset:1');core.run('saveMark');
assert.equal(r.score,20.5);assert.equal(r.max,25);assert.equal(core.reportTotals(r).pending,0);
assert.ok(core.isLoss(r,reading));assert.ok(core.results().includes('自评已完成'));
const firstRun=r;
core.applyMark(r,writing.id,makeMark(14.5,true,{reason:'理解偏差'}));
assert.equal(s.errors[writing.id].count,1);
assert.equal(s.errors[writing.id].set,'考前一周');
assert.equal(r.score,18.5);
assert.throws(()=>core.applyMark(r,writing.id,makeMark(20.5)));
assert.throws(()=>core.applyMark(r,writing.id,makeMark(19,true,{parts:[8,6,4,2]})));
assert.throws(()=>core.applyMark(r,objective.id,makeMark(1)));
assert.throws(()=>core.applyMark(r,'bogus',makeMark(0)));
core.save();
act('nav:errors');
// The notebook uses its own filters, independent of the paper bank.
handlersUI.change({target:{dataset:{f:'mistakeReason'},value:'理解偏差'}});
assert.equal(core.selectedItems('errors').length,1);
assert.equal(core.selectedItems('errors')[0].id,writing.id);
act('review');assert.equal(s.work.ids.join(),writing.id);
s.work.a[writing.id]='Better answer';act('finish');r=s.log[0];
core.applyMark(r,writing.id,makeMark(18));
assert.equal(s.errors[writing.id].count,2);
assert.equal(s.errors[writing.id].a,'Better answer');
core.applyMark(r,writing.id,makeMark(20,false));
assert.equal(s.errors[writing.id].count,1);
assert.equal(s.errors[writing.id].a,'My essay');
assert.equal(firstRun.score,18.5);
core.applyMark(firstRun,writing.id,makeMark(20,false));
assert.ok(!s.errors[writing.id]);
core.applyMark(r,writing.id,makeMark(20,true));
assert.equal(s.errors[writing.id].count,0);
assert.ok(!core.isLoss(r,writing));
core.removeSelfError(writing.id);assert.ok(!r.marks[writing.id].archive);
assert.ok(!okBackup().errors[writing.id]);core.save();
r=openAttempt([fill,question('20p',47),question('20p',48)],[fill.ref,question('20p',47).ref,'<script>']);
const matches=core.matchingAnswers(r);
assert.equal(matches.length,2);
core.run('matchMarks');
groups['[data-match]:checked']=matches.map(id=>({dataset:{match:id}}));
core.confirmMatches(r.t);
assert.equal(r.score,2);assert.equal(r.max,2);assert.equal(core.reportTotals(r).pending,1);
act('result:'+firstRun.t);assert.equal(core.selectedReport().t,firstRun.t);
core=session();s=core.getState();
assert.equal(core.selectedReport().t,firstRun.t);
assert.equal(s.errors[reading.id].points,1);
assert.ok(stub('#app').innerHTML.includes('修改评分'));
const copy=JSON.parse(JSON.stringify(okBackup()));
const edited=copy.log.find(row=>row.t===firstRun.t);
edited.marks[writing.id].points=-1;
assert.throws(()=>core.validateData({app:'tingya-neccs',version:3,state:copy}));
const legacy={...firstRun,scheme:undefined,marks:undefined,score:1,max:1};
core.validateMarks(legacy);
assert.equal(core.reportTotals(legacy).max,1);
assert.equal(core.reportTotals(legacy).pending,3);
core.applyMark(legacy,writing.id,makeMark(12,false));
assert.equal(legacy.score,14);assert.equal(legacy.max,22);
console.log('Checked all 12 × 150 points, 696 marking guides, partial scores, corrections, classifications, retries, cross-attempt history and v3 backups.');


const before=JSON.stringify([...stored]);
location.search='?trial=marking';location.hash='result';core=session();s=core.getState();
assert.equal(s.log.length,1);
assert.equal(core.reportTotals(s.log[0]).pending,4);
assert.equal(core.matchingAnswers(s.log[0]).length,2);
assert.ok(stub('#app').innerHTML.includes('自评体验'));
core.applyMark(s.log[0],'C2020chu-47',makeMark(0,true));core.save();
assert.ok(s.errors['C2020chu-47']);
assert.equal(JSON.stringify([...stored]),before);
location.search='';core=session();
assert.ok(!stub('#app').innerHTML.includes('自评体验'));
assert.equal(JSON.stringify([...stored]),before);
console.log('Verified that the marking trial never writes to the learner’s records.');
