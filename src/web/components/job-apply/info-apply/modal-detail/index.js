import { useRef, useState } from 'react';
import {
  ButtonWrapper,
  CandidateContent,
  LeftColumn,
  Loading,
  RightColumn
} from './style';
import { Constant } from '@/resources';
import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { getCoverBackgroundColor } from '@/utils/common';

const ModalDetailAI = ({
  detail,
  citiesConfig,
  jobConfig,
  onClose,
  totalView,
  values,
  statusCV,
  setValue,
  getValues,
  item,
  control,
  errors,
  onApplyExistInfo,
  onApplyJobWithData,
  dataAI
}) => {
  const [scrollOver, setScrollOver] = useState(false);

  const pinnedRef = useRef();

  const onScroll = event => {
    const pinnedOffset = pinnedRef.current?.offsetTop;
    if (event.target.scrollTop > pinnedOffset) {
      setScrollOver(true);
    } else {
      setScrollOver(false);
    }
  };

  const renderFooter = () => (
    <>
      <ButtonWrapper>
        <Button variant={ButtonVariant.outline} onClick={onClose}>
          <span>
            {Constant.status_cv.old === statusCV
              ? ' Vẫn tạo CV mới'
              : 'Làm lại CV khác'}
          </span>
        </Button>

        {Constant.status_cv.old === statusCV ? (
          <Button variant={ButtonVariant.solidGreen} onClick={onApplyExistInfo}>
            Ứng tuyển CV cũ
          </Button>
        ) : (
          <Button
            variant={ButtonVariant.solidGreen}
            onClick={() => onApplyJobWithData(values)}
          >
            <img src="/icons/apply.svg" alt="apply" />
            <span>Ứng tuyển ngay</span>
          </Button>
        )}
      </ButtonWrapper>
    </>
  );

  return (
    <>
      <Popup
        open
        onClose={onClose}
        scrollBody
        type={PopupType.subModal}
        closeWhenClickOutside={false}
        headerConfig={{
          title:
            statusCV === Constant.status_cv.old
              ? 'Chi tiết hồ sơ'
              : 'Xem lại hồ sơ'
        }}
        footer={renderFooter()}
        onScrollBody={onScroll}
        body={
          <>
            <CandidateContent>
              <LeftColumn
                detail={values}
                totalView={totalView}
                bgColor={getCoverBackgroundColor(detail.user_id)}
                citiesConfig={citiesConfig}
                pinnedRef={pinnedRef}
                post={detail}
              />

              <RightColumn
                detail={values}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
                post={detail}
                setValue={setValue}
                getValues={getValues}
                item={item}
                control={control}
                errors={errors}
                statusCV={statusCV}
                dataAI={dataAI}
              />
            </CandidateContent>
          </>
        }
      />
    </>
  );
};

ModalDetailAI.defaultProps = {
  onReload: () => void 0
};

export default ModalDetailAI;
