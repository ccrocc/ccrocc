const legacy = {
 '史上最伟大的12位程序员':['编程','computer','从 Ada Lovelace 到 Dennis Ritchie，十二位程序员和他们留下的计算机语言、系统与工具。'],
 '12-Greatest-Programmers-of-all-Time':['编程','terminal','Twelve pioneers whose work shaped programming languages, operating systems and the web.'],
 'STOP-LEARNING-FRAMEWORKS':['编程','stack','框架会过时。开发者该把有限的学习时间花在什么地方？'],
 'CYMATICS':['音乐','sound','从克拉尼金属板到特斯拉线圈，看 Nigel Stanford 怎样把声音变成可见的形状。'],
 'Google Interview':['编程','network','一份从数据结构、算法到系统设计的计算机科学自学清单。'],
 '叔本华':['阅读','book','叔本华如何区分一个人的自身、身外之物和在他人眼中的样子。'],
 'Top 10':['生活','life','Ten everyday habits for looking after your brain.'],
 'How to Live':['生活','life','A slower schedule, clearer priorities and small changes to everyday life.'],
 '曾经':['生活','life','关于念念不忘、未竟之事，以及愿望实现后的落差。'],
 '《无声':['音乐','sound','Stillness Speaks 中英双语摘录。'],
 '《你要':['阅读','book','克莱顿·克里斯坦森谈工作、家庭与人生选择。'],
 '《人生':['阅读','book','读叔本华，思考幸福和痛苦的关系。'],
 'Who-am':['生活','life','人一直在变，是什么让我们仍然认得自己？'],
 '这是':['生活','life','一篇关于觉醒与自我感受的旧文。'],
 'Brand':['音乐','sound','Brand New Day 歌词与中文译文。']
}
const info=p=>{
 const [type,art,desc]=legacy[Object.keys(legacy).find(k=>p.slug.startsWith(k))]||['随笔','network','']
 return {type:p.topic||(!desc && p.categories?.data?.[0]?.name)||type,
 art:p.cover||'/art/'+art+'.svg',desc:p.description||desc}
}
hexo.extend.helper.register('note',info)
hexo.extend.generator.register('catalog',locals=>({
 path:'catalog.json',data:JSON.stringify(locals.posts.sort('date',-1).toArray().map(p=>
 [p.title,'/'+p.path,info(p).type,p.date.format('YYYY.MM.DD'),info(p).desc]))
}))
