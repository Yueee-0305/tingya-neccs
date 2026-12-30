'use strict';

const examTypes = ['听力理解','词汇与语法','完形填空','阅读理解','翻译','短文改错','智力测试','写作'];
const cPapers = [], cQuestions = [];
for (const key of Object.keys(examKeys).sort((a,b)=>b.localeCompare(a))) {
  const ref = examKeys[key], year = Number('20'+key.slice(0,2)), prelim = key[2]==='p';
  const code = `C${year}${prelim?'chu':'jue'}`, stage=prelim?'初赛':'决赛';
  const title = `${year} 年 C 类${stage}`;
  const url = refBase+'papers/'+code+'.html', answers=refBase+'files/C/'+code+'_ans.pdf#page='+ref.page;
  const layout = examCuts[key], first = year===2020?71:76;
  const breaks = [1,31,46,56,first,first+6,first+16,first+21];
  const count = first+22, questions=[];
  const paper = {key,code,year,stage,title,url,answers,count,questions};
  cPapers.push(paper);
  let block = 0;
  for(let n=1;n<=count;n++){
    const part = breaks.reduce((a,b,i)=>n>=b?i:a,0), offset=n-breaks[part];
    if(layout[n])block=n;
    const type=examTypes[part];
    let tag, letters='', solution='', why='';
    if(part===0){
      tag=n<=5?'短对话':n<=15?'长对话':n<=20?'新闻听力':n<=25||year<2017?'听写填空':'听力摘要';
      if(n<=20){
        letters=n>=6&&n<=10&&year>=2017?'TF':'ABCD';
        solution=ref.listen[offset];
      }else solution=ref.notes[n-21];
    }else if(part===1){
      [tag,why]=ref.hints[offset];
      letters=year===2019?'ABCDE':'ABCD';
      solution=ref.grammar[offset];
    }else if(part===2){
      tag='语境填词';solution=ref.cloze[offset];
    }else if(part===3){
      if(n<=60){
        tag=year<=2016?'阅读判断':'图表填空';
        if(year<=2016)letters='TF';
        solution=ref.first[offset];
      }else if(n<=65&&year<2020){
        tag='七选五';letters='ABCDEFG';solution=ref.link[n-61];
      }else if(n>=first-5){
        tag='摘要填空';solution=ref.summary[n-first+5];
      }else tag='阅读简答';
    }else if(part===4)tag=offset?'汉译英':'英译汉';
    else if(part===5){tag='篇章纠错';solution=ref.edits[offset]}
    else if(part===6){tag='逻辑与语言';solution=ref.iq[offset]}
    else tag=offset?'写作二':'写作一';
    const opts=Array.from(letters), answer=solution&&letters?letters.indexOf(solution):-1;
    const self=answer<0;
    const q={id:code+'-'+n, group:'C',stage,year,key,code,block,part,n,type,tag,opts,answer,self,
      source:'历年真题',title,url,answers,stem:`${tag} · 原卷第 ${n} 题`,ref:solution||'',why};
    questions.push(q);
    cQuestions.push(q);
  }
}

const examDefault=()=>({year:'',stage:'',type:'',tag:'',range:''});
let examFilter=examDefault();
const autoPaper=q=>!q.self&&q.part>0;
function matchesExam(q,ignoreTag=false){
  const {year,stage,type,tag,range}=examFilter;
  return (!year||+year===q.year)&&(!stage||stage===q.stage)&&(!type||type===q.type)&&
    (ignoreTag||!tag||q.tag===tag)&&(!range||(range==='written'?q.part!==0:range==='auto'?autoPaper(q):q.self));
}
const paperEntry=()=>`<a href="#papers" class="box c-entry">
  ${tile('file','blue',24)}<span class="grow"><strong>C 类历年真题</strong>
  <small>2015–2020 年 · 初赛与决赛共 12 套</small></span>
  <span class="row">进入题库 ${ic('right',16)}</span></a>`;
