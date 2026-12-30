
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), app=$('#app'),modal=$('#modal');
const paths={
  home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  book:'M12 6C9 4 5 4 2 5v15c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1zm0 0v15',
  calendar:'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3M3 10h18M8 3v4m8-4v4M8 14h1m3 0h1m3 0h1m-9 3.5h1m3 0h1',
  pen:'m15 5 4 4M4 20l5-1L21 7c2-2-2-6-4-4L5 15l-1 5Z',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6.5V12l3.7 2',
  target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 6-6m3-4-4 1-1 5 5-1 1-4z',
  down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6', 
  check:'m4 12 5 5L20 6',close:'m6 6 12 12M6 18 18 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  menu:'M4 6h16M4 12h16M4 18h16',
  play:'M6 4.8q0-2.5 2.2-1.1l12 7q2.1 1.3 0 2.6l-12 7Q6 21.7 6 19.2Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
  prev:'M5 4h2v16H5zM19 5 8 12l11 7Z',next:'M17 4h2v16h-2zM5 5l11 7-11 7Z',
  file:'M6 2.7h8l5.5 5.5V19q0 2-2 2H6q-2 0-2-2V5q0-2.3 2-2.3zM14 3v6h5M8 13h7M8 16.7h5',
  error:'M5 3h12q2 0 2 2v16H6q-2 0-2-2V5q0-2 1-2ZM4 18q0-1 3-1h12M11.5 7v3.8M11.5 13.6v.1',
  word:'M5 4h11q2 0 2 2v14l-7-4-7 4V6q0-2 1-2Zm3 5h6m-3-3v6',
  listen:'M3 16v-4a9 9 0 0 1 18 0v4M3 14q0-1 1-1h3v7H5q-2 0-2-2zM21 14q0-1-1-1h-3v7h2q2 0 2-2z',
  magic:'M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6M20 16v4m-2-2h4',
  folder:'M2 7q0-3 3-3h4l3 3h7q3 0 3 3v7q0 3-3 3H5q-3 0-3-3ZM3 10h18',
  layers:'m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  cloud:'M7 19a5 5 0 1 1 .3-10 6.5 6.5 0 0 1 12.6 1.3A4.6 4.6 0 0 1 18 19ZM12 16V9m-3 3 3-3 3 3',
  repeat:'M20 9V7q0-2-2-2H4m4-3L4 5l4 3M4 15v2q0 2 2 2h14m-4 3 4-3-4-3',
  speaker:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  mobile:'M8 2h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3V5q0-3 3-3zm3 17h2',
  settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m5 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  history:'M3 5v5h5M3 10a9 9 0 1 1 2 8M12 7v5l3 2',
  search:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0M15 15l6 6',
  text:'M3 6h11M3 11h18M3 16h12M3 21h16',
  upload:'M12 16V3m-5 5 5-5 5 5M4 13v6q0 2 2 2h12q2 0 2-2v-6',
  download:'M12 3v13m-5-5 5 5 5-5M4 13v6q0 2 2 2h12q2 0 2-2v-6',
  flag:'M5 22V4q4-2 8 0t8 0v10q-4 2-8 0t-8 0',
  trash:'M3 6h18m-13 0V3h8v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  chart:'M4 19v-6m8 6V4m8 15V9', info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5m0-9v.2',
  edit:'M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6m-11 3 1-4 9-9 3 3-9 9z',
  loop:'M20 7a9 9 0 1 0 1 8M20 2v6h-6',
};
const ic=(id,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${['play','pause','next','prev'].includes(id)?'currentColor':'none'}" stroke="currentColor" stroke-width="${id==='play'?1:1.85}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
const safe=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replaceAll("'","&#39;");
const btn=(act,txt,cls='',ex='')=>`<button type="button" class="${cls}" data-a="${safe(act)}" ${ex}>${txt}</button>`;
const iconBtn=(act,id,name,cls='')=>btn(act,ic(id),`ib ${cls}`,`aria-label="${safe(name)}" title="${safe(name)}"`);
const field=(name,arr,v,label)=>`<label class="select"><select aria-label="${safe(label)}" data-f="${name}">${arr.map(x=>{const [k,t]=Array.isArray(x)?x:[x,x];return `<option value="${safe(k)}"${String(v)===String(k)?' selected':''}>${safe(t)}</option>`}).join('')}</select>${ic('down',16)}</label>`;
const tile=(name,color='blue',sz=22)=>`<span class="tile ${color}">${ic(name,sz)}</span>`,chip=(t,c='')=>`<span class="chip ${c}">${safe(t)}</span>`,empty=(name,t,d,act,caption)=>`<section class="box blank">${tile(name,'blue',26)}<h3>${t}</h3><p>${d}</p>${act?btn(act,caption,'primary'):''}</section>`;
const external=(url,label,css='link')=>`<a class="${css}" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const clock=s=>[Math.floor(s/60),Math.floor(s%60)].map(x=>String(Math.max(0,x||0)).padStart(2,'0')).join(':');
const groupNames={A:'研究生',B:'英语专业',C:'非英语专业本科',D:'体艺及高职高专'};
const dateKey=(ts=Date.now())=>{const d=new Date(ts);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const tabName={home:'学习首页',bank:'真题题库',listen:'听力专项',ai:'AI 批改',notes:'复习本',history:'学习记录'};
for(const p of cPapers)papers[p.code]=p;
const cVocab=cQuestions.filter(q=>q.part===1);
const index=Object.fromEntries([...BANK,...originals,...cQuestions].map(q=>[q.id,q])),uniq=a=>[...new Set(a)],pct=(n,d)=>d?Math.round(n*100/d)+'%':'—',fresh=()=>({name:'同学',group:'A',goal:10,log:[],errors:{},words:[],sets:[],drafts:{},reviews:[],work:null,auto:true,listen:{},visits:{},saved:{},timestamps:{}});
const STORE='tingya-neccs.progress.v3';
const trialMode=location.search==='?trial=marking';
let state=trialMode?markingExample():fresh(),canSave=true;
if(!trialMode)try{Object.assign(state,JSON.parse(localStorage.getItem(STORE)||'{}'))}catch(e){canSave=false}
let timer;function toast(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').classList.add('show');timer=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
let synced=JSON.parse(JSON.stringify(state));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function mergeChanges(local,base,latest){
 if(same(local,base))return latest;
 if(same(latest,base))return local;
 if(Array.isArray(local)&&Array.isArray(base)&&Array.isArray(latest)){
   if([...local,...base,...latest].every(x=>typeof x==='string'))return uniq([...local,...latest]);
   if([...local,...base,...latest].every(x=>typeof x==='number'))return local;
   const key=x=>String(x.t??x.id);
   const obj=a=>Object.fromEntries(a.map(v=>[key(v),v]));
   return Object.values(mergeChanges(obj(local),obj(base),obj(latest))).sort((a,b)=>b.t-a.t);
 }
 if([local,base,latest].every(x=>x&&typeof x==='object'&&!Array.isArray(x))){
  // A score, its component values and its notes form a single revision.
  if(Object.hasOwn(local,'archive')&&Object.hasOwn(local,'points'))return local;
  const out={};
  for(const k of uniq([...Object.keys(latest),...Object.keys(local),...Object.keys(base)])){
   if(['__proto__','constructor','prototype'].includes(k))continue;
   const v=mergeChanges(local[k],base[k],latest[k]);if(v!==undefined)out[k]=v;
  }
  return out;
 }
 return local
}
function save(force=false){
 if(trialMode)return;
 try{
  const live=localStorage.getItem(STORE);
  if(live&&!force&&!same(JSON.parse(live),synced)){state=mergeChanges(state,synced,JSON.parse(live));refreshMarkedReports(state)}
  const newData=JSON.stringify(state);
  if(newData!==live)localStorage.setItem(STORE,newData);
  synced=JSON.parse(newData);canSave=true;
 }catch(e){canSave=false;toast('浏览器存储空间不足，请先导出学习记录。')}
}
window.addEventListener('storage',ev=>{
 if(trialMode||ev.key!==STORE||!ev.newValue)return;
 try{
  const next=JSON.parse(ev.newValue);const oldWork=state.work,oldGroup=state.group;
  state=mergeChanges(state,synced,next);refreshMarkedReports(state);synced=JSON.parse(ev.newValue);
  if(!state.work)sessionStart=0;
  if(modal.open||here()==='ai'||here()==='listen'||here()==='cards')return;
  if((here()==='test'&&!same(state.work,oldWork))||['home','history','result','notes','errors','words','bank','papers'].includes(here())||oldGroup!==state.group)render(false);
 }catch{}
});
function dialog(title,content){if(modal.open)modal.close();modal.innerHTML=`<div class="bar"><h2>${safe(title)}</h2>${iconBtn('close','close','关闭')}</div>${content}`;modal.showModal();modal.scrollTop=0}
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
const here=()=>location.hash.slice(1).split('?')[0]||'home';
const nav=(page)=>{modal.close();if(here()===page)render();else location.hash=page};
function header(page){
 let active={papers:'bank',test:'bank',result:'bank',words:'notes',errors:'notes',cards:'notes',report:'ai'}[page]||page;
 const navItems=Object.entries(tabName).slice(0,5);
 const current=page==='papers'||(page==='test'&&index[state.work?.ids[state.work.i]]?.key)||(page==='result'&&selectedReport()?.ids.some(id=>index[id].key))?'C':state.group;
 $('#hdr').innerHTML=`<div class="container headin">
 <a href="#home" class="brand"><img src="assets/mark.svg" width="39" height="39" alt=""><strong>听芽</strong><span>NECCS</span></a>
 <nav aria-label="主导航">${navItems.map(([k,t])=>`<a href="#${k}" ${active===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
 <div class="row user">${btn('group',`${current} 类 · ${groupNames[current]} ${ic('down',15)}`,'group')}${btn('profile','<span class="face"></span>','avatar','aria-label="个人设置与安装"')}</div></div>`;
 $('#mobile').innerHTML=navItems.map(([k],i)=>`<a ${active===k?'aria-current="page"':''} href="#${k}">${ic(['home','book','listen','magic','layers'][i],22)}${['首页','题库','听力','批改','复习'][i]}</a>`).join('');
 document.title=(tabName[active]||'大英赛备考')+' · 听芽 NECCS';
}
const hbar=(title,action='',body='',href='')=>`<div class="bar"><h2>${title}</h2>${href?external(href,body):action?btn(action,body,'link'):body}</div>`;
const pTitle=(title,sub='',extras='')=>`<div class="bar ptitle"><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${extras}</div>`;
const sub=(icon,t)=>`<p class="row subtle">${ic(icon,16)}${t}</p>`;
const art=k=>`<span class="art art${k}" aria-hidden="true"></span>`;
const weekly=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));let html='';for(let i=0;i<7;i++){const date=dateKey(d),done=state.log.some(l=>dateKey(l.t)===date&&l.done>0)||state.reviews.some(l=>dateKey(l.t)===date)||state.visits[date];html+=`<div class="${date===dateKey()?'today':''} ${done?'did':''}"><span>${'一二三四五六日'[i]}</span><b>${done?ic('check',15):d.getDate()}</b></div>`;d.setDate(d.getDate()+1)}return `<div class="week">${html}</div>`};
let bankView='built';const pool=()=>bankView==='original'?originals.filter(q=>q.group===state.group):groupBank();
const groupBank=()=>BANK.filter(q=>q.group===state.group||q.group==='通用').concat(state.group==='C'?cVocab:[]);
const doneIds=()=>new Set(state.log.flatMap(l=>l.ids.filter(id=>l.a[id]!=null)));
const stat=()=>{let score=0,total=0,possible=0,sec=state.visits[dateKey()]||0;for(let r of state.log.filter(l=>dateKey(l.t)===dateKey())){score+=r.score;total+=r.done;possible+=maxPoints(r);sec+=r.sec}return {score,total,possible,sec}};
function progress(){
 const {score,total,possible,sec}=stat(),f=Math.min(total/state.goal,1);
 return `<aside class="box progress">${hbar('今日学习','goal',ic('edit',17)+'调整目标')}
 <div class="pgrid"><div class="ring" style="--progress:${f*360}deg"><div><div><strong>${total}</strong><span> / ${state.goal}</span></div><small>${f>=1?'目标达成':'答题目标'}</small></div></div>
 <div class="stats"><div>${tile('clock','blue',19)}<div><span>学习时长</span><b>${sec>0&&sec<60?Math.ceil(sec)+' <small>秒</small>':Math.floor(sec/60)+' <small>分钟</small>'}</b></div></div><div>${tile('target','green',19)}<div><span>练习得分率</span><b>${pct(score,possible)}</b></div></div></div></div>${weekly()}</aside>`;
}
function recommended(list,compact=false){
 const seen=doneIds();
 return `<div class="box papers">${list.map(([key,qs])=>{const exact=qs.filter(q=>q.source==='真题节选').length,desc=qs[0].key?'原卷题面':qs[0].ori?'原卷对照':!qs[0].year?'原创练习':exact===qs.length?'原题节选':!exact?'真题改编':exact+' 道原题 · '+(qs.length-exact)+' 道改编';const p=papers[key],done=qs.filter(q=>seen.has(q.id)).length;const type=uniq(qs.map(q=>q.type)).join('、');
 let pill=p.year?(p.stage==='决赛'?'决赛':'初赛'):'专项';
 return `<div class="paper">${tile(p.year?'file':qs[0].type==='听力理解'?'listen':'book',pill==='决赛'?'purple':!p.year?'green':'blue',23)}
 <div class="grow"><h3>${p.year?`${p.year} 年<span class="fullTitle">全国大学生英语竞赛</span><span class="briefTitle">大英赛</span> ${p.group} 类`:safe(p.title)} ${chip(pill,pill==='决赛'?'purple':p.year?'blue':'green')}</h3><p>${type} · ${qs.length} 题${compact?'':` · ${desc}`}</p></div>
 <div class="meter"><span>${done} / ${qs.length} 题</span><i><i style="width:${done/qs.length*100}%"></i></i></div>
 ${btn('paper:'+key,done===qs.length?'重新练习':done?'继续练习':'开始练习','secondary small')}</div>`}).join('')}</div>`;
}
const grouped=qs=>Object.entries(qs.reduce((m,q)=>((m[q.code]??=[]).push(q),m),{}));
const myErrors=()=>Object.values(state.errors).filter(e=>index[e.id]&&!e.known);
function notebooks(){
 return `<div class="box notebooks">${[['errors','error','orange','错题本',myErrors().length,'题'],['words','word','green','生词本',state.words.filter(w=>!w.known).length,'词'],['history','history','purple','练习记录',state.log.length+state.reviews.length,'次']].map(([k,i,c,name,n,u])=>btn('nav:'+k,`${tile(i,c)}<b class="grow">${name}</b><span>${n} ${u}</span>${ic('right',17)}`,'bookrow')).join('')}</div>`;
}
function home(){
 const d=new Date(),h=d.getHours(),g=h<5?'夜深了':h<12?'早上好':h<14?'中午好':h<18?'下午好':'晚上好',w=state.work;
 const title=w?(w.ids.length===Object.keys(w.a).length?'已完成作答，继续检查并交卷吧。':`上次练习还剩 ${w.ids.length-Object.keys(w.a).length} 题，继续吗？`):stat().total>=state.goal?'今天的目标已完成，来巩固一下吧。':'今天，从一组大英赛练习开始吧。';
 const items=grouped(groupBank().filter(q=>q.year)).slice(0,3);
 return `<div class="split headgrid"><section class="hero">
  <div class="date">${ic('calendar',17)}${d.getMonth()+1} 月 ${d.getDate()} 日 <span>星期${'日一二三四五六'[d.getDay()]}</span></div>
  <h1>${g}，${safe(state.name)}</h1><p>${title}</p>
  ${btn(w?'nav:test':'quick',ic('play',16)+(w?'继续练习':'开始练习'),'primary heroact')}</section>${progress()}</div>
 <section class="section">${hbar('专项训练','nav:papers','C 类历年真题'+ic('right',15))}<div class="quick">
 ${[['bank','真题题库','按年份、题型和考点练习'],['listen','听力专项','逐句精听，划词翻译'],['write','写作批改','AI 评分与逐句点评'],['translate','翻译批改','中英互译与参考译文']].map(([k,t,d],i)=>btn('nav:'+k,art(i)+`<span><b>${t}</b><small>${d}</small></span>`,'box quickitem')).join('')}</div></section>
 <div class="split section"><section>${hbar('推荐练习','nav:bank','全部题库'+ic('right',15))}${recommended(items,true)}</section>
 <section>${hbar('我的复习','nav:notes','查看全部'+ic('right',15))}${notebooks()}</section></div>`+foot();
}
const official='https://www.chinaneccs.cn/', materials=official+'pages/list/list?type=ziliaoxiazai';
const foot=()=>`<footer><span>听芽 · NECCS 个人备考</span><div>${external(official,'竞赛官网')}${external(materials,'官方资料')}${external('https://github.com/Yueee-0305/tingya-neccs','GitHub 源码')}${btn('install',ic('mobile',16)+'安装应用','link')}</div></footer>`;
let filters={year:'',type:'',tag:'',source:''};
function subset(){
 return pool().filter(q=>Object.keys(filters).every(k=>!filters[k]||String(q[k])===filters[k]||(k==='source'&&filters[k]==='真题节选'&&q.key)));
}
function bank(){
 const all=pool(),orig=bankView==='original',rows=subset(),filter=(k,t,arr)=>field(k,[['',t],...arr],filters[k],t);const tags=uniq(all.filter(q=>(!filters.type||q.type===filters.type)&&(!filters.year||String(q.year)===filters.year)).map(q=>q.tag));
 return pTitle('真题题库',`${state.group} 类 · ${groupNames[state.group]}　${all.filter(q=>q.year).length} 道${orig?'原卷对照题':'历年题目与改编练习'}`,btn('group',ic('settings',18)+'切换组别','secondary'))+
 `${paperEntry()}<div class="box panel"><div class="bankmode">${seg([['built','站内练习'],['original','原卷答题']],bankView,'bankview')}${orig?'<p>请搭配原卷作答，按原卷题号和选项计分。扫描件可能带有手写笔记，请以独立判断为准。</p>':''}</div><div class="filters">${filter('year','全部年份',uniq(all.map(q=>q.year)).map(y=>[y,y?y+' 年':'通用专项']))}${filter('type','全部题型',uniq(all.map(q=>q.type)))}${filter('tag','全部考点',tags)}${orig?'':filter('source','全部来源',['真题节选','真题改编','原创专项'])}${btn('resetFilter','重置','link')}</div>
 <div class="bar wrap"><span class="muted">已筛选 <b>${rows.length}</b> 题</span><div class="row wrap">${orig?'':btn('exact','只看原题','secondary small')}${btn('alltest',`练习筛选结果`,'primary small',rows.length?'':'disabled')}</div></div></div>
 ${state.work?`<div class="bar notice"><span>有一组未完成的练习</span>${btn('nav:test','继续作答','link')}</div>`:''}
 <div class="section">${hbar('练习列表','sourceInfo',ic('info',16)+'题目与来源')}${rows.length?recommended(grouped(rows)):empty('search','没有匹配的题目','可以更换年份或重置筛选条件。','resetFilter','查看所有题目')}</div>`+foot()
}


