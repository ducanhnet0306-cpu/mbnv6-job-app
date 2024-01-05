import { useEffect, useRef, useState } from 'react';
import {
  BackDrop,
  ButtonClose,
  ShareMethodHeader,
  ShareMethodItem,
  ShareMethodList,
  ShareMethodWrapper
} from './style';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { isBrowser } from '@/utils/common';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import Script from 'next/script';

export const ContentPopup = ({ show, setActive, setShowCopyAlert }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [urlToShare, setUrlToShare] = useState('');

  const shareListRef = useRef(null);

  useOnClickOutside(shareListRef, () => {
    if (show) {
      setActive(false);
    }
  });

  useEffect(() => {
    if (isBrowser) {
      setUrlToShare(location.href);
    }
  }, [show]);

  const onShareFacebook = () => {
    const url = `https://www.facebook.com/sharer.php?u=${urlToShare}`;
    if (isMobile) {
      window.open(url, '_blank');
    } else {
      window.open(url, '_blank', 'popup');
    }
    setActive(false);
  };

  const onShareMessenger = () => {
    const url = `https://www.facebook.com/dialog/send?app_id=${Resources.config.FB_APP_ID}&link=${urlToShare}&redirect_uri=${urlToShare}`;
    if (isMobile) {
      window.open(url, '_blank');
    } else {
      window.open(url, '_blank', 'popup');
    }
    setActive(false);
  };

  const onShareLink = () => {
    navigator.clipboard.writeText(urlToShare);
    setShowCopyAlert(true);
    setActive(false);

    setTimeout(() => {
      setShowCopyAlert(false);
    }, 5000);
  };
  const getBackdropClass = () => (show && isMobile ? 'open' : '');

  return (
    <>
      <Script
        id="zalo-jssdk"
        src="https://sp.zalo.me/plugins/sdk.js"
        onReady={() => ZaloSocialSDK.reload()}
      />

      <BackDrop className={getBackdropClass()} />

      <ShareMethodWrapper ref={shareListRef} show={show}>
        <ShareMethodHeader>
          <div />
          <h3>Chia sẻ</h3>
          <ButtonClose type="button" onClick={() => setActive(false)} />
        </ShareMethodHeader>

        <ShareMethodList>
          <ShareMethodItem onClick={onShareLink}>
            <img alt="Link" src="/images/link.png" />
            <span>Sao chép liên kết</span>
          </ShareMethodItem>

          <ShareMethodItem onClick={onShareFacebook}>
            <img alt="Facebook" src="/images/facebook-square.png" />
            <span>Facebook</span>
          </ShareMethodItem>

          <ShareMethodItem onClick={onShareMessenger}>
            <img alt="Messenger" src="/images/messenger-square.png" />
            <span>Messenger</span>
          </ShareMethodItem>

          <div
            className="zalo-share-button"
            data-href={urlToShare}
            data-oaid={Resources.config.ZALO_OAID}
            data-customize="true"
          >
            <ShareMethodItem>
              <img alt="Zalo" src="/images/zalo-square.png" />
              <span>Zalo</span>
            </ShareMethodItem>
          </div>
        </ShareMethodList>
      </ShareMethodWrapper>
    </>
  );
};

export default ContentPopup;
