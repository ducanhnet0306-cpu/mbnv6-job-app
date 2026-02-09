import { useEffect, useMemo, useRef, useState } from 'react';
import { Container, SplitLine } from '../common';
import ImageSlide from './image-slide';
import PostSidebar from './post-sidebar';
import {
  JobHeaderWrapper,
  JobLocationAndTime,
  MainInfo,
  PostInfoWrapper,
  ParameterList,
  ParameterItem,
  ParameterWrapper,
  JobDescription,
  JobDescriptionContent,
  ParameterListWrapper,
  PostTitle,
  PostSalary,
  Buttons,
  JobBodyWrapper,
  Divider,
  DetailBlock,
  DetailCompany,
  JobHeaderInfo,
  JobBodyMain,
  ParameterIcon,
  MoreOptions,
  Option,
  NoteService,
  BlockTime,
  WrapperBlockTime,
  TitleBoxMain,
  BoxExpired,
  NoticeContent,
  WrapperExpire,
  SimilarBoxExpired,
  SimilarBoxExpiredList,
  ArrowButtons,
  BannerPosting,
  Banner,
  Click,
  BoxSuggests,
  BoxSuggestContent
} from './style';
import {
  bodyOverflow,
  copyToClipboard,
  isServiceExpired,
  toastUnimplementFeature
} from '@/utils/common';
import { Button } from '../common/form';
import { useAppContext } from '@/context';
import {
  addFavoriteClassified,
  deleteFavoriteClassified
} from '@/utils/favorites';
import { gaPostItemEvent, getDetailListingGA } from '@/utils/ga';
import { allowShowContact, classifiedServices, jobServices } from '@/services';
import { toast } from 'react-toastify';
import JobApply from '../job-apply';
import { Constant, Resources } from '@/resources';
import ShareButton from '../common/share-button';
import WarningInvalidInfoModal from './warning-invalid-info-modal';
import { trackingContact } from '@/utils/listing';
import {
  TooltipApply,
  TooltipCopy,
  WrapperTooltipApply
} from '../listing/style';
import ReportViolation from './report-violation';
import LoginModal from '../login-modal';
import { getEncryptedPhone } from '@/utils/detail';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { device } from '@/styles/break-points';
import styled from 'styled-components';
import CommonJobItemHome from '../common/common-job-item-home';
import { useAsPath } from '@/hooks/use-as-path';
import { useRouter } from 'next/navigation';
import JobDescriptionClient from './job-description-client';

import { getServiceCardAddon } from '@/utils/service';
import { BlockJobBenefit } from '../card/common-card';
import { IconContent } from '../common/button/icon/icon-content';

const InfoAutoApplyPopup = dynamic(
  () => import('../common/auto-apply/info-auto-apply'),
  {
    ssr: false
  }
);
const LoginPopup = dynamic(() => import('../common/login-popup'), {
  ssr: false
});
const EmailPopup = dynamic(() => import('../common/email-popup'), {
  ssr: false
});

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

// TODO: Remove skills, benefits. Khi nào api fix thì sẽ xóa đoạn remove này.
const notRenderParams = [
  'Chứng chỉ, kỹ năng',
  'Các quyền lợi khác',
  'Tên công ty'
];

const NoteServiceWrapper = styled.div`
  ${device.down.md`
  background: #ffffff;
    padding: 16px 16px 0;
  `}
`;

const ContentWrapper = styled.div`
  padding: 29px 12px 29px 114px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .title {
    font-weight: 600;
    color: #02296a !important;
    font-size: 16px !important;
    ${device.down.md`
      font-size: 12px !important;
    `}
  }

  .content {
    font-size: 14px;
    line-height: 150%;
    color: #212325;

    ${device.down.md`
      font-size: 10px;
    `}
  }

  button {
    width: fit-content;
    background: #ffffff;
    border: 1px solid #e3e3e5;
    border-radius: 8px;
    padding: 3px 12px;
    font-size: 12px;
    line-height: 18px;
  }

  ${device.down.md`
    padding: 16px 8px 16px 106px;
  `}
`;

