'use client';
import { bodyOverflow } from '@/utils/common';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import {
  BackIcon,
  CloseIcon,
  ModalBackDrop,
  ModalBody,
  ModalContent,
  ModalDialog,
  ModalFooter,
  ModalHeader,
  ModalWrapper,
  TransparentIcon
} from './style';
import { useAppContext } from '@/context';

export const PopupType = {
  mobileFull: 'mobile_full',
  pinBottom: 'pin_bottom',
  center: 'center',
  subModal: 'sub_modal',
  pinBottom70Percent: 'pin_bottom_70_percent'
};

// Define constants
const DEFAULT_WIDTH = '522px';
const DEFAULT_TYPE = PopupType.mobileFull;
const noop = () => void 0;

const DEFAULT_SCROLL_CONFIG = Object.freeze({
  scrollable: false
});

/**
 * Popup thay thế cho Modal, các Modal sau này khuyến khích thay bằng Popup.
 */
const Popup = ({
  open = false,
  closeWhenClickOutside = true,
  scrollBody = true,
  onClose = noop,
  headerConfig = null,
  isSubModal = false,
  body = null,
  footer = null,
  footerStyle = null,
  type = DEFAULT_TYPE,
  width = DEFAULT_WIDTH,
  height = '',
  zIndex = null,
  onScrollBody = noop,
  scrollConfig = DEFAULT_SCROLL_CONFIG,
  pinMarginTop = null,
  hasAnimation = false,
  callbackRef = null,
  subBackdrop = false
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [opening, setOpening] = useState(false);
  const [closing, setClosing] = useState(false);

  const bodyRef = useRef();

  useEffect(() => {
    if (!isSubModal) {
      bodyOverflow(open);
      return () => bodyOverflow(false);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      // Luôn có animation cho open.
      setOpening(true);

      if (hasAnimation) {
        setClosing(false);
      }
    }
  }, [open, hasAnimation]);

  useEffect(() => {
    if (open && scrollBody && scrollConfig?.scrollable) {
      scrollIntoMiddle(scrollConfig.offset);
    }
  }, [scrollConfig, open]);

  const getBackdropClass = () => {
    const classNames = open ? ['open opening'] : [];

    if (opening) {
      classNames.push('opening');
    }

    if (closing) classNames.push('closing');

    if (subBackdrop) {
      classNames.push('sub-backdrop');
    }
    return classNames.join(' ');
  };

  const getDialogClass = () => {
    const classNames = [];
    if (scrollBody) classNames.push('dialog-scrollable');

    switch (type) {
      case PopupType.center:
        classNames.push('dialog-center');
        break;

      case PopupType.mobileFull:
        classNames.push('dialog-full-screen');
        break;

      case PopupType.subModal:
        classNames.push('dialog-sub-modal');
        break;

      case PopupType.pinBottom:
        classNames.push('dialog-pin-bottom');
        break;

      case PopupType.pinBottom70Percent:
        classNames.push('dialog-pin-bottom-70-percent');
        break;
    }

    return classNames.join(' ');
  };

  const getModalContentClass = () => {
    const classNames = ['modal-content'];

    if (opening) classNames.push('opening');

    if (closing) classNames.push('closing');

    return classNames.join(' ');
  };

  const getBodyClass = () => {
    const classNames = ['modal-body'];
    if (scrollBody || isMobile) {
      classNames.push('mb-scroll-y');
    }
    return classNames.join(' ');
  };

  const onBack = e => {
    if (headerConfig.onBack) {
      headerConfig.onBack(e);
    }
  };

  const scrollIntoMiddle = (offset = 0) => {
    if (bodyRef.current) {
      const height = bodyRef.current.firstChild.clientHeight;
      bodyRef.current.scroll(0, height / 2 - offset);
    }
  };

  const onCloseWithAnimation = () => {
    if (hasAnimation) {
      setClosing(true);

      setTimeout(() => {
        setClosing(false);
        setOpening(false);
        onClose();
      }, 450);
    } else {
      setOpening(false);
      onClose();
    }
  };

  useImperativeHandle(callbackRef, () => ({ onCloseWithAnimation }));

  if (!open) return null;

  return (
    <ModalWrapper zIndex={zIndex} isSubModal={isSubModal} open={open}>
      <ModalBackDrop
        className={getBackdropClass()}
        onClick={() => {
          if (closeWhenClickOutside) {
            onCloseWithAnimation();
          }
        }}
      />

      <ModalDialog
        className={getDialogClass()}
        height={height}
        width={width}
        marginTop={type === PopupType.pinBottom ? pinMarginTop : null}
      >
        <ModalContent
          className={getModalContentClass()}
          height={height}
          hasAnimation={hasAnimation}
        >
          {headerConfig && (
            <ModalHeader>
              {headerConfig.hasBack ? (
                <BackIcon onClick={onBack} />
              ) : (
                <TransparentIcon />
              )}
              <h2 className="modal-title">{headerConfig.title}</h2>
              {headerConfig.hasClose === false ? (
                <TransparentIcon />
              ) : (
                <CloseIcon onClick={onCloseWithAnimation} />
              )}
            </ModalHeader>
          )}
          <ModalBody
            ref={bodyRef}
            className={getBodyClass()}
            onScroll={onScrollBody}
          >
            {body}
          </ModalBody>
          {footer && (
            <ModalFooter style={footerStyle} className="modal-footer">
              {footer}
            </ModalFooter>
          )}
        </ModalContent>
      </ModalDialog>
    </ModalWrapper>
  );
};

Popup.propTypes = {
  open: PropTypes.bool,
  closeWhenClickOutside: PropTypes.bool,
  scrollBody: PropTypes.bool,
  onClose: PropTypes.func,
  /** Header config. */
  headerConfig: PropTypes.shape({
    hasBack: PropTypes.bool,
    hasClose: PropTypes.bool,
    onBack: PropTypes.func,
    title: PropTypes.string
  }),
  /** Cờ xác định là submodal, hiển thị đè lên modal khác
   * (Chỉ dùng set `zindex` và `overflow`). */
  isSubModal: PropTypes.bool,
  body: PropTypes.any,
  footer: PropTypes.any,
  /** Modal type. */
  type: PropTypes.string,
  /** Width modal content. Eg `120px`.
   * @default '522px'
   */
  width: PropTypes.string,
  /** Height modal content. Eg `100%`.
   * @default ''
   */
  height: PropTypes.string,
  /** Callback scroll body popup. */
  onScrollBody: PropTypes.func,
  /** Scroll body to middle config. */
  scrollConfig: PropTypes.shape({
    scrollable: PropTypes.bool,
    offset: PropTypes.number
  }),
  /** Giá trị margin-top của popup content khi popup là `pin_bottom`.
   * Chỉ hoạt động khi `type === pin_bottom`. Ví dụ: `100px` */
  pinMarginTop: PropTypes.string,
  /** footerStyle. */
  footerStyle: PropTypes.object,
  subBackdrop: PropTypes.bool
};

export default Popup;
