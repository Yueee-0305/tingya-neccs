
'use strict';
const BANK=[], papers={}, refBase='https://eol.nju.edu.cn/neccs/';
function setPaper(code,stage,rows){
 const group=code[0],year=+code.slice(1,5),url=refBase+'papers/'+code+'.html';
 const title=`${year} 年 ${group} 类${stage}`;
 papers[code]={group,year,title,url,stage};
 for(let [n,pg,tag,key,stem,opts,why] of rows){
   const exact=stem[0]==='*';
   BANK.push({id:code+'-'+n,code,n,group,year,stage,title,url,page:pg,type:'词汇与语法',tag,answer:'ABCDE'.indexOf(key),source:exact?'真题节选':'真题改编',stem:exact?stem.slice(1):stem,opts:opts.split('|'),why});
 }
}
setPaper('A2025chu','初赛',[
[26,3,'固定搭配','C','The gallery offers a wide ______ of activities, from drawing to film editing.','degree|scale|range|amount','a wide range of 表示种类繁多，后面的 from ... to ... 列出了不同活动。amount 常用于不可数名词。'],
[27,3,'词义辨析','C','My neighbour is remarkably ______. She teaches all day and goes running every evening.','anxious|gentle|energetic|cautious','整天授课后仍有体力跑步，说明精力旺盛。energetic 描述精力，cautious 则描述谨慎的态度。'],
[28,3,'固定搭配','A','The navigator used the position of the sun to ______ a course across the ocean.','chart|acquire|perform|paint','chart a course 指规划航线，也可比喻制定行动路线。此处有 navigator 和太阳方位两条线索。'],
[29,3,'习惯表达','B','The rules look complicated, but ______ they serve a single purpose.','at random|in essence|under pressure|on duty','转折从表象切换到本质，in essence 意为本质上。at random 表示随机，under pressure 表示承受压力。'],
[30,3,'词义辨析','D','*The final score of the basketball match was 93–94. We are only ______ beaten.','nearly|hardly|lightly|narrowly','双方只相差一分，narrowly beaten 表示以很小的差距落败。nearly beaten 则表示差一点输，通常暗示最后没输。'],
[31,4,'习惯表达','A','A ten-second clip ______ overnight, attracting millions of views.','went viral|came loose|took sides|made room','millions of views 表明视频在短时间内大范围传播。go viral 是描述网络内容迅速走红的习惯说法。'],
[32,4,'冠词','A','For this post, ______ working knowledge of French is ______ must.','a / a|the / a|a / —|— / the','knowledge 泛指知识时常不可数，a working knowledge of 特指一定程度的掌握。must 在这里作可数名词，表示必备条件。'],
[33,4,'倒装结构','D','The library opens at eight, and ______ the two study rooms.','it does|neither do|such do|so do','前面是肯定句，表示后者也如此，用 so 加助动词加主语。two study rooms 是复数，因此用 do。'],
[34,4,'情态动词','C','*Children under 12 years of age ______ be under adult supervision when in a public library.','can|may|must|will','这是对行为的明确要求。must 表示义务，can 和 may 常表达能力或许可，will 主要表达意愿或将来。'],
[35,4,'时态语态','B','I ______ for my bus when the storm ______.','waited / was breaking|was waiting / broke|had waited / breaking|would wait / has broken','较长的等车动作构成背景，用过去进行时。暴风雨突然来临，用一般过去时。'],
[36,4,'固定搭配','D','We finally heard ______ the visiting curator and agreed ______ a date.','of / in|about / of|from / with|from / on','hear from 指收到某人的消息。agree on a date 指就日期达成一致。agree with 通常接表示人或观点的宾语。'],
[37,4,'定语从句','C','“Is that the village you mentioned?” “Yes, the one ______ I spent my childhood.”','that|which|where|what','spent 的宾语是 my childhood，从句缺地点状语。one 指 village，用 where，相当于 in which。'],
[38,4,'情景交际','B','“What happens to the sails in a storm? ______” “Yes, safety can be a problem, so we lower them.”','Is there no wind at all?|Could they be dangerous?|Who made them?|When will you leave?','回答以 Yes 开头，后文又谈安全风险。应选询问是否危险的一般疑问句。'],
[39,4,'情景交际','B','“Have you decided what to do with your prize money?” “______ I might save it for tuition.”','I had no idea I had entered.|I have been thinking about it.|I spent it all last year.|There was no prize.','might save 表明已有初步打算且尚未花掉奖金。现在完成进行时恰好表达一直在考虑。'],
[40,4,'情景交际','A','“The mentors will help you with your first class.” “I am worried about classroom discipline. ______” “They cover that in the training.”','What if the children refuse to listen?|Is the library downstairs?|Have the tutors left?|How is the weather?','classroom discipline 提示课堂秩序。What if ... 询问某种情况出现时该怎么办，后文的 that 回指这一担忧。'],
[41,5,'词形变化','B','As the sea gets ______, the timing of coastal storms may change. (warm)','warmly|warmer|warmth|warming','get 在此为系动词，接描述温度变化的形容词比较级。warmer 表示相对先前变暖。'],
[42,5,'词形变化','A','The residents heard something ______ outside the building. (alarm)','alarming|alarmed|alarmingly|alarms','修饰 something 的形容词置于其后。声音令人担忧，用 alarming。alarmed 常描述人的感受。'],
[43,5,'主谓一致','C','If another flood ______ the gate, the lower rooms will fill with water. (come through)','coming through|come through|comes through|has came through','条件从句用一般现在时表示将来，another flood 为单数主语，所以动词要用 comes。']
]);
setPaper('A2024z','初赛',[
[26,4,'固定搭配','C','Please ______ an appointment online before visiting the laboratory.','produce|order|schedule|operate','schedule an appointment 表示预约，schedule 作动词指安排时间。order 通常用于订货或发出命令。'],
[27,4,'词义辨析','B','*Both ______ must sign the contract in the presence of a lawyer.','clauses|parties|signals|provisions','party 在合同语境下指当事方。clause 和 provision 都可以表示条款，条款本身不能完成签字这一动作。'],
[28,4,'固定搭配','A','We ______ each editor to check the references carefully.','expect|explore|express|extend','expect somebody to do something 表示期望某人做某事。空格后是宾语加不定式的结构。'],
[29,4,'固定搭配','D','The club needs three new volunteers to ______ its goals this term.','suggest|imagine|receive|achieve','achieve a goal 是实现目标。其他动词即使能和抽象名词搭配，也无法表达通过新增人手达成目标。'],
[30,4,'词义辨析','D','The ______ annual rainfall was calculated using figures from the last ten years.','usualness|immediate|accurately|average','将十年的数据汇总计算，得到的是平均年降水量。average 作形容词，修饰 annual rainfall。'],
[31,4,'固定搭配','A','The director was widely ______ as an excellent teacher.','regarded|refused|managed|supported','be regarded as 意为被视为。widely 提示许多人都持有这一评价。'],
[32,4,'固定搭配','D','I ______ a guidebook ______ the librarian and returned it the next day.','lent / to|offered / to|gave / to|borrowed / from','后文由我归还书，说明我先借入。borrow ... from 是借入，lend ... to 是借出。'],
[33,4,'短语动词','B','Only seven people ______ for the seminar despite thirty registrations.','broke away|showed up|dropped out|packed up','前后比较报名人数和真正到场的人数。show up 表示到场，drop out 后通常接 of。'],
[34,4,'词形变化','C','The last ______ of the flat left a note by the door.','occupied|occupying|occupant|occupancy','空格处是能留下便条的人，occupant 指住户或占用者。occupancy 表占用情况，是抽象名词。'],
[35,4,'逻辑连接','D','______ the team met every deadline, the publisher delayed the launch.','Because|Unless|In spite of|Although','完整从句与主句之间构成让步关系。although 后接从句，in spite of 后接名词或动名词。']
]);
setPaper('A2022chu','初赛',[
[31,4,'固定搭配','B','*There were many people present and he appeared only for a few seconds, so I only caught a ______ of him.','view|glimpse|look|sight','catch a glimpse of 表示短暂瞥见。注意 catch sight of 中 sight 前没有 a，这是选择时的语法线索。'],
[32,4,'固定搭配','D','Applicants need ______ with the main archives in this field.','confidence|distance|admission|familiarity','familiarity with 指对某物的熟悉程度。confidence 通常接 in，admission 通常接 to。'],
[33,4,'固定搭配','C','Visitors often ______ this port ______ its old lighthouse.','turn / into|prevent / from|associate / with|divide / by','题意是将港口与灯塔联系起来，associate A with B。turn into 是变成，prevent from 表示阻止。'],
[34,4,'词义辨析','A','During her long ______, Mei taught, practised law and eventually wrote novels.','career|job|post|vacancy','句中包含多个不同职业，career 能覆盖完整职业生涯。job 和 post 通常指某个具体职位，vacancy 是空缺。'],
[35,5,'短语动词','D','After the protest the committee refused to ______ from its original demand.','hold up|set off|take in|back down','back down from 表示撤回立场或作出让步。refused to back down 意为坚持原来的要求。'],
[36,5,'固定搭配','C','The failure was due to a ______ of poor training and sudden ______ in the weather.','pair / movement|total / variety|combination / changes|series / solution','a combination of X and Y 指两个因素共同作用。changes in the weather 指天气变化，两处搭配均需成立。'],
[37,5,'时态语态','B','This route ______ the fastest, yet the bus took an hour.','considers to be|is supposed to be|is supposed being|supposes to be','be supposed to be 表示据说、按理应该。yet 引出实际体验与预期的反差。'],
[38,5,'逻辑连接','D','Some students need silence, ______ others study best in a busy café.','because|unless|until|whereas','前后是两组人不同的偏好，whereas 引出对比。because 表原因，unless 引出条件，until 说明时间界限。'],
[39,5,'定语从句','A','*This is an exciting area of study, and one ______ which new applications are being discovered almost daily.','in|from|amid|over','还原为 discoveries are made in an area，表示在某领域内。将介词提前得到 in which。'],
[40,5,'情态动词','C','“Did you send her the invitation?” “No, I ______, but it slipped my mind.”','should|could be|should have|must have','should have 后省去了 sent her the invitation，表达本应做却没做。must have 则表示对过去的推测。']
]);
setPaper('A2020chu','初赛',[
[31,4,'词义辨析','B','*Many of the people and places in the book have been ______ in the names of streets.','anticipated|commemorated|commercialized|appealed','用街名纪念人物或地点，用 commemorate。此处 have been 后接过去分词构成现在完成时的被动语态。'],
[32,4,'词义辨析','A','When designing a house, architects balance beauty with practical ______ such as light and access.','considerations|payments|delays|awards','practical considerations 表示设计时需要考虑的实际因素。光线和通行条件是考虑因素的具体例子。'],
[33,4,'短语动词','C','A larger salary cannot ______ the loss of time with family.','go in for|stand up to|make up for|come out of','make up for 指补偿损失或不足。stand up to 表示抵抗，go in for 表示参加或爱好。'],
[34,4,'固定搭配','D','Please contact the library ______ the status of your request.','in place of|as a result of|despite|with regard to','句中是就申请进度联系图书馆，with regard to 表示关于。in place of 表示代替。'],
[35,4,'短语动词','D','In Britain the schools here usually ______ for summer in July.','break in|break out|break through|break up','学校学期结束开始放假可用 break up for the holidays。break through 常指突破，break out 指突然爆发。']
]);