let sessionStart=0,pending=null,resultID='',mode='one',resultFilter='all';
function startTest(qs,name='综合练习',force=false,ori=false){
 if(!qs.length)return toast('没有符合条件的题目');
 const ids=qs.map(q=>q.id),old=state.work;
 if(old&&!force){
  if(old.ids.join()==ids.join()&&old.orig===ori){nav('test');return}
  pending=()=>startTest(qs,name,true,ori);
  return dialog('有未完成的练习',`<p>继续「${safe(old.title)}」，或结束这次未交卷的练习，开始新一组。已交卷的记录会保留。</p><div class="row wrap">${btn('nav:test','继续上次练习','primary')}${btn('confirmStart','替换未完成练习','secondary')}</div>`)
 }
 state.work={ids,title:name,i:0,a:{},flag:[],sec:0,orig:ori};sessionStart=0;mode='one';save();nav('test')
}
function quick(){
 let list=groupBank().filter(q=>q.year),d=doneIds(),sorted=list.filter(q=>!d.has(q.id)).concat(list.filter(q=>d.has(q.id)));
 startTest(sorted.slice(0,Math.min(10,state.goal)),`${state.group} 类 · 每日练习`)
}
function updateTiming(){
 if(sessionStart&&state.work){state.work.sec+=(Date.now()-sessionStart)/1000;sessionStart=0;save()}
}
function elapsed(){return Math.floor((state.work?.sec||0)+(sessionStart?(Date.now()-sessionStart)/1000:0))}
setInterval(()=>{if(here()==='test'&&state.work&&$('#clock'))$('#clock').textContent=clock(elapsed())},500);
document.addEventListener('visibilitychange',()=>{if(document.hidden){updateTiming();saveListen();}else if(here()==='test'&&state.work)sessionStart=Date.now()});
window.addEventListener('pagehide',()=>{updateTiming();saveListen()});
const options='ABCDEFG';
const questionHeader=q=>q.key?examHeader(q):`<div class="row wrap meta">${chip(q.type,'blue')}${chip(q.tag)}<small>${q.year?`${q.year} ${q.group} 类 · ${q.ori?'原卷':q.source==='真题节选'?'原题':'改编自'}第 ${q.n} 题`:q.title+' · 原创'}</small>${q.url&&!q.ori?external(q.url,'查原卷') :''}</div>`;
const orgLink=q=>external(q.url,'打开 '+q.title+' 原卷','secondary small');
const stem=(q,active=false)=>q.key?examImage(q,active):q.ori?`<div class="origbox"><b>请对照原卷第 ${q.n} 题选择答案</b><p>${q.code==='C2021chu'?'查看题目节选。':'在新标签页查看原题，再返回这里作答。'}交卷后查看考点解析。</p>${orgLink(q)}</div>`:`${q.passage?`<p class="passage" lang="en">${safe(q.passage)}</p>`:''}${q.track!=null?`<audio class="testaudio" preload="metadata" controls src="assets/listen${q.track}.mp3"></audio>`:''}<div class="stem" lang="en">${safe(q.stem)}</div>`;
const explain=(q,a,orig=false)=>q.key?examFeedback(q,a):`<div class="explain ${q.answer===a?'yes':'no'}"><p>${a==null?'未作答':'你的答案 '+options[a]}　<span>正确答案 ${options[q.answer]}${orig||q.ori?'':' · '+safe(q.opts[q.answer])}</span></p><div>${safe(q.why)}</div>${q.track!=null?btn('track:'+q.track,'去逐句精听','link'):''}</div>`;
function test(){
 const w=state.work;if(!w)return empty('check','本次练习已结束','可在练习记录中继续查看解析。','nav:history','查看练习记录');
 if(!sessionStart)sessionStart=Date.now();
 const q=index[w.ids[w.i]],a=w.a[q.id],count=Object.keys(w.a).length,flag=w.flag.includes(q.id);
 const hasPaper=w.ids.some(id=>index[id].key),origSheet=w.ids.every(id=>index[id].ori),sheet=mode==='sheet',prev=btn('move:-1',ic('left',16)+'上一题','secondary',!w.i?'disabled':''),last=w.i===w.ids.length-1;
 return `<div class="bar wrap testhead">${btn(hasPaper?'nav:papers':'nav:bank',ic('left',18)+'保存并退出','link')}<span class="row">${ic('clock',17)}<span id="clock">${clock(elapsed())}</span></span></div>`+
 pTitle(safe(w.title),`已答 <span id="workCount">${count}</span> / ${w.ids.length} 题　·　${hasPaper?'卷面 '+w.ids.reduce((sum,id)=>sum+questionPoints(index[id]),0)+' 分':'每题 1 分'}`,seg([['one','逐题模式'],['sheet','答题卡']],mode,'mode'))+
 `<div class="testbar"><i id="workProgress" style="width:${count/w.ids.length*100}%"></i></div>`+
 (sheet?`<section class="box panel">${hbar('答题卡','mode:one','返回第 '+(w.i+1)+' 题')}
 <p class="muted">${origSheet?'对照纸质或电子原卷，直接填入选项。':'点击题号查看题目，也可在此直接作答。'}</p>
 ${origSheet?'<div class="row wrap original-links">'+uniq(w.ids.map(id=>index[id].code)).map(code=>orgLink(papers[code])).join('')+'</div>':''}
 ${w.ids.map((id,i)=>{
   const item=index[id],answered=w.a[id]!=null;
   const title=item.key?item.title+' · 第 '+item.n+' 题':item.stem;
   const subtitle=item.key?item.tag+' · '+questionPoints(item)+' 分'+(item.self?' · 自评':''):item.year?`${item.year} ${item.group} 类 · 第 ${item.n} 题`:'';
   return `<div class="answer-row">
    ${btn('goto:'+i,`${i+1}${w.flag.includes(id)?ic('flag',13):''}`,'num '+(answered?'active':''))}
    <div class="grow">${btn('goto:'+i,safe(title),'excerpt')}<small>${safe(subtitle)}</small></div>
    ${item.opts.length?`<div class="row choices">${item.opts.map((_,j)=>btn(`select:${i}:${j}`,showLetters(item,j),'num '+(j===w.a[id]?'active':''),`aria-label="第 ${i+1} 题选 ${showLetters(item,j)}"`)).join('')}</div>`:btn('goto:'+i,answered?'查看作答':'填写答案','secondary small')}
   </div>`}).join('')}<div class="actions">${btn('submit','交卷评分','primary')}</div></section>`:
 `<div class="split quiz"><section class="box panel"><div class="bar wrap"><b>第 ${w.i+1} 题</b>${btn('flag',ic('flag',16)+(flag?'已标记':'标记本题'),'link '+(flag?'amber':''))}</div>
 ${questionHeader(q)}${stem(q,true)}
 ${q.key?examAnswer(q,a,w.i):`<div class="opts ${q.ori?'origopts':''}">${q.opts.map((o,i)=>btn('select:'+w.i+':'+i,`<span>${options[i]}</span>${q.ori?'':`<div>${safe(o)}</div>`}${a===i?ic('check',18):''}`,'option '+(a===i?'chosen':''),`aria-pressed="${a===i}"`)).join('')}</div>`}
 <div class="bar">${prev}${last?btn('submit','交卷评分','primary'):btn('move:1','下一题'+ic('right',16),'primary')}</div></section>
 <aside class="box panel side">${hbar('答题进度','mode:sheet','答题卡') }<div class="nums">${w.ids.map((id,i)=>btn('goto:'+i,i+1,'num '+(w.a[id]!=null?'active ':'')+(w.i===i?'now ':'')+(w.flag.includes(id)?'flagged':''))).join('')}</div><div class="legend">已答 ${count}　未答 ${w.ids.length-count}　标记 ${w.flag.length}</div>${btn('submit','交卷评分','secondary full')}</aside></div>`)
}
function finish(){
 if(!state.work)return;updateTiming();const w=state.work;if(!w)return;modal.close();
 for(const id of w.ids){
   const a=w.a[id],q=index[id];
   if(!countsError(q,a))continue;
   let old=state.errors[id]||{};
   state.errors[id]={id,a:a??null,t:Date.now(),count:(old.count||0)+1,known:false,set:old.set||q.tag};
 }
 const r={...w,t:Math.max(Date.now(),(state.log[0]?.t||0)+1),scheme:'paper',marks:{},sec:Math.floor(w.sec),done:Object.keys(w.a).length};
 updateTotals(r);
 state.log.unshift(r);state.work=null;resultFilter='all';resultID=r.t;save();nav('result?at='+r.t);
}
const metric=(k,v)=>`<div><strong>${v}</strong><span>${k}</span></div>`;
function results(){
 const r=selectedReport();
 if(!r)return empty('history','还没有练习记录','完成一组练习后可以查看解析。','nav:bank','前往题库');
 const qs=r.ids.map(id=>index[id]).filter(Boolean), totals=reportTotals(r);
 const wrong=qs.filter(q=>isLoss(r,q)),skipped=qs.filter(q=>r.a[q.id]==null);
 const hasPaper=qs.some(q=>q.key),self=qs.filter(q=>q.self).length;
 const filters=[['all','全部 '+qs.length]];
 if(totals.pending)filters.push(['pending','待自评 '+totals.pending]);
 if(totals.marked)filters.push(['marked','已自评 '+totals.marked]);
 if(wrong.length)filters.push(['wrong','错题 '+wrong.length]);
 if(!filters.some(([k])=>k===resultFilter))resultFilter='all';
 return pTitle('练习报告',safe(r.title),btn('nav:history',ic('history',18)+'练习记录','secondary'))+
 `<div class="box panel result-panel"><div class="metrics">
   ${metric(totals.pending?'已评得分':'练习得分',totals.max?`${totals.score}<small> / ${totals.max}</small>`:'—')}
   ${metric('正确率',pct(totals.correct,totals.graded))}
   ${hasPaper?metric('得分率',pct(totals.score,totals.max)):''}
   ${metric('答题用时',clock(r.sec))}
 </div>
 ${self?markSummary(r,totals):''}
 <div class="bar wrap"><span class="muted">${r.done} / ${qs.length} 题已答 · ${wrong.length} 道错题${skipped.length?' · 未答 '+skipped.length+' 道':''}</span><div class="row wrap">
 ${btn('retry:all','再练一次','secondary small')}
 ${skipped.length&&hasPaper?btn('retry:miss','补做未答 ('+skipped.length+')','secondary small'):''}
 ${wrong.length?btn('retry:wrong',`重练错题 (${wrong.length})`,'primary small'):''}</div></div>
 ${hasPaper?`<div class="bar wrap c-info">${btn('nav:papers',ic('left',15)+'返回 C 类真题','link')}${btn('examInfo','题源与评分说明','link')}</div>`:''}</div>`+
 `<section class="section"><div class="bar wrap"><h2>答案与解析</h2>${filters.length>1?seg(filters,resultFilter,'resultFilter'):''}</div>
 ${qs.map((q,i)=>{
    const a=r.a[q.id],ok=a===q.answer;
    if(resultFilter==='wrong'&&!isLoss(r,q)||resultFilter==='pending'&&!pendingMark(r,q)||resultFilter==='marked'&&!hasMark(r,q.id))return '';
    const status=q.self?selfStatus(r,q):chip(a==null?'未答':ok?'正确':'错误',ok?'green':a==null?'':'red');
    return `<article class="box panel answer"><h3>第 ${i+1} 题　${status}</h3>
      ${questionHeader(q)}${stem(q)}
      ${q.key||q.ori?'':`<div class="miniopts">${q.opts.map((x,j)=>`<span class="${q.answer===j?'greenTxt':a===j?'redTxt':''}">${options[j]}. ${safe(x)}</span>`).join('')}</div>`}
      ${explain(q,a)}${q.self?markActions(r,q):''}</article>`
 }).join('')}</section>`
}
function seg(args,active,action){return `<div class="seg">${args.map(([k,t])=>btn(action+':'+k,t,k===active?'on':'',`aria-pressed="${k===active}"`)).join('')}</div>`}
function historyPage(){
 const rs=[...state.log,...state.reviews].sort((a,b)=>b.t-a.t);
 return pTitle('练习记录','本设备的答题与批改报告',btn('data',ic('download',17)+'备份与恢复','secondary'))+
 (rs.length?`<div class="box list">${rs.map(r=>btn((r.ids?'result':'report')+':'+r.t,`${tile(r.ids?'file':'magic',r.ids?'blue':'purple')}<span class="grow"><b>${safe(r.title)}</b><small>${new Date(r.t).toLocaleString('zh-CN',{hour12:false})}${r.ids?' · 用时 '+clock(r.sec)+pendingText(r):' · '+safe(r.engine)}</small></span><b>${r.ids&&!maxPoints(r)?(r.done?'待自评':'未计分'):r.score+' / '+(r.ids?maxPoints(r):r.max)}</b>${ic('right',16)}`,'bookrow')).join('')}</div>`:empty('history','还没有练习记录','交卷或完成写译批改后，报告会保存在这里。','nav:bank','开始练习'))
}