const PostDetail = ({
  detail = {},
  similars,
  categoryConfig,
  citiesConfig,
  refTooltip,
  openTooltip,
  jobConfig,
  suggests = []
}) => {
  const {
    state: {
      user: {
        authorized,
        favoriteClassifieds,
        jobseeker,
        loadingJobseeker,
        self
      },
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();
  const asPath = useAsPath();

  const [liked, setLiked] = useState(false);
  const [userInfo, setUserInfo] = useState({});

  const [openApply, setOpenApply] = useState(false);
  const [loadingApply, setLoadingApply] = useState(false);
  const [openWarnInvalidProfile, setOpenWarnInvalidProfile] = useState(false);
  const [scrollOver, setScrollOver] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [phoneDetail, setPhoneDetail] = useState('');
  const [isOpenInfoAutoApply, setIsOpenInfoAutoApply] = useState(false);
  const [expand, setExpand] = useState(false);
  const [showShareMethod, setShowShareMethod] = useState(false);
  const [showTooltipCopy, setShowTooltipCopy] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [toggleEmail, setToggleEmail] = useState(false);
  const [isActiveToggleEmail, setIsActiveToggleEmail] = useState(false);
  const mount = useRef(false);

  const pinnedRef = useRef();
  const expandRef = useRef();

  const [leftParams, rightParams] = useMemo(() => {
    if (detail?.parameters) {
      // TODO: Remove skills, benefits. Khi nào api fix thì sẽ xóa đoạn remove này.
      const params =
        detail.parameters?.filter(
          p => notRenderParams.includes(p.label) === false
        ) || [];

      const length = params.length;
      const sliceIndex = length % 2 === 0 ? length / 2 : length / 2 + 1;
      const left = params.slice(0, sliceIndex);
      const right = params.slice(sliceIndex);

      return [left, right];
    }

    return [[], []];
  }, [detail?.parameters]);

  useOnClickOutside(expandRef, () => {
    if (expand) {
      setExpand(false);
    }
  });

  useEffect(() => {
    setLiked(favoriteClassifieds.includes(detail.id));
  }, [favoriteClassifieds]);

  useEffect(() => {
    if (mount.current) return;
    mount.current = true;
    getDetailUser();
  }, []);

  useEffect(() => {
    if (showShareMethod && isMobile) {
      bodyOverflow(true);
      return () => bodyOverflow(false);
    }
  }, [showShareMethod]);

  useEffect(() => {
    let timeScroll = null;
    if (!window.scrollY) {
      const boxExpiredElement = document.getElementById('box-expired');
      const boxExpiredRect = boxExpiredElement?.getBoundingClientRect();

      const header = document.getElementById('header-wrapper');
      const headerRect = header?.getBoundingClientRect();

      if (boxExpiredRect && headerRect.top > boxExpiredRect?.height)
        timeScroll = setTimeout(() => {
          setScrollOver(true);
        }, 0);
    }
    return () => timeScroll && clearTimeout(timeScroll);
  }, []);

  useEffect(() => {
    const onScroll = event => {
      // 100px của header + breadcrumbs
      const offset = 100;
      const pinnedOffset = pinnedRef.current?.offsetTop + offset;
      const boxExpiredElement = document.getElementById('box-expired');
      const boxExpiredRect = boxExpiredElement?.getBoundingClientRect();
      const heightScroll = pinnedOffset + boxExpiredRect?.height || 0;

      if (
        window.scrollY > heightScroll ||
        boxExpiredRect?.bottom > window.innerHeight - offset
      ) {
        setScrollOver(true);
      } else {
        setScrollOver(false);
      }
    };

    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onscroll);
  }, []);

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

  // useEffect(() => {
  //   if (asPath) {
  //     setPhoneDetail('');
  //     setShowTooltipCopy(false);
  //   }
  // }, [asPath]);

  const getPhoneDetail = async () => {
    const phone =
      detail.phone ||
      (await getEncryptedPhone(detail.id, detail.phone_enc, self?.id));
    setPhoneDetail(phone);

    return phone;
  };

  const onLike = () => {
    // Tạm thời đóng chức năng 'Thích Tin'.
    // liked
    //   ? deleteFavoriteClassified(detail.id, authorized, dispatch)
    //   : addFavoriteClassified(detail.id, authorized, dispatch);

    toastUnimplementFeature();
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

  const onReport = () => {
    toastUnimplementFeature();
  };

  const showPhoneHandle = child => {
    if (!authorized) {
      setShowLogin(true);
      return;
    }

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
          self.id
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

  const openChat = () => {
    window.open(
      Resources.pages.chat({
        user_id: detail.user_id,
        classified_id: detail.id
      })
    );
  };

  const gaPostDetail = (event, others) => {
    gaPostItemEvent(
      event,
      categoryConfig,
      detail,
      null,
      self,
      jobseeker,
      others
    );
  };

  const gaContactCall = success => {
    if (success) {
      gaPostDetail('contact_call');
      gaPostDetail('apply_success', { post_action: 'call' });
    } else {
      gaPostDetail('contact_call_start');
    }
  };

  const pushApplyGA = () => {
    const data = {
      event: 'click_apply_job',
      user_id: self?.id ?? null,
      ...getDetailListingGA(detail, categoryConfig)
    };
    dataLayer.push(data);
  };

  const onApply = async () => {
    gaPostDetail('apply_start');
    if (!authorized) {
      setShowLogin(true);
      return;
    }

    if (jobseeker?.allow_apply === false) {
      setOpenWarnInvalidProfile(true);
      return;
    }

    setLoadingApply(true);

    const checkReadResp = await jobServices.checkRead({
      recruiter_id: detail.user_id,
      classified_id: detail.id
    });
    if (checkReadResp.success && !checkReadResp.data.is_read) {
      setOpenApply(true);
    } else {
      const msg =
        checkReadResp?.error?.message ||
        'Bạn đã ứng tuyển tin đăng này trước đó';
      toast.error(msg);
    }

    setLoadingApply(false);
  };

  const onClickChat = () => {
    gaPostDetail('contact_message_start');

    if (!authorized) {
      setShowLogin(true);
      return;
    }

    trackingContact(
      detail.id,
      detail.user_id,
      Constant.tracking_contact_type.chat
    );

    gaPostDetail('contact_message');
    gaPostDetail('apply_success', { post_action: 'message' });
    openChat();
  };

  const onClickPhone = async () => {
    gaContactCall(false);
    if (!authorized) {
      setShowLogin(true);
      return;
    }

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

    gaContactCall(true);
    copyToClipboard(phone);
    setShowTooltipCopy(true);

    if (isMobile) {
      window.location.href = `tel:${phone}`;
    }
  };

  const handleWithServiceEnd = nextFunction => {
    if (!detail.allow_apply) {
      toast.warning(Constant.post_detail.service_end);
    } else {
      nextFunction();
    }
  };

  const checkAllowOpenApplyTooltip = () =>
    openTooltip && !loadingJobseeker && !jobseeker && !authorized;

  const onShowContact = () => {
    const v = allowShowContact(detail.id);
    setShowLogin(!v);
    return v;
  };

  const onAddPosting = async e => {
    e.preventDefault();
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(Resources.pages.postingFlow);
      setIsTracking(false);
    } else {
      const resp = await classifiedServices.postingCheckBlock({ site_id: 3 });
      if (resp.success) {
        router.push(Resources.pages.postingFlow);
      } else {
        toast.error(resp.error?.message || Resources.generalError);
      }
    }
  };

  const LIST_TIME = [
    { label: 'Tên dịch vụ', field: 'service_display' },
    { label: 'Ngày bắt đầu', field: 'service_start_display' },
    { label: 'Ngày hết hạn', field: 'service_end_display' },
    { label: 'Mã tin', field: 'id' }
  ];

  const paramsEmail = {
    category_id: detail?.category_id || 0,
    subcategory_id: detail?.subcategory_id || 0,
    city_id: detail?.city_id || 0,
    district_id: detail?.district_id || 0,
    ward_id: detail?.ward_id || 0,
    street_id: detail?.street_id || 0,
    job_type: detail?.job_types?.[0] || 0,
    contract_types: `${detail?.job_contract_type}` || '',
    salary_types: `${detail?.job_salary_type}` || '',
    education: detail?.job_education || 0,
    experience: detail?.job_experience || 0,
    salary:
      detail?.job_max_salary || detail?.job_min_salary
        ? `${detail?.job_min_salary}-${detail?.job_max_salary}`
        : 0
  };

  const isJobTypeDelete = jobseeker?.is_job_type_delete;
  const isJobDelete = detail?.is_job_delete || false;
  const isExpiredOver30 = detail?.expired_over_30d || false;
  const serviceAddon = getServiceCardAddon(detail.service_ids);

  const handleScrollToBoxPosting = () => {
    const header = document.getElementById('header-wrapper');
    setTimeout(() => {
      window.scrollTo({
        top: header.offsetTop - 20,
        behavior: 'smooth'
      });
    }, 0);
  };

  const onTrackingGA = (item, post_listing) => {
    gaPostItemEvent(
      'select_job',
      categoryConfig,
      item,
      post_listing,
      self,
      jobseeker
    );
  };

  const orgType = detail?.organization?.is_partner
    ? 'partner'
    : detail?.organization?.org_level == 3
    ? 'level3'
    : '';

  return (
    <Container>
      <PostInfoWrapper>
        {isExpiredOver30 && (
          <ViewNotifyExpiredOver30
            action={handleScrollToBoxPosting}
            onTrackingGA={onTrackingGA}
            similars={similars.slice(0, 9)}
          />
        )}
        <MainInfo>
          <JobHeaderWrapper id="header-wrapper">
            <JobHeaderInfo>
              <PostTitle>{detail.title}</PostTitle>

              <DetailCompany className={`${orgType} `}>
                {detail?.organization?.name && (
                  <>
                    <span className="company-name">
                      {detail.organization?.name}
                    </span>
                    {orgType == 'level3' && (
                      <img
                        className="icon-verify"
                        src="/icons/16/verify-green.svg"
                        alt=""
                      />
                    )}
                  </>
                )}
              </DetailCompany>

              <PostSalary>{detail.price_display}</PostSalary>

              <JobLocationAndTime>
                <div className="item">
                  <img src="/icons/post-detail-location.svg" alt="location" />
                  <span>{detail.location}</span>
                </div>

                <div className="item">
                  <img
                    src="/icons/clock.svg"
                    width={16}
                    height={16}
                    alt="clock"
                  />
                  <span>Cập nhật: {detail?.publish_display}</span>
                </div>
              </JobLocationAndTime>
            </JobHeaderInfo>

            <Buttons isFixed={scrollOver} isJobDelete={isJobDelete}>
              {!isJobDelete && (
                <WrapperTooltipApply style={{ width: '100%' }}>
                  <Button
                    variant={'solidBlue'}
                    onClick={() => {
                      pushApplyGA();
                      handleWithServiceEnd(onApply);
                    }}
                    disabled={loadingApply}
                    className="pc-only"
                  >
                    Ứng tuyển
                  </Button>

                  <Button
                    variant={'solidBlue'}
                    onClick={() => {
                      pushApplyGA();
                      handleWithServiceEnd(onApply);
                    }}
                    disabled={loadingApply}
                    className="mobile-only"
                    style={{ width: '100%', height: '40px' }}
                  >
                    Ứng tuyển
                  </Button>

                  {checkAllowOpenApplyTooltip() && (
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
                  variant={'outline'}
                  onClick={() => {
                    handleWithServiceEnd(onClickPhone);
                  }}
                  style={{ width: '100%', height: '40px' }}
                >
                  <IconContent icon="/icons/phone.svg" size={24} />
                  {!phoneDetail && detail.phone_display
                    ? detail.phone_display
                    : phoneDetail}
                </Button>

                {showTooltipCopy && (
                  <TooltipCopy>
                    <span>Đã sao chép</span>
                  </TooltipCopy>
                )}
              </WrapperTooltipApply>

              <div style={{ position: 'relative' }} ref={expandRef}>
                <Button
                  variant={'outline'}
                  style={{ width: 40, height: 40 }}
                  onClick={() => setExpand(!expand)}
                >
                  <IconContent icon="/icons/24/dot-blue.svg" size={30} />
                </Button>

                {expand && (
                  <MoreOptions scrollOver={isMobile && scrollOver}>
                    {!detail.is_anonymous && allowChat && (
                      <Option
                        onClick={() => {
                          handleWithServiceEnd(onClickChat);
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
                scrollOver={scrollOver}
              />
            </Buttons>

            <div ref={pinnedRef} />
          </JobHeaderWrapper>

          {!isExpiredOver30 && isServiceExpired(detail.service_end) && (
            <>
              <SplitLine heightDesktop={16} heightMobile={0} />
              <NoteServiceWrapper>
                <NoteService>
                  <img src="/images/oops-v2.png" alt="" />

                  <ContentWrapper>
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

          <SplitLine heightDesktop={16} heightMobile={0} />

          <JobBodyWrapper className={suggests?.length > 0 ? 'suggest' : ''}>
            {/* Mobile hiển thị kiểu khác desktop nên k render từ api resp được. */}
            <JobBodyMain>
              <ParameterWrapper>
                <h2>Thông tin cơ bản</h2>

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
              </ParameterWrapper>
              {serviceAddon.hasTreat && (
                <BlockJobBenefit
                  list={detail.benefits_display}
                  hasTreat={true}
                />
              )}
              <Divider />

              <JobDescription gap="0">
                <h2 className="title mb-3 ">Mô tả công việc</h2>
                <JobDescriptionClient
                  body={detail.body}
                  detail={detail}
                  self={self}
                  authorized={authorized}
                  setShowLogin={setShowLogin}
                />
                <div>
                  {detail.job_skills && (
                    <>
                      <div className="flex flex-col">
                        <h3 className="text-base font-bold">
                          Yêu cầu ứng viên:
                        </h3>
                        <JobDescriptionContent
                          dangerouslySetInnerHTML={{
                            __html: detail.job_skills
                          }}
                        />
                      </div>
                    </>
                  )}
                  {detail.job_benefits && (
                    <>
                      <div className="flex flex-col">
                        <h3 className="text-base font-bold">Quyền lợi:</h3>
                        <JobDescriptionContent
                          dangerouslySetInnerHTML={{
                            __html: detail.job_benefits
                          }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </JobDescription>

              {!serviceAddon.hasTreat && (
                <>
                  <Divider />
                  <BlockJobBenefit
                    list={detail.benefits_display}
                    hasTreat={false}
                  />
                </>
              )}

              {detail.images?.length > 0 && (
                <>
                  <Divider />
                  <DetailBlock>
                    <h4 className="title">Mô tả nơi làm việc</h4>
                    <ImageSlide items={detail.images} />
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
              <WrapperBlockTime>
                <BlockTime>
                  {LIST_TIME.map((info, index) => (
                    <div key={index}>
                      <span className="label">{info.label}</span>
                      <span className="value">{detail?.[info.field]}</span>
                    </div>
                  ))}
                </BlockTime>
              </WrapperBlockTime>

              {/* Báo cáo vi phạm */}
              <ReportViolation detail={detail || {}} />
              {isMobile && (
                <ViewBoxSuggest suggests={suggests} isDesktop={false} />
              )}
            </JobBodyMain>
          </JobBodyWrapper>
          <SplitLine heightDesktop={16} heightMobile={0} />

          <BannerPosting className="pc-only">
            <Banner />
            <Click href={Resources.pages.postingFlow} onClick={onAddPosting}>
              Đăng tin miễn phí
            </Click>
          </BannerPosting>

          {/* <SplitLine heightDesktop={16} heightMobile={0} /> */}

          {/* {detail.seo_meta?.footer && (
            <div className="pc-only">
              <PostDetailWarning data={detail.seo_meta.footer} />
            </div>
          )} */}
          {!isMobile && <ViewBoxSuggest suggests={suggests} />}
        </MainInfo>

        <PostSidebar
          detail={detail}
          categoryConfig={categoryConfig}
          similars={similars}
          userInfo={userInfo}
          jobConfig={jobConfig}
          onAddPosting={onAddPosting}
          setToggleEmail={setToggleEmail}
          activeToggleEmail={isActiveToggleEmail}
          setActiveToggleEmail={setIsActiveToggleEmail}
        />
      </PostInfoWrapper>

      {openApply && (
        <JobApply
          setActive={setOpenApply}
          detail={detail}
          categoryConfig={categoryConfig}
          citiesConfig={citiesConfig}
          onOpenAutoApply={() => setIsOpenInfoAutoApply(true)}
          gaApplyEvent={gaPostDetail}
        />
      )}

      {isOpenInfoAutoApply && !jobseeker?.apply_auto && !isJobTypeDelete && (
        <InfoAutoApplyPopup
          onClose={() => setIsOpenInfoAutoApply(false)}
          jobseeker={jobseeker}
          sourceCode="vln-detail"
        />
      )}

      {openWarnInvalidProfile && (
        <WarningInvalidInfoModal
          onClose={() => setOpenWarnInvalidProfile(false)}
        />
      )}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          detail={detail}
          open={showLogin}
        />
      )}

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
          isTracking={isTracking}
          tracking={trackingContact(
            detail?.id,
            detail?.user_id,
            Constant.tracking_contact_type.chat
          )}
          isSubModal={toggleEmail}
        />
      )}

      {toggleEmail && (
        <EmailPopup
          open={toggleEmail}
          onClose={() => setToggleEmail(false)}
          setIsActiveToggle={setIsActiveToggleEmail}
          detail={paramsEmail}
          self={self}
          setOpenLogin={setOpenLogin}
          setStep={setStep}
          setReturnUrl={setReturnUrl}
          setIsTracking={setIsTracking}
          titleBody="Nhận thông báo qua email khi có tin đăng mới tương tự"
        />
      )}
    </Container>
  );
};

export default PostDetail;

const ViewNotifyExpiredOver30 = ({ action, onTrackingGA, similars }) => {
  const [list, setList] = useState(similars);
  const [page, setPage] = useState(1);
  const totalPage = Math.max(Math.round(similars.length / 3), 0);

  const sliceSimilars = page => {
    const from = (page - 1) * 3;
    return similars.slice(from, from + 3);
  };

  const onGetPrevs = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      setList(sliceSimilars(newPage));
    }
  };

  const onGetNexts = () => {
    if (page < totalPage) {
      const newPage = page + 1;
      setPage(newPage);
      setList(sliceSimilars(newPage));
    }
  };
  return (
    <BoxExpired id="box-expired">
      <ViewNotifyExpired
        topText="Tin đăng này đã hết hạn trên Vieclam.net"
        bottomText="Bạn có thể tham khảo những gợi ý dưới đây hoặc sử dụng công cụ tìm
              kiếm trên website để tìm những tin đăng mới nhất."
        action={action}
        isOver30={true}
      />

      {list?.length > 0 && (
        <>
          <SimilarBoxExpired>
            <div className="top">
              <h3 className="title">Việc làm dành cho bạn</h3>

              <ArrowButtons className="arrow-button">
                <button type="button" onClick={onGetPrevs} disabled={page < 2}>
                  <img alt="" src="/icons/similar-arrow-left.svg" />
                </button>
                <button
                  type="button"
                  onClick={onGetNexts}
                  disabled={page === totalPage}
                >
                  <img alt="" src="/icons/similar-arrow-right.svg" />
                </button>
              </ArrowButtons>
            </div>
            <SimilarBoxExpiredList>
              {list.map((item, index) => {
                if (index >= 3) {
                  item = {
                    ...item,
                    pcOnly: true
                  };
                }
                return (
                  <CommonJobItemHome
                    key={item.id}
                    item={item}
                    onTrackingGA={onTrackingGA}
                    post_listing={Constant.ga.post_list_name.similar}
                  />
                );
              })}
            </SimilarBoxExpiredList>
          </SimilarBoxExpired>
          <SplitLine heightDesktop={2} heightMobile={1} bgrcolor="#ECEDEF" />
          <TitleBoxMain>Nội dung tin đăng:</TitleBoxMain>
        </>
      )}
    </BoxExpired>
  );
};

const ViewNotifyExpired = ({ topText, bottomText, action, isOver30 }) => (
  <WrapperExpire isOver30={isOver30}>
    <NoticeContent>
      <img src="/images/detail/oops.png" alt="" />
      <div className="description">
        <div className="content">
          <p className="special">{topText}</p>
          <p>{bottomText}</p>
        </div>
        <div className="button-scroll" onClick={() => action()}>
          Xem nội dung tin đăng
        </div>
      </div>
    </NoticeContent>
  </WrapperExpire>
);

export const ViewBoxSuggest = ({
  suggests,
  isDesktop = true,
  isListing = false
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  return (
    <>
      {suggests?.length > 0 ? (
        <BoxSuggests isListing={isListing}>
          <SplitLine
            heightDesktop={24}
            heightMobile={1}
            bgrcolor={isMobile ? '#ecedef' : ''}
          />
          <div
            className={`box-suggest ${isDesktop ? 'pc-only' : 'mobile-only'}`}
          >
            <div className="description">Từ khoá tìm kiếm</div>
            <BoxSuggestContent
              className={`${isDesktop ? 'pc-only' : 'mobile-only'}`}
            >
              {suggests.map((item, index) => {
                const limit = isDesktop ? 10 : 8;
                const cls = index + 1 > limit ? 'out-limit' : '';
                return (
                  <li key={index} className={cls}>
                    <Link href={item.url}>{item.name}</Link>
                  </li>
                );
              })}
            </BoxSuggestContent>
          </div>
        </BoxSuggests>
      ) : null}
    </>
  );
};
