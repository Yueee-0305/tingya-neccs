from pathlib import Path
import subprocess as sp, json, tempfile, re
root=Path(__file__).resolve().parents[1]/'docs'
lessons=[
('校园对话','A Change of Venue','讲座临时换教室',[
('m','Is the lecture on urban design still in the main hall?','城市设计讲座还在主礼堂举行吗？'),
('f','No, the projector there needs a repair.','不，那里的投影仪需要维修。'),
('f','The lecture has been moved to the library.','讲座已经移到图书馆了。'),
('m','Do you mean the reading room on the second floor?','你是说二楼的阅览室吗？'),
('f','Actually, it is in the conference room on the ground floor.','其实是在一楼的会议室。'),
('f','The speaker will arrive at two, but the talk starts at half past two.','主讲人两点到，不过讲座两点半才开始。'),
('m','Good, that gives me enough time to return these books.','太好了，这样我就有足够的时间还书了。')]),
('新闻听力','A Quieter City','让城市安静下来',[
('f','A city in northern England is testing a new delivery service.','英格兰北部的一座城市正在试行新的配送服务。'),
('f','Local shops can borrow electric bikes to deliver small orders.','当地商店可以借用电动自行车配送小件订单。'),
('f','The main aim is to reduce traffic noise near schools.','主要目的是减少学校附近的交通噪声。'),
('f','During the first month, twenty shops joined the project.','第一个月有二十家商店加入了这个项目。'),
('f','Drivers reported shorter trips, even in heavy traffic.','司机表示，即便交通拥堵，配送用时也缩短了。'),
('f','Officials will collect feedback from residents before expanding the service.','在扩大服务范围之前，官员会收集居民的反馈。')]),
('学术独白','Reading the River','读懂河岸的变迁',[
('m','Look closely at an old map of a river town.','仔细观察一张滨河城镇的老地图。'),
('m','You may notice that the oldest streets lead to an empty square.','你也许会注意到，最古老的街道通向一片空旷的广场。'),
('m','A century ago, that square was a busy ferry terminal.','一个世纪以前，那里曾是繁忙的渡口。'),
('m','As the river changed course, the boats moved further east.','随着河流改道，船只向更东边迁移。'),
('m','The market stayed, because traders still needed the old roads.','市场留了下来，因为商贩依然需要原有的道路。'),
('m','This is why a single map can be misleading.','这就是为什么单看一张地图可能会产生误解。'),
('m','Compare several maps and check the dates before drawing a conclusion.','在得出结论之前，要比较多张地图并核对日期。')]),
('校园对话','The Research Grant','申请研究经费',[
('f','Have you finished the application for the research grant?','你的研究经费申请写好了吗？'),
('m','Almost, but I still need a letter from my supervisor.','快好了，不过我还需要导师出一封信。'),
('f','I thought the deadline was this Friday.','我原以为截止日期是这个星期五。'),
('m','That is the deadline for the budget, not the letter.','那是预算的截止日期，推荐信可以晚一点。'),
('m','The letter can arrive next Monday.','推荐信最迟下周一送到即可。'),
('f','In that case, send the budget today and call your supervisor tomorrow.','既然这样，今天先提交预算，明天再给导师打电话。')])]
data=[]
for i,(kind,name,cn,lines) in enumerate(lessons):
  out=b''
  subs=[]
  with tempfile.TemporaryDirectory() as d:
    for voice,en,zh in lines:
      src=Path(d)/'line.txt'
      src.write_text(en,encoding='utf-8')
      cmd=['ffmpeg','-loglevel','error','-f','lavfi','-i','flite=textfile='+str(src)+':voice='+('rms' if voice=='m' else 'slt'),'-af','atrim=start=0.08,highpass=f=60,atempo=0.95','-ar','24000','-ac','1','-f','s16le','pipe:1']
      pcm=sp.check_output(cmd)
      subs.append([round(len(out)/48000,3),en,zh,voice])
      out+=pcm+bytes(7200)
    sp.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar','24000','-ac','1','-i','pipe:0','-af','dynaudnorm=f=140:g=5:p=0.92','-b:a','80k',str(root/'assets'/f'listen{i}.mp3')],input=out,check=True)
    data.append(dict(kind=kind,name=name,cn=cn,lines=subs,dur=round(len(out)/48000,3)))
(root/'audio.js').write_text('const lessons='+json.dumps(data,ensure_ascii=False)+';\n',encoding='utf-8')
print([l['dur'] for l in data])
print(' '.join(sorted(set(re.findall('[a-z]+',' '.join(x[1] for t in lessons for x in t[3]).lower())))))

