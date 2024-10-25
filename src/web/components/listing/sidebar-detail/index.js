import { Button, ButtonVariant } from '@/components/common/form';
import {
  ButtonWrapper,
  Buttons,
  DetailBodyMain,
  DetailBlock,
  DetailBody,
  DetailCompany,
  DetailHeader,
  DetailSalary,
  DetailTitle,
  Divider,
  JobDescription,
  Loading,
  NoteService,
  ParameterItem,
  ParameterList,
  ParameterListWrapper,
  SidebarDetailWrapper,
  TimeAndLocation,
  WarningWrapper
} from './style';
import { useEffect, useRef, useState } from 'react';
import { classifiedServices } from '@/services';
import {
  copyToClipboard,
  dateServiceEndExpired,
  formatDate,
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
import { Constant } from '@/resources';
import ShareButton from '@/components/common/share-button';
import Link from 'next/link';
import { trackingContact } from '@/utils/listing';
import { ParameterIcon } from '../modal-detail/style';
import PostDetailWarning from '@/components/post-detail-warning';
import { TooltipApply, WrapperTooltipApply } from '../style';
import ReportViolation from '@/components/post-detail/report-violation';
import OrganizationInfo from './organization-info';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

// TODO: Remove skills, benefits. Khi nào api fix thì sẽ xóa đoạn remove này.
const notRenderParams = [
  'Chứng chỉ, kỹ năng',
  'Các quyền lợi khác',
  'Tên công ty',
  'Nhà tuyển dụng'
];
export const SidebarDetail = ({
  detail,
  loadingDetail,
  onClose,
  onApply,
  pushApplyGA,
  onChat,
  pushChatGA,
  categoryConfig,
  loadingApply,
  refTooltip,
  openTooltip,
  onOpenFormReport,
  jobConfig
}) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds, jobseeker }
    },
    dispatch
  } = useAppContext();

  const [userInfo, setUserInfo] = useState({});
  const [leftParams, setLeftParams] = useState([]);
  const [rightParams, setRightParams] = useState([]);
  const [liked, setLiked] = useState(false);

  const headerRef = useRef(null);

  useEffect(() => {
    if (detail) {
      getDetailUser();

      if (detail.parameters) {
        const params = detail.parameters?.filter(
          p => notRenderParams.includes(p.label) === false
        );

        const length = params.length;
        const sliceIndex = length % 2 === 0 ? length / 2 : length / 2 + 1;
        setLeftParams(params.slice(0, sliceIndex));
        setRightParams(params.slice(sliceIndex));
      }
    }
  }, [detail]);

  useEffect(() => {
    if (detail) {
      setLiked(favoriteClassifieds.includes(detail.id));
    }
  }, [detail, favoriteClassifieds]);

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
        copyToClipboard(item.textContent);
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
    trackingContact(detail.id);
    copyToClipboard(userInfo.phone);
    toast.success('Đã sao chép số điện thoại');
  };

  const onLike = () => {
    // Tạm thời đóng chức năng 'Thích Tin'
    // liked
    //   ? deleteFavoriteClassified(detail.id, authorized, dispatch)
    //   : addFavoriteClassified(detail.id, authorized, dispatch);

    toastUnimplementFeature();
  };

  const onReport = () => {
    toastUnimplementFeature();
  };

  const handleWithServiceEnd = nextFunction => {
    if (dateServiceEndExpired(detail.service_end)) {
      toast.warning(Constant.post_detail.service_end);
    } else {
      nextFunction();
    }
  };

  if (loadingDetail) {
    return (
      <SidebarDetailWrapper>
        <Loading>
          <div className="block-spinner" />
        </Loading>
      </SidebarDetailWrapper>
    );
  }

  const bodyMaxHeight = `calc(100vh - 20px - ${
    headerRef.current?.clientHeight || 0
  }px)`;

  return (
    <SidebarDetailWrapper>
      <DetailHeader ref={headerRef}>
        <DetailCompany>
          {detail.is_verify && detail.organization ? (
            <>
              {detail.organization.logo && (
                <img
                  className="avatar"
                  src={detail.organization.logo}
                  alt="Company"
                  width={32}
                  height={32}
                />
              )}
              <span className="company-name">{detail.organization.name}</span>
            </>
          ) : (
            <>
              {detail.business && !detail.is_outdate ? (
                <>
                  {detail.business.image && (
                    <img
                      className="avatar"
                      src={detail.business.image}
                      alt="Company"
                      width={32}
                      height={32}
                    />
                  )}
                  <span className="company-name">{detail.business.name}</span>
                </>
              ) : (
                <span className="company-name">Nhà tuyển dụng cá nhân</span>
              )}
            </>
          )}

          <button className="close" type="button" onClick={onClose}>
            <img src="/icons/x-button-gray.svg" alt="" />
          </button>
        </DetailCompany>

        <div>
          <DetailTitle>
            <Link href={detail.url} target="_blank">
              {detail.title}
            </Link>
          </DetailTitle>
        </div>
        <DetailSalary>{detail.price_display}</DetailSalary>

        <TimeAndLocation>
          <div className="item">
            <img
              src="/icons/location.svg"
              width={16}
              height={16}
              alt="location"
            />
            <span>{detail.location}</span>
          </div>

          <div className="item">
            <img src="/icons/clock.svg" width={16} height={16} alt="clock" />
            <span>{detail.publish_display}</span>
          </div>
        </TimeAndLocation>

        <Buttons>
          <WrapperTooltipApply>
            <Button
              variant={ButtonVariant.solidGreen}
              onClick={() => {
                pushApplyGA();
                handleWithServiceEnd(onApply);
              }}
              disabled={loadingApply}
            >
              Ứng tuyển ngay
            </Button>
            {openTooltip && !jobseeker && (
              <TooltipApply ref={refTooltip}>
                <span>🌟 Tạo hồ sơ thông minh với AI</span>
              </TooltipApply>
            )}
          </WrapperTooltipApply>

          {!detail.is_anonymous && allowChat && (
            <button
              className="default"
              onClick={() => {
                pushChatGA();
                handleWithServiceEnd(onChat);
              }}
              type="button"
            >
              <img alt="Chat" src="/icons/chat.svg" />
            </button>
          )}

          <a
            href={
              dateServiceEndExpired(detail.service_end)
                ? 'javascript:;'
                : `tel:${userInfo.phone}`
            }
          >
            <button
              className="default"
              onClick={() => {
                pushCallGA();
                handleWithServiceEnd(onCopyPhone);
              }}
              type="button"
            >
              <img alt="Call" src="/icons/phone.svg" />
            </button>
          </a>

          <div className="default">
            <ShareButton detail={detail} />
          </div>
        </Buttons>
      </DetailHeader>

      <DetailBody className="mb-scroll-y" maxHeight={bodyMaxHeight}>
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

            <ParameterListWrapper>
              <ParameterList>
                {leftParams?.map((item, index) => (
                  <ParameterItem key={index}>
                    <ParameterIcon position={item.pos} />
                    <span className="label">{item.label}</span>
                    <span className="value">{item.value}</span>
                  </ParameterItem>
                ))}
              </ParameterList>

              <ParameterList>
                {rightParams?.map((item, index) => (
                  <ParameterItem key={index}>
                    <ParameterIcon position={item.pos} />
                    <span className="label">{item.label}</span>
                    <span className="value">{item.value}</span>
                  </ParameterItem>
                ))}
              </ParameterList>
            </ParameterListWrapper>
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
                <h4>Mô tả nơi làm việc</h4>
                <ImageSlider images={detail.images} />
              </DetailBlock>
            </>
          )}
          {/* <ButtonWrapper>
            <Button onClick={onLike} mobileSize="medium">
              <img alt="save" src="/icons/favorite.svg" />
              <span>{liked ? 'Đã lưu tin' : 'Lưu tin'}</span>
            </Button>

            <Button onClick={onReport} mobileSize="medium">
              <img alt="report" src="/icons/report.svg" />
              <span>Báo vi phạm</span>
            </Button>
          </ButtonWrapper> */}
          {/* Báo cáo vi phạm */}
          <ReportViolation
            detail={detail || {}}
            isOnlyContent={true}
            openWithContent={onOpenFormReport}
          />
          {detail.is_verify && detail.organization && (
            <OrganizationInfo
              data={detail.organization || {}}
              jobConfig={jobConfig}
            />
          )}
        </DetailBodyMain>

        {/* {detail.seo_meta?.footer && (
          <WarningWrapper>
            <PostDetailWarning data={detail.seo_meta.footer} />
          </WarningWrapper>
        )} */}
      </DetailBody>
    </SidebarDetailWrapper>
  );
};
