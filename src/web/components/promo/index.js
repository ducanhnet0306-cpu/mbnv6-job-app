import { useRouter } from 'next/navigation';
import { Resources } from '@/resources';
import { Container } from '../common';
import Image from 'next/image';
import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';
import { Button } from '../common/form';
import { candidatesData, recruitmentSolutions, serviceData } from './data';
import { useAppContext } from '@/context';
import { useState } from 'react';
import LoginPopup from '../common/login-popup';

const styleResponse = css`
  &.desktop {
    ${device.down.sm`
      display:none;
    `}
  }
  &.mobile {
    ${device.up.sm`
      display:none;
    `}
  }
`;

const wrapperContent = css`
  width: 100%;
  max-width: 960px;
`;

const ContainerPage = styled(Container)`
  display: flex;
  justify-content: center;
  max-width: 100%;
  flex-direction: column;
  background-color: #f7f7f7;
  align-items: center;
  gap: 48px;
  padding-bottom: 48px;
  ${device.down.lg`
      gap: 32px;
      padding-bottom: 32px;
  `}
`;

const Banner = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  align-self: center;
  width: 100%;
  height: 600px;
  align-items: center;
  ${device.down.lg`
    height: 458px;
  `}
  .background {
    ${styleResponse}
  }
`;
const MainBanner = styled.div`
  display: grid;
  grid-template-columns: 443px minmax(50%, 746px);
  align-items: center;
  ${wrapperContent}
  height: 100%;
  position: relative;
  justify-content: flex-end;
  ${device.down.lg`
    row-gap: 32px;
    align-items: flex-start;
    padding-top: 32px;
    grid-template-columns: 100%;
    grid-template-rows: max-content;
  `}
  ${device.down.sm`
    row-gap: 16px;
  `}
`;

const BannerContent = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: center;
  position: relative;
  ${device.down.lg`
        padding: 0 10%;
   `}
  .title {
    font-size: 32px;
    font-weight: 700;
    line-height: 48px;
    &.description {
      color: #084ab9;
    }

    ${device.down.lg`
      font-size: 20px;
      line-height: 30px;
      text-align: center;
   `}
  }
`;

const BannerBg = styled.div`
  position: relative;
  width: 746px;
  height: 549px;
  left: -35px;
  ${device.down.xxl`
   width: 700px;
  `}
  ${device.down.xl`
   width: 520px;
   height: 400px;
   img{
      object-fit: contain;
   }
  `}
  ${device.down.lg`
    height: 100%;
    width: 100%;
    left: unset;
  `}
  ${device.down.sm`
    height: 276px;
  `}

  .main {
    ${device.up.lg`
    left: -32px;
    top: 12px;
  `}
    ${styleResponse}
  }
`;
const WrapperButton = styled.div`
  position: relative;
  display: flex;
  padding: 16px 0;
  ${device.down.lg`
    justify-content: center;
    padding: 32px 0;
  `}
  ${device.down.sm`
    padding: 0;
    top: -32px;
  `}
  > button {
    width: 180px;
  }
  &.desktop {
    ${device.down.lg`
      display:none;
    `}
  }
  &.mobile {
    ${device.up.lg`
      display:none;
    `}
  }
`;

const Title = styled.div`
  text-align: center;
  font-size: 32px;
  font-weight: 700;
  line-height: normal;
  ${device.down.lg`
      font-size: 20px;
    `}
`;

const BlockContentStyled = styled.div`
  ${wrapperContent}
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${device.down.lg`
    padding: 0 16px;
  `}

  .button-candidate {
    display: flex;
    align-items: center;
    justify-content: center;
    > button {
      width: 180px;
    }
  }
`;

const BlockContentDetail = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, calc((100% - 48px) / 3));
  gap: 24px;
  ${device.down.lg`
    grid-template-columns: 100%;
    gap: 8px;
  `}
  ${props =>
    props.type == 'candidate' &&
    css`
      grid-template-columns: repeat(4, calc((100% - 48px) / 4));
      gap: 16px;
    `}
  .title {
    text-align: center;
    font-size: 20px;
    font-weight: 700;
    line-height: normal;
  }
`;

const BlockItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  border-radius: 16px;
  background-color: var(--state-white);
  box-shadow: 0 1px 4px 0 rgba(0, 83, 125, 0.12);
  padding: 24px;
  cursor: pointer;

  ${device.down.lg`
    flex-direction: row;
    padding: 16px;
    gap: 8px;
    align-items: flex-start;
  `}

  .image-item {
    position: relative;
    width: 100px;
    height: 76px;
    ${device.down.sm`
      width: 70px;
      height: 70px;
    
    `}
    img {
      ${device.down.sm`
        object-fit: cover;   
       `}
      ${styleResponse}
    }
  }
  .item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
    ${device.down.lg`
     align-items: flex-start;
     text-align: left;
    `}

    .item-title {
      font-size: 20px;
      font-weight: 700;
      line-height: normal;
      ${device.down.lg`
        font-size: 14px;

     `}
    }
    .item-description {
      color: #717171;
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      ${device.down.lg`
       font-size: 12px;
        line-height: 18px;
     `}
    }
  }
`;

