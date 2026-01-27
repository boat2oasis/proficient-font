import "@/styles/globals.css";
import type { AppProps } from "next/app";
import {  CssBaseline, ThemeProvider } from "@mui/material";
import { CacheProvider } from '@emotion/react';
import createCache, { EmotionCache } from '@emotion/cache';

const emotionCache = createCache({
  key: 'css',
  prepend: true, // 将样式插入到 <head> 最前面，防止样式被覆盖
});

const clientSideEmotionCache = createEmotionCache();

interface MyAppProps extends AppProps {
  emotionCache?: EmotionCache;
}

export default function App(props: any) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </CacheProvider>
  );
}

import { Roboto } from 'next/font/google';
import { red } from '@mui/material/colors';
import ReactDOM from "react-dom";
import { Main } from "next/document";



// 为 MUI 创建 emotion cache
function createEmotionCache() {
  return createCache({ key: 'css', prepend: true });
}



import { createTheme } from '@mui/material/styles';

// 你可以自定义主题
const theme = createTheme({
  palette: {
    primary: { main: '#556cd6' },
    secondary: { main: '#19857b' },
  },
});



export const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

