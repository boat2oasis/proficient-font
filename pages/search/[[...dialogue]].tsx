import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import type { InferGetServerSidePropsType, GetServerSideProps } from 'next'
import * as React from 'react';
import Stack from '@mui/material/Stack';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Layout from '../component/layout';
import router from 'next/router';
import SeoHead from '../component/SeoHead';
import Navbar from '../component/Navbar';


interface Data {
  records: Records[];
  total: number;
  size: number;
  current: number;
  pages: number;
}

interface SearchQueryData{
  data:Data;
  searchQuery:string;
  requestUrl:string;
}

interface Records {
  id: number;
  series: number;
  sentence: number;
  chinese: number;
}
interface HeadCell {
  disablePadding: boolean;
  id: keyof Records;
  label: string;
  numeric: boolean;
}

const headCells: readonly HeadCell[] = [
  {
    id: 'series',
    numeric: false,
    disablePadding: true,
    label: '剧集',
  },
  {
    id: 'sentence',
    numeric: true,
    disablePadding: false,
    label: '英文',
  },
  {
    id: 'chinese',
    numeric: true,
    disablePadding: false,
    label: '中文',
  }
];
 function  EnhancedTableHead() {
  return (
    <TableHead className="bg-[rgb(64,158,255)]">
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            className="!text-[rgb(255,255,255)]"
          >
             {headCell.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}
export const getServerSideProps = (async (context) => {
    //Fetch data from external API
    let current = '';
    const { params, query,req } = context;
    if(params === undefined || params.dialogue === undefined){
    }else{
      current = params.dialogue[0];
    }
    const searchQuery = query.search ? (query.search as string) : "";

    var requestUrl = process.env.HOST+"/dialogue/search";

    var requestTrueUrl = process.env.HOST+context.resolvedUrl;


    const forwarded = req.headers['x-forwarded-for'];
    const realIP = typeof forwarded === 'string' ? forwarded.split(/, /)[0] : '0.0.0.0';


    const response = await fetch(requestUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Forwarded-For": realIP || "", // 👈 把真实 IP 放进请求头
          "X-Real-IP": realIP || ""
        },
        body: JSON.stringify({size: 25, current: Number(current)==0?0:Number(current)-1, key: searchQuery,labelPosition:'all'}),
      });

      const responseJson  = await response.json();
      const responseData: Data  = responseJson.data;
      const searchQueryData:SearchQueryData =  {
        data: responseData,
        searchQuery: searchQuery,
        requestUrl:requestTrueUrl
      };
    return { props: { searchQueryData } }
  }) satisfies GetServerSideProps<{ searchQueryData: SearchQueryData }>
  
export default function EnhancedTable(
    {
      searchQueryData,
    }: InferGetServerSidePropsType<typeof getServerSideProps>
) {
  const dialogues = searchQueryData.data.records;
  const [searchQuery, setSearchQuery] = React.useState(searchQueryData.searchQuery);
  const handleSearch = (event: { preventDefault: () => void; }) => {

    setPage(0);
    router.push(`/search/1/?search=${searchQuery.replace(/\s+/g,'-')}`);
  };
  const [page, setPage] = React.useState(searchQueryData.data.current);
  
  const [rowsPerPage, setRowsPerPage] = React.useState(25);
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
    router.push(`/search/${newPage+1}/?search=${searchQuery.replace(/\s+/g,' ')}`);
  };


 
  
  const hasQuery = searchQueryData?.searchQuery?.trim();
  const title = hasQuery ? `单词${searchQueryData.searchQuery}的电影例句` : '通过输入固定搭配查询例句';
  const description = hasQuery
    ? `百万电影台词中包含${searchQueryData.searchQuery}的电影例句`
    : '通过多个英文单词或中文查询百万例句,完美解决某某某怎么说的问题';
  const url = hasQuery? `${searchQueryData.requestUrl}`:'https://coca-word.online/search';
  const keywords = "固定搭配和单词查询例句"
  const canonicalUrl = "search/";
  return (
    <>
     <SeoHead title={title}
      description={description}
      keywords={keywords}
      url={url} canonicalUrl={canonicalUrl} />

    <div className="w-full bg-[rgb(254,254,254)] mb-[14px] h-14">

    <div className="max-w-[1000px]  mx-auto">
      <Layout activeNum={1}></Layout>
    </div>

    </div>

    <div className="max-w-[1000px]  mx-auto">
       <Card>
       <CardContent>
        <Stack spacing={2}> 
      <TextField
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            handleSearch(e);
          }
        }}

        placeholder="输入多个或一个英文、中文查询"
        variant="outlined"
        size="small"
        sx={{ width: '100%' }} // 设置宽度
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton type="submit" aria-label="search" onClick={handleSearch}>
                <SearchIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
        <TableContainer>
          <Table
            sx={{ minWidth: 750 }}
            size="small"
            aria-labelledby="tableTitle"
          >
            <EnhancedTableHead/>
            <TableBody>
              {dialogues.map((row, index) => {
                const labelId = `enhanced-table-checkbox-${index}`;
                return (
                  <TableRow
                    hover
                    key={row.id}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell
                      component="th"
                      id={labelId}
                      scope="row"
                      className='w-[104px]'
                    >
                      {row.series}
                    </TableCell>
                     
                    <TableCell dangerouslySetInnerHTML={{ __html: row.sentence }}></TableCell>
                    <TableCell dangerouslySetInnerHTML={{ __html: row.chinese }}></TableCell>
                    
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[]}
          component="div"
          count={searchQueryData.data.total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          //onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Stack>
      </CardContent>
      </Card>
    </div>
    </>
  );
}
function useEffect(arg0: () => void, arg1: string[]) {
  throw new Error('Function not implemented.');
}