let track=0,playing=null,lineIndex=0,loading=false,lastListen=0,loop=false,one=false,rate=1,showCN=true,follow=true,wordInfo;
const lexWords=s=>s.replace(/[a-z]+/gi,m=>`<span class="word" data-word="${m.toLowerCase()}">${m}</span>`);
function listen(){
 const lesson=lessons[track];lineIndex=0;
 return pTitle('听力专项','逐句精听，点击或划选字幕查词。',external(materials,'官方音频资料','secondary'))+
 `<div class="split listening"><section class="box listenbox">
 <div class="player"><div class="row tracktitle">${art(1)}<div class="grow"><h2>${lesson.name}</h2><p>${lesson.cn} · ${lesson.kind} · 原创合成语音</p></div></div>
 <audio id="voice" preload="auto" src="assets/listen${track}.mp3"></audio>
 <div class="row seek"><span id="cur">00:00</span><input aria-label="音频进度" id="seek" type="range" min="0" max="${lesson.dur}" step=".01" value="0"><span>${clock(lesson.dur)}</span></div>
 <div class="transport">${field('rate',[.65,.8,1,1.2,1.5].map(x=>[x,x+'×']),rate,'播放速度')}<div class="row">${iconBtn('jump:-1','prev','上一句')}${iconBtn('play','play','播放','playbtn')}${iconBtn('jump:1','next','下一句')}</div>${btn('loop',ic('repeat',17)+'单句循环','link '+(loop?'':'dim'),'id="loop" aria-pressed="'+loop+'"')}</div></div>
 <div class="bar captionhead"><h3>听力原文</h3><div class="row">${btn('follow','自动跟随','link '+(follow?'':'dim'),'id="follow" aria-pressed="'+follow+'"')}${btn('cn',showCN?'隐藏译文':'显示译文','link','id="cn"')}</div></div>
 <div class="lines ${showCN?'':'hideCN'}">${lesson.lines.map(([t,en,cn,v],i)=>`<div class="line ${!i?'live':''}" data-line="${i}">${btn('line:'+i,ic('play',13)+clock(t),'lineplay',`title="单独播放第 ${i+1} 句"`)}<div><p lang="en">${lexWords(en)}</p><p class="cn">${cn}</p></div></div>`).join('')}</div>
 <div class="bar tail wrap"><small>点击时间可单独播放一句</small>${btn('listenTest','做听力练习','primary small')}</div></section>
 <aside class="box panel side"><h2>精听列表</h2><div class="playlist">${lessons.map((l,i)=>btn('track:'+i,`${tile(i===track?'speaker':'listen',i===track?'purple':'gray',19)}<span><b>${l.cn}</b><small>${l.kind} · ${clock(l.dur)}${state.listen[i]?.done?' · 已听完':''}</small></span>`,'playrow '+(i===track?'current':''))).join('')}</div>
 <div class="rule"></div><div class="bar"><label for="auto">查词自动收录</label><input type="checkbox" role="switch" id="auto" ${state.auto?'checked':''}></div><p class="muted micro">生词按听力篇目自动分组，可在生词本调整。</p>${btn('nav:words','查看生词本','secondary full')}</aside></div>`
}
function saveListen(){
 if(!playing)return;const p=playing.currentTime;if(p===0&&!lastListen&&!playing.ended)return;
 if(lastListen){state.visits[dateKey()]=(state.visits[dateKey()]||0)+Math.max(0,(Date.now()-lastListen)/1000);lastListen=playing.paused?0:Date.now()}
 state.listen[track]={time:playing.ended?0:p,done:!!(state.listen[track]?.done||playing.ended||p>=lessons[track].dur-.25)};save()
}
function stopAudio(){
 if(playing){saveListen();playing.pause();playing.ontimeupdate=playing.onpause=playing.onplaying=playing.onloadedmetadata=playing.onended=null;playing=null}
 lastListen=0;one=false;
}
function highlight(i,scroll=true){
 if(!playing||!$('.lines'))return;
 lineIndex=i;
 $$('.line').forEach((l,j)=>l.classList.toggle('live',i===j));
 if(follow&&scroll){const el=$('.line.live'),box=$('.lines');box.scrollTo({top:el.offsetTop-box.clientHeight/3,behavior:'smooth'})}
}
function syncAudio(){
 if(!playing||!$('#seek'))return;
 const t=playing.currentTime,l=lessons[track],j=l.lines.findLastIndex(s=>s[0]<=t+.007);
 $('#cur').textContent=clock(t);$('#seek').value=t;$('#seek').style.setProperty('--pos',Math.min(t/l.dur*100,100)+'%');
 if((loop||one)&&!playing.paused&&t>=(l.lines[lineIndex+1]?.[0]??l.dur)-.04){
  if(one&&!loop){one=false;playing.pause()}playing.currentTime=l.lines[lineIndex][0];return
 }
 if(j>=0&&j!==lineIndex)highlight(j);
 if(lastListen&&Date.now()-lastListen>6000)saveListen()
}
function resumeAudio(){if(playing)playing.play().catch(e=>{if(e.name!=='AbortError')toast('音频暂时无法播放，请联网重新打开。')})}
function seekLine(i,single=false){if(!playing)return;one=single;const l=lessons[track];i=Math.max(0,Math.min(i,l.lines.length-1));highlight(i);playing.currentTime=l.lines[i][0];resumeAudio()}
function setupAudio(){
 const a=playing=$('#voice');
 const update=()=>{if(!$('#app .playbtn')||a!==playing)return;$('.playbtn').innerHTML=ic(a.paused?'play':'pause',24);$('.playbtn').setAttribute('aria-label',a.paused?'播放':'暂停');$('.playbtn').title=a.paused?'播放':'暂停'};
 a.onloadedmetadata=()=>{const s=state.listen[track];if(s?.time>0&&s.time<a.duration-.2)a.currentTime=s.time;a.playbackRate=rate;syncAudio()};
 a.ontimeupdate=syncAudio;a.onplaying=()=>{lastListen=Date.now();update()};a.onpause=()=>{saveListen();update()};
 a.onended=()=>{if(loop)return seekLine(lineIndex);state.listen[track]={time:0,done:true};save();update();$('.playrow.current small').textContent=lessons[track].kind+' · '+clock(lessons[track].dur)+' · 已听完'};
 $('#seek').oninput=e=>{one=false;let t=+e.target.value;highlight(Math.max(0,lessons[track].lines.findLastIndex(s=>s[0]<=t)));a.currentTime=t;syncAudio()};a.playbackRate=rate;
}
function wordDialog(text,line){
 const phrase=text.toLowerCase().trim().replace(/[^a-z ]/g,'').replace(/\s+/g,' ');if(!phrase||phrase.length>190)return;
 const l=lessons[track],entry=l.lines[line];if(!entry)return;playing?.pause();
 const trans=lexicon[phrase]||(entry[1].toLowerCase().replace(/[^a-z ]/g,'').trim()===phrase?entry[2]:phrase.split(' ').map(w=>lexicon[w]||w).join(' · '));
 wordInfo={id:'w'+Date.now(),word:phrase,trans,en:entry[1],zh:entry[2],set:l.cn,t:Date.now(),known:false};
 if(state.auto)collectWord(false);
 const exists=state.words.find(w=>w.word===phrase);
 dialog('划词翻译',`<div class="worddisplay"><h2>${safe(phrase)}</h2>${iconBtn('speak','speaker','朗读这个词')}</div><p class="meaning">${safe(trans)}</p>${trans.includes(' · ')?'<small>逐词释义，请结合下方整句译文理解。</small>':''}<div class="quote">${entry[1]}<p>${entry[2]}</p></div><div class="bar wrap">${btn('close','返回精听','secondary')}${exists?btn('nav:words',ic('check',16)+'已加入生词本','secondary'):btn('collect',ic('plus',16)+'加入生词本','primary')}</div>`)
}
function collectWord(notify=true){
 if(!wordInfo)return;
 if(!state.words.some(w=>w.word===wordInfo.word)){state.words.unshift({...wordInfo});save()}
 if(notify){modal.close();toast('已收录到「'+wordInfo.set+'」')}
}
let selectionWait=0;
document.addEventListener('pointerup',e=>{
 if(here()!=='listen'||modal.open)return;let l=e.target.closest('.line');if(!l||e.target.closest('.lineplay'))return;
 const s=window.getSelection(),txt=s?.toString().trim();
 if(txt&&l.contains(s.anchorNode)&&l.contains(s.focusNode)&&/[a-z]/i.test(txt)){selectionWait=Date.now();wordDialog(txt,+l.dataset.line);s.removeAllRanges()}
});
function say(t){if(!('speechSynthesis'in window))return toast('当前浏览器不支持单词朗读');speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.88;u.onerror=()=>toast('设备暂无可用英文语音');speechSynthesis.speak(u)}
let bookFilter='',mistakeReason='',mistakeType='',mastered='todo',cardIds=[],ci=0,flipped=false,editing=null;
const bookTabs=(k)=>seg([['notes','复习概览'],['errors','错题本'],['words','生词本']],k,'nav');
function notes(){
 const weak={};
 for(let r of state.log)for(let id of r.ids){const q=index[id];if(!q||!canScore(r,q)||(q.key&&!q.self&&r.a[id]==null))continue;const m=weak[q.tag]??={total:0,error:0};m.total++;if(isLoss(r,q))m.error++}
 const sorted=Object.entries(weak).filter(([k,m])=>m.error).sort((a,b)=>b[1].error/b[1].total-a[1].error/a[1].total||b[1].error-a[1].error);
 return pTitle('复习本','按考点回顾错题，按合集巩固词汇。',bookTabs('notes'))+
 `<div class="split"><section>${hbar('薄弱考点')}${sorted.length?`<div class="box panel"><small>按历史错误率排序。已自评题未得满分按失分统计，待评题不计入。</small>${sorted.map(([k,m])=>`<div class="weak"><div class="grow"><div class="bar"><b>${safe(k)}</b><small>错 ${m.error} / ${m.total} 题　${pct(m.error,m.total)}</small></div><div class="testbar"><i style="width:${100*m.error/m.total}%"></i></div></div>${btn('weak:'+k,'针对练习','secondary small')}</div>`).join('')}</div>`:empty('target','目前没有薄弱考点','交卷后，出错的考点会按错误率排列。','nav:bank','去做题')}</section><aside>${hbar('我的合集')}${notebooks()}</aside></div>`
}
function getItems(k){return (k==='words'?state.words:Object.values(state.errors).filter(s=>index[s.id])).sort((a,b)=>b.t-a.t)}
function selectedItems(k){return getItems(k).filter(e=>(!bookFilter||e.set===bookFilter)&&
 (k==='words'||((!mistakeReason||e.reason===mistakeReason)&&(!mistakeType||index[e.id].type===mistakeType)))&&(mastered==='all'||e.known===(mastered==='done')))}