function paperBank(){
  const fieldOf=(k,title,values)=>field('exam-'+k,[['',title],...values],examFilter[k],title);
  const tags=uniq(cQuestions.filter(q=>matchesExam(q,true)).map(q=>q.tag));
  const seen=doneIds(), rows=cQuestions.filter(q=>matchesExam(q));
  const sets=cPapers.map(p=>[p,p.questions.filter(q=>matchesExam(q))]).filter(([,qs])=>qs.length);
  const filtered=examFilter.type||examFilter.tag||examFilter.range;
  return pTitle('C 类历年真题','2015–2020 年 · 12 套原卷 · '+cQuestions.length.toLocaleString('en-US')+' 题',
    btn('nav:bank',ic('left',16)+'全部题库','secondary small'))+
    `<section class="box panel c-toolbar">
      <div class="filters">
      ${fieldOf('year','全部年份',uniq(cPapers.map(p=>p.year)).map(y=>[y,y+' 年']))}
      ${fieldOf('stage','全部赛次',['初赛','决赛'])}
      ${fieldOf('type','全部题型',examTypes)}
      ${fieldOf('tag','全部考点',tags)}
      ${fieldOf('range','全部题目',[['written','跳过听力'],['auto','笔试客观题'],['self','自评题']])}
      ${btn('examReset','重置','link')}</div>
      <div class="bar wrap"><span class="muted">已选 <b>${sets.length}</b> 套 · <b>${rows.length}</b> 题</span>
      ${btn('examStart:all','练习筛选结果','primary small',rows.length?'':'disabled')}</div>
      <div class="c-info">按原卷分值计分。交卷后可自评、记录错因并加入错题本。未答听力不计分。${btn('examInfo','题源与评分说明','link')}　${btn('nav:history','去练习记录补评','link')}</div>
    </section>
    ${state.work?`<div class="bar notice"><span>未完成 · ${safe(state.work.title)}</span>${btn('nav:test','继续作答','link')}</div>`:''}
    <section class="section c-grid">${sets.map(([p,qs])=>{
      const n=qs.filter(q=>seen.has(q.id)).length, grade=qs.filter(q=>!q.self).length;
      const written=qs.filter(autoPaper).length;
      const action=filtered?'开始练习':'整卷练习';
      const have=state.work&&state.work.ids.join()===qs.map(q=>q.id).join();
      return `<article class="box panel c-card">
        <div class="bar"><h2>${p.year} 年 ${chip(p.stage,p.stage==='初赛'?'blue':'purple')}</h2><small>已答 ${n} / ${qs.length}</small></div>
        <div class="testbar"><i style="width:${100*n/qs.length}%"></i></div>
        <div class="c-check"><p>自动判分 ${grade} 题　·　自评 ${qs.length-grade} 题</p>
          ${btn('examPreview:'+p.key,'预览题面','link')}</div>
        <div class="bar wrap">
          ${btn('examStart:'+p.key,have?'继续作答':action,'primary small')}
          ${written&&written!==qs.length?btn('examStart:'+p.key+':auto','笔试客观题 · '+written,'secondary small'):external(p.url,'核对原卷')}
        </div>
      </article>`;
    }).join('')||empty('search','没有符合条件的试题','请调整题型或作答范围。','examReset','清空筛选')}</section>`+foot();
}
function startExam(key,range){
  const paper=cPapers.find(p=>p.key===key);
  const list=(paper?paper.questions:cQuestions).filter(q=>matchesExam(q)&&(range!=='auto'||autoPaper(q)));
  const base=paper||cPapers.find(p=>list.length&&list.every(q=>q.key===p.key));
  const name=base?.title||'C 类历年真题';
  const tag=range==='auto'?'笔试客观题':examFilter.tag||examFilter.type||
    ({written:'笔试',auto:'笔试客观题',self:'自评练习'})[examFilter.range];
  startTest(list,name+(tag?' · '+tag:''));
}
function aboutExams(){
  dialog('题源与评分说明',`<p>题面按 2015–2020 年 C 类初赛、决赛原卷编排，保留原图、表格和题号。2015–2019 年各 98 题，2020 年各 93 题。旧卷写作 I 和 II 按顺序编号。</p>
  <p>参考答案来自${external(refBase,'南京大学站点公开资料')}，每卷可在交卷后查阅相应解析。2015–2018 年请在合订文件内核对初赛或决赛标题。词汇与语法题另附本站编写的中文解析。</p>
  <p>整张卷面 150 分。选择、判断与七选五按参考答案自动评分。未答笔试客观题计零，跳过的听力和待自评题不计入已评分分值。</p>
  <p>交卷后在「练习报告」点「开始自评」。本题满分按原卷各部分分值折算，分项标准和半分档位为听芽练习建议。也可以直接按自己的评分细则输入得分。</p>
  <p>失分默认加入错题本，可取消或自行选择合集。判分前也能先收录。已评题可在练习记录里修正。得分率按已得分除以已评分值计算，正确率按获得满分的题数计算。</p>
  <p>本机音频仅供当前页面播放。2020 年决赛听力没有内置参考答案，请对照自己的资料给分。</p><a class="link" href="./?trial=marking#result" target="_blank" rel="noopener noreferrer">用示例作答试评，不保存到练习记录 ↗</a>`);

}

