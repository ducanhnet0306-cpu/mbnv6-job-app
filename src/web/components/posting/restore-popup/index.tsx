import { useEffect } from 'react';
import { Constant } from '@/resources';
import { storage } from '@/browser/storage';
import { Button } from '@/components/common/form';
import { useAppContext } from '@/context';
import Image from 'next/image';
import Popup, { PopupType } from '@/components/common/popup';

interface RestorePopupProps {
  setIsLoading: (loading: boolean) => void;
  setContinuePosting: (continuing: boolean) => void;
  setRecord: (record: any) => void;
  setDisplayType: (type: number) => void;
  postByStaff: boolean;
  user: any;
  isAgent: boolean;
}

const DISPLAY_TYPE = {
  default: 0,
  posting: 1,
  customer: 2,
  update_name: 3
};

const RestorePopup = ({
  setIsLoading,
  setContinuePosting,
  setRecord,
  setDisplayType,
  postByStaff,
  user,
  isAgent
}: RestorePopupProps) => {
  useEffect(() => {
    setIsLoading(false);
  }, [setIsLoading]);

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const onRestore = async () => {
    const data = storage.getCache(Constant.storageKey.posting);
    if (data?.record) {
      const { record } = data;
      if (postByStaff) {
        record[Constant.posting.name] = user.full_name || user.phone;
      }
      setRecord(record);
    }
    setContinuePosting(false);
    setDisplayType(isAgent ? DISPLAY_TYPE.default : DISPLAY_TYPE.posting);
  };

  const onContinue = async () => {
    storage.removeCache(Constant.storageKey.posting);
    setContinuePosting(false);
    setDisplayType(isAgent ? DISPLAY_TYPE.default : DISPLAY_TYPE.posting);
  };

  const body = (
    <div className="flex flex-col gap-6 px-3 py-4">
      <Image
        style={{ marginLeft: 'auto', marginRight: 'auto' }}
        src={'/images/post/posting-continue.png'}
        alt=""
        width={192}
        height={147}
        priority
      />
      <div className="flex flex-col gap-1 items-center justify-center select-none">
        <p className="text-[14px] leading-[21px]">
          Bạn có tin đăng đang thực hiện
        </p>
        <p className="text-[14px] font-semibold leading-[21px]">
          Khôi phục lại nội dung tin đăng
        </p>
      </div>
      <div className="flex gap-4">
        <Button
          variant={'outlineWhiteGreen'}
          type="submit"
          onClick={onContinue}
        >
          Tin đăng mới
        </Button>
        <Button variant={'solidGreen'} type="submit" onClick={onRestore}>
          Khôi phục
        </Button>
      </div>
    </div>
  );

  return (
    <Popup
      open
      scrollBody
      width={isMobile ? '336px' : '400px'}
      type={PopupType.center}
      pinMarginTop="145px"
      closeWhenClickOutside={false}
      zIndex={1400}
      headerConfig={{ title: 'Khôi phục tin đăng' }}
      body={body}
    />
  );
};

export default RestorePopup;
