// components/Navbar.tsx
'use client';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          我的导航
        </Typography>
        <Button color="inherit" component={Link} href="/">首页</Button>
        <Button color="inherit" component={Link} href="/search">关于我们</Button>
        <Button color="inherit" component={Link} href="/frequency">联系</Button>
        <Button color="inherit" component={Link} href="/frequency">blog</Button>
      </Toolbar>
    </AppBar>
  );
}
