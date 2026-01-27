// BlogListPage.tsx
import React, { useState } from 'react';
import {
  Card,
  CardContent,
} from '@mui/material';
import SeoHead from '../../component/SeoHead';
import Layout from '../../component/layout';
import { isContext } from 'vm';
import { InferGetServerSidePropsType } from 'next';
import router from 'next/router';

import { remark } from 'remark';
import html from 'remark-html';

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  return result.toString();
}

const blogData = [
  {
    id: 1,
    title: '使用 MUI 创建响应式博客列表页',
    summary: '本文介绍如何使用 Material-UI 实现一个简洁美观的博客列表页面。',
    author: '张三',
    date: '2025-06-09',
    image: 'https://source.unsplash.com/random/800x600?blog',
  },
  {
    id: 2,
    title: '前端架构浅谈',
    summary: '本文探讨现代前端架构的常见模式与设计思路。',
    author: '李四',
    date: '2025-06-07',
    image: 'https://source.unsplash.com/random/800x600?code',
  },
  // 可继续添加更多博客项
];

interface Data {
  id:Number;
  documentId: String;
  title: String;
  description: String;
  paslugges: String;
  createdAt: String;
  updatedAt: String;
  publishedAt: string;
  blocks:Body[]
}
interface Body {
  body: string;
}
             