const gradeEligible=(q,a)=>!q.self&&!(q.key&&q.part===0&&a==null);
const countsError=(q,a)=>gradeEligible(q,a)&&a!==q.answer&&(!q.key||a!=null);
const showLetters=(q,i)=>q.key?q.opts[i]:'ABCDEFG'[i];
const maxPoints=r=>r.max??r.ids.length;
const sourceCaption=q=>`${q.title} · 第 ${q.n} 题`;
function examHeader(q){
  const pages=examCuts[q.key][q.block][2];
  return `<div class="row wrap meta">${chip(q.type,'blue')}${chip(q.tag)}${q.self?chip('自评','purple'):''}
    <small>${sourceCaption(q)} · 第 ${pages[0]}${pages.length>1?'–'+pages.at(-1):''} 页</small></div>`;
}
function examImage(q,interactive=false){
  const cuts=examCuts[q.key], [start,h]=cuts[q.block], [width,height]=cuts['size'+q.part];
  const src=`papers/${q.key}-${q.part}.webp`;
  const note=(q.key==='19p'&&q.block===61)?'原卷把第五、第六项都印成了 E。答题时第五项选 E，第六项（Possible dangers…）选 F。':'';
  const img=`<div class="sheet-crop" style="aspect-ratio:${width}/${h}">
    <img ${interactive?'':'loading="lazy"'} decoding="async" src="${src}" width="${width}" height="${height}" alt="${sourceCaption(q)} · ${q.type}题面" style="top:${-100*start/h}%">
    </div>`;
  if(!interactive)return `<details class="c-source" ${q.part===1?'open':''}><summary>查看原题 · 第 ${q.n} 题</summary>
    <div class="c-scroll">${img}</div>${note?`<p>${note}</p>`:''}</details>`;
  return `${q.part===0?examAudio(q):''}
    <div class="bar c-readbar"><strong>原卷第 ${q.n} 题</strong><div class="row">
      ${external(q.url,'查看原卷') }${btn('examZoom','放大题面','link','aria-pressed="false"')}</div></div>
    <div class="c-scroll" id="examScan" data-crop="${q.key}-${q.block}" tabindex="0" aria-label="原题材料，可滚动查看">${img}</div>
    ${note?`<p class="c-info">${note}</p>`:''}
    <div class="bar c-focus"><b>作答第 ${q.n} 题</b><small>${(q.self?'交卷后自评':q.part===0?'听力未答不计分':'客观题')+' · '+questionPoints(q)+' 分'}</small></div>`;
}
function examAnswer(q,a,i){
  if(q.opts.length){
    return `<div class="opts c-opts">${q.opts.map((opt,j)=>
       btn(`select:${i}:${j}`,opt+(q.opts.length===2?(j===0?' · 正确':' · 错误'):''),
       'option '+(a===j?'chosen':''),`aria-label="第 ${q.n} 题选 ${opt}" aria-pressed="${a===j}"`)).join('')}</div>`;
  }
  const long=q.part===7||q.part===4;
  const placeholder=q.part===5?'写下修改建议，正确的行填 √':long?'在这里输入'+q.tag+'的答案':'请输入这一题的答案';
  return `<textarea id="examText" class="c-text ${long?'long':''}" rows="${long?7:2}" maxlength="12000" aria-label="第 ${q.n} 题答案" placeholder="${placeholder}" autocomplete="off" spellcheck="false">${safe(a)}</textarea>
    <div class="bar c-length"><small id="examLen">${examLength(q,a||'')}</small><small id="examSave">${trialMode?'体验模式 · 不保存':canSave?'自动保存在本机':'本机存储不可用'}</small></div>`;
}
function examLength(q,t){
  if(q.part===4&&q.tag==='英译汉')return t.replace(/\s/g,'').length+' 字';
  return (t.match(/\b[A-Za-z0-9]+(?:[-’'][A-Za-z0-9]+)*\b/g)||[]).length+' 词';
}
function recordExamText(value){
  const w=state.work,q=w&&index[w.ids[w.i]];
  if(!q?.key||q.opts.length)return;
  if(value.trim())w.a[q.id]=value;else delete w.a[q.id];
  save();
  const count=Object.keys(w.a).length;
  $('#examLen').textContent=examLength(q,value);
  $('#examSave').textContent=trialMode?'体验模式 · 不保存':canSave?'已保存在本机':'未保存';
  $('#workCount').textContent=count;
  $('#workProgress').style.width=100*count/w.ids.length+'%';
  $('.nums .now')?.classList.toggle('active',!!value.trim());
  $('.legend').textContent=`已答 ${count}　未答 ${w.ids.length-count}　标记 ${w.flag.length}`;
}
function examFeedback(q,a){
  const choice=q.opts.length, personal=a==null?'未作答':choice?q.opts[a]:a;
  const unkeyed=q.key==='20f'&&q.part===0;
  const hint=unkeyed?'本卷暂无可核验的听力答案。可根据手头资料补评，也可先加入错题本。':
    q.why||(q.part===5?'对照原文检查每行的增、删、改，√ 表示该行无误。':
    !q.ref?'可打开本卷参考资料，按题号对照答案或范文。':q.self?'请对照原题要求核对作答。':'');
  return `<div class="explain ${q.self||a==null?'':q.answer===a?'yes':'no'}">
    <p class="c-response">你的答案　${safe(personal)}</p>
    ${q.ref?`<p><b>参考答案　${safe(q.ref)}</b></p>`:''}
    ${hint?`<div>${safe(hint)}</div>`:''}
    ${unkeyed?'':external(q.answers,`${q.year} 年${q.stage}参考解析 ↗`)}
    </div>`;
}

// An object URL is scoped to the page. The browser never sends the selected audio to a server.
let examPlayer=null;
function examAudio(q){
  return `<div class="c-audio">
    <div class="bar wrap"><small>${q.key==='20f'?'听力音频与答案待补':'本卷未内置录音，可载入本机文件'}</small>
    <div class="row">${q.key==='20f'?'':external(q.url,'外部听力入口 ↗')}
    ${btn('examFile',examPlayer?.key===q.key?'更换音频':'载入音频','link')}</div></div>
    <input type="file" accept="audio/*" id="examFile" hidden><div id="examAudio"></div></div>`;
}
function setExamFile(file){
  const q=index[state.work?.ids[state.work.i]];
  if(!file||!q?.key||q.part!==0)return;
  if(examPlayer){examPlayer.el.pause();URL.revokeObjectURL(examPlayer.url)}
  const url=URL.createObjectURL(file),el=new Audio(url);
  el.controls=true;el.onerror=()=>toast('此文件无法播放，请尝试 MP3 格式。');
  examPlayer={key:q.key,url,el};
  $('#examAudio').replaceChildren(el);
}
function setupExamView(){
  if(!examPlayer)return;
  const current=index[state.work?.ids[state.work.i]];
  if($('#examAudio')&&current?.key===examPlayer.key)$('#examAudio').append(examPlayer.el);
  else examPlayer.el.pause();
}
function applyZoom(active){
  const scroll=$('#examScan');
  if(!scroll)return;
  scroll.classList.toggle('zoom',active);
  const control=$('[data-a="examZoom"]');
  control.textContent=active?'还原题面':'放大题面';
  control.setAttribute('aria-pressed',String(active));
}
function scanState(){
  const el=$('#examScan');
  return el&&{block:el.dataset.crop,zoom:el.classList.contains('zoom'),y:el.scrollTop,x:el.scrollLeft};
}
function restoreScan(prev){
  const el=$('#examScan');
  if(!prev||!el)return;
  if(prev.zoom)applyZoom(true);
  if(el.dataset.crop===prev.block){el.scrollTop=prev.y;el.scrollLeft=prev.x}
}


let previewKey='';
function previewExam(key,part){
  const p=cPapers.find(p=>p.key===key);
  if(!p)return;
  previewKey=key;
  if(!Number.isInteger(part))part=p.questions.find(q=>matchesExam(q))?.part??0;
  const qs=p.questions.filter(q=>q.part===part);
  const [width,height]=examCuts[key]['size'+part];
  dialog(p.title+' · 题面预览',`<div class="c-preview">
    <div class="bar wrap">
      ${field('previewPart',examTypes.map((type,i)=>[i,type]),part,'预览题型')}
      <small>第 ${qs[0].n}–${qs.at(-1).n} 题</small>
      ${btn('examZoom','放大题面','link','aria-pressed="false"')}</div>
    <div class="c-scroll" id="examScan" data-crop="${key}-preview-${part}" tabindex="0" aria-label="题面预览">
      <div class="sheet-crop" style="aspect-ratio:${width}/${height}"><img width="${width}" height="${height}" alt="${p.title} · ${examTypes[part]}" src="papers/${key}-${part}.webp" style="top:0"></div>
    </div>
    <div class="bar wrap">${external(p.url,'外部原卷 ↗')}
    ${btn('examPart:'+key+':'+part,'练习本题型 · '+qs.length+' 题','primary small')}</div></div>`);
}

