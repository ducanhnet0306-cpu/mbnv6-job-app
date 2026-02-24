import Head from 'next/head';
import { Resources } from '@/resources';

const renderPreloads = items => {
  return items.map((item, index) => {
    const v = `${item.mobile} 800w, ${item.desktop} 1024w`;
    return (
      <link
        key={index}
        rel="preload"
        as="image"
        imagesrcset={v}
        imagesizes="100vw"
      ></link>
    );
  });
};
const Meta = props => {
  const { description, keyword, preloads, fontCss, onlyTitle } = props;
  const title = props.title || 'Vieclam.net';
  const robots = props.robots || 'index,follow';
  const og_image = props.og_image || Resources.images.og_image;
  let canonical = props.canonical || '';
  canonical =
    (canonical.startsWith('http') ? '' : Resources.url.rootUrl) + canonical;
  return (
    <Head>
      {onlyTitle && <title>{title}</title>}
      {!onlyTitle && <title>{`${title} - Vieclam.net`}</title>}
      {description && <meta name="description" content={description} />}
      {keyword && <meta name="keywords" content={keyword} />}
      <meta name="robots" content={robots} />
      <meta name="msnbot" content={robots} />
      <meta name="copyright" content="Công ty Cổ phần Định Anh" />
      <meta name="author" content="Công ty Cổ phần Định Anh" />
      <meta name="generator" content="Công ty Cổ phần Định Anh" />
      <meta name="resource-type" content="Document" />
      <meta name="distribution" content="Global" />
      <meta name="revisit-after" content="1 days" />
      <meta name="google-adsense-account" content="ca-pub-3000426983537206" />
      {/* <meta httpEquiv="audience" content="General" /> */}
      <meta name="dcterms.rightsHolder" content="Vieclam.net" />
      <meta name="dcterms.dateCopyrighted" content="2009" />
      <meta property="og:site_name" content="Vieclam.net" />
      <meta property="og:locale" content="vi_VN" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={og_image} />
      <meta
        property="og:title"
        content={onlyTitle ? `${title}` : `${title} - Vieclam.net`}
      />
      <meta property="og:description" content={description} />
      <meta property="fb:app_id" content={Resources.config.FB_APP_ID} />
      <link rel="canonical" href={canonical} />
      {renderPreloads(preloads || [])}
      {/* {fontCss && <link href="/css/font-icons.css" rel="stylesheet" />} */}
    </Head>
  );
};

export default Meta;
