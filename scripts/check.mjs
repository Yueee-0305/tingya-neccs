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
  if (!src[1].startsWith("https:")) assert.ok(statSync('docs/'+src[1]).isFile(), src[1]);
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
  assert.ok(statSync('docs/'+file.slice(scope.length)).isFile()||file===scope,file);
}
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

