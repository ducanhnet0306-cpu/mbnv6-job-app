import { useEffect, useRef, useState } from 'react';
import { Button, ButtonVariant } from '../form';
import {
  BackDrop,
  ButtonClose,
  CopyAlertContent,
  ShareButtonWrapper,
  ShareMethodHeader,
  ShareMethodItem,
  ShareMethodList,
  ShareMethodWrapper
} from './style';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { bodyOverflow, isBrowser } from '@/utils/common';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import Script from 'next/script';

const ShareButton = ({ turnOffOverflowWhenClose }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const shareListRef = useRef(null);

  const [urlToShare, setUrlToShare] = useState('');

  const [showShareMethod, setShowShareMethod] = useState(false);
  const [showCopyAlert, setShowCopyAlert] = useState(false);
  const [reloadZaloSDK, setReloadZaloSDK] = useState(false);

  useOnClickOutside(shareListRef, () => {
    if (showShareMethod) {
      setShowShareMethod(false);
    }
  });

  useEffect(() => {
    if (isBrowser) {
      setUrlToShare(location.href);
    }

    const t = setTimeout(() => {
      setReloadZaloSDK(true);
    }, 1000);

    if (reloadZaloSDK) {
      ZaloSocialSDK?.reload();
    }

    return () => clearTimeout(t);
  }, [showShareMethod]);

  useEffect(() => {
    if (showShareMethod && isMobile && turnOffOverflowWhenClose) {
      bodyOverflow(true);
      return () => bodyOverflow(false);
    }
  }, [showShareMethod]);

  const onShareFacebook = () => {
    const url = `https://www.facebook.com/sharer.php?u=${urlToShare}`;
    if (isMobile) {
      window.open(url, '_blank');
    } else {
      window.open(url, '_blank', 'popup');
    }
    setShowShareMethod(false);
  };

  const onShareMessenger = () => {
    const url = `https://www.facebook.com/dialog/send?app_id=${Resources.config.FB_APP_ID}&link=${urlToShare}&redirect_uri=${urlToShare}`;
    if (isMobile) {
      window.open(url, '_blank');
    } else {
      window.open(url, '_blank', 'popup');
    }
    setShowShareMethod(false);
  };

  const onShareLink = () => {
    navigator.clipboard.writeText(urlToShare);
    setShowShareMethod(false);
    setShowCopyAlert(true);

    setTimeout(() => {
      setShowCopyAlert(false);
    }, 5000);
  };

  const getBackdropClass = () => (showShareMethod && isMobile ? 'open' : '');

  return (
    <>
      <Script id="zalo-jssdk" src="https://sp.zalo.me/plugins/sdk.js" />

      <ShareButtonWrapper>
        <BackDrop className={getBackdropClass()} />

        <Button
          variant={ButtonVariant.blueRounded}
          onClick={() => setShowShareMethod(true)}
        >
          <img alt="share" src="/icons/share-green.svg" />
        </Button>

        <ShareMethodWrapper ref={shareListRef} show={showShareMethod}>
          <ShareMethodHeader>
            <div />
            <h3>Chia sẻ</h3>
            <ButtonClose
              type="button"
              onClick={() => setShowShareMethod(false)}
            />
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

        <CopyAlertContent show={showCopyAlert}>
          Đã sao chép liên kết
        </CopyAlertContent>
      </ShareButtonWrapper>
    </>
  );
};

ShareButton.defaultProps = {
  turnOffOverflowWhenClose: true
};

export default ShareButton;