function bookPage(k){
 const words=k==='words',items=getItems(k);
 const choices=uniq([...items.map(it=>it.set),...state.sets]);if(!choices.includes(bookFilter))bookFilter='';
 const reasons=uniq(items.map(it=>it.reason).filter(Boolean)),types=words?[]:uniq(items.map(it=>index[it.id].type));
 if(!reasons.includes(mistakeReason))mistakeReason='';
 if(!types.includes(mistakeType))mistakeType='';
 const list=selectedItems(k);
 return pTitle(words?'生词本':'错题本',words?'查词时保存释义和原句，可用闪卡复习。':'按题型、错因或合集复习。自评题可随时修改分数和订正笔记。',bookTabs(k))+
 `<section class="box panel bar wrap book-filters"><div class="row wrap">
 ${words?'':field('mistakeType',[['','全部题型'],...types],mistakeType,'按题型筛选')}
 ${!reasons.length?'':field('mistakeReason',[['','全部错因'],...reasons],mistakeReason,'按错因筛选')}
 ${field('set',[['','全部合集'],...choices],bookFilter,'选择合集')}${field('status',[['todo','待复习'],['done','已掌握'],['all','全部状态']],mastered,'掌握情况')}${btn('newSet',ic('plus',16)+'新建合集','link')}</div>${btn('review',words?'闪卡复习 · '+list.length:'重练本组 · '+list.length,'primary small',list.length?'':'disabled')}</section>
 <div class="section">${list.length?list.map(e=>`<article class="box panel record"><div class="bar wrap">${btn('editSet:'+e.id,ic('folder',16)+safe(e.set)+ic('down',14),'link')}<div class="row">${!words&&e.count?`<small>累计错 ${e.count} 次</small>`:''}${btn('known:'+e.id,ic(e.known?'loop':'check',16)+(e.known?'移回待复习':'标为掌握'),'secondary small')}${iconBtn('delete:'+e.id,'trash','删除记录')}</div></div>
 ${words?`<div class="row"><h2>${safe(e.word)}</h2>${iconBtn('read:'+e.id,'speaker','朗读单词')}</div><p class="meaning">${safe(e.trans)}</p><div class="quote">${safe(e.en)}<p>${safe(e.zh)}</p></div>`:`${questionHeader(index[e.id])}${mistakeSummary(index[e.id],e)}${stem(index[e.id])}<details><summary>查看答案与解析</summary>${explain(index[e.id],e.a)}</details>${btn('single:'+e.id,'重做这道题','link')}`}</article>`).join(''):empty(words?'word':'error',items.length?'当前筛选下没有内容':words?'还没有生词':'还没有错题',words?'在听力字幕中点选或划选词汇，即可收录。':'交卷后，错题会按考点归档。',words?'nav:listen':'nav:bank',words?'去精听':'去练习')}</div>`
}
function setDialog(id){
 editing=id||null;const item=getItems(here()).find(i=>i.id===id);
 dialog(id?'移动到合集':'新建合集',`<form id="setForm">${item?field('moveSet',[['','选择已有合集'],...uniq([...getItems(here()).map(i=>i.set),...state.sets])],item.set,'已有合集'):''}<label class="formlabel">${item?'或新建合集':'合集名称'}<input id="newSet" placeholder="例如，考前一周" maxlength="22" ${!item?'required':''}></label><button class="primary full">保存</button></form>`);
 $('#setForm').onsubmit=e=>{e.preventDefault();const val=$('#newSet').value.trim()||$('[data-f=moveSet]')?.value;if(!val)return toast('请填写合集名');if(!state.sets.includes(val))state.sets.push(val);if(item)item.set=val;save();modal.close();if(item)bookFilter='';render(false);toast('已保存合集「'+val+'」')}
}
function flashcards(){
 const item=state.words.find(w=>w.id===cardIds[ci]);
 if(!item)return empty('check','本轮复习完成','已掌握的词可以在生词本的「已掌握」中查看。','nav:words','回到生词本');
 return pTitle('闪卡复习',`第 ${ci+1} / ${cardIds.length} 张`,btn('nav:words','退出复习','secondary'))+
 `<div class="box cardpage"><div class="row"><h1>${safe(item.word)}</h1>${iconBtn('read:'+item.id,'speaker','发音')}</div><p>${safe(item.en)}</p>${flipped?`<h2>${safe(item.trans)}</h2><p>${safe(item.zh)}</p><div class="row">${btn('flash:no','再复习','secondary')}${btn('flash:yes','已掌握','primary')}</div>`:btn('flip','查看释义','primary')}</div>`
}


