'use strict';

// Full marks follow the section headings on the original C papers.
// The breakdown below is a practice aid, not an official marking key.
function questionPoints(q){
  if(!q.key)return 1;
  if(q.part===3)return q.year===2020||q.n>60?2:1;
  if(q.part===4)return q.tag==='英译汉'?5:2;
  if(q.part===6)return q.year===2020?2:1;
  if(q.part===7)return q.tag==='写作一'?10:20;
  return 1;
}
const writingTasks={
  '15p':[['120 词','交代中国出境游人数的变化，分清历史数据、预测值和统计单位。'],['至少 160 词','回应“APEC 蓝”的不同解读，结合减排效果与代价说明立场。']],
  '15f':[['120–140 词','面向国际读者介绍一个中国节日，说明习俗和吸引读者的原因。'],['160–180 词','结合例子说明竞争环境中的合作，解释如何理解团结的价值。']],
  '16p':[['120–140 词','明确 2014 年 6 至 19 岁调查对象，对比各项运动参与比例。'],['至少 160 词','回应低头使用电子设备的问题，给出有依据的看法。']],
  '16f':[['至少 150 词','简述读过的英文书，说明值得推荐的理由及读者能获得的启发。'],['约 180 词','回应新艺术形式能否取代经典艺术，明确观点并给出论据。']],
  '17p':[['约 120 词','先比较海水与淡水，再说明淡水内部构成，注意两个图的统计基数。'],['约 160 词','讨论城市快节奏的压力与吸引力，说明个人感受及原因。']],
  '17f':[['约 120 词','交代 74 个城市的统计范围，对比不同年份、不同污染程度的数据。'],['约 180 词','区分合理的写作帮助和抄袭，提出减少抄袭的具体办法。']],
  '18p':[['约 120 词','概括中国冬季运动的发展，用图中有代表性的数据支撑趋势。'],['约 180 词','兼顾养宠物的好处与负担，用例子说明自己的态度。']],
  '18f':[['至少 120 词','报告 2015 至 2018 年中国内容付费用户的变化，核对数据与单位。'],['约 180 词','评价明星高收入，并回应与医生、教师等职业收入差距的公平性。']],
  '19p':[['至少 120 词','概述四年在线旅游预订市场，对比用户量、交易额及增长率。'],['约 180 词','针对旅行安全与冒险的取舍表明立场，并用情境支持理由。']],
  '19f':[['至少 120 词','描述该班学生 2005 至 2015 年购书情况，概括趋势及关键变化。'],['约 180 词','比较电子学习和纸质教材，说明自己的偏好和理由。']],
  '20p':[['120 词','兼顾中国老年人口数量、占比与生活情况，注意时间范围和单位。'],['至少 180 词','交代上次春节的地点、活动、感受，并向同伴推荐活动、说明理由。']],
  '20f':[['120 词','描述 1996 至 2018 年中国粮食总产量变化，选择代表年份作比较。'],['至少 180 词','评价临时路边经营政策，结合实际影响提出看法或建议。']]
};
function markGuide(q){
  const cap=questionPoints(q);
  if(q.part===7){
    const [length,task]=writingTasks[q.key][cap===10?0:1],scale=cap/10;
    return {length,task,tip:'先核对文体和要点。内容切题、表达准确可给满分，遗漏要点或表达有误时酌情扣分。空白或完全离题给 0 分。',
      parts:[['任务与内容',4*scale,'回应题干，信息准确，论据充分'],['语言表达',3*scale,'语法、词汇与拼写准确'],['结构衔接',2*scale,'层次清楚，句段衔接自然'],['格式与篇幅',scale,'符合文体及字数要求']]};
  }
  if(q.part===4){
    const cn=q.tag==='英译汉';
    return {task:cn?'核对段落的主要信息、修饰关系、数字和专名。':'核对划线句的原意、句法和题目给出的提示词。',
      tip:'译文可以有多种表达。按含义和语言质量给分，同一错误避免重复扣分。',parts:cn?
      [['原意与完整性',3,'关键信息无漏译、误译'],['逻辑与用词',1,'关系清楚，术语准确'],['中文表达',1,'通顺、自然，符合中文习惯']]:
      [['信息准确',1,'意思、语气和逻辑完整'],['语法与句式',0.5,'时态、搭配与结构正确'],['用词与表达',0.5,'符合提示词要求，表达自然']]};
  }
  if(q.tag==='阅读简答')return {tip:'答全关键信息给 2 分，答出部分要点可给 1 分。注意原文依据、问句要求和字数限制。',parts:[['要点一',1,'直接回答问题的核心内容'],['完整性',1,'补足必要信息，符合题目限制']]};
  const tip={
    '短文改错':'核对错误位置和改法。二者均对或正确判断该行无误给 1 分，定位正确但修订不完整可酌给 0.5 分。',
    '智力测试':'按题干要求核对推理结果、译意或图形。单一答案按对错给分，多项要求可按完成情况给部分分。',
    '完形填空':'核对词义、词形、拼写和上下文。正确给 1 分，词根对但词形错时按所用细则处理。',
    '听力理解':q.opts.length?'对照配套听力答案，正确给 1 分，错误给 0 分。没有可信答案时可先收录，稍后再给分。':'核对录音中的关键词、单复数、拼写和词数限制。符合要求给 1 分，不符给 0 分。',
    '阅读理解':`对照原文检查关键信息、词形和词数。完全符合给 ${cap} 分，部分正确可酌情给分。`
  }[q.type];
  return {tip};
}
const reasonChoices=['审题偏差','要点遗漏','理解偏差','词汇与拼写','语法与句式','表达不当','逻辑与结构','格式与字数','听辨失误','推理失误','粗心','其他'];
const hasMark=(r,id)=>r.marks?.[id]?.points!=null;
const pendingMark=(r,q)=>q.self&&r.a[q.id]!=null&&!hasMark(r,q.id);
const validScore=(v,cap)=>Number.isFinite(v)&&v>=0&&v<=cap&&Number.isInteger(v*2);
const pointsFor=(r,q)=>r.scheme==='paper'||q.self?questionPoints(q):1;
const isLoss=(r,q)=>q.self?hasMark(r,q.id)&&r.marks[q.id].points<questionPoints(q):countsError(q,r.a[q.id]);
const canScore=(r,q)=>q.self?hasMark(r,q.id):gradeEligible(q,r.a[q.id]);
const selectedReport=()=>state.log.find(r=>r.t===resultID)||state.log[0];
function reportTotals(r){
  const out={score:0,max:0,auto:0,autoMax:0,self:0,selfMax:0,pending:0,pendingMax:0,marked:0,correct:0,graded:0};
  for(const id of r.ids){
    const q=index[id],cap=pointsFor(r,q);
    if(pendingMark(r,q)){out.pending++;out.pendingMax+=cap}
    if(!canScore(r,q))continue;
    const points=q.self?r.marks[id].points:r.a[id]===q.answer?cap:0;
    out.score+=points;out.max+=cap;out.graded++;
    if(points===cap)out.correct++;
    if(q.self){out.self+=points;out.selfMax+=cap;out.marked++}
    else {out.auto+=points;out.autoMax+=cap}
  }
  return out;
}
function updateTotals(r){
  const {score,max}=reportTotals(r);
  r.score=score;r.max=max;
}
function referenceMatch(q,a){
  if(!q.self||!q.ref||!a||typeof a!=='string'||![0,2,3].includes(q.part))return false;
  const clean=t=>t.normalize('NFKC').trim().replace(/\s+/g,' ').replace(/[’‘]/g,"'");
  return q.ref.split(' / ').some(t=>clean(t)===clean(a));
}
function matchingAnswers(r){
  return r.ids.filter(id=>!r.marks?.[id]&&referenceMatch(index[id],r.a[id]));
}
function validateMarks(r){
  if(r.scheme!=null&&r.scheme!=='paper')throw Error('未知计分方式');
  if(r.marks!=null){
    if(r.scheme!=='paper'||typeof r.marks!=='object'||Array.isArray(r.marks))throw Error('自评格式错误');
    const ids=new Set(r.ids);
    for(const [id,m] of Object.entries(r.marks)){
      if(!ids.has(id)||!index[id].self)throw Error('自评题号有误');
      validateMark(index[id],m);
    }
  }
  const totals=reportTotals(r);
  if(r.max!=null&&r.max!==totals.max||r.scheme==='paper'&&r.score!==totals.score)throw Error('分数不一致');
}
function validateMark(q,m){
  if(!q?.self||!m||typeof m!=='object'||(m.points!==null&&!validScore(m.points,questionPoints(q)))||
    typeof m.archive!=='boolean'||typeof m.note!=='string'||m.note.length>1000||
    typeof m.reason!=='string'||(m.reason&&!reasonChoices.includes(m.reason))||!Number.isFinite(m.at))throw Error('请检查得分和错因');
  if(m.parts!=null){
    const rubric=markGuide(q).parts;
    if(!rubric||!Array.isArray(m.parts)||m.parts.length!==rubric.length||
       m.parts.some((v,i)=>!validScore(v,rubric[i][1]))||
       m.parts.reduce((n,v)=>n+v,0)!==m.points)throw Error('分项得分有误');
  }
}
// One entry per question. Keeping individual attempts on their reports makes corrections reversible.
function syncSelfError(s,id,set){
  const old=s.errors[id], q=index[id];
  const runs=s.log.filter(r=>r.marks?.[id]?.archive).sort((a,b)=>b.t-a.t);
  if(!runs.length){delete s.errors[id];return}
  const r=runs[0],m=r.marks[id],sameAttempt=old?.report===r.t;
  s.errors[id]={id,report:r.t,a:r.a[id]??null,t:m.at,points:m.points,reason:m.reason,note:m.note,
    known:sameAttempt&&old.points===m.points?old.known:false,set:set||old?.set||q.tag,
    count:runs.filter(x=>isLoss(x,q)).length};
}
function applyMark(r,id,mark,set){
  const q=index[id];
  if(!r?.ids.includes(id)||!q?.self)throw Error('练习记录已变化');
  validateMark(q,mark);
  if(set!=null&&(typeof set!=='string'||set.length>64))throw Error('请检查合集名称');
  r.scheme='paper';r.marks??={};
  if(mark.points==null&&!mark.archive&&!mark.note&&!mark.reason)delete r.marks[id];
  else r.marks[id]=mark;
  updateTotals(r);
  syncSelfError(state,id,set);
  if(set&&mark.archive&&!state.sets.includes(set)&&set!==q.tag)state.sets.push(set);
}
function removeSelfError(id){
  for(const r of state.log)if(r.marks?.[id])r.marks[id].archive=false;
  delete state.errors[id];
}
function refreshMarkedReports(s){
  const ids=new Set();
  for(const r of s.log){
    if(r.scheme!=='paper')continue;
    updateTotals(r);
    for(const id of Object.keys(r.marks||{}))ids.add(id);
  }
  for(const id of Object.keys(s.errors))if(index[id]?.self)ids.add(id);
  for(const id of ids)syncSelfError(s,id);
}
function selfStatus(r,q){
  const m=r.marks?.[q.id];
  if(hasMark(r,q.id))return chip(`${m.points} / ${questionPoints(q)} 分`,isLoss(r,q)?'red':'green');
  return chip(r.a[q.id]==null?'未答':'待自评','purple');
}
function markDetails(q,m){
  if(!m)return '';
  const rub=markGuide(q);
  return `<div class="mark-detail">
    ${m.parts?`<div class="mark-parts">${m.parts.map((v,i)=>`<span>${rub.parts[i][0]} ${v}/${rub.parts[i][1]}</span>`).join('')}</div>`:''}
    ${m.reason?chip(m.reason,'purple'):''}
    ${m.note?`<p class="correction">${safe(m.note)}</p>`:''}
  </div>`;
}
function markActions(r,q){
  const m=r.marks?.[q.id],saved=hasMark(r,q.id);
  return `<div class="mark-actions">${markDetails(q,m)}
    <div class="bar wrap">
    <span class="muted">${m?.archive?'已收录 · '+safe(state.errors[q.id]?.set||q.tag):`满分 ${questionPoints(q)} 分`}</span>
    <div class="row wrap">
    ${m?.archive?btn('nav:errors','查看错题本','link'):btn('collectMark:'+q.id,'加入错题本','secondary small')}
    ${btn('mark:'+q.id,saved?'修改评分':r.a[q.id]==null?'补录评分':'自评给分','primary small')}</div></div>
  </div>`;
}
function markSummary(r,t){
  const active=t.pending>0,similar=matchingAnswers(r).length,first=r.ids.find(id=>pendingMark(r,index[id]));
  return `<section class="mark-summary">
   <div class="bar wrap"><div>
    <h3>${active?`还有 ${t.pending} 题待自评`:t.marked?'自评已完成':'自评题暂未作答'}</h3>
    <p>自动得分 ${t.auto} / ${t.autoMax}　·　自评得分 ${t.self} / ${t.selfMax}</p>
   </div><div class="row wrap">
    ${similar>1?btn('matchMarks',`核对相符项 · ${similar}`,'secondary small'):''}
    ${active?btn('mark:'+first,t.marked?'继续自评':'开始自评','primary small'):btn('nav:errors','查看错题本','secondary small')}
   </div></div>
   <small>${active?`另有 ${t.pendingMax} 分待评，保存后计入总分。`:''}未评分的自评题不计入得分率。${r.scheme!=='paper'?'旧记录沿用每题 1 分，首次保存自评后按原卷分值汇总。':''}</small>
  </section>`;
}
function mistakeSummary(q,e){
  if(!q.self)return '';
  return `<div class="mark-history">
   <div class="bar wrap">
     ${chip(e.points==null?'待自评':`自评 ${e.points} / ${questionPoints(q)} 分`,e.points==null?'purple':e.points<questionPoints(q)?'red':'green')}
     ${btn('openMark:'+e.report+':'+q.id,e.points==null?'自评给分':'修改评分','link')}
   </div>${markDetails(q,e)}</div>`;
}