setPaper('B2025chu','初赛',[
[27,4,'非谓语动词','D','The lab is exploring ways of ______ visitors to operate the telescope.','letting|making|having|enabling','enable somebody to do something 要带 to。let、make 和表示使役的 have 后通常接不带 to 的动词原形。'],
[28,4,'固定搭配','B','*There are several quality hotels in the ______ of the railway station.','proximity|vicinity|realm|territory','in the vicinity of 表示在附近。proximity 的常见搭配是 in close proximity to，留意空格后的介词。'],
[29,4,'习惯表达','A','I cannot recall the exact figure ______, but I have it in my notes.','offhand|by accident|at length|in vain','这里是没有查笔记时无法立即说出数字。offhand 表示未经准备地，at length 表示详尽地或终于。'],
[30,4,'习惯表达','C','Making mistakes is ______ of learning a second language.','bits and pieces|pros and cons|part and parcel|safe and sound','part and parcel of 指不可或缺的一部分。pros and cons 是利弊，safe and sound 是平安无事。'],
[31,4,'非谓语动词','D','All this ______, I still prefer the smaller flat.','has said|was saying|have said|being said','没有连词，逗号前用独立主格结构。this 与 say 是被动关系，故用 being said，表示话虽如此。'],
[32,4,'语言学','B','Which field is primarily concerned with the conventional meaning of linguistic expressions?','Phonology|Semantics|Morphology|Syntax','Semantics 是语义学。Phonology 研究语音系统，Morphology 研究词的构造，Syntax 研究句法结构。'],
[33,4,'非谓语动词','A','He hurried to the station, ______ that the last train had gone.','only to be told|having told|only telling|to telling','only to do 引出出乎意料的结果。主语是被告知的人，因此用被动不定式 only to be told。'],
[34,4,'词义辨析','C','An audit revealed a ______ between the receipts and the total in the ledger.','similarity to|distance from|discrepancy|variety','审计发现凭据与账本总额不符。a discrepancy between A and B 指两者之间存在差异或不一致。'],
[35,4,'短语动词','D','The festival ______ a small gathering of local writers in 1998.','initiating|is originated|was origin of|originated from','主句需要谓语，过去时间状语要求一般过去时。originate from 表示源于，通常以主动形式出现。'],
[36,4,'代词指代','A','The prices here are much lower than ______ at the airport.','those|it|that|one','比较对象是两地的价格。prices 为复数，使用 those 代替，避免重复。']
]);
setPaper('B2024z','初赛',[
[26,3,'冠词','B','My uncle was once ______ journalist but later turned ______ novelist.','— / a|a / —|— / —|the / a','be a journalist 介绍职业，需要不定冠词。turn 作系动词表示转变身份时，后面的单数职业名词常不用冠词。'],
[27,3,'短语动词','D','*Something in the fridge was ______ a horrible smell.','giving up|giving away|giving in|giving off','give off 表示散发气味或热量。give up 是放弃，give away 是泄露或赠送，give in 是屈服。'],
[28,3,'逻辑连接','C','The doors do not open ______ the last train has left.','though|while|until|since','not ... until 表示直到某一刻才发生。此处末班车离开是开门的前提。'],
[29,3,'固定搭配','A','If you are in Oxford ______, do stop by the museum.','by any chance|at random of|with odds|under a chance','by any chance 表示碰巧，常置于条件句或疑问句中，让语气更委婉。'],
[30,3,'虚拟语气','D','I know the result now. I would sooner you ______ me yesterday.','do not tell|not telling|have not told|had not told','would sooner 后接不同主语的从句，对已经发生的事表达相反愿望，用过去完成时 had not told。']
]);
setPaper('C2025chu','初赛',[
[26,4,'短语动词','A','All the hours I spent commuting last week ______ a full working day.','add up to|set out for|count on|go in for','主语为零散的时间，宾语为合计的时间。add up to 表示总共达到，count on 则表示依靠。'],
[27,4,'比较结构','D','The first edition cost £40. I was prepared to spend ______ for a signed copy.','as much double|as twice much|much as two|twice as much','英语倍数放在 as ... as 结构之前。这里比较的是金额，基准已在前一句给出，后面的 as £40 可以省略。'],
[28,4,'逻辑连接','C','It was the student ______ her tutor who was ______ the award.','beside / allowed|instead / giving|rather than / granted|because of / permitting','rather than 连接两个备选对象，强调获奖的是学生。grant someone an award 的被动形式是 be granted the award。'],
[29,5,'词义辨析','B','A new regulation ______ the sale of single-use cups on campus.','forgets|forbids|misses|refuses to','规章禁止某项行为，用 forbid 加名词。refuse to 后需要动词原形，此处是名词短语 the sale。'],
[30,5,'非谓语动词','A',"*He wasn't appointed chairman of the committee, ______ not very popular with all its members.",'being considered|considering|to be considered|having considered','评价来自委员，主语 he 是被评价者。被动分词短语 being considered ... 补充说明未获任命的原因，主动分词会改变评价的方向。'],
[31,5,'固定搭配','A','The course builds confidence ______ providing practice and, ______, giving useful feedback.','by / at the same time|for / on the way|as / however|of / yet','by doing 表示方式。后面的 giving 和 providing 并列，at the same time 说明两种方式同时发挥作用。'],
[32,5,'非谓语动词','B','______ a difficult choice, the teachers encouraged the pupils ______ to decide.','Having / their|Confronted with / themselves|Because / their own|Given to / in all','be confronted with 表示面临，省略 be 后用过去分词作状语。themselves 强调由学生自己决定。'],
[33,5,'固定搭配','C','Do not pursue speed at the ______ of quality. You must ______ time to editing.','price / cost|loss / offer|expense / devote|costs / take','at the expense of 表示以牺牲某物为代价。devote time to doing 表示投入时间做某事。'],
[34,5,'固定搭配','A','Frequent public transport is essential in ______ populated areas.','densely|deeply|loudly|steadily','用 densely populated 表示人口稠密，densely 修饰过去分词 populated。注意表达人口密度时的固定搭配。'],
[35,5,'词义辨析','B','Rather than creating a new design, he was accused of ______ an existing one exactly.','altering|duplicating|improving|reducing','exactly 暗示完全照搬。duplicate 指复制，alter 和 improve 都含有修改的意思。']
]);
setPaper('C2025jue','决赛',[
[26,4,'固定搭配','A','Our ______ to a lengthy report is to break it ______ into short sections.','approach / down|answer / away|response / through|method / over','approach to 表示处理某事的方法，break down into 指把整体分成部分。两个空要分别检查搭配。'],
[27,4,'虚拟语气','B','______ that the bridge was unsafe, the engineers insisted that it ______ closed.','Believing in / was|Convinced / be|Convincing / is|Provided / being','be convinced that 表示确信。insist 表示坚持要求时，从句谓语用动词原形，此处是被动形式 be closed。'],
[28,4,'短语动词','C','Six small islands ______ the archipelago.','result from|bring about|make up|base on','主语为各个组成部分，宾语为整体，make up 表示构成。如果整体作主语，可改为 be made up of。'],
[29,4,'固定搭配','B','All workshops are free, with the ______ of the photography class.','example|exception|condition|addition','with the exception of 表示除……之外。这里将摄影课从免费的课程中排除，注意区别于表示豁免义务的 exemption。'],
[30,4,'倒装结构','D','______ I enjoy swimming, I need to go ______ my notes for the exam.','So / under|If / after|While as / by|Much as / over','Much as I enjoy ... 是让步表达，意为尽管我很喜欢。go over my notes 意为复习笔记。'],
[34,5,'词义辨析','A','*Exercises seem to benefit the brain power of people, young and old ______.','alike|similar|included|together','young and old alike 表示不分老少，一视同仁。alike 在此为副词，similar 是形容词，不能这样跟在并列项后。']
]);
setPaper('C2024chu','初赛',[
[30,4,'短语动词','B','The new safety rules are clearly ______ in the handbook.','set aside|set out|set off|set back','set out 可指清晰地陈述或列出，常用于规则、条件。set aside 是搁置，set off 是出发。'],
[31,4,'习惯表达','B','The two researchers disagree on funding and remain ______ each other.','in tune with|at odds with|in favour of|grateful to','at odds with 表示与某人意见不一。disagree 提供了直接线索。'],
[32,4,'固定搭配','C','Students who meet the age requirement are ______ the travel grant.','keen of|dependent in|eligible for|ready with','be eligible for 表示满足资格条件。句中先明确年龄条件，再说明有资格申请补助。'],
[33,4,'非谓语动词','C','The exhibition ______ next spring will focus on the coast.','being held yesterday|holding|to be held|is holding','next spring 提示将来，exhibition 与 hold 为被动关系，使用不定式被动形式作后置定语。主句已有谓语 will focus。'],
[36,4,'固定搭配','B','*This complicated trial has already lasted six months, and it is quite ______ being over.','in the way of|far from|well behind|as far as','far from doing 表示远未达到某状态。尽管庭审已持续半年，离结束仍有很长时间。']
]);
setPaper('C2021chu','初赛',[
[36,4,'逻辑连接','C','*______ the advances of science, the discomforts of old age will no doubt always be with us.','As for|Besides|Despite|Even if','空后是名词短语 the advances of science，同时前后为让步关系，因此选介词 despite。even if 同样可以表示让步，但需要引导完整从句。']
]);
setPaper('D2024z','初赛',[
[26,5,'词义辨析','B','The young actor received an award for her brilliant ______ on stage.','characteristic|performance|custom|habit','演员因舞台表现获奖，performance 表示演出或表演。habit 是个人习惯，custom 指习俗。'],
[27,5,'词义辨析','C','I am ______ to know what the inside of that old house looks like.','safe|careful|curious|reliable','be curious to know 表示好奇、想了解。后面用 what 引导宾语从句，采用陈述语序。'],
[28,5,'数量表达','D','*Can I have ______ more potato chips please?','a bit|a little|plenty|a few','chips 是复数可数名词，用 a few。a little 修饰不可数名词，plenty 通常要接 of。'],
[29,5,'比较结构','B','The hall is not ______ to seat two hundred people.','enough large|large enough|as larger|much large','enough 修饰形容词时后置，large enough to do 表示大到足以做某事。'],
[30,5,'短语动词','A','At the visitor centre you can ______ how the harbour was built.','find out|give in|break down|put away','find out 后可接 how 引导的从句，表示查明、了解。put away 表示收好，give in 表示让步。']
]);
setPaper('D2023z','初赛',[
[29,5,'词义辨析','B','The letters are in ______ order, starting with the earliest.','reverse|chronological|alphabetical|random','starting with the earliest 明确按时间从早到晚排列。chronological 表示按年代顺序的，alphabetical 是按字母顺序的。'],
[30,5,'固定搭配','D','The ramp makes the entrance ______ to wheelchair users.','sensitive|possible|similar|accessible','accessible to 指可供某类人进入或使用。ramp 是坡道，改善的是入口的无障碍通行条件。'],
[31,5,'词形变化','C','*The government should do more to help the ______ to find a job.','denied|excessive|unemployed|insecure','the 加某些形容词可指一类人。the unemployed 指失业者，与后面的求职需求匹配。'],
[32,5,'词义辨析','A','The screen ______ the time of the next train.','displays|designs|develops|discusses','屏幕的功能是显示信息。display 作动词表示展示或显示，design 表示设计。'],
[34,5,'逻辑连接','C','I set three alarms. ______, I missed the early bus.','Consequently|Therefore|Nevertheless|Likewise','定了闹钟仍错过公交车，前后有转折。nevertheless 意为尽管如此，therefore 表示因果。']
]);
setPaper('D2020chu','初赛',[
[31,4,'词义辨析','C','Please try a free ______ of our new tea before buying a box.','receipt|bill|sample|award','可免费试用的少量产品叫 sample。receipt 是收据，bill 是账单，award 是奖项。'],
[32,4,'定语从句','D','I met a musician ______ songs tell stories about workers ______ live at sea.','who / where|whose / which|which / that|whose / who','第一空体现音乐家和作品的所属关系，用 whose。第二空先行词为人且关系词作主语，用 who。'],
[33,4,'词义辨析','D','*I think I have ______ your abilities. You are much better than I thought.','mistrusted|reduced|lowered|underestimated','后一句说明实际水平高于先前评价，故原来低估了对方。underestimate 指判断偏低，reduce 则表示使实际数量减少。'],
[34,4,'固定搭配','B','We were disappointed ______ him for not keeping his promise.','on|in|to|for','be disappointed in someone 表示对某人的表现感到失望。to 后可接动词原形说明失望的原因。'],
[35,4,'习惯表达','C','He chats politely but prefers to keep strangers ______.','in the air|over the moon|at arm’s length|under the sun','keep somebody at arm’s length 是与人保持一定距离。but 提示礼貌交谈并不意味着愿意深入来往。']
]);
papers.C2021chu.url='https://mtistudy.com/neccs/2021-c-preliminary/';
BANK.find(q=>q.code==='C2021chu').url=papers.C2021chu.url;


