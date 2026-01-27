import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Layout from "./component/layout";
import { Card, CardContent, Typography, Button, Box, Stack } from "@mui/material";
import router from 'next/router';
import Navbar from "./component/Navbar";
import SeoHead from "./component/SeoHead";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
         <SeoHead title={'高频单词网-高频电影单词|COCA单词|固定搭配查询神器'}
          description={'提供从150w句影视对话和文学作品中统计出高频单词进行查询和COCA单词查询,还可通过前缀，后缀，词根对单词进行查询；并同时提供通过固定搭配从150W句子中查询,助你Proficient in English'}
          keywords={'词根词缀词典,词根词缀,前缀查单词,后缀查单词,coca词频,高频词汇,高频电影单词,美剧高频词汇,coca词汇,美剧句子,固定搭配词典,固定搭配查询,相似单词查询'}
          url={'https://coca-word.online/'} canonicalUrl={''} />
      {/* Header Section */}
      <div className="w-full bg-[rgb(254,254,254)] mb-4 shadow-sm h-14">
        <div className="max-w-[1000px] mx-auto">
          <Layout activeNum={0} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1000px] mx-auto px-4">
        
        <Card elevation={3}>
          <CardContent>
            <Box mb={3}>
              <Typography variant="h1" fontSize="1.2rem" gutterBottom fontWeight="medium">
                高频单词网是一个提供 COCA 单词词频和电影单词词频查询的网站，同时还支持通过前缀查词，后缀查词，词根查词，相似单词查询；
                你还可以使用固定搭配或中文意思从百万美剧句子中查询句子
              </Typography>
              <Stack direction="row" spacing={2} className="mb-6 justify-center">
                <Button variant="contained" color="primary"  onClick={() => router.push(`search`)}>
                  尝试固定搭配或俚语
                </Button>
                <Button variant="outlined" color="secondary"  onClick={() => router.push(`frequency`)}>
                  查看 COCA 或电影单词词频
                </Button>
              </Stack>
            </Box>

            <Box mb={4}>
              <Typography variant="h2"  fontStyle="italic" fontSize="1.2rem" gutterBottom fontWeight="medium">
                1.输入固定搭配或俚语，从百万美剧中搜索真实对话句子
              </Typography>
              <Box borderRadius={2} overflow="hidden" boxShadow={1} mb={2}>
                <Image src="/search.png" alt="Search Example" width={1000} height={600} />
              </Box>
              <Box borderRadius={2} overflow="hidden" boxShadow={1}>
                <Image src="/searchCombine.png" alt="Search Combine Example" width={1000} height={600} />
              </Box>
            </Box>

            <Box mb={4}>
              <Typography  fontStyle="italic" variant="h2" fontSize="1.2rem" gutterBottom fontWeight="medium">
                2.查询单词在电影和 COCA 中的词频排名
              </Typography>
              <Box borderRadius={2} overflow="hidden" boxShadow={1}>
                <Image src="/frequency.png" alt="Word Frequency Example" width={1000} height={600} />
              </Box>
            </Box>

            <Box mb={4}>
              <Typography  fontStyle="italic" variant="h2" fontSize="1.2rem" gutterBottom fontWeight="medium">
                3.寻找有共同词根、词缀或前缀的单词，更好地进行归类学习和寻找发音特例
              </Typography>
              <Box borderRadius={2} overflow="hidden" boxShadow={1} mb={2}>
                <Image src="/suffix.png" alt="Search Example" width={1000} height={600} />
              </Box>
              <Box borderRadius={2} overflow="hidden" boxShadow={1}>
                <Image src="/prefix.png" alt="Search Combine Example" width={1000} height={600} />
              </Box>
            </Box>

            <Box mb={4}>
              <Typography  fontStyle="italic" variant="h2" fontSize="1.2rem" gutterBottom fontWeight="medium">
                4.寻找相似单词
              </Typography>
              <Box borderRadius={2} overflow="hidden" boxShadow={1} mb={2}>
                <Image src="/similarity.png" alt="Search Example" width={1000} height={600} />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
