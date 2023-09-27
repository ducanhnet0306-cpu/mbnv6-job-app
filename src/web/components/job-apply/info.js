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
import {
  InputArea,
  InputDisable,
  InputItem,
  InputOption,
  InputRadio,
  InputRange,
  InputText,
  InputValidate,
  OptionApi
} from '../common/recruit';
import { ConfirmApplyExistInfoModal } from './sub-modal/confirm-apply-exist-info';
import { jobServices, jobseekerServices, userServices } from '@/services';
import { storage } from '@/browser/storage';
import { Button, ButtonVariant } from '../common/form';
import PropTypes from 'prop-types';
import { EditExistInfoModal } from './sub-modal/edit-exist-info/index.js';
import { toast } from 'react-toastify';

const ModalContentWrapper = styled.div`
  ${device.down.lg`
        padding-bottom: 80px; 
    `}
`;

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;
  margin-right: 5px;
  height: 620px;

  ${device.down.md`
    max-height: 70vh;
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

export const InputRender = props => {
  const { item, jobConfig, getValues, setValue, detail } = props;

  const valueForm = getValues(item.name);
  const [inputValue, setInputValue] = useState('');
  const [jobType, setJobType] = useState({});

  //** Effects */
  useEffect(() => {
    if (valueForm) {
      getValue(valueForm);
    }
  }, [valueForm]);

  useEffect(() => {
    if (jobConfig) {
      if (item.input_type == Constant.input_type.disable) {
        let itemFind = jobConfig.job_types?.find(
          ele => ele.id == detail.job_types
        );

        if (itemFind) {
          setJobType(itemFind);
        }
      }
    }
  }, [item, jobConfig]);

  //** Functions */
  const getValue = data => {
    if (
      item.input_type == Constant.input_type.option ||
      item.input_type == Constant.input_type.select
    ) {
      let valueFind;
      if (item.name == Constant.input_name.birth_year) {
        valueFind = item.options.find(ele => ele.id == data);
      } else {
        valueFind = jobConfig[item.name]?.find(ele => ele.id == data);
      }
      setInputValue(valueFind && valueFind.name);
    } else if (item.input_type === Constant.input_type.option_api) {
      if (item.dataSources.from === 'job_config') {
        const options = jobConfig[item.dataSources.name] || [];
        let value = options.find(ele => ele.id == valueForm);
        setInputValue(value?.name || '');
      }
    } else {
      setInputValue(data);
    }
  };

  return (
    <>
      {
        {
          text: (
            <InputText
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          option: (
            <InputOption
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
              valueForm={valueForm}
            />
          ),
          item: (
            <InputItem
              {...props}
              valueForm={valueForm}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          disable: <InputDisable {...props} jobType={jobType} />,
          textarea: (
            <InputArea
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          validate: <InputValidate {...props} valueForm={valueForm} />,
          option_api: <OptionApi {...props} inputValue={inputValue} />,
          range: <InputRange {...item} control={props.control} />,
          radio: <InputRadio {...item} control={props.control} />
        }[item.input_type]
      }
    </>
  );
};

const JobApplyInfo = props => {
  const {
    onClose,
    jobConfig,
    detail,
    setDataAddPassword,
    self,
    dispatch,
    filterConfig
  } = props;

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [openAddEmail, setOpenAddEmail] = useState(false);
  const [isQuit, setIsQuit] = useState(false);
  const [isCandidate, setIsCandidate] = useState(false);
  const [openApplyExistInfo, setOpenApplyExistInfo] = useState(false);
  const [uid, setUID] = useState('');
  const [openEditInfo, setOpenEditInfo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [jobseeker, setJobseeker] = useState(null);

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    const uid = storage.getCache(Constant.storageKey.uid);
    if (uid) {
      setUID(uid);
    } else {
      getUid();
    }
  }, []);

  useEffect(() => {
    if (isCandidate) {
      getJobSeeker();
    }
  }, [isCandidate]);

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    // Đã đăng nhập và có hồ sơ -> mở form xác nhận dùng hồ sơ đã có.
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
      setOpenApplyExistInfo(true);
    }
  };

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
      toast.success(res.data.message);
      // Nếu k phải ứng viên đã tồn tại -> là user mới cần mở form nhập mật khẩu.
      onClose(!isCandidate);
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
            {applyJobConfig.map(ele => (
              <BlockDetail key={ele.id}>
                <h3 className="label">{ele.label}</h3>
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
              </BlockDetail>
            ))}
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
          setIsCandidate={setIsCandidate}
          self={self}
          dispatch={dispatch}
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

      {openApplyExistInfo && (
        <ConfirmApplyExistInfoModal
          onClose={() => setOpenApplyExistInfo(false)}
          onApplyJob={data => onApplyJob(data)}
          onOpenEditInfo={() => setOpenEditInfo(true)}
          jobseeker={jobseeker}
        />
      )}

      {openEditInfo && (
        <EditExistInfoModal
          onClose={() => setOpenEditInfo(false)}
          jobConfig={jobConfig}
          detail={detail}
          onApply={data => {
            setOpenApplyExistInfo(false);
            onApplyJob(data);
          }}
          jobseeker={jobseeker}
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
