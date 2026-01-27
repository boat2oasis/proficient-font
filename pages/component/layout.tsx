

import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import router from 'next/router';
import { Typography } from "@mui/material";
import  styles from  '../style/layout.module.css';


import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';


import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';

const pages = ['Products', 'Pricing', 'Blog'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];


export default function Layout(props: { activeNum: number }) {
  const [value, setValue] = React.useState(props.activeNum);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    if(newValue == 0){
      router.push(`/`);
    }
    if(newValue == 1){
      router.push(`/search`);
    }
    
    if(newValue == 2){
      router.push(`/frequency`);
    }
    
    if(newValue == 3){
      router.push(`/blog`);
    }
  };



  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <>
   <Box sx={{ width: 400,height:56,fontSize:16 }} className='text-left flex justify-start'>
      <BottomNavigation
        showLabels
        value={value}
        onChange={handleChange}
      >
        <BottomNavigationAction   sx={{
        '& .MuiBottomNavigationAction-label': {
          fontSize: '1rem', // Override here
        },

      '& .MuiBottomNavigationAction-label.Mui-selected': {
        fontSize: '1rem'
  }}} label="使用教程" />
        <BottomNavigationAction 
        sx={{
        '& .MuiBottomNavigationAction-label': {
          fontSize: '1rem', // Override here
        },

      '& .MuiBottomNavigationAction-label.Mui-selected': {
        fontSize: '1rem'
  }}} 
  label="固定搭配" />
        <BottomNavigationAction   sx={{
        '& .MuiBottomNavigationAction-label': {
          fontSize: '1rem', // Override here
        },

      '& .MuiBottomNavigationAction-label.Mui-selected': {
        fontSize: '1rem'
  }}}  label="高频单词" />


      </BottomNavigation>
    </Box>
{/*
    <header className={`${styles.module} ${styles.navbar_resource}`}>
      <div className={`${styles.navbar_above}`}>
          <div className={`${styles.container}`}>
              <nav className={`${styles.navbar_menu}`}><a className={`${styles.nav_item}`}  href="/" target="_self"><i className="ri-home-4-line"></i>首页
                  </a><a className={`${styles.nav_item} ${styles.active}`}  href="/category/24/post.html" target="_self"><i className="ri-box-3-line"></i>产品
                  </a><a className={`${styles.nav_item}`} href="/category/25/post.html" target="_self"><i className="ri-apps-line"></i>项目
                  </a><a className={`${styles.nav_item}`} href="/links.html" target="_self"><i className="ri-links-line"></i>友链</a>
              </nav>
          </div>
      </div>
  </header>
  */}
    </>
  );
}
