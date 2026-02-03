import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';

interface ExpiredServicePopupProps {
  onClose: () => void;
  onReSelectQuantity: () => void;
}

const ExpiredServicePopup = ({
  onClose,
  onReSelectQuantity
}: ExpiredServicePopupProps) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <div className="flex flex-col gap-6 px-3 py-4">
      <div className="flex justify-center">
        <img
          alt="expired-service"
          src="/images/buy-service/expired-service-2.png"
        />
      </div>
      <div className="text-sm leading-[21px] font-normal text-black text-center">
        Có dịch vụ vượt quá thời hạn để mua. Vui lòng kiểm tra giỏ hàng và chọn
        lại để tiếp tục thanh toán.
      </div>

      <Button onClick={onReSelectQuantity} variant={'solidGreen'}>
        Chọn dịch vụ lại
      </Button>
    </div>
  );

  return (
    <Popup
      open
      scrollBody
      width={isMobile ? '336px' : '400px'}
      onClose={onClose}
      type={PopupType.center}
      pinMarginTop="94px"
      closeWhenClickOutside={false}
      zIndex={1400} // Đè lên các popup khác.
      headerConfig={{ title: 'Quá thời hạn thanh toán' }}
      body={body}
    />
  );
};

export default ExpiredServicePopup;
