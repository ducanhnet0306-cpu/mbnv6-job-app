import Popup, { PopupType } from '@/components/common/popup';
import { jobseekerServices, recruiterServices, userServices } from '@/services';
import React, { Fragment, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import {
  ButtonWrapper,
  CallButton,
  CompanyName,
  ContactContent,
  ContactInput,
  ContactWrapper,
  Divider,
  Gender,
  InputDivider,
  PersonalInfo,
  TagDisplayWrapper,
  TagItem,
  TextDisplayWrapper,
  TotalView,
  WrapperInfo,
  WrapperPopup
} from './style';
import { useAppContext } from '@/context';
import {
  AvatarBackground,
  CandidateInfo,
  CandidatesInfoWrapper,
  DateItem,
  ImageWrapper,
  InfoTop,
  ViewJob
} from '../../style';
import { GoodCandidateBadge } from '@/components/dashboard/candidates/views/style';
import { Badge, FullName } from '@/components/dashboard/candidates/style';
import { RowItem } from '@/components/jobseeker-box/style';
import {
  copyToClipboard,
  getCandidateLocationDetail,
  getCoverBackgroundColor,
  numberWithDots,
  toVnDate
} from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { getCandidateGA } from '@/utils/ga';
import { Constant, Resources } from '@/resources';
import { ConfirmViewModal } from '@/components/view-candidate-payment/confirm-view';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { storage } from '@/browser/storage';

const SuggestionCandidateInfo = props => {
  const { onClose, open, userId, jobConfig, citiesConfig } = props;

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const {
    state: {
      common: { isMobile },
      user: { authorized }
    }
  } = useAppContext();

  const [detail, setDetail] = useState();
  const [totalView, setTotalView] = useState();
  const [openConfirmView, setOpenConfirmView] = useState(false);
  const [openBuyView, setOpenBuyView] = useState(false);

  useEffect(() => {
    if (userId) {
      getDetail(userId);
    }
  }, [userId]);

  useEffect(() => {
    if (authorized) {
      getTotalView();
    }
  }, [authorized]);

  const getDetail = async id => {
    const resp = await jobseekerServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error.message);
    }
  };

  const getTotalView = async () => {
    const resp = await recruiterServices.getAvailableQuantity();
    if (resp.success) {
      setTotalView(resp.data.total);
    }
  };
  const name = detail?.full_name?.trim().split(' ');
  const firstLetter = name && name[name?.length - 1].charAt(0);
  const bgColor = getCoverBackgroundColor(detail?.user_id);

  const getJobName = id => jobConfig.job_types.find(i => i.id === id)?.name;

  const education = id => jobConfig.education.find(i => i.id === id)?.name;

  const experience = id => jobConfig.experience.find(i => i.id === id)?.name;

  const gender = getJobConfigValue('gender', detail?.gender);

  const jobTypes =
    detail?.job_types?.map(i => getJobConfigValue('job_types', i)) || [];

  const trackingUnlockCandidate = () => {
    dataLayer.push({
      event: 'unlock_candidate_profile',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const onUnlockCandidate = async () => {
    trackingUnlockCandidate();

    if (authorized) {
      if (totalView > 0) {
        const hiddenConfirmView = storage.getCache(
          Constant.storageKey.hiddenConfirmViewCandidate
        );
        if (hiddenConfirmView) {
          unlockCandidate();
        } else {
          setOpenConfirmView(true);
        }
      } else {
        setOpenBuyView(true);
      }
    } else {
      router.push(Resources.mbnPages.login(router.asPath));
    }
  };

  const unlockCandidate = async () => {
    const params = { jobseeker_id: detail.user_id };
    const resp = await recruiterServices.unlockCandidate(params);
    if (resp.success) {
      trackingViewCandidate();
      getDetail(userId);
      toast.success('Mở khóa thông tin liên hệ thành công');
    } else {
      toast.error(resp.error.message);
    }
  };

  const onCopy = (value, toastMsg) => {
    copyToClipboard(value);
    toast.info(toastMsg);
  };

  const trackingCallCandidate = () => {
    dataLayer.push({
      event: 'click_call_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const onChat = () => {
    trackingChatCandidate();
    openChat();
  };

  const trackingChatCandidate = () => {
    dataLayer.push({
      event: 'click_chat_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const openChat = () => {
    window.open(
      Resources.pages.chat({
        user_id: detail.user_id,
        classified_id: 0
      })
    );
  };

  const trackingViewCandidate = () => {
    dataLayer.push({
      event: 'view_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const onReload = () => {
    getTotalView();
    getAccount();
  };

  const getAccount = async () => {
    const resp = await userServices.getAccount();
    if (resp.success) {
      dispatch({
        type: userAction.SET_ACCOUNT,
        payload: { account: resp.data }
      });
    }
  };

  const Input = ({ locked, verified, label, value, onCopy }) => {
    if (!locked && !value) return null;
    return (
      <ContactInput locked={locked}>
        <div className="label">
          <span>{label}</span>
          {verified && <span className="verified">Đã xác thực</span>}
        </div>

        {locked ? (
          <div className="locked">
            <img alt="" src="/icons/locked.svg" width={20} height={20} />
            <span>Mua hồ sơ để mở khóa</span>
          </div>
        ) : (
          <div className="unlocked">
            <div className="input">
              <span>{value}</span>
              <img
                alt=""
                src="/icons/copy.svg"
                width={20}
                height={20}
                onClick={onCopy}
              />
            </div>
            <InputDivider />
          </div>
        )}
      </ContactInput>
    );
  };

  const TextDisplay = ({ label, value }) => (
    <TextDisplayWrapper>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </TextDisplayWrapper>
  );

  const TagDisplay = ({ label, values }) => (
    <TagDisplayWrapper>
      <div className="label">{label}</div>
      <div className="value">
        {values?.map(v => (
          <Fragment key={v}>{v && <TagItem>{v}</TagItem>}</Fragment>
        ))}
      </div>
    </TagDisplayWrapper>
  );

  const renderBody = useMemo(() => {
    return (
      <>
        {detail && (
          <WrapperPopup>
            <WrapperInfo>
              <ImageWrapper mobile={isMobile}>
                {detail.avatar ? (
                  <img className="avatar" src={detail.avatar} alt="avatar" />
                ) : (
                  <AvatarBackground bgColor={bgColor} mobile={isMobile}>
                    <span>{firstLetter.toUpperCase()}</span>
                  </AvatarBackground>
                )}

                {detail?.is_satisfied && (
                  <GoodCandidateBadge>
                    <img src="/icons/good-candidate.svg" alt="" />
                    <span className="name">Hồ sơ tốt</span>
                  </GoodCandidateBadge>
                )}
              </ImageWrapper>

              <CandidateInfo mobile={false}>
                <FullName>{detail.full_name}</FullName>

                <Badge item={detail} />

                <ViewJob>
                  <DateItem isFillIcon={true}>
                    <span className="icon"></span>
                    <span className="title">
                      {toVnDate(detail?.changed_at)}
                    </span>
                  </DateItem>
                  <RowItem>
                    <img
                      alt=""
                      src="/icons/eye-fill.svg"
                      width={16}
                      height={16}
                    />
                    <span className="title">
                      {numberWithDots(detail.view || 0)} lượt xem
                    </span>
                  </RowItem>
                </ViewJob>
              </CandidateInfo>
            </WrapperInfo>

            <ContactWrapper>
              <ContactContent>
                <h3 className="contact-title">Liên hệ với tôi qua</h3>

                <Input
                  label="Số điện thoại"
                  value={detail.phone}
                  locked={!detail.is_paid}
                  verified
                  onCopy={() =>
                    onCopy(detail.phone, 'Đã sao chép số điện thoại')
                  }
                />

                <Input
                  label="Email"
                  value={detail.email}
                  locked={!detail.is_paid}
                  onCopy={() => onCopy(detail.email, 'Đã sao chép email')}
                />

                {!detail.is_paid && (
                  <>
                    {totalView > 0 && (
                      <TotalView>* Bạn có {totalView} lượt xem hồ sơ</TotalView>
                    )}
                  </>
                )}
              </ContactContent>
            </ContactWrapper>

            <PersonalInfo>
              <span className="title">Thông tin cá nhân</span>

              <Divider />

              <Gender>
                <div className="item">
                  <TextDisplay label="Giới tính" value={gender} />
                </div>

                <div className="item">
                  <TextDisplay label="Độ tuổi" value={detail.age} />
                </div>
              </Gender>

              {detail.education && (
                <TextDisplay
                  label="Trình độ học vấn"
                  value={education(detail.education)}
                />
              )}

              {detail.locations?.length > 0 && (
                <TagDisplay
                  label="Khu vực muốn làm việc"
                  values={getCandidateLocationDetail(
                    detail.locations,
                    citiesConfig
                  )}
                />
              )}

              <TagDisplay label="Ngành nghề ứng tuyển" values={jobTypes} />
            </PersonalInfo>
            <PersonalInfo>
              <span className="title">Kinh nghiệm làm việc của tôi</span>

              <Divider />

              {detail.experience && (
                <TextDisplay
                  label="Số năm kinh nghiệm"
                  value={experience(detail.experience)}
                />
              )}

              {detail.skills && (
                <TextDisplay label="Mô tả năng lực" value={detail.skills} />
              )}

              {detail.has_experience && (
                <>
                  {detail.experiences &&
                    detail.experiences.map((item, index) => (
                      <Fragment key={index}>
                        {item.company_name && (
                          <CompanyName>
                            {index + 1}. {item.company_name}
                          </CompanyName>
                        )}

                        {(item.start_date || item.end_date) && (
                          <TextDisplay
                            label="Thời gian làm việc"
                            value={`${formatDate(
                              item.start_date,
                              'MM/yyyy'
                            )} - ${formatDate(item.end_date, 'MM/yyyy')}`}
                          />
                        )}

                        {item.position && (
                          <TextDisplay
                            label="Chức vụ"
                            value={getJobConfigValue(
                              'jobseeker_position',
                              item.position
                            )}
                          />
                        )}

                        {item.description && (
                          <TextDisplay
                            label="Công việc phụ trách chính"
                            value={item.description}
                          />
                        )}
                      </Fragment>
                    ))}
                </>
              )}
            </PersonalInfo>
          </WrapperPopup>
        )}
      </>
    );
  }, [detail]);

  const renderFooter = useMemo(() => {
    return (
      <>
        {detail?.is_paid ? (
          <ButtonWrapper>
            <Button variant={ButtonVariant.outline} onClick={onChat}>
              <img
                alt=""
                src="/icons/message-solid-blue.svg"
                width={20}
                height={20}
              />
              <span>Nhắn tin</span>
            </Button>

            {isMobile && (
              <CallButton onClick={trackingCallCandidate}>
                <a href={`tel:${detail.phone}`}>Gọi ngay</a>
              </CallButton>
            )}
          </ButtonWrapper>
        ) : (
          <Button variant={ButtonVariant.solidBlue} onClick={onUnlockCandidate}>
            <img alt="" src="/icons/locked-white.svg" width={20} height={20} />
            <span>Mở khóa hồ sơ</span>
          </Button>
        )}
      </>
    );
  }, [detail, isMobile]);
  return (
    <>
      <Popup
        open={open}
        onClose={onClose}
        scrollBody
        type={PopupType.subModal}
        closeWhenClickOutside={openBuyView || openConfirmView ? false : true}
        width="552px"
        headerConfig={{ title: 'Hồ sơ ứng viên' }}
        body={renderBody}
        footer={renderFooter}
      />

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại hồ sơ"
          successCallback={onReload}
          totalView={totalView}
          isSubModal
        />
      )}

      {openConfirmView && (
        <ConfirmViewModal
          quantity={totalView}
          onConfirm={unlockCandidate}
          onClose={() => setOpenConfirmView(false)}
          openConfirmView={openConfirmView}
        />
      )}
    </>
  );
};

export default SuggestionCandidateInfo;