export const getServerSideProps = (async (context: { params: any; query: any; req: any; }) => {

  let current = '';
    let labelPosition = '';
    
    const { params, query, req } = context;
    if(params === undefined || params.slug === undefined){
    }else{
      labelPosition = params.slug[0];
      console.log("labelPosition+:"+labelPosition);
    }

  const response = await fetch("http://114.132.201.185:1337/api/articles?filters[slug][$eq]="+labelPosition+"&populate=*")
  /*
  .then((res) => res.json())
  .then((data) => {
    console.log(data); 
  });*/

  const responseJson  = await response.json();
  const responseData: Data[] = responseJson.data;

console.log("==================这里是ABCD==================");
console.log(responseData);
console.log("================这里是ABCD====================");


  const body = "# 中国最壮观的山峰排行榜\n## 1.珠穆朗玛峰 8848米\n![zmlmf.jpg](http://114.132.201.185:1337/uploads/zmlmf_1ebb3585f6.jpg)\n一个古老的笑话，人们为了说明第一名的重要性，会问一个问题？\n“你知道世界第一高峰是珠穆朗玛峰，那么你知道世界第二高峰是什么吗？”，\n珠穆朗玛峰作为世界第一高峰，是毫无疑问最广为人知的山峰，可惜的是并不完全处于中国界内，一部分位于中国，一部分位于尼泊尔，海拔高度8848.86米，珠穆朗玛峰作为主峰，还有很多海拔超过8000m的字峰包括乔戈里峰、干城章嘉峰、洛子峰、马卡鲁峰、卓奥友峰和道拉吉里峰等都属于珠峰群\n\n洛子峰   8516\n![variant.jpg](http://114.132.201.185:1337/uploads/variant_38d6a8906d.jpg)\n\n马卡鲁峰   8463\n![mkl.jpg](http://114.132.201.185:1337/uploads/mkl_a7ba45404c.jpg)\n\n卓奥友峰(8201米)\n![zayf.JPG](http://114.132.201.185:1337/uploads/zayf_a13735f6a1.JPG)\n\n## 2.乔戈里峰    8516m\n![v2-7a4aa6cae5b38579a6062d4a2a89806c_1440w.webp](http://114.132.201.185:1337/uploads/v2_7a4aa6cae5b38579a6062d4a2a89806c_1440w_4b8976e588.webp)\n还是一个古老的笑话，\n“我们都知道世界上第一高峰是珠穆朗玛峰，你知道世界第二个高峰是什么吗？”\n答：“乔戈里峰”\n\"第10高峰\"\n答：“\t安纳布尔纳峰”。\n回答的人应该是一个地理爱好者或者是学霸，乔戈里峰相对珠穆朗玛峰来说更加陡峭，更加难以攀爬，攀爬的死亡率也是远远高于珠穆朗玛峰.\n\n乔戈里峰位于巴基斯坦和中国边界\n\n\n\n## 6.布洛阿特峰(8051米)\n![blatjpg.jpg](http://114.132.201.185:1337/uploads/blatjpg_2c771e7beb.jpg)\n布洛阿特峰（Faichan Kangri; Broad Peak）垃拉中国搭巴基斯坦边境个喀喇昆仑山脉，距离乔戈里峰约8公里，海拔8,051米，是世界第十二高峰。\n\n\n## 7.希夏邦马峰(8012米)\n![zayf.JPG](http://114.132.201.185:1337/uploads/zayf_a13735f6a1.JPG)\n\n希夏邦马峰（藏语：ཤིས་ས་སྤང་མ，威利转写：shis sa spang ma，THL：Shishabangma，藏语拼音：Xixabangma，意为“气候严酷”，旧称“高僧赞峰”）位于西藏自治区日喀则市聂拉木县境内，海拔8,027米，是世界上14座8,000米级高峰中的最低一位，也是唯一的一座完全在中国境内的8,000米级山峰。\n\n希夏邦马峰座落在喜马拉雅山脉中段，位于主脊线偏北10公里、呈东南西北走向的枯岗日山脉的东南部，地处东经85.7°，北纬28.3°。西距珠穆朗玛峰120公里。希夏邦马峰由三座高度相近的姐妹峰组成，在主峰西北200米和400米处，分别有8,008米7,966米的两个峰尖。另外东面是海拔7,703米的摩拉门青峰，西北面是7,966米岗彭庆峰。山峰终年积雪，南坡雪线高度达5,000米，北坡6,000米。\n\n希夏邦马峰的北面是一条刀刃般的东北山脊；东面是一条覆雪的“龟背”东山脊。这两条山脊会合的希夏邦马峰峰顶面积大约有五平方米。\n\n## 8.南迦巴瓦峰(7782米)\n![njbw.jpeg](http://114.132.201.185:1337/uploads/njbw_9d8fe175a5.jpeg)\n\n地理位置\n南迦巴瓦峰位于雅鲁藏布江大拐弯的南侧，和北侧一座7000米以上的山峰加拉白垒峰隔江相对。峰顶终年积雪，在每年4月至10月的雨季里云雾缭绕。地震、山崩、雪崩、泥石流频繁。\n\n历史事件\n1950年－发生过规模里氏8.8级的墨脱大地震，雅鲁藏布江曾被堵断流。\n1976年位于巴基斯坦喀喇昆仑山脉7,795米的巴托拉峰被登顶后，南迦巴瓦峰成为当时世界上最高的未被登顶过山峰。[4]\n1992年10月30日12时零9分，中日联合登山队11名队员登上南迦巴瓦峰。这也是人类唯一一次登上该峰。中方队员加布、次仁多吉、边巴扎西（Ａ组），桑珠、达穷、大齐米（Ｂ组）；日方队员山本一夫、青田浩、山本笃（Ａ组），三谷统一郎、佐藤正伦（Ｂ组）。重广恒夫登至7250米处，因体力不支而放弃登顶。\n\n\n## 9.贡嘎雪山(7556米)\n![ggxs.jpg](http://114.132.201.185:1337/uploads/ggxs_6583b439c7.jpg)\n\n贡嘎山坐落在长江的两条一级支流——雅砻江与大渡河之间的大雪山山脉中段，是明显独立于大雪山山脉其他部分的一个山块体。贡嘎山山块在北侧以雅家埂垭口（地质构造上即鲜水河断裂带）为边界与五色海子山块相区隔；西侧以日乌且沟、莫溪沟（旧称布曲谷，Buchü Valley）为边界与玉龙西及九海子山块相区隔；南侧则以田湾河为界与木杠岭山块区隔；东侧以大渡河（旧称铜河）为界，与二郎山（旧称飞越岭）区隔。贡嘎山山块与其他山块界限明确，仅以日乌且垭口（海拔约4900米[4]）与外界高点相连。\n\n贡嘎山山块的主峰是木雅贡嘎峰，为横断山脉第一高峰、四川省第一高峰，亦是中华人民共和国领土范围内除西藏自治区和新疆维吾尔自治区境内山峰之外的最高峰，故而亦被称为“蜀山之王”。此外，贡嘎山也是全球7,000米级山峰中位置最靠东的，在除喜马拉雅山脉和喀喇昆仑山脉以外的山峰中高度排名第三（仅次于兴都库什山的蒂里奇米尔峰和昆仑山的公格尔山）。[5]\n\n在行政区划上，贡嘎山位于四川省甘孜藏族自治州，山峰西麓大部分属州府康定市管辖，东麓大部分属泸定县管辖；南麓小部区域属雅安市石棉县管辖。主峰贡嘎山为康定市与泸定县的界山。贡嘎山附近的居民以藏族、汉族、彝族为主，山脉东麓原住民及聚落多属汉族，西麓原住民则多属藏族；是故在文化民俗上，贡嘎山亦为汉藏文化区的分界线。\n\n## 10.若尼峰（又称白日嘎）6882米\n![rnf.jpg](http://114.132.201.185:1337/uploads/rnf_9f2f09bcba.jpg)\n\n若尼峰又称白日嘎，是中国西藏东部岗日嘎布山的最高峰，地处八宿县和察隅县交界处，然乌镇以南约36公里（直线距离），山峰北部为喜日隆普冰川。整个若尼峰山区附近有20座海拔6千米以上的独立山峰，其中最高峰若尼峰I峰高约海拔6882米（一般被标作6900米）。\n\n\n## 12.迪庆梅里雪山-卡瓦博格峰( 6740米)\n![2017-12-28.jpg](http://114.132.201.185:1337/uploads/2017_12_28_2768971b9e.jpg)\n\nKawagarbo，意为“白色雪山”）位于云南省迪庆藏族自治州西北部的德钦县境内，地处云南和西藏边界，是梅里雪山乃至整个怒山的主峰，海拔6,740米[3]。该山又称念青卡瓦格博（藏语：གཉན་ཆེན་ཁ་བ་དཀར་པོ།，威利转写：gnyan chen kha ba dkar po，藏语拼音：Nyainqên Kawagarbo）和绒赞卡瓦格博，以表明这座雪山的神性。按照当地僧俗大众传统的认识，“卡瓦格博”既是主峰的名称，也是以主峰为首的一群山神的统称。其范围大致北起德钦的溜筒江，南到永支。\n\n从1987年到2000年，来自日本、中国、美国的登山队多次试图登上卡瓦格博的峰顶，均告失败。其中1991年，有17名成员的中日联合登山队在海拔5,100米的三号营地遇难。\n\n2000年，美国大自然保护协会和迪庆州当地政府组织一次国际会议，讨论当地环境和文化保护的问题，与会代表签署禁止在卡瓦格博进行登山活动的呼吁书，呼吁政府立法保护神山。2001年，当地人民代表大会正式立法，不再允许在卡瓦格博进行登山活动。至今，卡瓦格博所有重要山峰均没有登顶成功的记录。\n\n## 13.冈仁波齐峰 6638米\n![grbq.jpeg](http://114.132.201.185:1337/uploads/grbq_77979c4e54.jpeg)\n冈仁波齐峰[1]（藏语：གངས་རིན་པོ་ཆེ，藏语拼音：Kangrinboqê），又称凯拉什山（梵语：कैलास），是冈底斯山脉的第二高峰，海拔6638米。\n\n冈仁波齐峰位于中国西藏普兰县巴嘎镇（在2025年撤乡设镇）境内，其南面是圣湖玛旁雍错和拉昂错，北麓是印度河上游狮泉河的发源地。\n\n冈仁波齐峰的高度有6638米、6650米、6656米、6714米等说法，这几种海拔基本都是20世纪初期西方及印度探险家测量的英尺数值转换所得，但至今未见中国主管部门正式发布对其的当代测定数据。在近二、三十年中国官方核准出版的地图上，冈仁波齐的海拔既有标6638米也有标6656米。中国科学院青藏高原研究所国家青藏高原数据中心2022年发布的《“中国数字山地图”数据集（2015）》中的冈仁波齐峰海拔标为6638米，这也是中国科研部门当前普遍采用的冈仁波齐峰高程数据。[2]\n\n冈仁波齐峰是四个古老宗教——苯教、印度教、耆那教、佛教共同的圣山，也是藏区最重要的神山。西藏的本土宗教——苯教（亦译作“本教”）就发源于冈仁波齐峰周边。在远古年代，冈仁波齐已是原始本教的神山，而本教“三界宇宙观”的中心就是冈仁波齐。印度教认为冈仁波齐是主神湿婆的居所，他与妻子帕尔瓦蒂及孩子们住在这里。耆那教认为其初祖勒舍婆就是在冈仁波齐前面的Ashtapad（意为“八层”）山上苦修多年后得道的。佛教认为冈仁波齐是象征宇宙中心的“须弥山”，藏传佛教密宗认为五大本尊之一的“胜乐金刚”（也称“上乐金刚”）就居住在冈仁波齐山上，是其“身坛城”。[2]\n\n在较晚的《米拉日巴传》中，有着藏传佛教噶举派大师米拉日巴与本教（苯教）的那若本琼斗法，争夺冈仁波齐神山归属权的故事。但也有学者指出，在早期的《米拉日巴传》中并没有他与那若本琼在冈仁波齐斗法的内容，认为这些故事是后人的“演绎”[2]，甚至只是模板化杜撰出来的故事。[3]\n\n出于虔诚信仰和洗清罪孽、积累福报的目的，上述各种宗教都有不少信徒不辞艰辛，从四面八方跋山涉水来到在此处朝圣、转山。以致冈仁波齐峰常年朝圣者络绎不绝（参见藏传佛教的朝圣），成为名副其实的“多重”宗教圣地。\n## 13.迪庆梅里雪山-神女峰(6,054米)\n![dsnf.jpeg](http://114.132.201.185:1337/uploads/dsnf_5ea82eb073.jpeg)\n\n线条优美的缅茨姆峰，意为大海神女，位于卡瓦格博峰南侧。传说中，此峰为卡瓦格博峰之妻。卡瓦格博随格萨王远征恶罗海国，恶罗海国想蒙蔽他们，将面茨姆假意许配给卡瓦格博，不料卡瓦格博与面茨姆互相倾心，永不分离。\n又有人传说面茨姆峰为玉龙雪山之女，虽为卡瓦格博之妻，却心念家乡。雪峰总有云雾缭绕，人们称其为缅茨姆含羞而罩的面纱。\n相传，很久很久以前，一位身穿白色战袍、头戴银盔、骑着一匹雪白色的高头骏马、腰间挎着一支银色宝剑、脚踏白色长靴的喜马拉雅王太子——卡瓦格博，刚刚辞别了他的父王和珠穆朗玛等五位姐姐，巡游到这四莽大雪山附近，从老远的地方就听到了一位姑娘的优美歌声。他循声找到一位身着洁白的纱裙、长有乌黑发亮的长发和一双明亮而动人的眼睛、得如花似玉般美丽的仙女。她站在高高的山顶上，观赏着左边清清的澜沧江水和右边的怒江之源，美丽的景色使她尽情地歌唱。卡瓦格博和喜马拉雅父王派来保护他的三位卫士，他们是：吉瓦林安、包乌杜吉和沾迪吾修。卡瓦格博王太子本来要去昆仑山拜会他的叔父，但走到这里却一下子被缅茨姆的美丽给迷住了。他再也无心去更为遥远的昆仑山了，索性就停留在这里不动了。而美丽的缅茨姆也爱上了王太子，他们一见钟情，谁也不想离开谁。可是偏偏卫士长包乌杜吉却因受喜马拉雅老王的嘱托，一定要王太子卡瓦格博继续前进，而卡瓦格博就是不走。包乌杜吉没有办法，于是他让吉瓦林安和沾迪吾修两位卫士守护者王太子，他自己跑回王宫去请示老王。老王一听非常生气，他让包乌杜吉赶快回去，告诉太子，不许他和缅茨姆要好，催他快去昆仑山。可王太子不听他的话，于是包乌杜吉便与吉瓦林安两位卫士遵照老王的命令站到缅茨姆与卡瓦格博之间，不让两位恋人在一起，更不许他们接近。老王还不放心又增派了宫廷的卫士官说拉曾归面布前来查看。可就在这时，吉瓦林安却偷偷地爱上了缅茨姆，而且常常调戏她。卡瓦格博一怒之下举起宝剑便去砍吉瓦林安，吉瓦林安用右手护头，一下子被砍掉了五个手指头。所以直到今天人们再也看不到吉瓦林安的手指头了，而只能看到一直残留有五个断指的手掌。\n\n## \n14.查格腊子 6155\n![cglz.png](http://114.132.201.185:1337/uploads/cglz_ea02519348.png)\n怒江边上很少有人到达的雪山"


 const contentHtml =  await markdownToHtml(responseData[0].blocks[0].body);

return { props: { responseData,contentHtml } }

})




