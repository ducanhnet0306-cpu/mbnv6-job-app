'use client';
import { bodyOverflow } from '@/utils/common';
import {
  CSSProperties,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react';
import { useAppContext } from '@/context';
import { IconButton } from '../button/icon';

export const PopupType = {
  mobileFull: 'mobile_full',
  pinBottom: 'pin_bottom',
  center: 'center',
  subModal: 'sub_modal',
  pinBottom70Percent: 'pin_bottom_70_percent'
} as const;

type PopupTypeValue = (typeof PopupType)[keyof typeof PopupType];

const DEFAULT_WIDTH = '522px';
const DEFAULT_TYPE: PopupTypeValue = PopupType.mobileFull;
const noop = () => void 0;

const DEFAULT_SCROLL_CONFIG = Object.freeze({
  scrollable: false,
  offset: 0
});

interface HeaderConfig {
  title: string;
  hasBack?: boolean;
  hasClose?: boolean;
  onBack?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
}

interface PropsPopup {
  open?: boolean;
  closeWhenClickOutside?: boolean;
  scrollBody?: boolean;
  onClose?: () => void;
  headerConfig?: HeaderConfig | null;
  isSubModal?: boolean;
  body?: React.ReactNode;
  footer?: React.ReactNode;
  footerStyle?: React.CSSProperties;
  type?: PopupTypeValue;
  width?: string;
  height?: string;
  zIndex?: number;
  onScrollBody?: (e: React.UIEvent<HTMLDivElement>) => void;
  scrollConfig?: typeof DEFAULT_SCROLL_CONFIG;
  pinMarginTop?: string;
  hasAnimation?: boolean;
  callbackRef?: React.Ref<{ onCloseWithAnimation: () => void }> | null;
  subBackdrop?: boolean;
}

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
  footerStyle = undefined,
  type = DEFAULT_TYPE,
  width = DEFAULT_WIDTH,
  height = '',
  zIndex = undefined,
  onScrollBody = noop,
  scrollConfig = DEFAULT_SCROLL_CONFIG,
  pinMarginTop = undefined,
  hasAnimation = false,
  callbackRef = null,
  subBackdrop = false
}: PropsPopup) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [opening, setOpening] = useState(false);
  const [closing, setClosing] = useState(false);

  const bodyRef = useRef<HTMLDivElement>(null);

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
    if (
      open &&
      scrollBody &&
      scrollConfig?.scrollable &&
      scrollConfig?.offset
    ) {
      scrollIntoMiddle(scrollConfig?.offset);
    }
  }, [scrollConfig, open]);

  const getBackdropClass = (): string => {
    const classes = [
      'fixed',
      'inset-0',
      '-z-10',
      'bg-black',
      'transition-opacity',
      'duration-[400ms]',
      'ease-in'
    ];

    if (open) {
      classes.push('block');
    } else {
      classes.push('hidden');
    }

    if (opening) {
      classes.push('opacity-30');
    }

    if (closing) {
      classes.push('opacity-0');
    }

    if (!opening && !closing) {
      classes.push('opacity-30');
    }

    if (subBackdrop) {
      classes.push('lg:rounded-2xl');
      classes.push('lg:shadow-[0_0_1px_#000]');
    }

    return classes.join(' ');
  };

  const getDialogClass = (): string => {
    const classes: string[] = [
      'absolute',
      'top-1/2',
      'left-1/2',
      '-translate-x-1/2',
      '-translate-y-1/2',
      'w-full',
      'flex',
      'pointer-events-none',
      'lg:h-[calc(100%-50px)]'
    ];

    // dialog-scrollable
    if (scrollBody) {
      classes.push(
        '[&>.modal-content]:max-h-full',
        '[&>.modal-content]:overflow-hidden'
      );
    }

    switch (type) {
      /* ================= CENTER ================= */
      case PopupType.center:
        classes.push(
          'items-center',
          // mobile
          'max-lg:mx-auto',
          'max-lg:w-full'
        );
        break;

      /* ================= MOBILE FULL ================= */
      case PopupType.mobileFull:
        classes.push(
          // mobile
          'max-lg:m-0',
          'max-lg:w-screen',
          'max-lg:max-w-none',
          'max-lg:h-full',
          'max-lg:[&>.modal-content]:h-full',
          'max-lg:[&>.modal-content]:border-0',
          'max-lg:[&>.modal-content]:rounded-none'
        );
        break;

      /* ================= SUB MODAL ================= */
      case PopupType.subModal:
        classes.push(
          // mobile
          'max-lg:mt-[50px]',
          'max-lg:h-[calc(100%-50px)]',
          'max-lg:max-w-full',
          'max-lg:top-0',
          'max-lg:left-0',
          'max-lg:translate-x-0',
          'max-lg:translate-y-0',
          'max-lg:[&>.modal-content]:rounded-bl-none',
          'max-lg:[&>.modal-content]:rounded-br-none'
        );
        break;

      /* ================= PIN BOTTOM ================= */
      case PopupType.pinBottom:
      case PopupType.pinBottom70Percent:
        classes.push(
          'items-center',
          'lg:max-w-[400px]',
          // mobile
          'max-lg:items-end',
          'max-lg:m-0',
          'max-lg:max-w-screen',
          'max-lg:h-full',
          'max-lg:[&>.modal-content]:h-full',
          'max-lg:[&>.modal-content]:rounded-bl-none',
          'max-lg:[&>.modal-content]:rounded-br-none'
        );

        if (type === PopupType.pinBottom70Percent) {
          classes.push('max-lg:[&>.modal-content]:max-h-[calc(100%-186px)]');
        }
        break;
    }

    return classes.join(' ');
  };

  const getModalContentClass = (): string => {
    const classes = [
      'modal-content',
      'relative',
      'flex',
      'flex-col',
      'w-full',
      'pointer-events-auto',
      'bg-white',
      'rounded-2xl',
      'outline-none'
    ];

    if (hasAnimation) {
      classes.push(
        'translate-y-full',
        'transition-transform',
        'duration-[400ms]',
        'ease-in'
      );

      if (opening) classes.push('!translate-y-0');
      if (closing) classes.push('!translate-y-full');
    }

    return classes.join(' ');
  };

  const getBodyClass = (): string => {
    const classes = ['modal-body', 'relative', 'flex-1'];

    if (scrollBody || isMobile) {
      classes.push('mb-scroll-y');
    }

    return classes.join(' ');
  };

  const onBack = (e: React.MouseEvent<HTMLButtonElement>): void => {
    if (headerConfig?.onBack) {
      headerConfig.onBack(e);
    }
  };

  const scrollIntoMiddle = (offset: number = 0): void => {
    if (bodyRef.current && bodyRef.current.firstChild instanceof HTMLElement) {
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

  const wrapperStyle: CSSProperties = {
    zIndex: zIndex ?? (isSubModal ? 1301 : 1300)
  };

  const contentStyle: CSSProperties = {
    ...(height ? { height } : {}),
    ...(type === PopupType.pinBottom && pinMarginTop
      ? { maxHeight: `calc(100% - ${pinMarginTop})` }
      : {})
  };

  return (
    <div
      className={`fixed inset-0 ${open ? 'block' : 'hidden'}`}
      style={wrapperStyle}
    >
      <div
        className={getBackdropClass()}
        onClick={() => {
          if (closeWhenClickOutside) {
            onCloseWithAnimation();
          }
        }}
      />

      <div
        style={{
          ...(height
            ? ({ ['--dialog-height' as any]: height } as CSSProperties)
            : {}),
          ...(type === PopupType.pinBottom && pinMarginTop
            ? ({ ['--mt' as any]: pinMarginTop } as CSSProperties)
            : {}),
          ...(width
            ? ({ ['--dialog-width' as any]: width } as CSSProperties)
            : {})
        }}
        className={`
        ${
          type === PopupType.pinBottom
            ? `${
                pinMarginTop
                  ? '[&>.modal-content]:max-lg:max-h-[calc(100%-var(--mt))]'
                  : '[&>.modal-content]:max-lg:max-h-[480px]'
              } `
            : ''
        }
        max-w-[var(--dialog-width)] h-[var(--dialog-height)] ${getDialogClass()}
  `}
      >
        <div className={getModalContentClass()} style={contentStyle}>
          {/* Header */}
          {headerConfig && (
            <div className="w-full flex flex-shrink-0 items-center justify-between px-3 py-4 border-b  border-solid border-[--cement-lighter]">
              {headerConfig.hasBack ? (
                <IconButton icon="/icons/chevron-left.svg" onClick={onBack} />
              ) : (
                <div className="w-6 h-6" />
              )}

              <h2 className="modal-title text-lg font-bold leading-[27px] text-center">
                {headerConfig.title}
              </h2>

              {headerConfig.hasClose === false ? (
                <div className="w-6 h-6" />
              ) : (
                <IconButton
                  onClick={onCloseWithAnimation}
                  icon="/icons/x-button.svg"
                  className="ml-2 "
                />
              )}
            </div>
          )}

          {/* Body */}
          <div ref={bodyRef} className={getBodyClass()} onScroll={onScrollBody}>
            {body}
          </div>

          {footer && (
            <div
              className="modal-footer flex flex-shrink-0 items-center px-2 pt-2 pb-6 border-t border-solid border-[#ebebf0]"
              style={footerStyle}
            >
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Popup;
