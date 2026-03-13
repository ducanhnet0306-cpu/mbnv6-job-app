import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Link from 'next/link';
import { device } from '@/styles/break-points';
import { Resources } from '@/resources';
import { displayMobile, displayPC } from '@/components/common/display';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context';

/* Footer styled */
export const FooterWrapper = styled.div`
  background-color: var(--state-white);
  display: none;
  box-shadow: 0px -2px 8px 0px #00000014;

  ${props => (props.config.desktop.footer ? displayPC : null)}
  ${props => (props.config.mobile.footer ? displayMobile : null)}
`;

const FooterContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 0 48px 0;
  user-select: text;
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

const EXCEPT_ID = [29, 35, 36];

const FooterMenuItem = (item, setReturnUrl, setOpenLogin) => {
  const {
    state: {
      user: { authorized }
    }
  } = useAppContext();

  const att = {};
  if (item.target_blank) att.target = '_blank';
  if (item.no_follow) att.rel = 'noreferrer';

  const onClickItem = e => {
    e.preventDefault();
    const isExcept = EXCEPT_ID.includes(item.id);
    // Không thuộc danh sách đặc biệt → mở luôn
    if (!isExcept) {
      window.open(item.url);
      return;
    }
    // Thuộc danh sách nhưng chưa login
    if (!authorized) {
      setOpenLogin?.(true);
      setReturnUrl?.(item.url);
      return;
    }
    // Thuộc danh sách và đã login
    window.open(item.url);
  };

  return (
    <FooterRightMenuItemWrapper key={item.id}>
      <a href={item.url} {...att} onClick={onClickItem}>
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

const FooterMenuList = ({ items, setReturnUrl, setOpenLogin }) => (
  <FooterMenuListWrapper>
    {items.map(item => FooterMenuItem(item, setReturnUrl, setOpenLogin))}
  </FooterMenuListWrapper>
);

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

const SocialNetworkWrapper = styled.div`
  width: 184px;
  display: flex;
  flex-direction: column;
  gap: 24px;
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
    <SocialNetworkWrapper className="social-network">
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
              href="https://www.youtube.com/@Vieclam_net"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Trang Youtube của Vieclam.net"
            >
              <img src="/images/youtube.png" alt="youtube" />
            </Link>
          </div>

          <div className="social-group">
            <Link
              href="https://www.facebook.com/vieclamnet.official/"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Trang facebook của Vieclam.net"
            >
              <img src="/images/facebook.png" alt="facebook" />
            </Link>

            <Link
              href="https://zalo.me/vieclamnet"
              rel="nofollow noreferrer"
              target="_blank"
              aria-label="Trang zalo của Vieclam.net"
            >
              <img src="/images/zalo-footer.png" alt="zalo" />
            </Link>
          </div>
        </SocialNetworkList>
      </ColumnWrapper>

      <a
        href={`//www.dmca.com/Protection/Status.aspx?ID=123e32a1-48c0-4151-aa3b-3e80b4d96192&amp;refurl=${refurl}`}
        title="DMCA.com Protection Status"
        className="dmca-badge"
        rel="nofollow noreferrer"
        target="_blank"
      >
        <img
          className="lazyload"
          data-src="/images/dmca_protected.png"
          width={124}
          height={24}
          alt="dmca"
        />
      </a>

      <a
        href="http://online.gov.vn/Home/WebDetails/122616"
        rel="nofollow noreferrer"
        target="_blank"
        aria-label="Bộ Công Thương"
      >
        <img
          className="lazyload"
          data-src="/images/gov.png"
          width={127}
          height={39}
          alt="gov"
        />
      </a>
    </SocialNetworkWrapper>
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

    .location {
      display: flex;
      flex-direction: column;
      gap: 4px;
      > ul {
        padding-left: 20px;
        list-style: disc;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
    }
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

export const FooterContent = ({
  support,
  candidate,
  employer,
  about,
  setReturnUrl,
  setOpenLogin
}) => (
  <FooterContentWrapper>
    <WrapperLogo>
      <FooterLogo />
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
                  <b>MST:</b> 0100255844, cấp ngày 11/12/2008
                </span>
              </li>
              <li>
                <span>
                  <b>Hotline:</b> 028 7300 1234 - 024 7300 1234
                </span>
              </li>

              <li className="location">
                <span>
                  <b>Trụ sở chính:</b>
                </span>
                <ul>
                  <li>
                    Số 28 - 30 Đường số 2, Khu phố Hưng Gia 5, Phường Tân Hưng,
                    Thành phố Hồ Chí Minh, Việt Nam
                  </li>
                </ul>
              </li>
              <li className="location">
                <span>
                  <b>Văn phòng giao dịch:</b>
                </span>
                <ul>
                  <li>
                    67/3 Lý Long Tường, Khu phố Nam Quang 2, Phường Tân Hưng,
                    Thành phố Hồ Chí Minh
                  </li>
                  <li>38 Cửa Đông, Phường Hoàn Kiếm, Thành phố Hà Nội</li>
                </ul>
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
            {candidate?.length > 0 && (
              <FooterMenuList
                items={candidate}
                setReturnUrl={setReturnUrl}
                setOpenLogin={setOpenLogin}
              />
            )}
          </div>

          <div className="flex_column right">
            <ColumnTitle>Dành cho nhà tuyển dụng</ColumnTitle>
            {employer?.length > 0 && (
              <FooterMenuList
                items={employer}
                setReturnUrl={setReturnUrl}
                setOpenLogin={setOpenLogin}
              />
            )}
          </div>

          <AppAndConnectionColumn className="right">
            <SocialNetwork />
          </AppAndConnectionColumn>
        </ContactColumn>
      </ContactColumnWrapper>
    </FooterInfoWrapper>
  </FooterContentWrapper>
);
