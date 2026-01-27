import Head from 'next/head';

interface SeoHeadProps {
  title: string;
  description?: string;
  keywords?: string;
  url?: string;
  canonicalUrl?:string;
  
}

export default function SeoHead({ title, description, keywords, url,canonicalUrl }: SeoHeadProps) {
  const canonicalUrlResult = "https://coca-word.online/"+canonicalUrl;
  return (
    <Head>

      <title>{title}</title>
      <meta property="og:type" content="website" />

      <link rel="canonical" href={canonicalUrlResult} />

      {description && (
        <meta name="description" content={description} />
      )}

      {keywords && (
        <meta name="keywords" content={keywords} />
      )}

      {url && <meta property="og:url" content={url} />}

      <meta property="og:title" content={title} />
      
      {description && (
        <meta property="og:description" content={description} />
      )}
    </Head>
  );
}
