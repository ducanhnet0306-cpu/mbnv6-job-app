import { useState, useEffect } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import { device } from "styles/break-points";
import { Resources, Constant } from "resources";
import { displayMobile, displayPC } from "components/common/display";
import Image from "next/image";
import BackgroundImageStatic from "components/common/background-image";

/* Footer styled */
export const FooterWrapper = styled.div`
  background-color: var(
    ${props =>
      props.layoutConfig.layout == Constant.layout.style.account
        ? "--state-base"
        : "--state-white"}
  );
  display: none;
  ${props => (props.layoutConfig.desktop.footer ? displayPC : null)}
  ${props => (props.layoutConfig.mobile.footer ? displayMobile : null)}
`;

const FooterContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 0 48px 0;
  user-select: none;

  ${device.down.md`
    padding: 24px 16px;
  `}
`;

const ColumnWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FooterRightMenuList = styled.ul`
  list-style: none;
`;

const FooterRightMenuItemWrapper = styled.li`
  padding-bottom: 8px;
  a {
    font-size: 14px;
    line-height: 20px;
  }
  ${device.down.md`
    padding-bottom: 6px;
    a {
      font-size: 12px;
      line-height: 16px;
    }
  `}
`;

const AppAndConnectionList = styled.ul`
  list-style: none;
  display: flex;
  gap: 13px;

  ${device.down.md`
    flex-direction: column;
    .img-qr {
      display: none;
    }
  `}
`;

const FooterRightDMCA = styled.div`
  margin-top: 10px;
`;

const FooterRightMenuItemRender = item => {
  const att = {};
  if (item.target_blank) att.target = "_blank";
  if (item.no_follow) att.rel = "nofollow noreferrer";
  return (
    <FooterRightMenuItemWrapper key={item.id}>
      <a href={item.url} {...att}>
        {item.name}
      </a>
    </FooterRightMenuItemWrapper>
  );
};
const FooterRightMenuItem = ({ items }) => {
  return (
    <FooterRightMenuList>
      {items.map(item => FooterRightMenuItemRender(item))}
    </FooterRightMenuList>
  );
};

const DMCAAndRegister = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
`;

const AppAndConnection = () => {
  const router = useRouter();
  const [refurl, setRefurl] = useState("");

  useEffect(() => {
    setRefurl(window.location.href);
  }, [router]);

  return (
    <>
      <AppAndConnectionList>
        <li>
          <BackgroundImageStatic
            className="img-qr"
            widthSize={"88px"}
            heightSize={"88px"}
            position={"-636px -20px"}
          />
        </li>

        <li>
          <ColumnWrapper>
            <Link
              href="https://apps.apple.com/vn/app/mua-ban-%C4%91%C4%83ng-tin-rao-v%E1%BA%B7t/id1034726283"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Tải Muaban.net trên App Store"
            >
              <BackgroundImageStatic
                widthSize={"136px"}
                heightSize={"40px"}
                position={"-736px -70px"}
              />
            </Link>

            <Link
              href="https://play.google.com/store/apps/details?id=net.muaban.docbao"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Tải Muaban.net trên Google Play"
            >
              <BackgroundImageStatic
                widthSize={"136px"}
                heightSize={"40px"}
                position={"-736px -20px"}
              />
            </Link>
          </ColumnWrapper>
        </li>
      </AppAndConnectionList>

      <DMCAAndRegister>
        <li>
          <FooterRightDMCA>
            <a
              href={`//www.dmca.com/Protection/Status.aspx?ID=123e32a1-48c0-4151-aa3b-3e80b4d96192&amp;refurl=${refurl}`}
              title="DMCA.com Protection Status"
              className="dmca-badge"
              rel="nofollow noreferrer"
              target="_blank"
            >
              <BackgroundImageStatic
                widthSize={"121px"}
                heightSize={"24px"}
                position={"-779px -119px"}
              />
            </a>
          </FooterRightDMCA>
        </li>

        <li>
          <Link
            href="http://online.gov.vn/HomePage/WebsiteDisplay.aspx?DocId=9110"
            rel="nofollow noreferrer"
            target="_blank"
            aria-label="Bộ Công Thương"
          >
            <BackgroundImageStatic
              widthSize={"132px"}
              heightSize={"49px"}
              position={"-640px -121px"}
            />
          </Link>
        </li>
      </DMCAAndRegister>
    </>
  );
};

const FooterLogoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  height: 68px;

  p {
    color: #d14200;
    font-size: 12px;
    line-height: 18px;
  }

  ${device.down.md`
    gap: 8px;
  `}
