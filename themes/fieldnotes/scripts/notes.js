const legacy = {
 '史上最伟大的12位程序员':['编程',0,'从 Ada Lovelace 到 Dennis Ritchie，十二位程序员和他们留下的计算机语言、系统与工具。'],
 '12-Greatest-Programmers-of-all-Time':['编程',1,'Twelve pioneers whose work shaped programming languages, operating systems and the web.'],
 'STOP-LEARNING-FRAMEWORKS':['编程',2,'框架会过时。开发者该把有限的学习时间花在什么地方？'],
 'CYMATICS':['音乐',3,'从克拉尼金属板到特斯拉线圈，看 Nigel Stanford 怎样把声音变成可见的形状。'],
 'Google Interview':['编程',4,'一份从数据结构、算法到系统设计的计算机科学自学清单。'],
 '叔本华':['阅读',5,'叔本华如何区分一个人的自身、身外之物和在他人眼中的样子。'],
 'Top 10':['生活',6,'Ten everyday habits for looking after your brain.'],
 'How to Live':['生活',7,'A slower schedule, clearer priorities and small changes to everyday life.'],
 '曾经':['生活',8,'关于念念不忘、未竟之事，以及愿望实现后的落差。'],
 '《无声':['音乐',9,'Stillness Speaks 中英双语摘录。'],
 '《你要':['阅读',10,'克莱顿·克里斯坦森谈工作、家庭与人生选择。'],
 '《人生':['阅读',11,'读叔本华，思考幸福和痛苦的关系。'],
 'Who-am':['生活',12,'人一直在变，是什么让我们仍然认得自己？'],
 '这是':['生活',13,'一篇关于觉醒与自我感受的旧文。'],
 'Brand':['音乐',14,'Brand New Day 歌词与中文译文。']
}
const info=p=>{
 const [type,slot,desc]=legacy[Object.keys(legacy).find(k=>p.slug.startsWith(k))]||['随笔',null,'']
 const sheet=!p.cover && slot!==null
 const cols=slot<3?1:3, index=slot<3?slot:slot-3
 const art=p.cover || (sheet ? (slot<3?'/art/silicon.webp':'/art/collection.webp') : '/art/network.svg')
 return {type:p.topic||(!desc && p.categories?.data?.[0]?.name)||type,
 art,desc:p.description||desc,sheet,cols,rows:cols===1?3:4,x:index%cols,y:Math.floor(index/cols)}
}
hexo.extend.helper.register('note',info)
hexo.extend.generator.register('catalog',locals=>({
 path:'catalog.json',data:JSON.stringify(locals.posts.sort('date',-1).toArray().map(p=>
 [p.title,'/'+p.path,info(p).type,p.date.format('YYYY.MM.DD'),info(p).desc]))
}))
