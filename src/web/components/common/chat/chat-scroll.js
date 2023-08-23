import { useEffect } from 'react';

const ChatWidgetScroll = () => {
  let lastScrollTop;
  const getYOffset = () =>
    window.pageYOffset || document.documentElement.scrollTop;
  const handleScroll = () => {
    try {
      if (Tawk_API) {
        let scrollTop = getYOffset();
        if (window.location.href.indexOf('manage-listing') > -1) {
          if (lastScrollTop > scrollTop || scrollTop <= 100) {
            Tawk_API.showWidget();
          } else {
            Tawk_API.hideWidget();
          }
        } else {
          Tawk_API.hideWidget();
        }
        lastScrollTop = scrollTop;
      }
    } catch {}
  };

  useEffect(() => {
    lastScrollTop = getYOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () =>
      window.removeEventListener('scroll', handleScroll, { passive: true });
  });

  return <></>;
};
export default ChatWidgetScroll;
