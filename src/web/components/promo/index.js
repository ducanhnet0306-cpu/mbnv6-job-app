import { Constant, Resources } from '@/resources';
import React, { useEffect } from 'react';
import {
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
import { useRouter } from 'next/navigation';
import {
  PromoJobseekerSourceData,
  promoBenefitData,
  promoContentTopData
} from './data';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';

const PromoComponent = () => {
  const router = useRouter();

  const { dispatch } = useAppContext();

  useEffect(() => {
    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
  }, []);

  const onClickToLogin = () => {
    router.push(Resources.mbnPages.login(Resources.pages.candidates));
  };

  return (
    <PromoWrapper>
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
                <PromoJobseekerSourceContentItem key={item.id}>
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

export default PromoComponent;
