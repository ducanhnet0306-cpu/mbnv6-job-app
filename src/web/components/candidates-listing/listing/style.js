import { FavoriteCandidateIcon } from '@/components/common';
import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { otpServices, userServices } from '@/services';
import { device, size } from '@/styles/break-points';
import {
  getCandidateCoverLetter,
  getCandidateLocationDetail,
  getCandidatesLocation,
  getCandidateStatus,
  getCoverBackgroundColor,
  numberWithDots,
  toVnDate
} from '@/utils/common';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import styled, { css } from 'styled-components';
import { InputText } from '@/components/common/recruit-ai';
import ReCaptcha from '@/components/common/captcha/google-recaptcha';
import OTPInput from '@/components/common/otp-input';
import { useCountdown } from '@/hooks/use-countdown';

const StyledFontSize = css`
  font-size: 14px;
  line-height: 21px;
  color: #64646d;
  font-weight: 400;
  ${device.down.lg`
    font-size: 13px;
    line-height: 20px;
  `}
`;

export const CandidateListingWrapper = styled.div`
  background-color: #fff;
  border-radius: 4px;

  display: ${props => (props.show ? 'block' : 'none')};

  ${device.down.lg`
    padding: 0;
    padding-bottom: 8px;
    border-radius: 0;
    border-left: none;
    border-right: none;
  `}
`;

export const StyledCandidateListing = styled.div`
  display: flex;
  gap: 24px;
  position: relative;

  ${device.down.lg`
    gap: 8px;
  `}
`;

export const SimilarTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 21px;
  color: #000;
  margin-bottom: 16px;
  margin-top: 36px;

  ${device.down.lg`
    padding: 0 12px 16px 12px;
    margin-bottom: 0;
    font-size: 14px;
    margin-top: 24px;
  `}
`;

export const CandidateListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 8px;
    width: 100%;
  `}

  width: 100%;
  ${props =>
    props?.isOpenDetail &&
    `
    flex-basis: 361px;
 `}
`;

const TotalView = styled.div`
  font-size: 14px;
  line-height: 21px;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 4px;

  .buy-view {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #d93843;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-thickness: 2px;
  }

  .available {
    display: flex;
    gap: 8px;
  }

  .need-buy {
    display: flex;
    gap: 8px;

    .title {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
    }
  }

  .title-view {
    font-family: Arial;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }
`;

export const CandidateList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 12px;

  `}
`;

const CandidateCardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  padding: 16px;
  border: solid 1px #ecedef;
  border-radius: 8px;
  position: relative;
  cursor: pointer;

  &:hover {
    box-shadow: 1px 6px 6px 0px rgba(0, 0, 1, 0.1);
    ${device.up.lg`
    .quick-view {
      opacity: 1;
    }
  `}
  }

  .quick-view {
    opacity: 0;
  }
`;

const Cover = styled.div`
  flex: none;
  width: 140px;
  height: 140px;
  position: relative;
  border-radius: 50%;
  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
    border-radius: 50%;
  }

  ${device.down.lg`
    width: 80px;
    height: 80px;
    position: absolute;
    img {
      border-radius: 4px;
    }
  `}
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  overflow: hidden;

  ${device.down.lg`
   grid-row-start: 1;
  `}
`;