export  function BlogListPage  (

  {
      responseData,contentHtml
      }: InferGetServerSidePropsType<typeof getServerSideProps>

)  {


  const [page, setPage] = useState(1);
  const itemsPerPage = 5;
  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const paginatedData = responseData;

  const [title, setTitle] = React.useState("单词词频查询");
  const [description, setDescription] = React.useState("除了提供单词词频查询以方便用户更高效的背单词；同时还提供了前后缀查词，中间查词，相似单词查询，方便用户寻找词根词缀和发音规律");
  const [keywords, setKeywords] = React.useState("单词词频查询");
  const [url, setUrl] = React.useState("https://coca-word.online/frequency");



 


 console.log("=============这里是contentHtml============");

  console.log(contentHtml);

   console.log("===========这里是contentHtml==============");

  return (
<>

      <style>
        {`
   
   h1,h2,h3,h4,h5,h6 {
    font-weight: 500;
    margin: 0 0 10px
}
h1 {
    font-size: 1.6rem;
    font-weight: 400;
    line-height: 1.25;
}
    h2 {
    font-size: 1.4rem;
    font-weight: 400;
    line-height: 1.25;
}
    p {
    line-height: 1.7em;
    margin-bottom: 14px;
}

img {
      display: block;
      margin-left: auto;
      margin-right: auto;
      height: auto;
       margin: .9em auto;
    }


        `}
      </style>

     <SeoHead title={title}
      description={description}
      keywords={keywords}
      url={url} canonicalUrl={''}                  />
    
        <div className="w-full bg-[rgb(254,254,254)] mb-[14px]">
        
            <div className="max-w-[1000px]  mx-auto">
              <Layout activeNum={3}></Layout>
            </div>
        
          </div>

     <div className="max-w-[1000px]  mx-auto">
 <Card>
<CardContent>
  <article>
      <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </article>

</CardContent>

</Card>
    </div>
    </>
  );
};

export default BlogListPage;
