import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { device } from 'styles/break-points';
import { Resources } from 'resources';
import { displayMobile, displayPC } from 'components/common/display';
import Image from 'next/image';

/* Footer styled */
export const FooterWrapper = styled.div`
  background-color: var(--state-white);
  display: none;
  ${props => (props.config.desktop.footer ? displayPC : null)}
  ${props => (props.config.mobile.footer ? displayMobile : null)}
`;

const FooterContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 0 48px 0;
  user-select: none;

  ul {
    list-style: none;
  }

  ${device.down.lg`
    padding: 24px 16px;
    padding-bottom: 80px;
  `}
`;

const ColumnWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const AppAndConnectionList = styled.ul`
  display: flex;
  gap: 13px;

  ${device.down.lg`
    .img-qr {
      display: none;
    }
  `}
`;

const FooterRightMenuItemWrapper = styled.li`
  a {
    font-size: 14px;
    line-height: 20px;
  }

  ${device.down.lg`
    a {
      font-size: 12px;
      line-height: 18px;
    }
  `}
`;

const Title = styled.span`
  font-size: 12px;
  line-height: 18px;
  color: #000;
`;

const FooterMenuItem = item => {
  const att = {};
  if (item.target_blank) att.target = '_blank';
  if (item.no_follow) att.rel = 'nofollow noreferrer';

  return (
    <FooterRightMenuItemWrapper key={item.id}>
      <a href={item.url} {...att}>
        <Title>{item.name}</Title>
      </a>
    </FooterRightMenuItemWrapper>
  );
};

const FooterMenuListWrapper = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FooterMenuList = ({ items }) => (
  <FooterMenuListWrapper>
    {items.map(item => FooterMenuItem(item))}
  </FooterMenuListWrapper>
);

const DMCAAndRegister = styled.ul`
  display: flex;
  gap: 8px;
`;

const AppAndConnection = () => {
  const router = useRouter();
  const [refurl, setRefurl] = useState('');

  useEffect(() => {
    setRefurl(window.location.href);
  }, [router]);

  return (
    <>
      <AppAndConnectionList>
        <li>
          <img
            src="/images/qr.png"
            // className="img-qr"
            width={84}
            height={84}
            alt="qr"
          />
        </li>

        <li>
          <ColumnWrapper>
            <div>
              <Link
                href="https://play.google.com/store/apps/details?id=net.muaban.docbao"
                rel="nofollow noreferrer"
                target="_blank"
                aria-label="Tải Muaban.net trên Google Play"
              >
                <img
                  src="/images/chplay.png"
                  width={123}
                  height={36}
                  alt="chplay"
                />
              </Link>
            </div>

            <div>
              <Link
                href="https://apps.apple.com/vn/app/mua-ban-%C4%91%C4%83ng-tin-rao-v%E1%BA%B7t/id1034726283"
                rel="nofollow noreferrer"
                target="_blank"
                aria-label="Tải Muaban.net trên App Store"
              >
                <img
                  src="/images/apple-store.png"
                  width={123}
                  height={36}
                  alt="apple-store"
                />
              </Link>
            </div>
          </ColumnWrapper>
        </li>
      </AppAndConnectionList>

      <DMCAAndRegister>
        <li>
          <div>
            <a
              href={`//www.dmca.com/Protection/Status.aspx?ID=123e32a1-48c0-4151-aa3b-3e80b4d96192&amp;refurl=${refurl}`}
              title="DMCA.com Protection Status"
              className="dmca-badge"
              rel="nofollow noreferrer"
              target="_blank"
            >
              <img
                src="/images/dmca_protected.png"
                width={124}
                height={24}
                alt="dmca"
              />
            </a>
          </div>
        </li>

        <li>
          <div>
            <Link
              href="http://online.gov.vn/HomePage/WebsiteDisplay.aspx?DocId=9110"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Bộ Công Thương"
            >
              <img src="/images/gov.png" width={127} height={39} alt="gov" />
            </Link>
          </div>
        </li>
      </DMCAAndRegister>
    </>
  );
};

const FooterLogoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  p {
    color: #d14200;
    font-size: 12px;
    line-height: 18px;
  }

  ${device.down.lg`
    gap: 8px;

    > img {
      width: 190px;
      height: 32px;
    }
  `}
`;

const FooterLogo = () => (
  <FooterLogoWrapper>
    <Image
      src={Resources.icon.logoFooter}
      alt=""
      width={217}
      height={36}
      unoptimized
      priority
    />
  </FooterLogoWrapper>
);

const ColumnTitle = styled.h3`
  color: #084ab9;
  font-weight: 700;
  font-size: 14px;
  line-height: 21px;
  width: max-content;
`;

const FooterInfoWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;

  ${device.down.lg`
    flex-direction: column;
    gap: 24px;
  `}
`;

const ContactColumnWrapper = styled(ColumnWrapper)`
  gap: 16px;
  width: 100%;

  .img-qr-mobi {
    display: none;
  }

  ${device.down.lg`
    .social-network {
      display: none;
    }

    .img-qr-mobi {
      display: block;
    }
  `}
`;

