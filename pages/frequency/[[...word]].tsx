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
import { TextField, InputAdornment, IconButton, Dialog, styled, DialogTitle } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Layout from '../component/layout';
import { useRouter } from 'next/router';
import Button from '@mui/material/Button';
import dynamic from 'next/dynamic';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import SeoHead from '../component/SeoHead';
import Navbar from '../component/Navbar';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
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
  selectType:string;
}

interface Records {
  id: number;
  word: string;
  frequency: number;
  coca: number;
}
interface HeadCell {
  disablePadding: boolean;
  id: keyof Records;
  label: string;
  numeric: boolean;
}
const headCells: readonly HeadCell[] = [
 
  {
    id: 'id',
    numeric: true,
    disablePadding: true,
    label: '电影词频排序',
  },
   {
    id: 'word',
    numeric: false,
    disablePadding: false,
    label: '单词',
  },
  {
    id: 'frequency',
    numeric: true,
    disablePadding: false,
    label: '电影词频',
  },
  {
    id: 'coca',
    numeric: true,
    disablePadding: false,
    label: 'COCA排名',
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
          <TableCell
            key="exampple"
            className="!text-[rgb(255,255,255)]"
          >
              查看例句
          </TableCell>

      </TableRow>

    </TableHead>
  );
}

export const getServerSideProps = (async (context) => {
    // Fetch data from external API
    let current = '';
    let labelPosition = '';
    
    const { params, query, req } = context;
    if(params === undefined || params.word === undefined){
    }else{
      current = params.word[1];
      labelPosition = params.word[0];
    }
    
    const searchQuery = query.search ? (query.search as string) : "";


    const forwarded = req.headers['x-forwarded-for'];
    const realIP = typeof forwarded === 'string' ? forwarded.split(/, /)[0] : '0.0.0.0';

 

  
    const response = await fetch(`${process.env.HOST}/frequency/list`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Forwarded-For": realIP || "", // 👈 把真实 IP 放进请求头
          "X-Real-IP": realIP || ""
        },
        body: JSON.stringify({ size: 25, current: Number(current)==0?0:Number(current)-1, key: searchQuery,labelPosition:labelPosition}),
      });
      debugger
      const responseJson  = await response.json();
      const responseData: Data  = responseJson.data;
      const searchQueryData:SearchQueryData =  {
        data: responseData,
        searchQuery: searchQuery,
        selectType:labelPosition==''?'all':labelPosition
      };
    // Pass data to the page via props
    return { props: { searchQueryData } }
  }) satisfies GetServerSideProps<{ searchQueryData: SearchQueryData }>

  const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
      padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
      padding: theme.spacing(1),
    },
    
  }));

export default function EnhancedTable(
    {
      searchQueryData,
      }: InferGetServerSidePropsType<typeof getServerSideProps>

) {

  const dialogues = searchQueryData.data.records;
  const router = useRouter();


  const [searchQuery, setSearchQuery] = React.useState(searchQueryData.searchQuery);

  const handleSearch = (event: { preventDefault: () => void; }) => {
    setPage(0);
    router.push(`/frequency/${selectType}/1/?search=${searchQuery}`);
  };

  const [page, setPage] = React.useState(searchQueryData.data.current);
  const [rowsPerPage, setRowsPerPage] = React.useState(25);
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
    router.push(`/frequency/${selectType}/${newPage+1}/?search=${searchQuery}`);
  };
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  // Avoid a layout jump when reaching the last page with empty rows.


  const [open, setOpen] = React.useState(false);
    
      const handleClickOpen = (word:string) => {
        let newStr = word.replace(/<span style="color:#d93025;">|<\/span>/g, '');
        window.open(`/search/1/?search=${newStr}`, '_blank');
      };


      const handleClose = () => {
        setOpen(false);
      };

      const [selectType, setSelectType] = React.useState(searchQueryData.selectType);

      const handleChange = (event: SelectChangeEvent) => {
        setSelectType(event.target.value as string);
      };


      const [title, setTitle] = React.useState("单词词频查询");
      const [description, setDescription] = React.useState("除了提供单词词频查询以方便用户更高效的背单词；同时还提供了前后缀查词，中间查词，相似单词查询，方便用户寻找词根词缀和发音规律");
      const [keywords, setKeywords] = React.useState("单词词频查询");
      const [url, setUrl] = React.useState("https://coca-word.online/frequency");

  return (
    <>

     <SeoHead title={title}
              description={description}
              keywords={keywords}
              url={url}
              canonicalUrl={'frequency/'}
              />

    <div className="w-full bg-[rgb(254,254,254)] mb-[14px]">
    
        <div className="max-w-[1000px]  mx-auto">

          <Layout activeNum={2}></Layout>
        </div>
    
      </div>


    <div className="max-w-[1000px]  mx-auto">

       <Card>
       <CardContent>


        <Stack spacing={2}> 
        <Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "flex-start",
    alignItems: "flex-start",
  }}
>


        <Box sx={{ minWidth: 180 }}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">查询方式</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={selectType}
              label="查询方式"
              size='small'
              onChange={handleChange}

          IconComponent={(props) => (
    <ArrowDropDownIcon {...props} style={{
    width: '20px',
    height: '20px',
    fontSize: '20px',
  }}  />
  )}
            >
              <MenuItem selected={true} value={"all"}>普通相同</MenuItem>
              <MenuItem value={"before"}>前缀</MenuItem>
              <MenuItem value={"after"}>后缀</MenuItem>
              <MenuItem value={"central"}>中间相同</MenuItem>
              <MenuItem value={"similar"}>相似</MenuItem>
            </Select>
          </FormControl>
    </Box>
 


      <TextField
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="输入单词或单词一部分进行查询"
        variant="outlined"
        size="small"

         onKeyDown={(e) => {
          if (e.key === 'Enter') {
            handleSearch(e);
          }
        }}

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

     </Stack>
 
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
                      className='w-[140px]'
                    >
                      {row.id}
                    </TableCell>
                    <TableCell  dangerouslySetInnerHTML={{ __html: row.word }}></TableCell>
                    <TableCell>{row.frequency}</TableCell>
                    <TableCell>{row.coca}</TableCell>
                    <TableCell>
                      {/* 
                    <Button 
                    sx={{ padding: "0px 0px",lineHeight: 1.46,textAlign:'left'}}
     
                    onClick={() => handleClickOpen(row.word)}
                    
                    >查看例句</Button>
                    */}

                      <a href={`/search/1/?search=${row.word.replace(/<[^>]*>/g, '')}`} style={{ color: 'rgb(64, 158, 255)' }} target="_blank" rel="noopener noreferrer">
                         查看例句
                      </a>

                    </TableCell>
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

      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        className="!max-w-[1000px]  mx-auto"
        sx={{
            '& .MuiDialog-paper': {
              maxWidth: '800px', // 你想要的宽度
            },
          }}
        
        open={open}
      >
              <DialogTitle id="customized-dialog-title">
                例句
                </DialogTitle>
                <IconButton
                  aria-label="close"
                  onClick={handleClose}
                  sx={(theme) => ({
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    color: theme.palette.grey[500],
                  })}
                >
                  <CloseIcon />
                </IconButton>
        <iframe src="/searchByWord" width="1000px" height="1000px" style={{ border: 'none' }} />
      </BootstrapDialog>

    </div>
    </>
  );
}