let promptID=0,reportID=0;
function ai(){
 const p=prompts[promptID],v=state.drafts[promptID]||'';
 return pTitle('AI 批改','完成一篇练习，获取估分、逐句点评和修改建议。',btn('nav:history',ic('history',18)+'批改记录','secondary'))+
 `<div class="split writing"><section class="box panel"><div class="bar wrap">${seg(Object.entries(tags),p.type,'type')}${chip(p.max+' 分制','purple')}</div>
 <div class="prompt">${field('prompt',prompts.map((q,i)=>[i,q]).filter(x=>x[1].type===p.type).map(([i,q])=>[i,q.title]),promptID,'练习题目')}<div lang="${p.type==='zh'?'zh':'en'}">${safe(p.prompt)}</div></div>
 <textarea maxlength="4800" spellcheck="true" id="answer" aria-label="你的作答" placeholder="在这里输入${p.type==='write'?'英文作文':p.type==='en'?'中文译文':'英文译文'}…" lang="${p.type==='en'?'zh-CN':'en'}">${safe(v)}</textarea>
 <div class="bar wrap"><small id="wordCount">${countAnswer(p,v)} ${p.type==='en'?'字':'词'} · 草稿自动保存</small>${btn('grade',ic('magic',18)+'提交批改','primary','id="grade"')}</div></section>
 <aside class="box panel side"><h2>批改说明</h2><div class="rubric">${(p.type==='write'?[['回应题目','是否回应各项任务要求，篇幅是否充分。'],['表达与组织','论点、例证及衔接是否清楚。'],['语言运用','检查搭配、词形、句法及标点。']]:[['信息覆盖','检查关键信息与限定语是否遗漏。'],['语义衔接','对照原文中的逻辑关系与语序。'],['语言表达','检查常见语法和表达问题。']]).map(([t,x])=>`<div><b>${t}</b><p>${x}</p></div>`).join('')}</div><div class="notice"><b>设备端批改</b><p>小型 KNN 模型结合关键词和语法规则估分。${p.type!=='en'?'浏览器已有可用语言模型时会补充英文反馈。':''}同义表达和复杂语义可能误判，结果仅供练习。</p></div></aside></div>`;
}
async function grade(){
 if(loading)return;
 const text=$('#answer').value.trim(),id=promptID,p=prompts[id];
 if(!text||countAnswer(p,text)<1){toast(p.type==='en'?'请先输入中文译文':'请先输入英文作答');return $('#answer').focus()}
 loading=true;const button=$('#grade');button.disabled=true;button.textContent='正在批改…';
 try{
 const r=assess(id,text),extra=await Promise.race([supplement(r),new Promise(resolve=>setTimeout(()=>resolve(null),13500))]);if(extra)Object.assign(r,extra);
 state.reviews.unshift(r);reportID=r.t;save();
 if(button.isConnected&&$('#answer').value.trim()===text)nav('report');else toast('批改已完成，已存入练习记录。');
 }catch(e){toast('这次批改未完成，草稿已保留。')}finally{loading=false;button.disabled=false;button.textContent='提交批改'}
}
function report(){
 let r=state.reviews.find(v=>v.t===reportID)||state.reviews[0];if(!r)return empty('magic','暂无批改','提交作文或译文后即可查看。','nav:ai','去批改');
 const p=prompts[r.id],writing=p.type==='write';
 return pTitle('批改报告',safe(r.title),btn('revise:'+r.t,ic('edit',17)+'修改作答','primary'))+
 `<section class="box panel"><div class="metrics">${metric('参考得分',`${r.score}<small> / ${r.max}</small>`)}${metric('识别到的要点',`${r.matched}<small> / ${r.terms}</small>`)}${metric('作答长度',r.n+(p.type==='en'?' 字':' 词'))}</div><small>${safe(r.engine)} · 仅供练习，未经过官方评分校准</small><details><summary>原题与我的作答</summary><p>${safe(p.prompt)}</p><p class="model">${safe(r.original)}</p></details></section>
 <div class="split section"><section>${hbar('逐句点评')}<div class="box panel comments">${r.notes.map((x,i)=>`<div><span>${i+1}</span><div><b>${safe(x.s)}</b><p>${safe(x.text)}</p>${x.extra?`<p lang="en">${safe(x.extra)}</p>`:''}</div></div>`).join('')}</div></section><aside>${hbar('修改建议')}<div class="box panel"><ul class="tips">${r.tips.map(t=>`<li>${safe(t)}</li>`).join('')}</ul></div></aside></div>
 <section class="section">${hbar(writing?'参考范文':'参考译文')}<div class="box panel model">${safe(r.model)}</div></section>`;
}
let installEvent;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
function installDialog(){
 dialog('安装听芽',`<div class="row appbadge"><img src="assets/mark.svg" alt="" width="55"><div><h3>听芽 · NECCS</h3><small>可安装的 Web App</small></div></div>${installEvent?btn('nativeInstall','立即安装','primary full'):''}
 <h3>iPhone 或 iPad</h3><p>在 Safari 打开本页，轻点分享，选择「添加到主屏幕」，如有「作为网页 App 打开」选项请开启，然后点「添加」。</p><h3>Android 或电脑</h3><p>用 Chrome 或 Edge 打开本页，在浏览器菜单中选择「安装应用」或「添加到主屏幕」。首次使用需联网加载应用和音频。</p>
 <p>学习记录保存在当前浏览器。更换设备前，请先备份。</p><div class="row wrap">${btn('copy','复制应用网址','primary')}${btn('data','备份与恢复','secondary')}</div>`)
}
function profile(){
 dialog('个人设置',`<form id="profile"><label class="formlabel">昵称<input id="name" required value="${safe(state.name)}" maxlength="12"></label><label class="formlabel">每日答题目标<input id="goal" required min="1" max="200" value="${state.goal}" type="number"></label><button class="primary full">保存设置</button></form><div class="list">${[['nav:history','history','练习记录'],['install','mobile','安装到手机或电脑'],['data','download','备份与恢复'],['sourceInfo','info','题目与来源']].map(([a,i,t])=>btn(a,ic(i,18)+`<span class="grow">${t}</span>`+ic('right',15),'bookrow')).join('')}</div>`);
 $('#profile').onsubmit=e=>{e.preventDefault();const n=$('#name').value.trim();if(!n)return toast('请填写昵称');state.name=n;state.goal=+$('#goal').value;save();modal.close();render(false);toast('设置已更新')}
}
function exportStudy(){
 const blob=new Blob([JSON.stringify({app:'tingya-neccs',version:3,state})],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='听芽备份-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)
}
let incoming=null;
function validateData(v){
 if(v.app!=='tingya-neccs'||v.version!==3)throw Error();
 const s=v.state;
 function check(o){if(o&&typeof o==='object')for(const [k,val] of Object.entries(o)){if(['__proto__','constructor','prototype'].includes(k))throw Error();check(val)}}
 check(s);
 if(!Object.hasOwn(groupNames,s.group)||typeof s.name!=='string'||!Number.isInteger(s.goal)||s.goal<1||s.goal>200)throw Error();
 for(const k of ['errors','drafts','visits','listen'])if(!s[k]||typeof s[k]!=='object')throw Error();
 if(![s.log,s.sets,s.words,s.reviews].every(Array.isArray))throw Error();
 for(const work of [...s.log,...s.work?[s.work]:[]])if(!work.ids?.length||!work.ids.every(x=>Object.hasOwn(index,x))||!work.ids[work.i]||!Array.isArray(work.flag)||!work.a||!Number.isFinite(work.sec))throw Error();
 for(const obj of [...s.words,...Object.values(s.errors)])if(typeof obj.set!=='string'||!/^[a-zA-Z0-9-]+$/.test(obj.id)||typeof obj.known!=='boolean')throw Error();
 for(const word of s.words)if(typeof word.word!=='string')throw Error();
 for(const q of Object.values(s.errors))if(!Object.hasOwn(index,q.id))throw Error();
 for(const r of s.reviews)if(!Number.isInteger(r.id)||!prompts[r.id]||!Array.isArray(r.tips)||!Array.isArray(r.notes)||!Number.isInteger(r.max)||!Number.isFinite(r.matched)||!Number.isFinite(r.terms)||!Number.isFinite(r.n))throw Error();
 for(const r of [...s.log,...s.reviews])if(!Number.isFinite(r.score)||!Number.isFinite(r.t))throw Error();
 if(!Object.values(s.visits).every(Number.isFinite)||!Object.values(s.drafts).every(t=>typeof t==='string'))throw Error();
 for(const w of [...s.log,...s.work?[s.work]:[]]){
  if(!Number.isInteger(w.i)||w.ids.some(id=>typeof id!=='string')||!w.ids.every(id=>w.a[id]==null||(index[id].opts.length?(Number.isInteger(w.a[id])&&w.a[id]>=0&&w.a[id]<index[id].opts.length):(typeof w.a[id]==='string'&&w.a[id].length<=12000))))throw Error();
  if(s.log.includes(w))validateMarks(w);else if(w.scheme||w.marks)throw Error();
  if(s.log.includes(w)&&(!Number.isInteger(w.done)||w.done<0||w.done>w.ids.length))throw Error();
 }
 for(const a of Object.values(s.errors))if(!Number.isFinite(a.count))throw Error();
 if(!s.sets.every(v=>typeof v==='string')||!s.reviews.every(r=>r.notes.every(n=>n&&typeof n.text==='string'&&typeof n.s==='string')))throw Error();
 refreshMarkedReports(s);return Object.assign(fresh(),s)
}
function dataDialog(){
 dialog('备份与恢复',`<p>导出答题进度、作答内容、自评分数、订正笔记、报告和合集为一个文件。在另一台设备导入即可继续练习。请妥善保管备份。</p><div class="actions">${btn('export',ic('download',17)+'导出备份','primary')}${btn('import',ic('upload',17)+'导入备份','secondary')}</div><input id="backup" type="file" accept="application/json,.json" hidden>`)
 $('#backup').onchange=async e=>{
  try{const f=e.target.files[0];if(!f)return;if(f.size>5500000)throw Error();incoming=validateData(JSON.parse(await f.text()));
    dialog('确认恢复备份',`<p>备份含 ${incoming.log.length} 次答题、${incoming.reviews.length} 次批改、${incoming.words.length} 个生词。恢复将覆盖本设备现有记录。</p><div class="row wrap">${btn('export','先导出现有记录','secondary')}${btn('restore','确认覆盖','danger')}</div>`)
  }catch{toast('无法识别这个文件，请选择由听芽导出的备份。')}
 }
}
function navigate(arg){
 if(arg==='write'||arg==='translate'){promptID=arg==='write'?0:3;arg='ai'}
 if(arg==='words'||arg==='errors'){bookFilter='';mistakeReason='';mistakeType='';mastered='todo'}
 nav(arg);
}
function run(action){
 const [k,x,y]=action.split(':'),w=state.work,page=here(),q=w?index[w.ids[w.i]]:null;
 switch(k){
 case 'nav':return navigate(x);
 case 'close':marking=null;return modal.close();
 case 'mark':case 'collectMark':return openMark(x,null,k==='collectMark');
 case 'openMark':return openMark(y,+x);
 case 'preset':$('#markPoints').value=x;return markInput($('#markPoints'));
 case 'saveMark':case 'saveNext':return commitMark(k==='saveNext');
 case 'clearMark':return commitMark(false,true);
 case 'matchMarks':return reviewMatches();
 case 'confirmMatches':return confirmMatches(x);
 case 'resultFilter':resultFilter=x;return render(false);
 case 'group':return dialog('选择竞赛组别',`<p>切换后会保留所有组别的练习记录。</p>${Object.entries(groupNames).map(([key,t])=>btn('choose:'+key,`<b>${key} 类</b><span class="grow">${t}</span>${key===state.group?ic('check',18):''}`,'bookrow '+(key===state.group?'accent':''))).join('')}<p class="micro muted">具体参赛资格请以 ${external(official,'大英赛官网')} 和所在学校通知为准。</p>`);
 case 'choose':state.group=x;save();filters={year:'',type:'',tag:'',source:''};modal.close();if(['test','result','papers'].includes(page))nav('bank');else render(false);return;
 case 'goal':dialog('每日答题目标',`<form id="goalForm"><label class="formlabel">每天完成几道题<input id="newGoal" value="${state.goal}" min="1" max="200" type="number" required></label><button class="primary full">保存目标</button></form>`);$('#goalForm').onsubmit=e=>{e.preventDefault();state.goal=+$('#newGoal').value;save();modal.close();render(false);toast('目标已更新')};return;
 case 'profile':return profile();
 case 'data':return dataDialog();
 case 'export':return exportStudy();
 case 'import':return $('#backup').click();
 case 'restore':if(incoming){updateTiming();stopAudio();state=incoming;incoming=null;save(true);nav('home');toast('已恢复备份')}return;
 case 'install':return installDialog();
 case 'nativeInstall':if(installEvent){installEvent.prompt();installEvent=null;modal.close()}return;
 case 'copy':{const url=location.href.split('#')[0].split('?')[0];return navigator.clipboard?.writeText(url).then(()=>toast('已复制应用网址')).catch(()=>dialog('应用网址',`<p>${safe(url)}</p>`))??dialog('应用网址',`<p>${safe(url)}</p>`)}
 case 'sourceInfo':return dialog('题目与来源',`<p>${btn('nav:papers','2015–2020 年 C 类历年真题','link')} 共 12 套，可直接在站内读题作答。填空、简答、改错、写译等题型自评，另有评分说明。</p><p>其他题库含 ${BANK.filter(q=>q.source==='真题节选').length} 道短题原文节选、${BANK.filter(q=>q.source==='真题改编').length} 道按历年考点编写的练习，以及 ${BANK.filter(q=>!q.year).length} 道原创专项题。另有 ${originals.length} 个对照原卷题号的答题位，与上述练习的考点有重叠。组别决定历年题目，专项题四类通用。</p><p>原题保留题干和选项，统一了空格与标点。改编题用新语境检验相关考点，答案及解析针对本站题目。可在每道历年题旁查阅原卷。</p><p>其他题库每题 1 分，未答计错。成绩仅反映本组练习。听力来自原创脚本与合成语音。写译小模型按示例评分特征估算，未使用官方阅卷数据。</p><div class="row wrap">${external(refBase,'南京大学站点原卷')}${external('https://mtistudy.com/neccs/','MTIStudy')}${external(materials,'大英赛官网资料')}</div>`);
 case 'examPreview':return previewExam(x);
 case 'examPart':{
   const p=cPapers.find(p=>p.key===x);
   return startTest(p.questions.filter(q=>q.part===+y),p.title+' · '+examTypes[+y]);
 }
 case 'examStart':return startExam(x,y);
 case 'examReset':examFilter=examDefault();return render(false);
 case 'examInfo':return aboutExams();
 case 'examFile':return $('#examFile').click();
 case 'examZoom':{
   const el=$('#examScan'),top=el.scrollTop/Math.max(1,el.scrollHeight);
   applyZoom(!el.classList.contains('zoom'));el.scrollTop=top*el.scrollHeight;return;
 }
 case 'quick':return quick();
 case 'paper':return startTest((page==='home'?groupBank():subset()).filter(q=>q.code===x),(page==='bank'&&bankView==='original'?'原卷对照 · ':'')+papers[x].title);
 case 'confirmStart':return pending?.();
 case 'bankview':bankView=x;filters={year:'',type:'',tag:'',source:''};return render(false);
 case 'resetFilter':case 'exact':filters={year:'',type:'',tag:'',source:k==='exact'?'真题节选':''};return render(false);
 case 'alltest':return startTest(subset(),`${bankView==='original'?'原卷对照 · ':''}${state.group} 类 · ${filters.tag||filters.type||filters.source||'综合练习'}`);
 case 'mode':mode=x;return render();
 case 'select':{const id=w.ids[+x];if(!Number.isInteger(+y)||+y<0||+y>=index[id].opts.length)return;if(w.a[id]===+y)delete w.a[id];else w.a[id]=+y;save();
 const currentAudio=$('.testaudio'),pos=currentAudio?.currentTime,active=currentAudio&&!currentAudio.paused;
 if(currentAudio)currentAudio.pause();render(false);if(pos&&$('.testaudio')){$('.testaudio').currentTime=pos;if(active)$('.testaudio').play().catch(()=>{})}return}
 case 'flag':if(w.flag.includes(q.id))w.flag=w.flag.filter(id=>id!==q.id);else w.flag.push(q.id);save();return render(false);
 case 'goto':case 'move':w.i=Math.min(w.ids.length-1,Math.max(0,k==='goto'?+x:w.i+(+x)));mode='one';save();return render();
 case 'submit':{let missing=w.ids.length-Object.keys(w.a).length;if(!missing)return finish();return dialog('还有 '+missing+' 题未作答',`<p>${w.ids.some(id=>index[id].key)?'未答笔试客观题计零。未评分的自评题和跳过的听力暂不计分，可在报告中补做或补评。':'交卷后，未答题将按错误计入本次成绩，并收入错题本。'}</p><div class="row wrap">${btn('goMissing','继续答题','secondary')}${btn('finish','确认交卷','primary')}</div>`)}
 case 'goMissing':modal.close();w.i=w.ids.findIndex(id=>w.a[id]==null);mode='one';return render();
 case 'finish':return finish();
 case 'result':resultID=+x;resultFilter='all';return nav('result?at='+x);
 case 'retry':{const r=selectedReport();return startTest(r.ids.map(id=>index[id]).filter(i=>x==='all'||(x==='miss'?r.a[i.id]==null:isLoss(r,i))),x==='all'?r.title:x==='miss'?'补做未答':'错题重练')}
 case 'track':stopAudio();track=+x;return nav('listen');
 case 'play':one=false;if(playing.paused){if(playing.ended)playing.currentTime=0;resumeAudio()}else playing.pause();return;
 case 'jump':return seekLine(lineIndex+(+x));
 case 'line':return seekLine(+x,true);
 case 'loop':loop=!loop;one=false;$('#loop').classList.toggle('dim',!loop);$('#loop').setAttribute('aria-pressed',loop);return;
 case 'follow':follow=!follow;$('#follow').classList.toggle('dim',!follow);$('#follow').setAttribute('aria-pressed',follow);if(follow)highlight(lineIndex);return;
 case 'cn':showCN=!showCN;$('.lines').classList.toggle('hideCN',!showCN);$('#cn').textContent=showCN?'隐藏译文':'显示译文';return;
 case 'listenTest':return startTest(BANK.filter(q=>q.track===track),lessons[track].cn);
 case 'speak':return say(wordInfo.word);
 case 'collect':return collectWord();
 case 'read':return say(state.words.find(w=>w.id===x).word);
 case 'weak':{
   const seen=new Set(state.log.flatMap(r=>r.ids.filter(id=>index[id].tag===x&&isLoss(r,index[id]))));
   const qs=Object.values(index).filter(q=>q.tag===x&&(seen.has(q.id)||(!q.ori&&(!q.key||q.part===1)&&(q.group===state.group||q.group==='通用'))));
   return startTest(qs.sort((a,b)=>Number(seen.has(b.id))-Number(seen.has(a.id))),x+' · 针对练习');
 }
 case 'editSet':return setDialog(x);
 case 'newSet':return setDialog('');
 case 'known':{const i=getItems(page).find(o=>o.id===x);i.known=!i.known;save();render(false);toast(i.known?'已标为掌握':'已移回待复习');return}
 case 'delete':return dialog('移除记录',`<p>确定从${page==='words'?'生词本':'错题本'}中移除这条记录吗？练习报告不受影响。</p><div class="actions">${btn('close','取消','secondary')}${btn('remove:'+x,'移除','danger')}</div>`);
 case 'remove':if(page==='words')state.words=state.words.filter(w=>w.id!==x);else removeSelfError(x);save();modal.close();bookFilter='';return render(false);
 case 'single':return startTest([index[x]],'单题巩固');
 case 'review':if(page==='errors')return startTest(selectedItems(page).map(e=>index[e.id]),bookFilter||'错题重练');cardIds=selectedItems(page).map(e=>e.id);ci=0;flipped=false;return nav('cards');
 case 'flip':flipped=true;return render(false);
 case 'flash':state.words.find(w=>w.id===cardIds[ci]).known=x==='yes';ci++;flipped=false;save();return render(false);
 case 'type':promptID=prompts.findIndex(p=>p.type===x);return render(false);
 case 'grade':return grade();
 case 'report':reportID=+x;return nav('report');
 case 'revise':{const r=state.reviews.find(r=>r.t===+x);promptID=r.id;state.drafts[promptID]=r.original;save();return nav('ai')}
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(b&&!b.disabled){run(b.dataset.a);return}
 const word=e.target.closest('[data-word]');if(word&&Date.now()-selectionWait>350&&!modal.open)wordDialog(word.dataset.word,+word.closest('.line').dataset.line)
});
document.addEventListener('change',e=>{
 const k=e.target.dataset.f,v=e.target.value;
 if(k==='previewPart')return previewExam(previewKey,+v);
 if(e.target.id==='examFile')return setExamFile(e.target.files?.[0]);
 if(k?.startsWith('exam-')){
   const field=k.slice(5);
   if(Object.hasOwn(examFilter,field)){
     examFilter[field]=v;
     if(field!=='tag')examFilter.tag='';
     return render(false);
   }
 }
 if(Object.hasOwn(filters,k)){filters[k]=v;if(k==='type'||k==='year')filters.tag='';return render(false)}
 if(k==='rate'){rate=+v;if(playing)playing.playbackRate=rate}
 if(k==='mistakeType'||k==='mistakeReason'){if(k==='mistakeType')mistakeType=v;else mistakeReason=v;return render(false)}
 if(k==='set'||k==='status'){if(k==='set')bookFilter=v;else mastered=v;render(false)}
 if(k==='prompt'){promptID=+v;render(false)}
 if(e.target.id==='auto'){state.auto=e.target.checked;save()}
});
document.addEventListener('input',e=>{
 if(modal.open&&e.target.closest?.('.mark-sheet'))return markInput(e.target);
 if(e.target.id==='examText')return recordExamText(e.target.value);
 if(e.target.id==='answer'){const v=e.target.value,p=prompts[promptID];state.drafts[promptID]=v;save();$('#wordCount').textContent=countAnswer(p,v)+(p.type==='en'?' 字':' 词')+' · '+(canSave?'草稿已保存':'未保存')}
});
document.addEventListener('keydown',e=>{
 if(modal.open||e.target.closest('input,select,textarea,button')||e.ctrlKey||e.metaKey||e.altKey)return;
 const w=state.work;
 if(here()==='test'&&w&&mode==='one'){
 const item=index[w.ids[w.i]],letters=item.key?item.opts.join(''):options.slice(0,item.opts.length);
 if(e.key.length===1&&letters.includes(e.key.toUpperCase()))run(`select:${w.i}:${letters.indexOf(e.key.toUpperCase())}`);
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')run(e.key==='ArrowLeft'?'move:-1':'move:1')
 }
 if(here()==='listen'&&e.code==='Space'){e.preventDefault();run('play')}
});
function render(top=true){
 if(modal.open)modal.close();const p=here();if(p!=='test')updateTiming();stopAudio();
 if(p==='result'&&location.hash.startsWith('#result?at=')){
   const t=Number(location.hash.slice(11));
   if(t!==resultID){resultID=t;resultFilter='all'}
 }
 if(!modal.open&&modal.querySelector?.('.c-preview,.mark-sheet,.matches')){marking=null;modal.innerHTML=''}
 const prev=p==='test'?scanState():null;
 const routes={home,bank,papers:paperBank,test,result:results,listen,notes,history:historyPage,words:()=>bookPage('words'),errors:()=>bookPage('errors'),cards:flashcards,ai,report};
 header(p);
 app.innerHTML=(trialMode?'<div class="bar wrap trial-note"><span><strong>自评体验</strong>　示例作答与正式记录隔离，刷新后重置。</span><a class="link" href="./#papers">退出体验</a></div>':'')+(Object.hasOwn(routes,p)?routes[p]:home)();document.body.dataset.page=p;
 setupExamView();restoreScan(prev);
 if(p==='listen')setupAudio();if(p==='install')installDialog();
 if(top)window.scrollTo(0,0)
}
window.addEventListener('hashchange',()=>render());
render();
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});