for(const q of BANK)if(q.code==='A2025chu'&&q.n>40)q.type='完形填空';
function training(code,title,type,passage,rows,track){
 papers[code]={title,group:'通用',year:0};
 rows.forEach(([tag,stem,opts,answer,why],i)=>BANK.push({id:code+'-'+i,code,group:'通用',year:0,n:i+1,source:'原创专项',title,type,tag,stem,opts:opts.split('|'),answer,why,passage,track}));
}
training('read1','博物馆的夜间开放','阅读理解','When a small museum began opening late on Fridays, its attendance figures hardly moved. A visitor survey, however, told a different story. Most of the new evening visitors worked full-time and had never entered the building before. Many regulars simply switched from Friday morning to Friday evening. The museum kept the new schedule but changed the question on its annual report. Instead of asking how many tickets were sold, it asked how many different people were reached.',[
['细节理解','Who made up most of the new evening audience?','Regular school groups|Full-time workers visiting for the first time|Museum staff|Visitors from abroad',1,'定位第三句。new evening visitors 限定了新增的夜间观众，后文给出的两个特征是在职和首次参观。'],
['推理判断','Why were the overall figures almost unchanged?','Tickets became expensive.|An exhibition closed.|Some visitors changed their visiting time.|Morning opening was cancelled.',2,'原有观众从上午改到晚上，同一人的到访时段发生变化，不会增加总人次。文章未提到取消上午开放。'],
['主旨大意','What distinction does the report now make?','Total visits versus unique visitors|Local history versus art|Weekdays versus weekends|Income versus expenditure',0,'末句把售票数量与覆盖多少不同的人对照。unique visitors 强调不重复的人数，能更好反映开放时间调整的影响。']])
training('read2','树荫与步行路线','阅读理解','On a hot afternoon, students in a field study were given two routes to the station. The shorter route crossed a sunny plaza. The other was three minutes longer but lined with trees. Nearly everyone chose the second route. When the test was repeated on a cool evening, most chose the first. The researchers caution that their sample came from just one campus, where both paths were familiar to participants.',[
['细节理解','How much longer was the shaded walk?','One minute|Two minutes|Three minutes|Five minutes',2,'第二条路的特点是有树荫且多花三分钟。比较级 longer 后省略了 than the first route。'],
['推理判断','What most likely affected the choice of route?','The weather|A new station|The cost of a ticket|A change of destination',0,'两条路和目的地都相同，主要变化是炎热的下午变成凉爽的晚上，偏好也随之反转。'],
['作者态度','Why mention the single campus?','To promote the campus|To prove all walkers behave alike|To question the route lengths|To limit the scope of the claim',3,'caution 表示提醒注意局限。只测试了一个校园，且参与者熟悉路线，因此结果未必适用于所有场景。']])
training('cloze1','档案中的城市记忆','完形填空','A map can tell us where a street (1) ______, but it cannot tell us how it sounded. To fill that (2) ______, a group of students interviewed residents. Each story was checked (3) ______ older records. The resulting archive is now freely (4) ______ online.',[
['时态语态','Choose the most suitable word for (1).','stands|standing|to stand|stand',0,'where 引导的从句需要谓语，主语 a street 为第三人称单数。只有 stands 满足这个条件。'],
['固定搭配','Choose the most suitable word for (2).','task|gap|roommate|screen',1,'地图只能提供位置，缺少声音信息。fill that gap 表示补足上述缺失。'],
['固定搭配','Choose the most suitable word for (3).','towards|among|against|inside',2,'check something against something 表示将一种资料与另一种资料对照核实。'],
['词形变化','Choose the most suitable word for (4).','access|accessibly|accessing|accessible',3,'is 后缺表语，freely 作为副词修饰形容词 accessible。freely accessible 表示可以免费或自由访问。']])
training('edit1','常见语病辨析','短文改错','Select the best replacement for the part in brackets.',[
['主谓一致','Each of the proposed measures [have] a clear purpose.','are|has|having|no change',1,'each 是主语中心词，后面 of 短语中的 measures 不决定谓语数。谓语应用单数 has。'],
['非谓语动词','We look forward to [hear] from you soon.','hearing|heard|have heard|no change',0,'look forward to 中的 to 是介词，后面接名词或动名词。'],
['比较结构','This route is [more safer] after dark.','safest|most safe|safer|no change',2,'safe 的比较级是 safer，已有比较级词尾，无需再加 more。'],
['冠词','She gave me [an advice] on the proposal.','advices|one advice|one of advice|some advice',3,'advice 通常为不可数名词。若要表示一条建议，用 a piece of advice。']])
const audioQuestions=[
[['地点辨识','Where will the lecture take place?','The main hall|A reading room|A ground-floor conference room|A design studio',2,'主礼堂是原地点，阅览室是男生的猜测。第五句用 Actually 纠正地点，指出一楼会议室。'],['时间辨识','When does the lecture begin?','At 1:30|At 2:00|At 3:00|At 2:30',3,'第六句先说主讲人两点到，but 后的 half past two 才是开讲时间。'],['原因判断','Why has the venue changed?','The projector needs fixing.|Too many people registered.|The speaker is late.|The library is closed.',0,'第二句说明投影仪需要维修。fixing 与 repair 构成同义转述。']],
[['主旨大意','What is the main goal of the project?','To create jobs|To reduce noise near schools|To build a road|To promote tourism',1,'第三句用 main aim 直接说明目标是减少学校附近的交通噪声，配送时间缩短是附带结果。'],['数字辨识','How many shops joined in the first month?','12|30|20|40',2,'第四句直接给出 twenty shops。留意 twenty 和 twelve 的区别。'],['细节理解','What will officials do before expansion?','Consult residents|Raise fees|Close shops|Buy cars',0,'末句 collect feedback from residents 与 consult residents 表达同样的行动。']],
[['细节理解','What was once located in the square?','A dairy|A ferry terminal|A station|A school',1,'第三句说明一个世纪以前广场曾是繁忙的渡口。'],['原因判断','Why did the market remain?','Boats returned.|The square became larger.|Streets disappeared.|Traders relied on the roads.',3,'第五句 because 后给出原因。needed the old roads 可转述为 relied on the roads。'],['推理判断','What does the speaker advise?','Ignore the dates.|Use only a modern map.|Check several dated maps.|Rely on one drawing.',2,'结尾建议交叉比对地图并核实年代。根据单张地图判断容易误读历史。']],
[['时间辨识','What is due on Friday?','The letter|The budget|The thesis|The final paper',1,'第四句明确区分两份材料。星期五截止的是预算，推荐信可晚一些交。'],['时间辨识','When is the latest date for the letter?','Today|Tomorrow|Friday|Next Monday',3,'第五句给出 next Monday。注意听清第二份材料的截止日期。'],['细节理解','What does the woman suggest doing tomorrow?','Call the supervisor|Apply for another grant|Submit the budget|Cancel the meeting',0,'末句中今天提交预算，明天联系导师。时间状语分别修饰两个动作。']]
];
audioQuestions.forEach((qs,i)=>training('listen'+i,['讲座临时换教室','让城市安静下来','读懂河岸的变迁','申请研究经费'][i],'听力理解','',qs,i));
const lexicon=Object.fromEntries(`a 一个|actually 其实|ago 以前|aim 目标|almost 几乎|an 一个|and 和|application 申请|arrive 到达|as 随着|at 在|be 是|because 因为|been be的过去分词|before 在……之前|bikes 自行车|boats 船只|books 书籍|borrow 借入|budget 预算|busy 繁忙的|but 但是|call 打电话|can 可以|case 情况|century 世纪|changed 改变了|check 核对|city 城市|closely 仔细地|collect 收集|compare 比较|conclusion 结论|conference 会议|course 路线、河道|dates 日期|deadline 截止日期|deliver 配送|delivery 配送|design 设计|do 助动词，引出疑问|drawing 作出、描绘|drivers 司机|during 在……期间|east 东方|electric 电动的|empty 空旷的|england 英格兰|enough 足够的|even 即使|expanding 扩大|feedback 反馈|ferry 渡船|finished 完成了|first 第一|floor 楼层|for 为了|friday 星期五|from 从|further 更远的|gives 给、使拥有|good 好的|grant 研究资助|ground 地面|half 一半|hall 礼堂|has 已经、拥有|have 有、已经|heavy 繁重的|i 我|in 在……里|is 是|it 它|joined 加入了|lead 通向|lecture 讲座|letter 信件|library 图书馆|local 当地的|look 看|main 主要的|map 地图|maps 地图|market 市场|may 可能|me 我（宾格）|mean 意指|misleading 误导性的|monday 星期一|month 月|moved 移至|my 我的|near 在……附近|need 需要|needed 需要|needs 需要|new 新的|next 下一个|no 不|noise 噪声|northern 北部的|not 不|notice 注意到|of ……的|officials 官员|old 旧的|oldest 最古老的|on 在……上、关于|orders 订单|past 过了|project 项目|projector 投影仪|reading 阅读|reduce 减少|repair 修理|reported 报告、表示|research 研究|residents 居民|return 归还|river 河流|roads 道路|room 房间|schools 学校|second 第二|send 提交、发送|service 服务|several 几个|shops 商店|shorter 更短的|single 单独的|small 小的|speaker 主讲人|square 广场|starts 开始|stayed 留下|still 仍然|streets 街道|supervisor 导师|talk 讲座、谈话|terminal 码头、终点站|testing 试行|that 那、引导从句|the 定冠词，表示特指|there 在那里|these 这些|this 这|thought 以为|time 时间|to 向、到|today 今天|tomorrow 明天|town 城镇|traders 商贩|traffic 交通|trips 行程|twenty 二十|two 二|urban 城市的|was 曾是|why 为什么|will 将要|you 你|your 你的`.split('|').map(s=>s.split(' ')));
Object.assign(lexicon,{'urban design':'城市设计','main hall':'主礼堂','has been moved':'已经被移至','reading room':'阅览室','second floor':'二楼','conference room':'会议室','ground floor':'一楼（英式用法）','half past two':'两点半','delivery service':'配送服务','electric bikes':'电动自行车','traffic noise':'交通噪声','heavy traffic':'交通拥堵','collect feedback':'收集反馈','ferry terminal':'渡口、渡轮码头','changed course':'改变航向、河流改道','a century ago':'一个世纪前','drawing a conclusion':'得出结论','research grant':'研究经费','in that case':'既然这样','next monday':'下周一','lead to':'通向、导致','look closely at':'仔细观察','a single map':'单独一张地图','first month':'第一个月','from residents':'来自居民','at two':'两点钟','enough time':'充足的时间','return these books':'归还这些书','this friday':'本周五','river town':'滨河城镇','small orders':'小件订单','an empty square':'空旷的广场','further east':'更靠东','a new delivery service':'一项新的配送服务','a busy ferry terminal':'一处繁忙的渡轮码头','in heavy traffic':'交通拥堵时','on the ground floor':'在一楼','projector':'投影仪'});


