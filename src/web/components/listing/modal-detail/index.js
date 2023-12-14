import { Button, ButtonVariant } from '@/components/common/form';
import {
  Backdrop,
  ButtonWrapper,
  Buttons,
  DetailBlock,
  DetailBody,
  DetailCompany,
  DetailHeader,
  DetailSalary,
  DetailTitle,
  Divider,
  JobDescription,
  Loading,
  ParameterItem,
  ParameterList,
  ModalDetailWrapper,
  TimeAndLocation,
  ModalDetailContent,
  DetailOverview,
  CloseButton,
  ModalDetailDialog,
  CreatorWrapper,
  NoteService,
  DetailBodyMain
} from './style';
import { useEffect, useRef, useState } from 'react';
import { classifiedServices } from '@/services';
import {
  bodyOverflow,
  copyPhone,
  formatDate,
  toVnDate,
  toastUnimplementFeature
} from '@/utils/common';
import { toast } from 'react-toastify';
import { getDetailListingGA } from '@/utils/ga';
import { ImageSlider } from './cover-slider';
import { useAppContext } from '@/context';
import {
  addFavoriteClassified,
  deleteFavoriteClassified
} from '@/utils/favorites';
import { SplitLine } from '@/components/common';
import { Constant, Resources } from '@/resources';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

