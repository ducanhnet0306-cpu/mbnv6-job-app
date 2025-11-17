import { Button, ButtonVariant } from '@/components/common/form';
import {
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
  ParameterItem,
  ParameterList,
  ParameterListWrapper,
  SidebarDetailWrapper,
  TimeAndLocation,
  BlockTime
} from './style';
import { useEffect, useMemo, useRef, useState } from 'react';
import { copyToClipboard, toastUnimplementFeature } from '@/utils/common';
import { toast } from 'react-toastify';
import { getDetailListingGA } from '@/utils/ga';
import { ImageSlider } from './cover-slider';
import { useAppContext } from '@/context';
import {
  addFavoriteClassified,
  deleteFavoriteClassified
} from '@/utils/favorites';
import { Constant, Resources } from '@/resources';
import ShareButton from '@/components/common/share-button';
import Link from 'next/link';
import { trackingContact } from '@/utils/listing';
import { ParameterIcon } from '../modal-detail/style';
import { TooltipApply, TooltipCopy, WrapperTooltipApply } from '../style';
import ReportViolation from '@/components/post-detail/report-violation';
import OrganizationInfo from './organization-info';
import { getEncryptedPhone } from '@/utils/detail';
import {
  PartnerBadgeWrapper,
  PartnerDescriptionCard,
  SplitLine
} from '@/components/common';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { MoreOptions, Option } from '../post/style';
import {
  ContentWrapper,
  NoteService,
  NoteServiceWrapper
} from '@/components/post-detail/style';
import { friendlyOrgUrl } from '@/utils/organization';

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
  jobConfig,
  isShowPhoneTooltip,
  setIsShowPhoneTooltip,
  phoneRef,
  onShowContact
}) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds, jobseeker, self }
    }
  } = useAppContext();

  const [leftParams, setLeftParams] = useState([]);
  const [rightParams, setRightParams] = useState([]);
  const [liked, setLiked] = useState(false);

  const [phoneDetail, setPhoneDetail] = useState('');
  const [expand, setExpand] = useState(false);
  const [showShareMethod, setShowShareMethod] = useState(false);
  const [showTooltipCopy, setShowTooltipCopy] = useState(false);

  const headerRef = useRef(null);
  const expandRef = useRef();

  const isJobDelete = useMemo(() => detail?.is_job_delete || false, [detail]);

  useOnClickOutside(expandRef, () => {
    if (expand) {
      setExpand(false);
    }
  });

  useEffect(() => {
    if (detail) {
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

  useEffect(() => {
    setPhoneDetail('');
    setShowTooltipCopy(false);
  }, [detail]);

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
    if (!detail.allow_apply) {
      toast.warning(Constant.post_detail.service_end);
    } else {
      nextFunction();
    }
  };

  const onCloseDetail = () => {
    setIsShowPhoneTooltip(true);
    onClose();
  };

  const urlLinkOrganization = useMemo(() => {
    return friendlyOrgUrl(detail?.organization?.name, detail?.organization?.id);
  }, [detail]);

  const LIST_TIME = [
    { label: 'Ngày bắt đầu', field: 'service_start_display' },
    { label: 'Ngày hết hạn', field: 'service_end_display' },
    { label: 'Mã tin', field: 'id' }
  ];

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

  const orgType = detail?.organization?.is_partner
    ? 'partner'
    : detail?.organization?.org_level == 3
    ? 'level3'
    : '';

  return (
    <SidebarDetailWrapper>
      <DetailHeader ref={headerRef}>
        <DetailCompany>
          <DetailTitle>
            <Link href={detail.url} target="_blank">
              {detail.title}
            </Link>
          </DetailTitle>

          <button className="close" type="button" onClick={onCloseDetail}>
            <img src="/icons/x-button-gray.svg" alt="" />
          </button>
        </DetailCompany>

        <PartnerBadgeWrapper
          isVerifiedPartner={detail?.organization?.is_partner}
          orgType={orgType}
        >
          {detail.organization?.name && (
            <span className={`company-name ${orgType}`}>
              <Link href={urlLinkOrganization} target="_blank">
                {detail.organization?.name?.toUpperCase()}
              </Link>
            </span>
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

        <Buttons>
          <WrapperTooltipApply>
            {!isJobDelete && (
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
            )}

            {openTooltip && !jobseeker && !authorized && (
              <TooltipApply ref={refTooltip}>
                <span>🌟 Tạo hồ sơ thông minh với AI</span>
              </TooltipApply>
            )}
          </WrapperTooltipApply>

          <WrapperTooltipApply>
            <Button
              variant={ButtonVariant.outlineGreen}
              onClick={() => {
                pushCallGA();
                handleWithServiceEnd(onClickPhone);
              }}
              style={{ width: '156px', height: '40px' }}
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
              <MoreOptions>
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
          />
        </Buttons>
      </DetailHeader>

      <DetailBody className="mb-scroll-y" maxHeight={bodyMaxHeight}>
        {/* Mobile hiển thị kiểu khác desktop nên k render từ api resp được. */}
        <DetailBodyMain>
          {!detail.allow_apply && !detail.expired_over_30d && (
            <>
              <NoteServiceWrapper>
                <NoteService>
                  <img src="/images/oops-v2.png" alt="" />

                  <ContentWrapper style={{ padding: '16px 16px 16px 114px' }}>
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
            </>
          )}
          <DetailBlock>
            <h3>Thông tin cơ bản</h3>

            <ParameterListWrapper>
              <ParameterList>
                {leftParams?.map((item, index) => (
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

          <BlockTime>
            {LIST_TIME.map((info, index) => (
              <div key={index}>
                <span className="label">{info.label}</span>
                <span className="value">{detail?.[info.field]}</span>
              </div>
            ))}
          </BlockTime>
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
          {orgType == 'partner' && <PartnerDescriptionCard />}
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
