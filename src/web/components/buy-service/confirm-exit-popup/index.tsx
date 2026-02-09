import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import Image from 'next/image';

interface ConfirmExitPopupProps {
  onClose: () => void;
  onConfirmExit: () => void;
}

const ConfirmExitPopup = ({
  onClose,
  onConfirmExit
}: ConfirmExitPopupProps) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <div className="flex flex-col gap-6 px-3 py-4">
      <Image
        src={'/images/buy-service/out-page.png'}
        alt=""
        width={367}
        height={177}
        priority
      />
      <div className="flex flex-col gap-1 items-center justify-center select-none">
        <p className="text-[14px] font-semibold leading-[21px]">
          Bạn chắc chắn muốn thoát?
        </p>
        <p className="text-[14px] leading-[21px]">
          Tin đăng sẽ không hiển thị nếu chưa mua dịch vụ
        </p>
      </div>
      <div className="flex gap-4">
        <Button onClick={onClose} variant={'outlineGreen'}>
          Ở lại
        </Button>
        <Button onClick={onConfirmExit} variant={'solidGreen'}>
          Thoát
        </Button>
      </div>
    </div>
  );

  return (
    <Popup
      open
      scrollBody
      width={isMobile ? '336px' : '400px'}
      onClose={onClose}
      type={PopupType.center}
      pinMarginTop="145px"
      closeWhenClickOutside={false}
      zIndex={1400} // Đè lên các popup khác.
      headerConfig={{ title: 'Bạn chắc chắn muốn thoát?' }}
      body={body}
    />
  );
};

export default ConfirmExitPopup;