const BlockItemCandidate = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 24px;
  border-radius: 16px;
  background-color: var(--state-white);
  box-shadow: 0 1px 4px 0 rgba(0, 83, 125, 0.12);
  padding: 24px;
  .top {
    display: flex;
    flex-direction: column;
    gap: 24px;
    align-items: center;
    ${device.down.lg`
       flex-direction: column-reverse;
       gap: 8px;
      `}
    .item-title {
      font-size: 18px;
      font-weight: 700;
      text-align: center;
      line-height: normal;
      ${device.down.lg`
         font-size: 14px;
         line-height: 21px;
      `}
    }

    .item-image {
      position: relative;
      width: 170px;
      height: 120px;
      ${device.down.lg`
          width:92px;
         height:70px;
      `}
      img {
        object-fit: contain;
        &.desktop {
          ${device.down.lg`
         display:none;
        `}
        }
        &.mobile {
          ${device.up.lg`
            display:none;
        `}
        }
      }
    }
  }

  ${device.down.lg`
      flex-direction: column;
      padding: 16px;
      gap:8px;
  `}

  .item-description {
    color: #717171;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    text-align: justify;
    ${device.down.lg`
        font-size: 12px;
        line-height: 18px;
     `}
  }
`;

const LinkBox = styled.div`
  color: #003a9b;
  cursor: pointer;
  display: flex;
  align-items: center;
  > span {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
  }
  &::after {
    content: ' ';
    height: 16px;
    width: 16px;
    background: url('/icons/16/arrow-right-blue.svg') center center no-repeat;
  }
`;

const ContentServiceBlock = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  flex-direction: column;
  gap: 24px;
  background-color: var(--state-white);
  padding: 48px 0;
  position: relative;
  .image-service {
    img {
      &.desktop {
        ${device.down.lg`
      display:none;
     `}
      }
      &.mobile {
        ${device.up.lg`
       display:none;
     `}
      }
    }
    position: absolute;
    width: 418px;
    height: 448px;
    left: 60%;
    top: 0px;

    ${device.down.xl`
        width: 360px;
        height: 430px;
        left: 64%;
    `}

    ${device.down.lg`
        left: unset;
        position: relative;
        width: 258px;
        height: 160px;
     `}
  }

  ${device.down.xl`
     padding: 48px 16px;
  `}
  ${device.down.lg`
     gap:8px;
     padding: 32px 16px;
  `}
`;

const ContentService = styled.div`
  display: flex;
  gap: 24px;
  position: relative;
  align-items: flex-start;
  flex-direction: column;
  ${wrapperContent}
`;

const ContentServiceItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  ${device.down.lg`
       gap: 8px;
  `}
  .service-item {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    width: 74%;
    ${device.down.lg`
        width: 100%
    `}
  }
  .service-icon {
    height: 32px;
    width: 32px;
    min-width: 32px;
    background: url('/icons/32/verify.svg') center center no-repeat;
    ${device.down.lg`
         height: 16px;
         width: 16px;
         min-width: 16px;
         background: url('/icons/16/verify.svg') center center no-repeat;
    `}
  }

  .service-content {
    color: #222;
    font-size: 20px;
    font-weight: 400;
    line-height: 30px;
    ${device.down.lg`
        font-size: 12px;
        line-height: 18px; 
    `}
  }
  .view-more {
    display: flex;
    ${device.up.lg`
      margin-top: 8px;
    `}
    a {
      color: #003a9b;
      font-size: 20px;
      font-weight: 400;
      cursor: pointer;
      text-decoration: underline;
      text-decoration-line: underline;
      text-decoration-style: solid;
      text-decoration-skip-ink: none;
      text-decoration-thickness: 5.5%;
      text-underline-offset: 16.5%;
      text-underline-position: from-font;
      ${device.down.lg`
        font-size: 12px;
        line-height: 18px; 
      `}
    }
  }
`;

const TitleService = styled(Title)`
  display: flex;
  align-items: flex-start;
  ${wrapperContent}
  text-align: start;
  ${device.up.lg`
      padding-top: 20px;
    
  `}