const SocialNetwordWrapper = styled.div`
  width: 184px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  ${device.down.lg`
      width: 100% !important;;
  `}
`;

const SocialNetworkList = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  .social-group {
    gap: 8px;
    display: flex;

    ${device.down.lg`
    flex-direction: column;
  `}
    img {
      width: 40px;
      height: 40px;
    }
  }
`;

const DMCA = styled.a`
  margin-top: 16px;
`;

const WrapperLogo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-start;
  .description-logo {
    font-size: 12px;
    font-weight: 400;
    color: #64646d;
  }
`;
const SocialNetwork = () => {
  const [refurl, setRefurl] = useState('');

  const router = useRouter();

  useEffect(() => {
    setRefurl(window.location.href);
  }, [router]);

  return (
    <SocialNetwordWrapper className="social-network">
      <ColumnWrapper>
        <ColumnTitle>Mạng xã hội</ColumnTitle>
        <SocialNetworkList>
          <div className="social-group">
            <Link
              href="https://www.tiktok.com/@vieclamnet"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Trang Tiktok của Vieclam.net"
            >
              <img src="/images/tiktok.png" alt="tiktok" />
            </Link>

            <Link
              href="https://www.youtube.com/channel/UCMduyoUa_6aiNRDb9d9kmww"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Trang Youtube của Vieclam.net"
            >
              <img src="/images/youtube.png" alt="youtube" />
            </Link>
          </div>

          <div className="social-group">
            <Link
              href="https://www.facebook.com/profile.php?id=61555386943851"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Trang facebook của Vieclam.net"
            >
              <img src="/images/facebook.png" alt="facebook" />
            </Link>

            <Link
              href=" https://zalo.me/vieclamnet"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Trang zalo của Vieclam.net"
            >
              <img src="/images/zalo-footer.png" alt="facebook" />
            </Link>
          </div>
        </SocialNetworkList>
      </ColumnWrapper>

      <DMCA
        href={`//www.dmca.com/Protection/Status.aspx?ID=123e32a1-48c0-4151-aa3b-3e80b4d96192&amp;refurl=${refurl}`}
        title="DMCA.com Protection Status"
        className="dmca-badge"
        rel="nofollow noreferrer"
        target="_blank"
      >
        <img
          src="/images/dmca_protected.png"
          width={124}
          height={24}
          alt="dmca"
        />
      </DMCA>
    </SocialNetwordWrapper>
  );
};

const ContactColumn = styled.ul`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 18px;

  .about {
    display: flex;
    flex-direction: column;
    gap: 8px;

    font-size: 12px;
    line-height: 18px;
  }

  .underline {
    text-decoration: underline;
  }

  .flex_column {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .support {
    max-width: 223px;

    ${device.down.lg`
      max-width: 100%;
      width: 100%;
    `}
  }

  ${device.down.lg`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 32px;
  `}

  .right {
    ${device.down.lg`
       width: 43%;
     `}
  }
`;

const AppAndConnectionColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  /* .social-network {
    display: none;
  } */

  ${device.down.lg`
    .social-network {
      display: flex;
    }

    > div {
      width: calc(50% - 8px);
    }
  `}
`;

export const FooterContent = ({ support, candidate, employer, about }) => (
  <FooterContentWrapper>
    <WrapperLogo>
      <FooterLogo />
      <div className="description-logo">Phiên bản thử nghiệm</div>
    </WrapperLogo>

    <FooterInfoWrapper>
      <ContactColumnWrapper>
        <ContactColumn>
          <div className="flex_column support">
            <div>
              <li>
                <ColumnTitle>Trung tâm hỗ trợ</ColumnTitle>
              </li>
            </div>
            <div className="about">
              <li>
                <span>CÔNG TY CỔ PHẦN ĐỊNH ANH</span>
              </li>
              <li>
                <span>
                  <b>Hotline:</b> 028 7300 1234
                </span>
              </li>
              <li>
                <span>
                  <b>MST:</b> 0100255844, cấp ngày 11/12/2008
                </span>
              </li>
              <li>
                <span>
                  <b>Trụ sở chính:</b> Số 28-30 Đường số 2, khu phố Hưng Gia 5,
                  phường Tân Phong, Quận 7, TP. Hồ Chí Minh
                </span>
              </li>

              {support?.length > 0 && <FooterMenuList items={support} />}
            </div>
          </div>

          {about?.length > 0 && (
            <div className="flex_column right">
              <ColumnTitle>Về chúng tôi</ColumnTitle>
              <FooterMenuList items={about} />
            </div>
          )}

          <div className="flex_column right">
            <ColumnTitle>Dành cho ứng viên</ColumnTitle>
            {candidate?.length > 0 && <FooterMenuList items={candidate} />}
          </div>

          <div className="flex_column right">
            <ColumnTitle>Dành cho nhà tuyển dụng</ColumnTitle>
            {employer?.length > 0 && <FooterMenuList items={employer} />}
          </div>

          <AppAndConnectionColumn className="right">
            <SocialNetwork />
          </AppAndConnectionColumn>
        </ContactColumn>
      </ContactColumnWrapper>
    </FooterInfoWrapper>
  </FooterContentWrapper>
);
