import { useEffect, useRef, useState } from 'react';
import { CopyAlertContent, ShareButtonWrapper } from './style';
import { bodyOverflow } from '@/utils/common';
import { useAppContext } from '@/context';
import dynamic from 'next/dynamic';
import { useOnClickOutside } from '@/hooks/use-click-outside';

const ContentPopup = dynamic(() =>
  import('@/components/common/share-button/content-popup')
);

const ShareButton = ({
  turnOffOverflowWhenClose,
  detail,
  showShareMethod,
  setShowShareMethod,
  scrollOver
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [showCopyAlert, setShowCopyAlert] = useState(false);

  const shareRef = useRef(null);

  useOnClickOutside(shareRef, () => {
    if (showShareMethod) {
      setShowShareMethod(false);
    }
  });

  useEffect(() => {
    if (showShareMethod && isMobile && turnOffOverflowWhenClose) {
      bodyOverflow(true);
      return () => bodyOverflow(false);
    }
  }, [showShareMethod]);

  return (
    <ShareButtonWrapper ref={shareRef}>
      {showShareMethod && (
        <ContentPopup
          show={showShareMethod}
          setActive={setShowShareMethod}
          setShowCopyAlert={setShowCopyAlert}
          detail={detail}
        />
      )}

      <CopyAlertContent show={showCopyAlert} scrollOver={scrollOver}>
        Đã sao chép liên kết
      </CopyAlertContent>
    </ShareButtonWrapper>
  );
};

ShareButton.defaultProps = {
  turnOffOverflowWhenClose: true
};

export default ShareButton;