// A second view accepts the letters printed on the cited papers. No scan is bundled.
const originalNotes={
 A2025chu:[
 'a wide range of 指种类丰富。餐馆能满足不同的口味与预算，提示食物选择多，故填 range。',
 '不喜欢整日闲坐说明祖父精力充沛，energetic 与年轻人形成比较，as ... as 中用形容词原级。',
 'chart a course 是规划航向。海员利用星辰确定航线的比喻，解释了理想的指引作用。',
 'in essence 表示从根本上说。此处概括普通芯片顺序执行任务的基本特点，in parallel 则暗示同时进行。',
 '比分只差一分，说明实际落败而且差距微小，应选 narrowly。nearly 表示差点发生，改变了比赛的结果。',
 '网络上广泛流传用 go viral。句中报道已经发生的事，使用过去式 went viral。',
 'a good knowledge of 描述某个程度的知识水平。must 作名词，表示一项不可或缺的条件，也需要不定冠词。',
 '拼写检查与程序默认设置一样，用 so 加助动词和主语。features 是复数，所以用 do。',
 '公共场所的监护要求用 must 表示必须。may 是许可，will 通常表示将来或意愿。',
 '沿街行走找停车位是当时正在进行的背景动作，用 was going。事故发生是插入的单一事件，用 occurred。',
 '收到某人消息用 hear from。对会面时间地点达成一致用 agree on，区别于 agree with somebody。',
 '关系从句插入了 you know，将其移去就能看出 work 需要补充地点状语，用 where 指代城镇。',
 '答话先肯定后解释高塔的稳定性有风险，问句应要求确认是否危险。其余选项不能自然引出风险和加固措施。',
 '父亲问是否想过如何处理遗赠。随后提到暂存银行的设想，说明说话者已经开始考虑，而未作最终决定。',
 '第二位发言者缺乏课堂管理经验，继续设想学生在课堂上喊叫的情况，才能引出导师会教授应对方法的回答。'],
 A2024z:[
 '和负责人面谈前需要先预约。schedule 作动词可以直接带 appointment，表示安排会面时间。',
 '合同双方是 parties，能进行签署这一动作。clauses 和 provisions 指条款，不能充当签字人。',
 'expect somebody to do something 表示期待员工分担任务。检查空后的宾语和不定式，即可排除其余选项。',
 'achieve goals 指实现目标。时间紧迫和努力工作都指向目标的达成，而非设想或察觉目标。',
 '解释农业规模小时需要描述降雨量的长期水平，average yearly rainfall 表示年平均降水量。',
 'be regarded as 表示被视为，后接对这位上司的评价。前半句的良好声誉为后面的评价提供依据。',
 '职员需要使用手册解决问题，因此职员向秘书借入手册，使用 borrow ... from。lend ... to 则方向相反。',
 '主任要知道实际到场的人数。show up 表示出现、出席，show off 则表示炫耀。',
 '办公室先前的使用者是 occupant。occupancy 是使用或占用的状态，不能用来形容一个爱整洁的人。',
 '勤奋守时却未获提升，前后构成让步。空后有主语和谓语，用 although 引导从句。'],
 A2022chu:[
 'a 与 of 之间要填名词。catch a glimpse of 表示瞥见，与只出现几秒的条件吻合。catch sight of 没有冠词。',
 '深入研究需要熟悉研究对象的特性。familiarity with 表示对某一事物的熟悉程度。',
 '通过让人把产品同受尊敬的形象联系起来改善印象。associate A with B 表示联想，by 后用动名词。',
 '题干按时间列出多份不同工作，指完整的职业生涯，career 比具体的岗位或职位更恰当。',
 '母亲想劝他放弃原先的打算。back down from 可指收回主张，give up 不直接接 from。',
 '过度捕猎和气候变化共同作用。用 combination 统领两因素，changes in 表示某方面发生的变化。',
 '后半句用 but 质疑其专业水平，前面应表达据称或按理是专家。be supposed to be 结构完整。',
 '两组人对花香的敏感度不同，whereas 将二者并列对照。since 和 for 会引入因果关系。',
 '应用是在该研究领域中被发现的。还原 in an area，再将介词前置，得到 in which。',
 '实际忘记赴约，说话者表达本来应该参加。should have 后面省略了已经提及的过去分词部分。'],
 A2020chu:['人物和地点以街名的形式得到纪念。commemorate 意为纪念，主语为被纪念的对象，要用被动语态。','建筑除了艺术性还需兼顾实际考量。practical considerations 表示需要考虑的现实因素。','无法用金钱弥补损失用 make up for。put up with 指忍受，语义不合。','对工程项目作决定，介词短语引出有关事项。with regard to 相当于 concerning。','放暑假前聚会，break up for 指学校结束学期开始放假。'],
 B2025chu:['enable visitors to do 表示使访客能够做某事。介词 of 后用 enabling，make 的主动使役结构不用 to。','in the vicinity of 表示在某地点附近。proximity 常见的介词搭配是 to。','对方需要查资料才能回答，offhand 指未经查证、立即作答。','part and parcel of 表示不可分割的一部分。题干表达接触不同文化对于教育的重要性。','all of this 与 say 是被动关系，逗号前无连词，用 being said 构成独立主格结构。','研究词语和句子意义的分支是语义学 Semantics。句法学关注句子结构，语音学关注语音。','多次试图越境却次次被抓，only to do 表示意料之外的结果。主语被捕，须用被动形式。','票据与实际现金数不符，a discrepancy between 表示本应一致的两者之间存在差异。','句子缺谓语，词典起源于一项决议，originate from 表示源自，过去发生的事用过去式。','比较两家商店的手机，复数代词 those 代指另一商店同类商品，避免重复名词。'],
 B2024z:['首次介绍职业用 a 加单数可数名词。turn 表示转变身份时，其后的职业名词常省略冠词。','气味由冰箱内某物散发出来，give off 表散发。其余短语表示放弃、送出或让步。','骨骼达到特定年龄才完全变硬，not ... until ... 表示直到……才。','说话人假设有机会到慕尼黑，by any chance 表示碰巧。如用其他结构则缺少与句意相符的搭配。','说话人已得知真相，对过去发生的事表达相反愿望，would sooner 后接过去完成时。'],
 C2025chu:['题干要求把一年里在家的日子加起来。add up to 后可直接接总时长，表示合计达到。','比较支付金额，用倍数加 as much。基准金额前文已给出，不需要重复，倍数要置于 as 之前。','强调女性而非男性，用 rather than。grant a divorce 指判准离婚，被动用 granted。','国际条约禁止某种贸易，用 forbid。主语是单数 treaty，signed ... 是后置定语，谓语为 forbids。','主语是被其他人评价的对象，用被动分词短语 being considered 引出未当选的原因。','by 加动名词说明建立联系的途径。两项措施并行发生，at the same time 与后一个动名词相连。','confronted with 意为面对，过去分词短语作状语。themselves 强调应由当事人自己解决。','at the expense of 表示以牺牲其他课程为代价。devote time to 指投入时间于某事。','形容人口稠密使用 densely populated。需要副词修饰 populated，注意固定搭配。','题意是年轻人模仿影视中看到的动作，duplicate 表示照样重复。modify 有改变原样的意思。'],
 C2025jue:['解决问题的途径用 approach to，拆成若干部分用 break down into。两个空都须满足搭配。','父母确信某个观点，用 convinced。insist 表要求时从句用动词原形，被动为 be taught。','各大板块构成地球外层，部分作主语、整体作宾语，用 make up。','一般规律中星期日午餐构成例外，with the exception of 表示除去这一例外。','Much as 引出让步。go over 指仔细审阅，与批阅学生论文的语境相符。','young and old alike 表示不论老少都一样。此处 alike 是副词。'],
 C2024chu:['set out 表示书面列明诉求，被动句中仍用 set out。set aside 指留出或搁置。','at odds with 表示意见相左或关系失和，与两国之间的分歧相符。','分数不够意味着不具备获得奖学金的资格。eligible for 指符合某项条件。','项目计划在月底前完成，不定式被动形式 to be completed 修饰项目，is delayed 是主句谓语。','quite far from being over 意为远未结束。前面说已持续半年，更突出了审理仍在继续。'],
 C2021chu:['空后是一个名词短语。despite 引导让步，后接名词。even if 后通常需要完整从句。'],
 D2024z:['演员因影片中的表演而获奖，用 performance，不能把角色外在形象等同于演技。','be curious to see 指因好奇而想看看。后文描述希望知道新房子的样子。','chips 可数且为复数，请求再来一些时用 a few，a little 修饰不可数名词。','enough 修饰形容词时置于其后。warm enough to swim 表示水温足够高，可以游泳。','参观博物馆能了解到相关生活知识。find out 表示查明或了解。'],
 D2023z:['从早到晚按时间排序叫 chronological order。historical 表示与历史有关，不说明排列方式。','accessible to the public 表示公众可以接触或使用。语境涉及开放公共文化资源。','the unemployed 指失业者，后文提及寻找工作，提示了正确的人群。','冰箱上的屏幕显示温度，用 display。screen 为单数，关系从句谓语也用单数。','要求叫醒服务却睡过头，前后表示转折，nevertheless 意为尽管如此。'],
 D2020chu:['教师先试用教材以判断是否适合课堂。sample 指样品，此处指供审阅的样书。','第一空要表达作家与作品间的所属关系，用 whose。第二空修饰人且在从句中作主语，用 who。','实际能力比预期强，说明之前低估了对方。underestimate 指估计得过低。','对某人感到失望可用 disappointed in somebody。这里强调对其行为表现的失望。','keep people at arm’s length 指与人保持距离，和前面的热心形成反差。']
};
const originals=BANK.filter(q=>q.year&&q.type==='词汇与语法').map(q=>{
 const i=BANK.filter(x=>x.code===q.code).indexOf(q);
 return {...q,id:'r'+q.id,srcId:q.id,ori:true,source:'原卷对照',why:originalNotes[q.code][i],stem:`${q.title} · 词汇与语法第 ${q.n} 题`,opts:['A','B','C','D']};
});