`;

const PromoComponent = () => {
  const router = useRouter();
  const {
    state: {
      user: { authorized },
      common: { isMobile }
    }
  } = useAppContext();

  const [openLogin, setOpenLogin] = useState(false);
  const [loginData, setLoginData] = useState({
    step: 'login',
    returnUrl: ''
  });

  const onChangeRouter = (path, isPublic = false) => {
    if (isPublic || authorized) {
      router.push(path);
    } else {
      setOpenLogin(true);
      setLoginData({ step: 'login', returnUrl: path });
    }
  };

  const onLogin = () => {
    const url = isMobile
      ? Resources.pages.employer
      : Resources.pages.manageListing;
    setOpenLogin(true);
    setLoginData({ step: 'login', returnUrl: url });
  };

  const BlockContent = ({ title = '', list = [] }) => {
    return (
      <BlockContentStyled>
        <Title>{title}</Title>
        <BlockContentDetail>
          {list.map(item => {
            return (
              <BlockItem
                key={item.id}
                onClick={() => onChangeRouter(item.url, item.isPublic)}
              >
                <div className="image-item">
                  <Image
                    width={100}
                    height={76}
                    src={`/images/promo/${item.image}.png`}
                    alt={item.image}
                    className="desktop"
                    quality={100}
                  />
                  <Image
                    width={70}
                    height={70}
                    src={`/images/promo/${item.image}.png`}
                    alt={item.image}
                    className="mobile"
                    quality={100}
                  />
                </div>
                <div className="item">
                  <div className="item-title">{item.title}</div>
                  <div className="item-description">{item.description}</div>
                  <LinkBox>
                    <span>Khám phá ngay</span>
                  </LinkBox>
                </div>
              </BlockItem>
            );
          })}
        </BlockContentDetail>
      </BlockContentStyled>
    );
  };

  const BlockContentCandidate = ({ title = '', list = [], type = '' }) => {
    return (
      <BlockContentStyled>
        <Title>{title}</Title>
        <BlockContentDetail type={type}>
          {list.map(item => {
            return (
              <BlockItemCandidate key={item.id}>
                <div className="top">
                  <div className="item-title">{item.title}</div>
                  <div className="item-image">
                    <Image
                      width={170}
                      height={120}
                      src={`/images/promo/${item.image}.png`}
                      alt={item.image}
                      className="desktop"
                      quality={100}
                    />
                    <Image
                      width={92}
                      height={70}
                      src={`/images/promo/${item.image}.png`}
                      alt={item.image}
                      className="mobile"
                      quality={100}
                    />
                  </div>
                </div>
                <div className="item-description">{item.description}</div>
              </BlockItemCandidate>
            );
          })}
        </BlockContentDetail>
        <div className="button-candidate">
          <Button
            variant={'solidBlue'}
            onClick={() => onChangeRouter(Resources.pages.candidates, true)}
          >
            <span>Trải nghiệm ngay</span>
          </Button>
        </div>
      </BlockContentStyled>
    );
  };

  return (
    <ContainerPage>
      <Banner>
        <Image
          src="/images/promo/bg-banner.png"
          fill
          alt="background"
          sizes="(max-width: 1024px) 100% ,746px "
          className="background desktop"
          priority={true}
          quality={100}
        />
        <Image
          src="/images/promo/bg-banner-mobile.png"
          fill
          alt="background"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="background mobile"
          priority={true}
          quality={100}
        />

        <MainBanner>
          <BannerContent>
            <span className="title ">Cần người đi làm gấp?</span>
            <span className="title description ">
              Đăng tin ngay - có ứng viên trong 24h!
            </span>
            <WrapperButton className="desktop">
              <Button variant={'solidBlue'} onClick={onLogin}>
                <span>Đăng nhập để bắt đầu</span>
              </Button>
            </WrapperButton>
          </BannerContent>

          <BannerBg>
            <Image
              src="/images/promo/main.png"
              fill
              alt="background"
              className="main desktop"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={true}
              quality={100}
            />

            <Image
              src="/images/promo/main-mobile.png"
              fill
              alt="background"
              className="main mobile"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={true}
              quality={100}
            />
          </BannerBg>
        </MainBanner>

        <WrapperButton className="mobile">
          <Button variant={'solidBlue'} onClick={onLogin}>
            <span>Đăng nhập để bắt đầu</span>
          </Button>
        </WrapperButton>
      </Banner>

      <BlockContent
        title="Giải pháp tuyển dụng toàn diện"
        list={recruitmentSolutions}
      />

      <ContentServiceBlock>
        <ContentService>
          <TitleService>
            Tuyển dụng vượt trội với gói dịch vụ nâng cao
          </TitleService>
          <ContentServiceItem>
            {serviceData.map((item, index) => (
              <div className="service-item" key={index}>
                <span className="service-icon"> </span>
                <span className="service-content">{item}</span>
              </div>
            ))}
            <div className="view-more">
              <a
                href="https://vieclam.net/blog/bang-gia-dich-vu-tai-vieclamnet-21363"
                target="_blank"
              >
                Xem chi tiết tại đây
              </a>
            </div>
          </ContentServiceItem>
        </ContentService>
        <div className="image-service">
          <Image
            src="/images/promo/service.png"
            fill
            alt="service"
            className="desktop"
            sizes="(max-width: 768px) 100vw, (max-width: 1366px) 70vw, 33vw"
            quality={100}
          />
          <Image
            src="/images/promo/service-mobile.png"
            fill
            alt="service"
            className="mobile"
            sizes="(max-width: 768px) 100vw, (max-width: 1366px) 70vw, 33vw"
            quality={100}
          />
        </div>
      </ContentServiceBlock>

      <BlockContentCandidate
        title="Nguồn ứng viên đa dạng"
        list={candidatesData}
        type="candidate"
      />

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={loginData.returnUrl}
          currentStep={loginData.step}
        />
      )}
    </ContainerPage>
  );
};

export default PromoComponent;
