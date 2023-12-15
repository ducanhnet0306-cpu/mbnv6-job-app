import { Constant, Resources } from '@/resources';
import React from 'react';
import {
  AddPostingButton,
  ButtonPromo,
  PromoBenefitBG,
  PromoBenefitContent,
  PromoBenefitContentItem,
  PromoBenefitContentWrapper,
  PromoBenefitSubTitle,
  PromoBenefitTitle,
  PromoBenefitWrapper,
  PromoBottomContentBG,
  PromoBottomContentTitle,
  PromoBottomContentWrapper,
  PromoContainer,
  PromoContent,
  PromoContentItem,
  PromoContentItemLogo,
  PromoContentItemTitle,
  PromoContentTitle,
  PromoContentTitleWrapper,
  PromoContentWrapper,
  PromoHeaderLogoWrapper,
  PromoHeaderTopBarWrapper,
  PromoHeaderWrapper,
  PromoJobseekerSourceBG,
  PromoJobseekerSourceContent,
  PromoJobseekerSourceContentItem,
  PromoJobseekerSourceContentSubTitle,
  PromoJobseekerSourceContentTitle,
  PromoJobseekerSourceTitle,
  PromoJobseekerSourceWrapper,
  PromoTopContentBG,
  PromoTopContentWrapper,
  PromoWrapper
} from './style';
import { TopbarIcon } from '@/components/layout/header/header-top/header-nav/style';
import { useRouter } from 'next/navigation';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import {
  PromoJobseekerSourceData,
  promoBenefitData,
  promoContentTopData
} from './data';
import { getCommonConfig } from '@/services';

const RightTopBarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const Promo = () => {
  const router = useRouter();

  const onClickToLogin = () => {
    router.push(Resources.mbnPages.login(Resources.pages.candidates));
  };

  return (
    <PromoWrapper>
      <PromoHeaderWrapper>
        <PromoHeaderLogoWrapper>
          <img src="/icons/logo-promo.svg" />
          <span className="title">Dành cho nhà tuyển dụng</span>
        </PromoHeaderLogoWrapper>

        <PromoHeaderTopBarWrapper>
          <RightTopBarIcon
            icon={<img src="/icons/message.svg" width="20px" height="20px" />}
          />

          <RightTopBarIcon
            icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
          />

          <RightTopBarIcon
            icon={<img src="/icons/bell.svg" width="20px" height="20px" />}
          />

          <AddPostingButton onClick={() => router.push('/')}>
            Tìm ứng viên
            <img src="/icons/login-icon-white.svg" width="20px" height="20px" />
          </AddPostingButton>
        </PromoHeaderTopBarWrapper>
      </PromoHeaderWrapper>

      <LineHR />

      <PromoTopContentWrapper>
        <PromoTopContentBG>
          <PromoContainer>
            <PromoContentWrapper>
              <PromoContentTitleWrapper>
                <PromoContentTitle>
                  <div className="title">
                    Tiếp cận ứng viên <br /> <span>nhanh chóng, hiệu quả</span>
                  </div>

                  <ButtonPromo onClick={onClickToLogin}>
                    Đăng tin/ Tìm ứng viên
                  </ButtonPromo>
                </PromoContentTitle>
                <img src="/images/promo-pic.png" />
              </PromoContentTitleWrapper>

              <PromoContent>
                {promoContentTopData.map(item => (
                  <PromoContentItem key={item.id}>
                    <PromoContentItemLogo>
                      <img src={item.icon} />
                    </PromoContentItemLogo>

                    <PromoContentItemTitle>
                      <span className="title">{item.title}</span>
                      <span className="sub-title">{item.subTitle}</span>
                    </PromoContentItemTitle>
                  </PromoContentItem>
                ))}
              </PromoContent>
            </PromoContentWrapper>
          </PromoContainer>
        </PromoTopContentBG>
      </PromoTopContentWrapper>

      <PromoBenefitBG>
        <PromoContainer>
          <PromoBenefitWrapper>
            <PromoBenefitContentWrapper>
              <PromoBenefitTitle>
                Tiết kiệm thời gian và công sức
              </PromoBenefitTitle>

              <PromoBenefitContent>
                {promoBenefitData.map(item => (
                  <PromoBenefitContentItem key={item.id}>
                    <img src={item.icon} />
                    <span>{item.title}</span>
                  </PromoBenefitContentItem>
                ))}
              </PromoBenefitContent>

              <PromoBenefitSubTitle>
                Tất cả mọi thứ trong một, giúp bạn tìm kiếm ứng viên chưa bao
                giờ dễ dàng và hiệu quả đến thế.
              </PromoBenefitSubTitle>

              <ButtonPromo onClick={onClickToLogin}>
                Trải nghiệm ngay
              </ButtonPromo>
            </PromoBenefitContentWrapper>

            <img src="/icons/promo/bg-benefit-promo.png" />
          </PromoBenefitWrapper>
        </PromoContainer>
      </PromoBenefitBG>

      <PromoJobseekerSourceBG>
        <PromoContainer>
          <PromoJobseekerSourceWrapper>
            <PromoJobseekerSourceTitle>
              Nguồn ứng viên đa dạng
            </PromoJobseekerSourceTitle>

            <PromoJobseekerSourceContent>
              {PromoJobseekerSourceData.map(item => (
                <PromoJobseekerSourceContentItem>
                  <PromoJobseekerSourceContentTitle>
                    <div></div>
                    <span className="title">{item.title}</span>
                  </PromoJobseekerSourceContentTitle>

                  <PromoJobseekerSourceContentSubTitle>
                    <img src={item.icon} />
                    <span className="sub-title">{item.subTitle}</span>
                  </PromoJobseekerSourceContentSubTitle>
                </PromoJobseekerSourceContentItem>
              ))}
            </PromoJobseekerSourceContent>
          </PromoJobseekerSourceWrapper>
        </PromoContainer>
      </PromoJobseekerSourceBG>

      <PromoBottomContentBG>
        <PromoContainer>
          <PromoBottomContentWrapper>
            <ButtonPromo onClick={onClickToLogin}>Trải nghiệm ngay</ButtonPromo>
            <PromoBottomContentTitle>
              Bạn kiểm soát bài đăng của mình 24/7 - chỉnh sửa, bổ sung, tạm
              dừng hoặc đóng bài đăng bất cứ khi nào bạn muốn.
            </PromoBottomContentTitle>
          </PromoBottomContentWrapper>
        </PromoContainer>
      </PromoBottomContentBG>
    </PromoWrapper>
  );
};

export default Promo;

Promo.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: true,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Promo.getInitialProps = async () => {
  const commonConfigTask = getCommonConfig();

  const [commonConfig] = await Promise.all([commonConfigTask]);

  return {
    footer: commonConfig.footer
  };
};
