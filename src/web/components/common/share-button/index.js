import { useEffect, useState } from 'react';
import { Button, ButtonVariant } from '../form';
import { CopyAlertContent, ShareButtonWrapper } from './style';
import { bodyOverflow } from '@/utils/common';
import { useAppContext } from '@/context';
import dynamic from 'next/dynamic';

const ContentPopup = dynamic(() =>
  import('components/common/share-button/content-popup')
);

const ShareButton = ({ turnOffOverflowWhenClose, detail }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [showShareMethod, setShowShareMethod] = useState(false);
  const [showCopyAlert, setShowCopyAlert] = useState(false);

  useEffect(() => {
    if (showShareMethod && isMobile && turnOffOverflowWhenClose) {
      bodyOverflow(true);
      return () => bodyOverflow(false);
    }
  }, [showShareMethod]);

  return (
    <>
      <ShareButtonWrapper>
        <Button
          variant={ButtonVariant.blueRounded}
          onClick={() => setShowShareMethod(true)}
        >
          <img alt="share" src="/icons/share-green.svg" />
        </Button>

        {showShareMethod && (
          <ContentPopup
            show={showShareMethod}
            setActive={setShowShareMethod}
            setShowCopyAlert={setShowCopyAlert}
            detail={detail}
          />
        )}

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
