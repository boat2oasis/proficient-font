import { Html, Head, Main, NextScript } from "next/document";
import {
    DocumentHeadTags,
    documentGetInitialProps,
  } from '@mui/material-nextjs/v15-pagesRouter';
   // or `v1X-pagesRouter` if you are using Next.js v1X
   import * as React from 'react';
import createCache from "@emotion/cache";
import createEmotionServer from "@emotion/server/create-instance";
   export default function Document(props:any) {
     return (
       <Html lang="en">
         <Head>
         
          
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4078726271572655"
            crossOrigin="anonymous"
          />
          <meta name="google-adsense-account" content="ca-pub-4078726271572655"></meta>
          <meta name="viewport" content="width=device-width, initial-scale=1"/>
          <meta name="robots" content="index, follow, max-image-preview:large"/>
          <DocumentHeadTags {...props} />
          
         </Head>
         <body className="!bg-[rgb(235,235,235)]">
           <Main />
           <NextScript />
         </body>
       </Html>
     );
   }
  /*
   Document.getInitialProps = async (ctx:any) => {
    const finalProps = await documentGetInitialProps(ctx);
    
    return finalProps;
  };*/
// 为 MUI 创建 emotion cache
function createEmotionCache() {
  return createCache({ key: 'css', prepend: true });
}



// `getInitialProps` 用于服务器端提取 CSS
Document.getInitialProps = async (ctx:any) => {
  const originalRenderPage = ctx.renderPage;

  const cache = createEmotionCache();

  const { extractCriticalToChunks } = createEmotionServer(cache);

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App: any) =>
        function EnhanceApp(props:any) {
          return <App emotionCache={cache} {...props} />;
        },
    });

  const initialProps = await documentGetInitialProps(ctx);
  const emotionStyles = extractCriticalToChunks(initialProps.html);
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(' ')}`}
      key={style.key}
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ));

  return {
    ...initialProps,
    emotionStyleTags,
  };
};

  