`;

const FooterLogo = () => (
  <FooterLogoWrapper>
    <Image
      src={Resources.icon.logo}
      alt=""
      width={252}
      height={42}
      unoptimized
      loading="lazy"
    />
    <p>Một sản phẩm của Muaban.net</p>
  </FooterLogoWrapper>
);

const ColumnTitle = styled.span`
  color: #003a9b;
  font-weight: 700;
  font-size: 14px;
  line-height: 20px;
`;

const FooterInfoWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;

  ${device.down.md`
    flex-direction: column;
    gap: 24px;
  `}
`;

const ContactColumnWrapper = styled(ColumnWrapper)`
  flex-grow: 1;
  gap: 16px;

  .img-qr-mobi {
    display: none;
  }

  ${device.down.md`
    .social-network {
      display: none;
    }

    .img-qr-mobi {
      display: block;
    }
  `}
`;

const AboutAndSupportColumnWrapper = styled(ColumnWrapper)`
  flex-grow: 2;
  flex-direction: row;
  justify-content: space-around;

  ${device.down.md`
    justify-content: unset;
    gap: 8px;
  `}
`;

const SocialNetwordWrapper = styled.div`
  width: 156px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SocialNetworkList = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;

  ${device.down.md`
    gap: 16px;
  `}
`;

const SocialNetwork = () => (
  <SocialNetwordWrapper className="social-network">
    <ColumnWrapper>
      <ColumnTitle>Mạng xã hội</ColumnTitle>
      <SocialNetworkList>
        <Link
          href="https://zalo.me/2756777849210475923"
          rel="nofollow noreferrer"
          target="_blank"
          aria-label="Trang Zalo của Muaban.net"
        >
          <BackgroundImageStatic
            widthSize="48px"
            heightSize="48px"
            widthMobile="32px"
            heightMobile="32px"
            position="-950px -20px"
            positionMobile="-935px -78px"
          />
        </Link>

        <Link
          href="http://youtube.com/c/baomuabantv"
          rel="nofollow noreferrer"
          target="_blank"
          aria-label="Trang Youtube của Muaban.net"
        >
          <BackgroundImageStatic
            widthSize="48px"
            widthMobile="32px"
            heightSize="48px"
            heightMobile="32px"
            position="-1009px -20px"
            positionMobile="-977px -78px"
          />
        </Link>

        <Link
          href="https://www.facebook.com/baomuaban"
          rel="nofollow noreferrer"
          target="_blank"
          aria-label="Trang facebook của Muaban.net"
        >
          <BackgroundImageStatic
            widthSize="48px"
            widthMobile="32px"
            heightSize="48px"
            heightMobile="32px"
            position="-893px -20px"
            positionMobile="-893px -78px"
          />
        </Link>
      </SocialNetworkList>
    </ColumnWrapper>

    <BackgroundImageStatic
      className="img-qr-mobi"
      widthSize={"88px"}
      heightSize={"88px"}
      position={"-636px -20px"}
      category={"common"}
    />
  </SocialNetwordWrapper>
);

const ContactColumn = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;

  a {
    text-decoration: underline;
  }
`;

const AboutColumn = styled(ColumnWrapper)`
  width: 156px;
`;

const HelpColumn = styled(ColumnWrapper)`
  width: 156px;
`;

const AppAndConnectionColumn = styled.div`
  display: flex;
  gap: 16px;

  .social-network {
    display: none;
  }

  ${device.down.md`
    .social-network {
      display: flex;
    }
  `}
`;

export const FooterContent = ({ about, info, help }) => (
  <FooterContentWrapper>
    <FooterLogo />

    <FooterInfoWrapper>
      <ContactColumnWrapper>
        <ContactColumn>
          <ColumnTitle>Liên hệ</ColumnTitle>
          <span>
            <b>Hotline:</b> 1900 6868
          </span>
          <span>
            <b>Email:</b>{" "}
            <a href="mailto:trogiup@muaban.net">trogiup@muaban.net</a>
          </span>
        </ContactColumn>

        <SocialNetwork />
      </ContactColumnWrapper>

      <AboutAndSupportColumnWrapper>
        <AboutColumn>
          <ColumnTitle>Về chúng tôi</ColumnTitle>
          {about?.length > 0 && <FooterRightMenuItem items={about} />}
        </AboutColumn>

        <HelpColumn>
          <ColumnTitle>Hỗ trợ</ColumnTitle>
          {help?.length > 0 && <FooterRightMenuItem items={help} />}
        </HelpColumn>
      </AboutAndSupportColumnWrapper>

      <AppAndConnectionColumn>
        <SocialNetwork />

        <ColumnWrapper>
          <ColumnTitle>Ứng dụng &amp; Kết nối</ColumnTitle>
          <AppAndConnection />
        </ColumnWrapper>
      </AppAndConnectionColumn>
    </FooterInfoWrapper>
  </FooterContentWrapper>
);