// TODO: Remove skills, benefits. Khi nào api fix thì sẽ xóa đoạn remove này.
const notRenderParams = [
  'Chứng chỉ, kỹ năng',
  'Các quyền lợi khác',
  'Tên công ty',
  'Nhà tuyển dụng'
];
export const ModalDetail = ({
  detail,
  loadingDetail,
  onClose,
  onApply,
  onChat,
  categoryConfig,
  loadingApply
}) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds }
    },
    dispatch
  } = useAppContext();

  const [userInfo, setUserInfo] = useState({});
  const [params, setParams] = useState([]);
  const [liked, setLiked] = useState(false);
  const [scrollOver, setScrollOver] = useState(false);

  const pinnedRef = useRef();

  useEffect(() => {
    bodyOverflow(true);
    return () => bodyOverflow(false);
  }, []);

  useEffect(() => {
    if (detail) {
      getDetailUser();

      if (detail.parameters) {
        const params = detail.parameters?.filter(
          p => notRenderParams.includes(p.label) === false
        );
        setParams(params);
      }
    }
  }, [detail]);

  useEffect(() => {
    if (detail) {
      setLiked(favoriteClassifieds.includes(detail.id));
    }
  }, [detail, favoriteClassifieds]);

  const onScroll = event => {
    // 50px height ModalDetailDialog bị trừ đi.
    const offset = 50;
    const pinnedOffset = pinnedRef.current?.offsetTop + offset;
    if (event.target.scrollTop > pinnedOffset) {
      setScrollOver(true);
    } else {
      setScrollOver(false);
    }
  };

  const getDetailUser = async () => {
    const contact = {
      full_name: detail.contact_name,
      phone: detail.phone,
      post_hidden_microsite: true
    };
    if (!detail.is_anonymous && detail.user_id > 0) {
      const res = await classifiedServices.getProfile({ id: detail.user_id });
      if (res.success && detail.phone == res.data.phone) {
        setUserInfo({ ...contact, ...res.data });
      } else {
        setUserInfo({ ...contact });
      }
    } else {
      setUserInfo({ ...contact });
    }
  };

  const showPhoneHandle = child => {
    child.querySelectorAll('span').forEach(item => {
      if (item.dataset.phone) {
        item.innerText = item.dataset.phone;
        copyPhone(item);
      }
      if (item.classList.value == 'tool-tips') {
        item.classList.add('show');
        setTimeout(() => {
          item.classList.remove('show');
        }, 6000);
      }
    });
  };

  const detectPhone = el => {
    let f = false;
    if (!el) return f;
    el.querySelectorAll('div.phone-wrapper').forEach(child => {
      child.onclick = () => {
        showPhoneHandle(child);
      };
      f = true;
    });
    return f;
  };

  const pushCallGA = () => {
    const data = {
      event: 'click_call',
      ...getDetailListingGA(detail, categoryConfig)
    };
    dataLayer.push(data);
  };

  const onCopyPhone = () => {
    pushCallGA();

    navigator.clipboard.writeText(userInfo.phone);
    toast.success('Đã sao chép số điện thoại');
  };

  const onLike = () => {
    liked
      ? deleteFavoriteClassified(detail.id, authorized, dispatch)
      : addFavoriteClassified(detail.id, authorized, dispatch);
  };

  const onShare = () => {
    toastUnimplementFeature();
  };

  const onReport = () => {
    toastUnimplementFeature();
  };

  const avatar = userInfo.image_url ?? Resources.images.defaultAvatar;

  const renderDetail = () => (
    <>
      <DetailHeader>
        <CloseButton type="button" onClick={onClose}>
          <img src="/icons/x-button-gray.svg" alt="" />
        </CloseButton>

        <DetailOverview>
          <DetailCompany>
            {detail.job_company_name ? (
              <>
                {detail.job_company_avatar && (
                  <img
                    className="avatar"
                    src={detail.job_company_avatar}
                    alt="Company"
                    width={48}
                    height={48}
                  />
                )}

                <span className="company-name">{detail.job_company_name}</span>
              </>
            ) : (
              <span className="company-name">Nhà tuyển dụng cá nhân</span>
            )}
          </DetailCompany>

          <DetailTitle>{detail.title}</DetailTitle>
          <DetailSalary>{detail.price_display}</DetailSalary>

          <TimeAndLocation>
            <div className="item">
              <img src="/icons/location.svg" width={16} height={16} />
              <span>{detail.location}</span>
            </div>

            {(detail.job_submission_expired || detail.service_end) && (
              <div className="item">
                <img
                  src="/icons/submission-expired.svg"
                  width={16}
                  height={16}
                />
                <span>Hạn nộp hồ sơ:</span>
                <span>
                  {toVnDate(
                    detail.job_submission_expired || detail.service_end
                  )}
                </span>
              </div>
            )}
          </TimeAndLocation>
        </DetailOverview>

        <Buttons isFixed={scrollOver}>
          {!detail.is_anonymous && (
            <Button
              variant={ButtonVariant.solidGreen}
              onClick={onApply}
              disabled={loadingApply}
            >
              Ứng tuyển ngay
            </Button>
          )}

          {!detail.is_anonymous && allowChat && (
            <button className="default" onClick={onChat} type="button">
              <img alt="Chat" src="/icons/chat.svg" />
            </button>
          )}

          <a href={`tel:${userInfo.phone}`}>
            <button className="default" onClick={onCopyPhone} type="button">
              <img alt="Call" src="/icons/phone.svg" />
            </button>
          </a>
        </Buttons>

        <div ref={pinnedRef} />
      </DetailHeader>

      <SplitLine heightDesktop={0} heightMobile={16} bgrcolor="transparent" />

      <DetailBody>
        {/* Mobile hiển thị kiểu khác desktop nên k render từ api resp được. */}
        {detail.message && (
          <NoteService>
            <div className="desktop-wrapper">
              <img src="/images/timetable.png" alt="" />
              <div>
                <p className="title">
                  Tin bạn đang xem đã hết hạn dịch vụ từ{' '}
                  <span className="service-end">
                    {formatDate(
                      detail.service_end,
                      Constant.dateFormat.serviceExpired
                    )}
                    .
                  </span>
                </p>

                <p className="sub-title pc-only">
                  Có thể việc làm này đã không còn tuyển dụng.
                </p>
              </div>
            </div>

            <p className="sub-title mobile-only">
              Có thể việc làm này đã không còn tuyển dụng.
            </p>
          </NoteService>
        )}

        <DetailBodyMain>
          <DetailBlock>
            <h3>Thông tin cơ bản</h3>

            <ParameterList>
              {params?.map((item, index) => (
                <ParameterItem key={index}>
                  <span className="label">{item.label}</span>
                  <span className="value">{item.value}</span>
                </ParameterItem>
              ))}
            </ParameterList>
          </DetailBlock>

          <Divider />

          <DetailBlock>
            <h3>Mô tả công việc</h3>
            <JobDescription
              dangerouslySetInnerHTML={{ __html: detail.body }}
              ref={detectPhone}
            />
          </DetailBlock>

          {detail.job_skills && (
            <>
              <Divider />

              <DetailBlock>
                <h3>Yêu cầu ứng viên</h3>
                <JobDescription
                  dangerouslySetInnerHTML={{ __html: detail.job_skills }}
                />
              </DetailBlock>
            </>
          )}

          {detail.job_benefits && (
            <>
              <Divider />

              <DetailBlock>
                <h3>Quyền lợi</h3>
                <JobDescription
                  dangerouslySetInnerHTML={{ __html: detail.job_benefits }}
                />
              </DetailBlock>
            </>
          )}

          {detail.images?.length > 0 && (
            <>
              <Divider />

              <DetailBlock>
                <h3>Mô tả nơi làm việc</h3>
                <ImageSlider images={detail.images} />
              </DetailBlock>
            </>
          )}

          <ButtonWrapper>
            <Button onClick={onLike} mobileSize="medium">
              <img alt="save" src="/icons/favorite.svg" />
              <span>{liked ? 'Đã lưu tin' : 'Lưu tin'}</span>
            </Button>
            <Button onClick={onShare} mobileSize="medium">
              <img alt="share" src="/icons/share-arrow.svg" />
              <span>Chia sẻ</span>
            </Button>
            <Button onClick={onReport} mobileSize="medium">
              <img alt="report" src="/icons/report.svg" />
              <span>Báo vi phạm</span>
            </Button>
          </ButtonWrapper>
        </DetailBodyMain>
      </DetailBody>

      <Divider />

      <CreatorWrapper isButtonFixed={scrollOver}>
        {detail.job_company_name ? (
          <>
            <h3>Thông tin doanh nghiệp</h3>
            <div className="info">
              {detail.job_company_avatar && (
                <img alt="" src={detail.job_company_avatar} />
              )}
              <span>{detail.job_company_name}</span>
            </div>
          </>
        ) : (
          <>
            <h3>Thông tin người đăng</h3>
            <div className="info">
              <img alt="" src={avatar} />
              <span>{userInfo.full_name}</span>
            </div>
          </>
        )}
      </CreatorWrapper>
    </>
  );

  const renderLoading = () => (
    <Loading>
      <div className="block-spinner" />
    </Loading>
  );

  return (
    <>
      <Backdrop />

      <ModalDetailWrapper onScroll={onScroll}>
        <ModalDetailDialog>
          <ModalDetailContent>
            {loadingDetail ? renderLoading() : renderDetail()}
          </ModalDetailContent>
        </ModalDetailDialog>
      </ModalDetailWrapper>
    </>
  );
};
