import {
  ButtonWrapper,
  ButtonWrapperCustom,
  CandidateContent,
  LeftColumn,
  RightColumn
} from './style';
import { Constant } from '@/resources';
import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';

const ModalDetailAI = ({
  detail,
  citiesConfig,
  jobConfig,
  onClose,
  values,
  statusCV,
  setValue,
  getValues,
  item,
  control,
  errors,
  onApplyExistInfo,
  onApplyJobWithData,
  dataAI,
  onCreateExistJobseeker,
  customFooter,
  onRedirectToJobseeker
}) => {
  const renderFooter = () => (
    <>
      {customFooter ? (
        <ButtonWrapperCustom>
          <Button
            variant={ButtonVariant.outline}
            onClick={onRedirectToJobseeker}
          >
            Đến quản lý hồ sơ
          </Button>

          <Button variant={ButtonVariant.solidBlue} onClick={onClose}>
            Tạo hồ sơ mới
          </Button>
        </ButtonWrapperCustom>
      ) : (
        <ButtonWrapper>
          <Button variant={ButtonVariant.outline} onClick={onClose}>
            <span>
              {Constant.status_cv.old === statusCV ||
              Constant.status_cv.old_for_create == statusCV
                ? ' Vẫn tạo CV mới'
                : 'Làm lại CV khác'}
            </span>
          </Button>

          {Constant.status_cv.old === statusCV ? (
            <Button
              variant={ButtonVariant.solidGreen}
              onClick={onApplyExistInfo}
            >
              Ứng tuyển CV cũ
            </Button>
          ) : Constant.status_cv.old_for_create == statusCV ? (
            <Button
              variant={ButtonVariant.solidGreen}
              onClick={onCreateExistJobseeker}
            >
              <span>Gửi hồ sơ cũ</span>
            </Button>
          ) : (
            <Button
              variant={ButtonVariant.solidGreen}
              onClick={onApplyJobWithData}
            >
              <img src="/icons/apply.svg" alt="apply" />
              <span>Ứng tuyển ngay</span>
            </Button>
          )}
        </ButtonWrapper>
      )}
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
        isSubModal
        headerConfig={{
          title: customFooter
            ? 'Chi tiết hồ sơ'
            : statusCV === Constant.status_cv.old
            ? 'Chi tiết hồ sơ'
            : 'Xem lại hồ sơ'
        }}
        footer={renderFooter()}
        body={
          <>
            <CandidateContent>
              <LeftColumn detail={values} citiesConfig={citiesConfig} />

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
