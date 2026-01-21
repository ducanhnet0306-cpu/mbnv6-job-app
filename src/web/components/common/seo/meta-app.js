import { Resources } from '@/resources';

export function getMetadataSeo(props = {}) {
  const { description, keyword, onlyTitle = false } = props;

  const title = props.title || 'Vieclam.net';
  const robots = props.robots || 'index,follow';
  const og_image = props.og_image || Resources.images.og_image;

  let canonical = props.canonical || '';
  canonical =
    (canonical.startsWith('http') ? '' : Resources.url.rootUrl) + canonical;

  const finalTitle = onlyTitle ? title : `${title} - Vieclam.net`;
  const ogTitle = onlyTitle ? title : `${title} - Vieclam.net`;

  return {
    title: finalTitle,
    ...(description && { description }),
    ...(keyword && { keywords: keyword }),
    robots: {
      index: robots.includes('index'),
      follow: robots.includes('follow'),
      googleBot: {
        index: robots.includes('index'),
        follow: robots.includes('follow'),
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },

    authors: [{ name: 'Công ty Cổ phần Định Anh' }],
    creator: 'Công ty Cổ phần Định Anh',
    publisher: 'Công ty Cổ phần Định Anh',
    applicationName: 'Vieclam.net',

    openGraph: {
      siteName: 'Vieclam.net',
      locale: 'vi_VN',
      type: 'website',
      url: canonical,
      images: [
        {
          url: og_image,
          width: 1200,
          height: 630,
          alt: title
        }
      ],
      title: ogTitle,
      description: description || ''
    },

    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: description || '',
      images: [og_image]
    },

    alternates: {
      canonical
    },

    other: {
      msnbot: robots,
      copyright: 'Công ty Cổ phần Định Anh',
      author: 'Công ty Cổ phần Định Anh',
      generator: 'Công ty Cổ phần Định Anh',
      'resource-type': 'Document',
      distribution: 'Global',
      'revisit-after': '1 days',
      'dcterms.rightsHolder': 'Vieclam.net',
      'dcterms.dateCopyrighted': '2009',
      'fb:app_id': Resources.config.FB_APP_ID
    }
  };
}
