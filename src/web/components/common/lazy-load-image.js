import Image from 'next/image';
// import { useRef, useState } from 'react';

const myLoader = ({ src, width, quality }) => {
  if (width === 800) {
    return src.replace('thumb-glist', 'thumb-xs');
  }
  return src + `#w=${width}`;
};
export const LazyLoadImage = ({ src, title, lazyCss, lazy, preload }) => {
  if (lazy) {
    lazyCss = 'lazyload' + (lazyCss ? ' ' + lazyCss : '');
    return (
      <img
        // src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
        data-src={src}
        alt={title}
        className={lazyCss}
      />
    );
  }

  return (
    <Image
      loader={myLoader}
      src={src}
      alt={title}
      priority={preload}
      fill="true"
      layout="fill"
      className={lazyCss}
    />
  );
};
