// BlogListPage.tsx
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Pagination,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Chip,
} from '@mui/material';
import SeoHead from '../component/SeoHead';
import Layout from '../component/layout';
import { isContext } from 'vm';
import { InferGetServerSidePropsType } from 'next';
import router from 'next/router';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import dayjs from 'dayjs';
import Navbar from '../component/Navbar';

const myMap = new Map();
// 设置键值对
myMap.set('中译英', 'primary');
myMap.set('雪山', 'secondary');
myMap.set('SEO', 'info');
myMap.set('经济学', 'error');


interface Data {
  id:Number;
  documentId: String;
  title: String;
  description: String;
  paslugges: String;
  createdAt: String;
  slug: string;
  updatedAt: Date;
  publishedAt: String;
  category:Category;
}

interface Category {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description: string | null;
  createdAt: string; // ISO 时间字符串
  updatedAt: Date;
  publishedAt: string;
}
         


export const getServerSideProps = (async (context: { params: any; query: any; req: any; }) => {
  const {params,query,req} = context;

  const response = await fetch("http://114.132.201.185:1337/api/articles?populate=category")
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
return { props: { responseData } }

})




const BlogListPage = (

  {
      responseData,
      }: InferGetServerSidePropsType<typeof getServerSideProps>

) => {

  console.log("===========================================================");
  console.log(responseData);
  console.log("===========================================================");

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

const courseList = [
  {
    title: 'B站视频引流课程：日引30+精准粉详细教程',
    tags: [
      { label: '引流打粉', color: 'secondary' },
      { label: 'B站玩法', color: 'info' },
    ],
    category: '引流打粉',
    time: '2个月前',
    views: 80,
  },
  {
    title: 'AI商业掘金实战课，小白也能上手的AI创收课',
    tags: [{ label: 'AI课程', color: 'primary' }],
    category: 'AI课程',
    time: '2个月前',
    views: 105,
  },
  {
    title: 'AI绘画大师课：30堂课从入门到大师',
    tags: [
      { label: 'AI课程', color: 'primary' },
      { label: 'AI绘画', color: 'secondary' },
    ],
    category: 'AI课程',
    time: '2个月前',
    views: 95,
  },
  {
    title: 'deepseek+小红书打造流量生产线实操课',
    tags: [
      { label: 'DeepSeek', color: 'info' },
      { label: '小红书', color: 'error' },
    ],
    category: 'AI课程',
    time: '2个月前',
    views: 103,
  },
  {
    title:
      '最新AI指令合集，一份高质量Ai指令，解决你的内容创作【指令+教程】（纯净版）',
    tags: [{ label: 'AI指令合集', color: 'primary' }],
    category: 'AI课程',
    time: '2个月前',
    views: 102,
  },
  {
    title:
      '利用AI打通直播间，抖音无人蓝海搜索流，高效矩阵0封号稳定日入3000',
    tags: [
      { label: 'AI课程', color: 'primary' },
      { label: '抖音', color: 'default' },
    ],
    category: 'AI课程',
    time: '2个月前',
    views: 64,
  },
  {
    title: 'ChatGPT运营秘诀与变现攻略（100节课）',
    tags: [
      { label: 'AI课程', color: 'primary' },
      { label: 'ChatGPT', color: 'success' },
    ],
    category: 'AI课程',
    time: '2个月前',
    views: 93,
  },
  {
    title: '【DeepSeek使用教程+变现】最全合集',
    tags: [
      { label: 'AI课程', color: 'primary' },
      { label: 'DeepSeek', color: 'info' },
    ],
    category: 'AI课程',
    time: '2个月前',
    views: 101,
  },
];
   


  return (
<>

     <style>
        {`
   
.link-no-underline {
  text-decoration: none;
  color: inherit;
}

.link-no-underline:hover {
  color: #428bca;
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
     
            <Box sx={{ p: 2 }}>
      <List>
        {responseData.map((item, index) => (
          <ListItem key={index} alignItems="flex-start" divider sx={{ alignItems: 'flex-start' }}>
            <Box sx={{ width: '100%' }}>
              <Typography variant="subtitle1" fontWeight="bold">

                <a href={`/blog/archive/${item.slug}`}  className="link-no-underline">
                {item.title}

              
                  <Chip  
                   sx={{ mb: 0.5, ml: 0.5 }}
                    label={item.category.name}
                    color={myMap.get(item.category.name)}
                    size="small"
                  />
               </a>
              </Typography>

        

              <Stack
                direction="row"
                spacing={2}
                sx={{ mt: 0.5 }}
                alignItems="center"
              >
                <Typography variant="caption" color="text.secondary">
                  {item.category.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">

                   {dayjs(item.updatedAt).format('YYYY-MM-DD HH:mm:ss')}
                </Typography>

                <Stack direction="row" spacing={0.5} alignItems="center" marginLeft="auto">
                  <VisibilityOutlinedIcon fontSize="small"  style={{
    width: '20px',
    height: '20px',
    fontSize: '20px',
  }}  />
                  <Typography variant="caption">200</Typography>
                </Stack>
              </Stack>
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  
</CardContent></Card>
    </div>
    </>
  );
};

export default BlogListPage;
