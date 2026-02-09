import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { classifiedServices } from '@/services';
import React from 'react';
import { toast } from 'react-toastify';

const BenefitPopup = ({ onClose, classified }) => {
  console.log('classified: ', classified);
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const onSubmit = async data => {
    const body = {
      id: classified.id
    };
    const resp = await classifiedServices.putClassified(body);
    if (resp.success) {
      toast.success('Đã lưu nội dung thành công');
      onClose();
    } else {
      toast.error(resp.error?.message);
    }
  };

  return (
    <Popup
      open
      onClose={onClose}
      width="560px"
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="85px"
      headerConfig={{ title: 'Bổ sung thông tin "Đãi ngộ hấp dẫn"' }}
      body={
        <div className="flex flex-col gap-6 px-6 py-4">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-black">
              Tin đăng của bạn được hiển thị thêm 3 lý do ứng viên nên ứng
              tuyển. Cung cấp thêm thông tin để chúng tôi giúp bạn nổi bật hơn
              nhé!
            </p>
          </div>
        </div>
      }
      footer={
        <div className="flex gap-1 w-full">
          <Button variant={'outline'} onClick={onClose}>
            Bổ sung sau
          </Button>

          <Button variant={'solidBlue'} onClick={onSubmit}>
            Hoàn tất
          </Button>
        </div>
      }
    />
  );
};

export default BenefitPopup;
