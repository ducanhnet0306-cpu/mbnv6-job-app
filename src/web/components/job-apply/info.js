import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { ModalHeader } from '../listing/filter/modals/style';
import { useForm } from 'react-hook-form';
import { applyJobConfig } from './data';
import { Constant } from '@/resources';
import { ModalOptionRecruit } from './sub-modal/option-recruit';
import { ModalConfirmQuit } from './sub-modal/confirm-quit';
import { AddEmailModal, AddPhoneModal } from './sub-modal/validate-candidate';
import { jobServices, userServices } from '@/services';
import { storage } from '@/browser/storage';
import { Button, ButtonVariant } from '../common/form';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';
import { InputRender } from '../common/recruit/input-render';

const ModalContentWrapper = styled.div`
  ${device.down.lg`
        padding-bottom: 80px; 
    `}
`;

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;
  margin-right: 5px;
  ${device.down.md`
    height: calc(100vh - 220px);
  `}
`;

const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 999;
  border-top: solid 1px #ebebf0;

  ${device.up.lg`
    padding: 12px 16px 24px 16px;
    border-bottom-left-radius: 24px;
    border-bottom-right-radius: 24px;
  `}
  ${device.down.lg`
    width: 100%;
    position: fixed;
    padding: 8px 8px 24px 8px;
  `}
`;

export const BlockDetail = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 8px;
  }
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const MessageWrapper = styled.div`
  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    color: #ffffff;
  }
  span {
    font-weight: 700;
  }
`;
const MessageAddPhoneSuccess = () => {
  return (
    <MessageWrapper>
      <p>Thêm số điện thoại thành công</p>
      <p>
        <span>{`"Ứng tuyển"`} </span>để gửi hồ sơ tới nhà tuyển dụng
      </p>
    </MessageWrapper>
  );
};

const JobApplyInfo = props => {
  const {
    onClose,
    successCallback,
    jobConfig,
    detail,
    setDataAddPassword,
    self,
    dispatch,
    filterConfig,
    pushApplySuccessGA
  } = props;

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [openAddEmail, setOpenAddEmail] = useState(false);
  const [isQuit, setIsQuit] = useState(false);
  const [uid, setUID] = useState('');
  const [loading, setLoading] = useState(false);
  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    formState: { errors }
  } = useForm({
    mode: 'onBlur',
    defaultValues: { job_types: detail.job_types }
  });

  useEffect(() => {
    const uid = storage.getCache(Constant.storageKey.uid);
    if (uid) {
      setUID(uid);
    } else {
      getUid();
    }
  }, []);

  const getUid = async () => {
    const resp = await userServices.getUID();
    if (resp.success) {
      setUID(resp.data);
      const uid = resp.data;
      storage.setCache(Constant.storageKey.uid, uid);
      setUID(uid);
    }
  };

  const onApplyJob = async data => {
    setLoading(true);

    let applyParams = { ...data };
    applyParams.classified_id = detail.id;
    applyParams.recruiter_id = detail.user_id;
    if (self) {
      applyParams.user_id = self.id;
    } else {
      applyParams.user_uid = uid;
    }
    const res = await jobServices.jobApply(applyParams);
    if (res.success) {
      pushApplySuccessGA(data);
      toast.success(res.data.message);
      successCallback();
    } else {
      toast.error(res.error.message);
    }

    setLoading(false);
  };

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const openValidate = item => {
    setItemActive(item);
    if (item.name === 'phone') {
      setOpenAddPhone(true);
    } else if (item.name === 'email') {
      setOpenAddEmail(true);
    }
  };

  return (
    <>
      <ModalContentWrapper>
        <ModalHeader
          label="Ứng tuyển"
          onClose={() => setIsQuit(true)}
          isAll={true}
        />

        <ModalInputWrapper className="mb-scroll-y">
          <form
            onSubmit={handleSubmit(onApplyJob)}
            autoComplete="off"
            id="my-form"
          >
            <Stack>
              {applyJobConfig.map(ele => (
                <BlockDetail key={ele.id}>
                  <h3 className="label">{ele.label}</h3>
                  <Stack>
                    {ele.items.map(item => (
                      <InputRender
                        key={item.id}
                        item={item}
                        errors={errors}
                        setValue={setValue}
                        getValues={getValues}
                        clearErrors={clearErrors}
                        register={register}
                        openOptions={openOptions}
                        openValidate={openValidate}
                        jobConfig={jobConfig}
                        detail={detail}
                        control={control}
                      />
                    ))}
                  </Stack>
                </BlockDetail>
              ))}
            </Stack>
          </form>
        </ModalInputWrapper>

        <ModalFooter>
          <Button
            type="submit"
            form="my-form"
            variant={ButtonVariant.solidGreen}
            spinner={loading}
          >
            Ứng tuyển
          </Button>
        </ModalFooter>
      </ModalContentWrapper>

      {activeOption && (
        <ModalOptionRecruit
          active={activeOption}
          setActive={setActiveOption}
          jobConfig={jobConfig}
          setValue={setValue}
          getValues={getValues}
          clearErrors={clearErrors}
          itemActive={itemActive}
          maxOption={itemActive.maxOptions}
          filterConfig={filterConfig}
        />
      )}

      {isQuit && (
        <ModalConfirmQuit
          setActive={() => onClose(false)}
          setQuit={setIsQuit}
          active={isQuit}
        />
      )}

      {openAddPhone && (
        <AddPhoneModal
          active={openAddPhone}
          setActive={setOpenAddPhone}
          jobConfig={jobConfig}
          item={itemActive}
          setValueForm={setValue}
          clearErrorsForm={clearErrors}
          setDataAddPassword={setDataAddPassword}
          self={self}
          dispatch={dispatch}
          successToast={<MessageAddPhoneSuccess />}
        />
      )}

      {openAddEmail && (
        <AddEmailModal
          active={openAddEmail}
          setActive={setOpenAddEmail}
          jobConfig={jobConfig}
          item={itemActive}
          setValueForm={setValue}
          clearErrorsForm={clearErrors}
          valueForm={getValues('email')}
        />
      )}
    </>
  );
};

JobApplyInfo.propTypes = {
  /** callback đóng modal apply, `params (isOpenPasswordModal)`. */
  onClose: PropTypes.func,
  jobConfig: PropTypes.object,
  /** Classified detail. */
  detail: PropTypes.object,
  /** Callback set data password khi mở form password. */
  setDataAddPassword: PropTypes.func,
  self: PropTypes.object,
  /** `dispatch` app context. */
  dispatch: PropTypes.func
};

export { JobApplyInfo };