// Grading stays in the current report. A draft is only committed on Save.
let marking=null;
function openMark(id,reportTime,collect=false){
  const r=reportTime?state.log.find(v=>v.t===+reportTime):selectedReport(), q=index[id];
  if(!r?.ids.includes(id)||!q?.self)return toast('找不到对应的练习记录');
  const m=r.marks?.[id], a=r.a[id],cap=questionPoints(q),guide=markGuide(q);
  const score=m?.points??'',storedSet=state.errors[id]?.set||q.tag;
  const sets=uniq([storedSet,q.tag,q.type,...state.sets,...Object.values(state.errors).map(e=>e.set)].filter(Boolean));
  const again=r.ids.some(k=>k!==id&&pendingMark(r,index[k])),sameText=referenceMatch(q,a);
  const options=cap<=2?Array.from({length:cap*2+1},(_,i)=>i/2):[0,cap/2,cap];
  const inBook=collect||!!m?.archive;
  marking={id,time:r.t,original:JSON.stringify(m??null),manual:collect||!!(m&&m.archive!==isLoss(r,q))};
  dialog(`${q.tag} · 第 ${q.n} 题`,`<div class="mark-sheet">
   <div class="bar wrap mark-context"><small>${q.title} · ${q.type}</small>${chip(`满分 ${cap} 分`,'blue')}</div>
   ${examImage(q)}
   ${examFeedback(q,a)}
   ${a==null?'<p class="mark-note">本题未在线作答。可按纸面答案补录分数，也可暂不评分。</p>':''}
   ${sameText?'<div class="match-ok">与参考答案文字相符，可核对后给满分。</div>':''}
   <div class="mark-rubric">
    <div class="bar wrap"><h3>评分参考</h3>${guide.length?chip(`要求 ${guide.length} · 已写 ${examLength(q,a||'')}`,'blue'):''}</div>
    ${guide.task?`<p>${guide.task}</p>`:''}<p>${guide.tip}</p>
    ${guide.parts?`<details class="rubric-parts" ${m?.parts?'open':''}><summary>分项给分 · 自动合计</summary>
       <small>以下分项为练习建议，可直接按手头细则填写总分。</small>
       ${guide.parts.map(([label,max,hint],i)=>`<label class="bar part-line">
         <span class="grow"><strong>${label}</strong><small>${hint}</small></span>
         <span class="row mark-field"><input type="number" data-part="${i}" aria-label="${label}得分" min="0" max="${max}" step="0.5" inputmode="decimal" value="${m?.parts?.[i]??''}" placeholder="0"> / ${max}</span>
       </label>`).join('')}</details>`:''}
   </div>
   <div class="bar wrap mark-total">
     <label class="row" for="markPoints"><strong>本题得分</strong>
      <span class="row mark-field"><input type="number" id="markPoints" aria-label="本题得分" min="0" max="${cap}" step="0.5" inputmode="decimal" value="${score}" placeholder="—"> / ${cap}</span></label>
     <div class="row presets">${options.map(n=>btn('preset:'+n,n===cap?'满分':n+' 分','preset',`aria-pressed="${n===score}"`)).join('')}</div>
   </div>
   <small id="markHint" aria-live="polite">可按 0.5 分调整。${guide.parts?'分项和直接给分任选一种。':''}</small>
   <div class="bar wrap mark-check">
    <label class="row"><input type="checkbox" id="markArchive" ${inBook?'checked':''}>加入错题本</label>
    <small>失分时默认勾选</small>
   </div>
   <div class="mark-filters">
     <div>失分原因${field('markReason',[['','可选'],...reasonChoices],m?.reason||'','失分原因')}</div>
     <div>错题合集${field('markSet',[...sets,['','＋ 新建合集']],storedSet,'错题合集')}</div>
   </div>
   <input type="text" id="markNewSet" maxlength="22" placeholder="填写新合集名称，例如「考前一周」" aria-label="新合集名称" hidden>
   <textarea id="markNote" aria-label="订正笔记" placeholder="记录失分原因、正确写法或下次要注意的地方（选填）" maxlength="1000" rows="2">${safe(m?.note)}</textarea>
   <div id="markError" class="mark-error" role="alert" hidden></div>
   <div class="mark-footer">
    ${m?btn('clearMark','撤销本次记录','link mark-undo'):btn('close','取消','link')}
    <span class="grow"></span>
    ${btn('saveMark',collect?'保存并收录':'保存',again&&!collect?'secondary small':'primary small','id="saveMark"')}
    ${again&&!collect&&here()==='result'?btn('saveNext','保存并下一题','primary small'):''}
   </div>
  </div>`);
  if(collect)$('#markArchive').focus();
}
const scoreValue=el=>el.validity?.badInput?NaN:String(el.value).trim()===''?null:Number(el.value);
function markInput(el){
  if(!marking||!modal.open)return;
  $('#markError').hidden=true;
  if(el.dataset.f==='markSet'){
    const name=$('#markNewSet');
    name.hidden=el.value!=='';
    if(!marking.manual){
      $('#markArchive').checked=true;
      marking.manual=true;
    }
    return;
  }
  if(el.id==='markArchive'){
    marking.manual=true;
    $('#saveMark').textContent=el.checked&&$('#markPoints').value===''?'保存并收录':'保存';
    return;
  }
  const q=index[marking.id],cap=questionPoints(q),total=$('#markPoints'),items=$$('[data-part]');
  if(el===total){
    items.forEach(it=>it.value='');
  }else if(el.dataset.part!=null){
    const values=items.map(scoreValue);
    const valid=values.every((n,i)=>n==null||validScore(n,+items[i].max));
    total.value=valid&&values.some(n=>n!=null)?values.reduce((n,v)=>n+(v??0),0):'';
    if(!valid){$('#markHint').textContent='分项得分需在对应范围内，以 0.5 分为单位。';return}
  }else return;
  const pts=scoreValue(total),ok=validScore(pts,cap);
  if(!marking.manual)$('#markArchive').checked=ok&&pts<cap;
  for(const b of $$('.presets button'))b.setAttribute('aria-pressed',String(ok&&b.dataset.a==='preset:'+pts));
  $('#markHint').textContent=ok?(items.some(it=>it.value!=='')?'各项已合计，未填分项按 0 分计算。':'可按 0.5 分调整。'):
    `请输入 0 到 ${cap} 分，以 0.5 分为单位。`;
}
function markAlert(message){
  const el=$('#markError');
  if(!el)return toast(message);
  el.hidden=false;el.textContent=message;el.scrollIntoView?.({block:'nearest'});
}
function commitMark(next=false,clear=false){
  if(!marking||!modal.open)return;
  const {id,time,original}=marking,r=state.log.find(x=>x.t===time),q=index[id];
  if(!r||JSON.stringify(r.marks?.[id]??null)!==original)return markAlert('记录已在其他窗口更新，请重新打开评分面板');
  const items=$$('[data-part]'),score=$('#markPoints'),points=clear?null:scoreValue(score);
  const archive=!clear&&$('#markArchive').checked;
  if(!clear){
    const bad=items.find(e=>scoreValue(e)!=null&&!validScore(scoreValue(e),+e.max));
    if(bad){bad.focus();return markAlert('请检查每一项的得分和上限')}
    if(points==null&&(!archive||next)){score.focus();return markAlert('请先填写本题得分')}
    if(points!=null&&!validScore(points,questionPoints(q))){score.focus();return markAlert('分数超出范围或不是 0.5 的倍数')}
  }
  const parts=!clear&&items.some(it=>it.value!=='')?items.map(it=>scoreValue(it)??0):null;
  const set=archive?($('[data-f="markSet"]').value||$('#markNewSet').value.trim()):undefined;
  if(archive&&!set){$('#markNewSet').focus();return markAlert('请填写新合集名称，或选择已有合集')}
  const mark={points,parts,archive,at:Date.now(),reason:clear?'':$('[data-f="markReason"]').value,note:clear?'':$('#markNote').value.trim()};
  try{applyMark(r,id,mark,set)}catch(e){return markAlert(e.message)}
  save();
  const nextId=next&&[...r.ids.slice(r.ids.indexOf(id)+1),...r.ids.slice(0,r.ids.indexOf(id))].find(k=>pendingMark(r,index[k]));
  marking=null;modal.close();
  if(resultFilter==='pending'&&!r.ids.some(k=>pendingMark(r,index[k]))||
     resultFilter==='wrong'&&!r.ids.some(k=>isLoss(r,index[k])))resultFilter='all';
  render(false);
  if(!canSave)return toast('存储空间不足，当前改动未写入本机，请导出备份');
  if(nextId)return openMark(nextId,time);
  toast(clear?'已撤销该题本次自评与收录':archive?'已加入「'+set+'」':`已保存 ${points} 分`);
}
function reviewMatches(){
  const r=selectedReport(), ids=matchingAnswers(r);
  if(!ids.length)return;
  dialog('核对相符项',`<p>以下 ${ids.length} 题与所列参考答案文字相符。确认后按各题满分记录，其他题仍待自评。</p>
   <div class="matches">${ids.map(id=>{
     const q=index[id];return `<label class="row"><input type="checkbox" data-match="${id}" checked>
       <span class="grow"><small>${sourceCaption(q)}</small><strong>${safe(r.a[id])}</strong></span>
       <b>${questionPoints(q)} 分</b></label>`;
   }).join('')}</div><div id="markError" class="mark-error" role="alert" hidden></div><div class="actions">${btn('close','取消','secondary small')}${btn('confirmMatches:'+r.t,'确认所选满分','primary small')}</div>`);
}
function confirmMatches(t){
  const r=state.log.find(v=>v.t===+t);
  if(!r||!modal.open)return;
  const checked=new Set($$('[data-match]:checked').map(it=>it.dataset.match));
  const ids=matchingAnswers(r).filter(id=>checked.has(id));
  if(!ids.length)return markAlert('请先勾选要确认的题目');
  r.scheme='paper';r.marks??={};
  for(const id of ids)r.marks[id]={points:questionPoints(index[id]),archive:false,reason:'',note:'',at:Date.now()};
  updateTotals(r);save();modal.close();
  if(resultFilter==='pending'&&!reportTotals(r).pending)resultFilter='all';
  render(false);if(canSave)toast(`已确认 ${ids.length} 题满分`);
}

function pendingText(r){
  const n=r.ids.filter(id=>pendingMark(r,index[id])).length;
  return n?' · 待自评 '+n+' 题':'';
}

// Isolated walkthrough. Never read, write or merge the learner's stored progress.
function markingExample(){
  const a={
    'C2020chu-46':'famous',
    'C2020chu-47':'adventure',
    'C2020chu-48':'unrealistic',
    'C2020chu-93':`Last Spring Festival, my family stayed in our hometown. On the first morning of the new year, my cousin and I took our grandparents for a walk along the river. My grandfather pointed to the place where a ferry used to stop. I had walked past it many times without knowing it was once so busy.

That afternoon, we found an old photograph of the crossing. We spent almost an hour trying to match the buildings in the photograph with the ones we could see from our window. I enjoyed the walk more than I expected because I learned something new about a familiar place.

I would recommend a similar walk to my classmates. Ask an older relative to choose the route and bring a camera to record what has changed.`
  };
  const r={title:'自评体验 · 2020 年 C 类初赛节选',t:Date.now(),ids:Object.keys(a),a,flag:[],sec:600,i:0,done:4,scheme:'paper',marks:{}};
  updateTotals(r);
  return {...fresh(),group:'C',log:[r]};
}

