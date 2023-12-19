import { useAppContext } from '@/context';
import Meta from '../common/seo/meta';
import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import {
  Bagde,
  DefaultAvatar,
  EmployerHeader,
  EmployerWrapper,
  MBPayContent,
  MBPayWrapper,
  UltilityItem,
  UltilityWrapper,
  UnauthorizeContent,
  UserInfo
} from './style';
import { EmployerLogo } from '../common/logo';
import { Button, ButtonVariant } from '../common/form';
import { getCoverBackgroundColor } from '@/utils/common';
import { Constant, Resources } from '@/resources';
import { jobServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

const UltilityConfig = {
  candidates: { bgImg: '/images/menus/candidates.png' },
  manage_candidates: { bgImg: '/images/menus/manage_candidates.png' },
  manage_listing: { bgImg: '/images/menus/manage_listing.png' }
};

const EmployerHome = ({ menuConfig }) => {
  const router = useRouter();

  const {
    state: {
      user: { authorized, self, unread },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    // Page Employer home chỉ hiển thị mobile, desktop sẽ về home.
    if (!isMobile) {
      router.push('/');
    }
  }, [isMobile]);

  useEffect(() => {
    if (authorized) {
      getUnreads();
    }
  }, [authorized]);

  const getUnreads = async () => {
    const resp = await jobServices.getUnread();
    if (resp.success) {
      dispatch({
        type: userAction.SET_UNREAD,
        payload: { data: resp.data.total }
      });
    }
  };

  let firstLetter = '';
  if (self) {
    const names = (self.full_name || self.phone)?.split(' ');
    firstLetter = names[names.length - 1].charAt(0);
  }
  const bgColor = useMemo(() => getCoverBackgroundColor(), []);

  const onLogin = () => {
    router.push(Resources.mbnPages.login(router.asPath));
  };

  return (
    <EmployerWrapper>
      <Meta title="Nhà tuyển dụng" />

      <EmployerHeader>
        <EmployerLogo />
        <Button
          variant={ButtonVariant.outlineGray}
          style={{ color: '#01163A', borderColor: '#01163A', width: '120px' }}
        >
          Đăng tin
        </Button>
      </EmployerHeader>

      {authorized ? (
        <UserInfo>
          {self.image_url ? (
            <img alt="avatar" className="avatar" src={self.image_url} />
          ) : (
            <DefaultAvatar bgColor={bgColor}>
              <span>{firstLetter.toUpperCase()}</span>
            </DefaultAvatar>
          )}

          <div>
            <div>
              <span>Xin chào,</span>
            </div>
            <div>
              <span className="full-name">{self.full_name || self.phone}</span>
            </div>
          </div>
        </UserInfo>
      ) : (
        <UnauthorizeContent>
          <span>Xin chào, Nhà tuyển dụng</span>
          <div className="sign-in" onClick={onLogin}>
            Đăng nhập ngay
          </div>
        </UnauthorizeContent>
      )}

      <UltilityWrapper>
        {menuConfig.utilities.map(menu => (
          <UltilityItem key={menu.id} bgImg={UltilityConfig[menu.code]?.bgImg}>
            <div className="icon">
              <img alt="" src={menu.icon_url} />
              {menu.code === Constant.menu.code.manageCandidate &&
                unread > 0 && (
                  <Bagde>
                    <span>{unread}</span>
                  </Bagde>
                )}
            </div>
            <span className="name">{menu.name}</span>
          </UltilityItem>
        ))}
      </UltilityWrapper>

      <MBPayWrapper>
        <h3 className="title">Ví Pay+</h3>
        <MBPayContent>
          <div className="balance-wrapper">
            <div className="balance-item">
              <span className="title">Tài khoản chính</span>
              <h2 className="balance">120000</h2>
            </div>
          </div>
        </MBPayContent>
      </MBPayWrapper>
    </EmployerWrapper>
  );
};

export default EmployerHome;