const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;

  span.full-name {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;

    width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;

    &::after {
      content: '';
      position: absolute;
      inset: -1px; // border 1.
      z-index: 1;
    }
  }

  span.age {
    color: #000;
    margin-left: 8px;
    font-size: 13px;
    font-weight: 400;
    line-height: 19.5px;
  }

  @media (max-width: ${size.lg}px) {
    span.full-name {
      font-size: 15px;
      line-height: 23px;

      &::after {
        inset: 0;
      }
    }
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 5;
`;

const LocationAndUpdatedWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: ${props => (props.isListing ? 'row' : 'column')};

  ${device.down.lg`
    flex-direction: row;
  `}
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    ${StyledFontSize}
  }

  ${device.down.lg`
    max-width: 50%;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    overflow-wrap: break-word;
  `}
`;

const JobName = styled.div`
  display: flex;
  gap: 4px;

  ${device.up.lg`
     max-width: 50%;
  `}

  .icon {
    min-width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .title {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    ${StyledFontSize}
  }
`;

const DesktopWrapper = styled.div`
  display: grid;
  grid-template-columns: 140px auto;
  gap: 24px;

  ${device.down.lg`
      gap: 8px;
      grid-template-columns: 100%;
  `}

  .top {
    gap: 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    ${device.down.lg`
       padding-left: 88px;
   `}
  }
`;

const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 1px 8px;
  left: 7px;
  border-radius: 8px;
  background: #5e89d1;
  bottom: 4px;
  span {
    font-size: 12px;
    line-height: 18px;
    color: #fff;

    ${device.down.md`
      font-size: 10px;
    `}
  }

  ${device.down.lg`
    padding: 1px 5px;
    left: 6px;
  `}
`;

const JobStatus = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    ${StyledFontSize}
    color: ${props => props.color};
  }

  ${device.down.lg`
    height: 22px;
  `}
`;

const AvatarBackground = styled.div`
  background-color: ${props => props.bgColor};
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  span {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #ffffff;
  }
`;

const JobStatusContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;
const JobExperienceContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 24px;

  ${device.down.lg`
     flex-direction: column;
     gap: 8px;
  `}
`;

const SkillContent = styled.div`
  margin-top: 4px;
  display: flex;
  .skills-content {
    display: flex;
    background-color: #f4f3f6;
    border-radius: 8px;
    padding: 8px;
    span {
      ${StyledFontSize}
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      overflow-wrap: break-word;
    }
  }
`;

const QuickViewWrapper = styled.div`
  opacity: 1;
  margin-left: auto;
  transition: opacity 0.2s ease-in;
  position: absolute;
  right: 16px;
  z-index: 2;
  top: -14px;
  ${device.down.lg`
     display: none;
 `}
  > button {
    height: 34px;
    width: 133px;
    border-radius: 8px;
    border: solid 1px #084ab9;
    color: #084ab9;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    background-color: #fff;
    span {
      font-size: 15px;
      font-weight: 700;
      line-height: 23px;
    }
    &:hover {
      span {
        text-decoration: underline;
        text-decoration-style: solid;
      }
    }
  }
`;

const WrapperLocation = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
`;
export const UpdatedAndLocation = ({
  updated,
  citiesConfig,
  locations,
  isListing = false
}) => {
  let locationName = '';
  if (locations?.length > 0) {
    const locationsDistrict = getCandidateLocationDetail(
      locations,
      citiesConfig
    );
    const locationsCity = getCandidatesLocation(locations, citiesConfig);
    if (locations.length == 1) {
      locationName = locationsCity;
    } else {
      locationName = `${locationsDistrict.join(' / ')} (${locationsCity})`;
    }
  }
  return (
    <LocationAndUpdatedWrapper isListing={isListing}>
      <Item>
        <span>Khu vực: </span>
        <span>{locationName}</span>
      </Item>

      {updated && (
        <Item>
          <span>Cập nhật: </span>
          <span>{toVnDate(updated)}</span>
        </Item>
      )}
    </LocationAndUpdatedWrapper>
  );
};

export const CandidateItem = ({
  item,
  jobConfig,
  openDetail,
  selected,
  citiesConfig,
  isMobile,
  isOpenDetail,
  linkToPageDetail
}) => {
  const getJobName = id => jobConfig.job_types?.find(ele => ele.id == id)?.name;
  const jobsName = item.job_types?.map(i => getJobName(i)).join(', ');
  const getExperiences = id =>
    jobConfig.experience?.find(ele => ele.id == id)?.name;
  const candidateStatus = getCandidateStatus(item.is_ready);

  const bgColor = getCoverBackgroundColor(item.user_id);

  return (
    <CandidateCardWrapper className={selected ? 'active' : ''}>
      <DesktopWrapper>
        <Cover>
          {item.avatar ? (
            <img className="avatar" src={item.avatar} alt="avatar" />
          ) : (
            <AvatarBackground bgColor={bgColor} isCandidateListing={true}>
              <span>{getCandidateCoverLetter(item.full_name)}</span>
            </AvatarBackground>
          )}
        </Cover>

        <Content>
          <div className="top">
            <CandidateNameWrapper>
              <span
                className="full-name"
                onClick={() => linkToPageDetail(item)}
              >
                {item.full_name}
                {item.age > 0 && <span className="age">({item.age} tuổi)</span>}
              </span>

              <FavoriteIconWrapper>
                <FavoriteCandidateIcon id={item.user_id} />
              </FavoriteIconWrapper>
            </CandidateNameWrapper>

            <JobStatusContent>
              {item.is_satisfied && (
                <GoodCandidateBadge>
                  <img
                    src="/icons/good-candidate.svg"
                    width={16}
                    height={16}
                    alt=""
                  />
                  <span>Hồ sơ tốt</span>
                </GoodCandidateBadge>
              )}

              {item.is_ready && (
                <JobStatus
                  icon={candidateStatus.icon}
                  color={candidateStatus.color}
                >
                  <span className="icon" />
                  <span className="name">{candidateStatus.name}</span>
                </JobStatus>
              )}
            </JobStatusContent>

            <JobExperienceContent>
              <JobName icon="/icons/20/job-type-gray.svg">
                <span className="icon" />
                <span className="title">{jobsName}</span>
              </JobName>

              <JobName icon="/icons/20/clock-fill-gray.svg">
                <span className="icon" />
                <span className="title">
                  {item.experience !== Constant.syscodes.noExperienceId
                    ? `${getExperiences(item.experience)} kinh nghiệm`
                    : getExperiences(item.experience)}
                </span>
              </JobName>
            </JobExperienceContent>
          </div>

          <WrapperLocation>
            <UpdatedAndLocation
              updated={item.changed_at}
              citiesConfig={citiesConfig}
              locations={item.locations}
              isListing={true}
            />
            <SkillContent>
              <div className="skills-content">
                <span>
                  {item?.skills ? item.skills : `Tôi muốn tìm việc ${jobsName}`}
                </span>
              </div>
            </SkillContent>
            {!isOpenDetail && (
              <QuickViewWrapper
                className="quick-view"
                onClick={() => openDetail(item)}
              >
                <button>
                  <span>Xem nhanh</span>
                  <img
                    alt="quick view"
                    src="/icons/quick-view.svg"
                    width={20}
                    height={20}
                  />
                </button>
              </QuickViewWrapper>
            )}
          </WrapperLocation>
        </Content>
      </DesktopWrapper>
    </CandidateCardWrapper>
  );
};

export const CandidateTotalView = ({ onBuyView, totalView }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <TotalView>
      <span className="title-view">Lượt xem hồ sơ: </span>
      {totalView > 0 ? (
        <div className="available">
          <div>
            <span>{numberWithDots(totalView)} lượt </span>
          </div>
        </div>
      ) : (
        <div className="need-buy">
          {isMobile ? (
            <span className="title">Chưa có lượt xem nào</span>
          ) : (
            <span className="title">Bạn hiện chưa có lượt xem nào!</span>
          )}
        </div>
      )}

      {' - '}
      <span className="buy-view" onClick={onBuyView}>
        Mua ngay
      </span>
    </TotalView>
  );
};

const BodyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px;

  form {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

const BodyTitle = styled.div`
  font-size: 14px;
  line-height: 150%;
  text-align: center;
`;

export const UpdateInfo = ({
  open,
  onClose,
  self,
  setOpenOtp,
  setPhone,
  reloadSelf,
  resetCounter,
  refCaptcha
}) => {
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    clearErrors,
    trigger,
    setError,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  useEffect(() => {
    if (self.full_name && self.full_name != '') {
      setValue(Constant.posting.name, self.full_name);
    }
    if (self.phone && self.phone != '') {
      setValue(Constant.posting.phone, self.phone);
    }
  }, []);

  const updateName = async data => {
    const resp = await userServices.updateUsername({
      full_name: data[Constant.posting.name]
    });
    if (resp.success) {
      toast.success('Cập nhật Họ và tên thành công');
      reloadSelf();
    } else {
      toast.error(resp.error.message);
    }
  };

  const sendOtp = async data => {
    const captcha = await refCaptcha.current.execute();
    const resp = await otpServices.send({
      captcha: captcha,
      phone: data[Constant.posting.phone],
      is_register: true
    });
    if (resp.success) {
      toast.success(resp.data.message);
    } else {
      toast.error(resp.error.message);
    }
    setOpenOtp(true);
    resetCounter(60);
  };

  const checkPhoneExist = async phone => {
    const resp = await userServices.checkPhoneExist({ phone });
    return {
      success: resp.success,
      response: resp
    };
  };

  const handleCheckPhoneExists = async data => {
    const { success, response } = await checkPhoneExist(
      data[Constant.posting.phone]
    );
    if (success) {
      if (response?.data) {
        setError('phone', {
          type: 'manual',
          message:
            'Số điện thoại này đã được đăng ký. Vui lòng sử dụng số điên thoại khác'
        });
      } else {
        sendOtp(data);
      }
    } else {
      toast.error(response.error.message);
    }
  };

  const submitForm = async data => {
    if (!self.full_name && self.phone) {
      updateName(data);
      onClose();
      return;
    }

    if (!self.full_name && !self.phone) {
      updateName();
      setPhone(data[Constant.posting.phone]);
      handleCheckPhoneExists(data);
      return;
    }

    if (self.full_name && !self.phone) {
      setPhone(data[Constant.posting.phone]);
      handleCheckPhoneExists(data);
      return;
    }
  };

  const validationsFullName = () => ({
    required: 'Bạn cần nhập họ và tên',
    maxLength: { value: 150, message: 'Tối đa 150 ký tự' },
    validate: value =>
      /^[a-zA-Z\s\u00C0-\u1EF9]+$/.test(value) ||
      'Không được nhập số hoặc ký tự đặc biệt vào họ tên'
  });

  const validationsPhone = () => ({
    required: 'Vui lòng nhập số điện thoại',
    validate: value => /^0\d{9}$/.test(value) || 'Số điện thoại không hợp lệ'
  });

  return (
    <>
      <Popup
        open={open}
        onClose={onClose}
        width="380px"
        type={!isMobile ? PopupType.center : PopupType.pinBottom70Percent}
        height={!isMobile ? '' : '100%'}
        headerConfig={{ title: 'Bổ sung thông tin' }}
        body={
          <BodyWrapper>
            <BodyTitle>
              Để có thể mở khóa hồ sơ ứng viên, bạn cần bổ sung một số thông tin
              tài khoản:
            </BodyTitle>
            <form onSubmit={handleSubmit(submitForm)} id="info">
              <InputText
                showRequired
                item={{
                  name: Constant.posting.name,
                  label: 'Họ và tên',
                  is_required: true,
                  disabledWhenHasValue: !!self.full_name
                }}
                control={control}
                watch={watch}
                setValue={setValue}
                trigger={trigger}
                clearErrors={clearErrors}
                errors={errors}
                validations={validationsFullName()}
              />

              <InputText
                showRequired
                item={{
                  name: Constant.posting.phone,
                  label: 'Số điện thoại',
                  is_required: true,
                  max_length: 10,
                  disabledWhenHasValue: !!self.phone
                }}
                control={control}
                watch={watch}
                setValue={setValue}
                trigger={trigger}
                clearErrors={clearErrors}
                errors={errors}
                validations={validationsPhone()}
              />
            </form>
          </BodyWrapper>
        }
        footer={
          <Button variant={ButtonVariant.solidBlue} type="submit" form="info">
            Tiếp tục
          </Button>
        }
      />
      <ReCaptcha ref={refCaptcha} executeOnLoad />
    </>
  );
};

const OTPWrapper = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 24px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 24px 0;

  .notice-otp {
    font-size: 14px;
    line-height: 150%;
    text-align: left;
    margin-top: 16px;
    color: #212325;
    .special {
      font-weight: 600;
    }
  }
`;

const OTPCountdown = styled.div`
  display: flex;
  align-items: center;
  span {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }
  p {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }
  button {
    color: #0b74e5;
    font-size: 14px;
    font-style: normal;
    line-height: 150%;
    background-color: transparent;
    border: none;
  }
`;

export const AddPhone = ({
  open,
  onClose,
  phone,
  setOpenUpdateInfo,
  reloadSelf,
  counter,
  resetCounter,
  refCaptcha
}) => {
  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [loading, setLoading] = useState(false);

  const reSendOTP = async () => {
    const captcha = await refCaptcha.current.execute();
    const res = await otpServices.send({
      captcha,
      phone: phone,
      is_register: true
    });
    if (res.success) {
      toast.success(res.data.message);
      resetCounter(60);
    } else {
      toast.error(res.error.message);
    }
  };

  const verifyOtp = async data => {
    setLoading(true);

    try {
      const captcha = await refCaptcha.current.execute();
      const resp = await otpServices.verify({
        captcha: captcha,
        phone: phone,
        otp: data.otp
      });
      if (resp.success) {
        await onAddPhone({ ...resp.data, otp: data.otp });
      } else {
        toast.error(resp.error?.message);
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  const onAddPhone = async data => {
    const resp = await userServices.addPhone({
      phone: phone,
      otp: data.otp,
      otp_verify: data.otp_verify
    });

    if (resp.success) {
      toast.success(resp.data.message);
      reloadSelf();
      onClose();
      setOpenUpdateInfo(false);
    } else {
      toast.error(resp.error.message);
    }
  };

  return (
    <>
      <Popup
        open={open}
        onClose={onClose}
        width="380px"
        type={!isMobile ? PopupType.center : PopupType.pinBottom70Percent}
        height={!isMobile ? '' : '100%'}
        headerConfig={{ title: 'Xác thực OTP' }}
        body={
          <>
            <OTPWrapper>
              <Form onSubmit={handleSubmit(verifyOtp)} id="otp">
                <p className="notice-otp">
                  Bạn sẽ nhận được mã OTP qua{' '}
                  <span className="special">cuộc gọi đến số {phone}</span>. Hãy
                  kiểm tra tin nhắn <span className="special">SMS, Zalo</span>
                </p>

                <OTPInput
                  onChange={v => setValue('otp', v)}
                  value={getValues('otp')}
                  error={errors?.otp?.message}
                  register={register('otp', {
                    required: 'Thiếu mã OTP',
                    validate: value => value.length == 6 || 'OTP phải đủ 6 số'
                  })}
                />

                <OTPCountdown>
                  {counter > 0 ? (
                    <span>Gửi lại mã ({counter})</span>
                  ) : (
                    <button type="button" onClick={reSendOTP}>
                      Gửi lại mã
                    </button>
                  )}
                </OTPCountdown>
              </Form>
            </OTPWrapper>
          </>
        }
        footer={
          <Button
            disabled={loading}
            variant={ButtonVariant.solidBlue}
            type="submit"
            form="otp"
          >
            Xác thực OTP
          </Button>
        }
      />

      <ReCaptcha ref={refCaptcha} executeOnLoad />
    </>
  );
};
