import { Button, ButtonVariant } from '@/components/common/form';
import {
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
  TimeAndLocation,
  DetailOverview,
  CloseButton,
  CreatorWrapper,
  DetailBodyMain,
  ParameterIcon,
  WarningContainer,
  BodyWrapper,
  ContentBoxPartner,
  MoreOptions,
  Option,
  BlockTime
} from './style';
import { useEffect, useMemo, useRef, useState } from 'react';
import { classifiedServices } from '@/services';
import {
  bodyOverflow,
  copyToClipboard,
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
import {
  PartnerBadgeWrapper,
  PartnerDescriptionCard,
  SplitLine
} from '@/components/common';
import { Constant, Resources } from '@/resources';
import Popup, { PopupType } from '@/components/common/popup';
import ShareButton from '@/components/common/share-button';
import { trackingContact } from '@/utils/listing';
import {
  BadgeLoyal,
  ContentWrapper,
  NameWrapper,
  NoteService,
  NoteServiceWrapper
} from '@/components/post-detail/style';
import { TooltipApply, TooltipCopy, WrapperTooltipApply } from '../style';
import ReportViolation from '@/components/post-detail/report-violation';
import OrganizationInfo from '@/components/common/organization-info';
import { getEncryptedPhone } from '@/utils/detail';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import Link from 'next/link';
import { ViewBoxSuggest } from '@/components/post-detail';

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
  pushApplyGA,
  onChat,
  pushChatGA,
  categoryConfig,
  loadingApply,
  openApply,
  openWarningInvalidInfo,
  refTooltip,
  openTooltip,
  onOpenFormReport,
  jobConfig,
  onShowContact
}) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds, jobseeker, self }
    }
  } = useAppContext();

  const [userInfo, setUserInfo] = useState({});
  const [params, setParams] = useState([]);
  const [liked, setLiked] = useState(false);
  const [scrollOver, setScrollOver] = useState(false);

  const [phoneDetail, setPhoneDetail] = useState('');
  const [expand, setExpand] = useState(false);
  const [showShareMethod, setShowShareMethod] = useState(false);
  const [showTooltipCopy, setShowTooltipCopy] = useState(false);

  const pinnedRef = useRef();
  const expandRef = useRef();

  const isJobDelete = useMemo(() => detail?.is_job_delete || false, [detail]);

  useEffect(() => {
    bodyOverflow(true);
    return () => bodyOverflow(false);
  }, []);

  useOnClickOutside(expandRef, () => {
    if (expand) {
      setExpand(false);
    }
  });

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

  useEffect(() => {
    let timer = null;
    if (showTooltipCopy) {
      timer = setTimeout(() => {
        setShowTooltipCopy(false);
      }, 4000);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [showTooltipCopy]);

  const getPhoneDetail = async () => {
    const phone =
      detail.phone ||
      (await getEncryptedPhone(detail.id, detail.phone_enc, self?.id));
    setPhoneDetail(phone);

    return phone;
  };

  const onScroll = event => {
    const pinnedOffset = pinnedRef.current?.offsetTop;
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
      if (res.success && res.data.post_hidden_microsite === false) {
        res.data.full_name = contact.full_name;
        setUserInfo({
          ...contact,
          ...res.data
        });
        return;
      }
    }
    setUserInfo(contact);
  };

  const showPhoneHandle = child => {
    // if (!authorized) {
    //   if (!onShowContact()) {
    //     return;
    //   }
    // }

    child.querySelectorAll('span').forEach(async item => {
      if (item.dataset.phone) {
        item.innerText = item.dataset.phone;
        copyToClipboard(item.textContent);
        trackingContact(
          detail.id,
          detail.user_id,
          Constant.tracking_contact_type.call
        );
      } else if (item.dataset.phoneEnc) {
        const phone = await getEncryptedPhone(
          detail.id,
          item.dataset.phoneEnc,
          self?.id
        );
        if (phone) {
          item.innerText = phone;
          copyToClipboard(item.textContent);
        }
        trackingContact(
          detail.id,
          detail.user_id,
          Constant.tracking_contact_type.call
        );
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
        handleWithServiceEnd(() => showPhoneHandle(child));
      };
      f = true;
    });
    return f;
  };

  const pushCallGA = () => {
    dataLayer.push({
      event: 'apply_success',
      jobseeker_id: jobseeker?.user_id ?? null,
      jobseeker_g: jobseeker?.gender ?? null,
      jobseeker_a: jobseeker?.age ?? null,
      user_id: self?.id ?? null,
      post_id: detail?.id ?? null,
      title: detail?.title ?? null,
      jobtype_id: detail?.job_types[0] ?? null,
      city_id: detail?.city_id ?? null,
      ward_id: detail?.ward_id ?? null,
      org_id: detail?.organization ? detail?.organization?.id : null,
      org_name: detail?.organization ? detail?.organization?.name : null,
      position: 0,
      services: [detail.service_id],
      days: calculateDaysDifference(detail?.service_start),
      action: 'call'
    });
  };

  const calculateDaysDifference = dateString => {
    const target = new Date(dateString);
    const now = new Date();

    // Tính chênh lệch milliseconds
    const diffInMs = now - target;

    // Convert sang ngày
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    return diffInDays;
  };

  const onClickPhone = async () => {
    // if (!authorized) {
    //   if (!onShowContact()) {
    //     return;
    //   }
    // }

    if (!phoneDetail) {
      trackingContact(
        detail.id,
        detail.user_id,
        Constant.tracking_contact_type.call
      );
    }

    let phone = phoneDetail;
    if (!phone) {
      phone = await getPhoneDetail();
    }

    copyToClipboard(phone);
    setShowTooltipCopy(true);

    window.location.href = `tel:${phone}`;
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

  const avatar = userInfo.image_url ?? Resources.images.defaultAvatar;

  const handleWithServiceEnd = nextFunction => {
    if (!detail.allow_apply) {
      toast.warning(Constant.post_detail.service_end);
    } else {
      nextFunction();
    }
  };

  const LIST_TIME = [
    { label: 'Ngày bắt đầu', field: 'service_start_display' },
    { label: 'Ngày hết hạn', field: 'service_end_display' },
    { label: 'Mã tin', field: 'id' }
  ];

  const orgType = detail?.organization?.is_partner
    ? 'partner'
    : detail?.organization?.org_level == 3
    ? 'level3'
    : '';

  const renderDetail = () => (
    <BodyWrapper isButtonFixed={scrollOver}>
      <CloseButton type="button" onClick={onClose}>
        <img src="/icons/x-button-gray.svg" alt="" />
      </CloseButton>
      <DetailHeader>
        <DetailOverview>
          <DetailTitle>{detail.title}</DetailTitle>
          <PartnerBadgeWrapper
            isVerifiedPartner={detail?.organization?.is_partner}
            orgType={orgType}
            isListing={true}
          >
            {detail.organization?.name && (
              <DetailCompany className={`${orgType}`}>
                <span className={`company-name ${orgType}`}>
                  {detail.organization?.name}
                </span>
                {orgType == 'level3' && (
                  <img
                    className="icon-verify"
                    src="/icons/16/verify-green.svg"
                    alt=""
                  />
                )}
              </DetailCompany>
            )}
          </PartnerBadgeWrapper>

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
              <span>Cập nhật: {detail.publish_display}</span>
            </div>
          </TimeAndLocation>
        </DetailOverview>

        <Buttons isFixed={scrollOver} isJobDelete={isJobDelete}>
          {!isJobDelete && (
            <WrapperTooltipApply style={{ width: '100%' }}>
              <Button
                variant={ButtonVariant.solidGreen}
                onClick={() => {
                  pushApplyGA();
                  handleWithServiceEnd(onApply);
                }}
                disabled={loadingApply}
                style={{ width: '100%', height: '40px' }}
              >
                Ứng tuyển
              </Button>
              {openTooltip && !jobseeker && (
                <TooltipApply
                  ref={refTooltip}
                  positionBottom={!scrollOver ?? true}
                >
                  <span>🌟 Tạo hồ sơ thông minh với AI</span>
                </TooltipApply>
              )}
            </WrapperTooltipApply>
          )}

          <WrapperTooltipApply style={{ width: '100%' }}>
            <Button
              variant={ButtonVariant.outlineGreen}
              onClick={() => {
                pushCallGA();
                handleWithServiceEnd(onClickPhone);
              }}
              style={{ width: '100%', height: '40px' }}
            >
              <img
                alt="Call"
                src="/icons/24/phone-green.svg"
                width={24}
                height={24}
              />
              {!phoneDetail ? detail.phone_display : phoneDetail}
            </Button>

            {showTooltipCopy && (
              <TooltipCopy>
                <span>Đã sao chép</span>
              </TooltipCopy>
            )}
          </WrapperTooltipApply>

          <div style={{ position: 'relative' }} ref={expandRef}>
            <Button
              variant={ButtonVariant.default}
              style={{ border: 'none', width: 40, height: 40 }}
              onClick={() => setExpand(!expand)}
            >
              <img alt="more" src="/icons/3-dot.svg" width={32} height={32} />
            </Button>

            {expand && (
              <MoreOptions scrollOver={scrollOver}>
                {!detail.is_anonymous && allowChat && (
                  <Option
                    onClick={() => {
                      pushChatGA();
                      handleWithServiceEnd(onChat);
                    }}
                  >
                    <img
                      alt="chat"
                      src="/icons/16/chat-icon-square.svg"
                      width={16}
                      height={16}
                    />
                    <span>Chat</span>
                  </Option>
                )}

                <Option
                  onClick={() => {
                    setShowShareMethod(!showShareMethod);
                    setExpand(false);
                  }}
                >
                  <img
                    alt="share"
                    src="/icons/16/share-icon.svg"
                    width={16}
                    height={16}
                  />
                  <span>Chia sẻ</span>
                </Option>
              </MoreOptions>
            )}
          </div>

          <ShareButton
            detail={detail}
            showShareMethod={showShareMethod}
            setShowShareMethod={setShowShareMethod}
            turnOffOverflowWhenClose={false}
          />
        </Buttons>

        <div ref={pinnedRef} />
      </DetailHeader>
      <SplitLine heightDesktop={0} heightMobile={0} bgrcolor="transparent" />
      <DetailBody className={detail?.suggests?.length > 0 ? 'suggest' : ''}>
        {/* Mobile hiển thị kiểu khác desktop nên k render từ api resp được. */}
        <DetailBodyMain>
          {!detail.allow_apply && !detail.expired_over_30d && (
            <>
              <NoteServiceWrapper>
                <NoteService>
                  <img src="/images/oops-v2.png" alt="" />

                  <ContentWrapper style={{ padding: '16px 8px 16px 106px' }}>
                    <div className="content title">
                      Tin này đã hết hạn nhưng có thể vẫn còn giá trị giao dịch
                      hoặc tham khảo.
                    </div>
                    <div className="content">
                      Hãy sử dụng công cụ tìm kiếm để tìm những tin đang mới
                      nhất.
                    </div>
                  </ContentWrapper>
                </NoteService>
              </NoteServiceWrapper>
              <Divider />
            </>
          )}
          <DetailBlock>
            <h3>Thông tin cơ bản</h3>

            <ParameterList>
              {params?.map((item, index) => (
                <ParameterItem key={index}>
                  <ParameterIcon position={item.pos} />
                  <span className="label">{item.label}</span>
                  {item.url ? (
                    <Link href={item.url ?? '#'}>
                      <span className="link">{item.value}</span>
                    </Link>
                  ) : (
                    <span className="value">{item.value}</span>
                  )}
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
        </DetailBodyMain>

        <BlockTime>
          {LIST_TIME.map((info, index) => (
            <div key={index}>
              <span className="label">{info.label}</span>
              <span className="value">{detail?.[info.field]}</span>
            </div>
          ))}
        </BlockTime>

        <ViewBoxSuggest
          suggests={detail?.suggests}
          isDesktop={false}
          isListing={true}
        />
      </DetailBody>

      {detail.is_verify && detail.organization ? (
        <>
          <OrganizationInfo data={detail.organization} jobConfig={jobConfig} />

          {orgType == 'partner' && (
            <ContentBoxPartner>
              <PartnerDescriptionCard className="box-partner" />
            </ContentBoxPartner>
          )}
        </>
      ) : (
        <CreatorWrapper>
          {detail.business && !detail.is_outdate ? (
            <>
              <h4>Thông tin doanh nghiệp</h4>
              <div className="info">
                {detail.business.image && (
                  <img alt="" src={detail.business.image} />
                )}
                <NameWrapper>
                  <span>{detail.business.name}</span>
                  {userInfo.loyalty_id > 1 && (
                    <BadgeLoyal>
                      <span className="loyal">Khách hàng thân thiết</span>
                    </BadgeLoyal>
                  )}
                </NameWrapper>
              </div>
            </>
          ) : (
            <>
              <h4>Thông tin người đăng</h4>
              <div className="info">
                <img alt="" src={avatar} />
                <NameWrapper>
                  <span>{userInfo.full_name}</span>
                  {userInfo.loyalty_id > 1 && (
                    <BadgeLoyal>
                      <span className="loyal">Khách hàng thân thiết</span>
                    </BadgeLoyal>
                  )}
                </NameWrapper>
              </div>
            </>
          )}
        </CreatorWrapper>
      )}
      {/* Báo cáo vi phạm */}
      <WarningContainer>
        <ReportViolation
          detail={detail || {}}
          isOnlyContent={true}
          openWithContent={onOpenFormReport}
        />
      </WarningContainer>
      {/* {detail.seo_meta?.footer && (
        <WarningContainer>
          <PostDetailWarning data={detail.seo_meta.footer} />
        </WarningContainer>
      )} */}
    </BodyWrapper>
  );

  const renderLoading = () => (
    <Loading>
      <div className="block-spinner" />
    </Loading>
  );

  const allowCloseWhenClickOutside = !openApply && !openWarningInvalidInfo;

  return (
    <>
      <Popup
        zIndex={300}
        closeWhenClickOutside={allowCloseWhenClickOutside}
        type={PopupType.subModal}
        onClose={onClose}
        open
        scrollBody
        body={loadingDetail ? renderLoading() : renderDetail()}
        onScrollBody={onScroll}
      />
    </>
  );
};
