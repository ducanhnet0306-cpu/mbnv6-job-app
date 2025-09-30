import {
  AccountName,
  ButtonClassified,
  LineDot,
  NameWrapper,
  SidebarFlex,
  SidebarWrapper,
  WelcomeContent
} from './style';
import Utilities from './utilities';
import MBPayWallet from './mbpay';
import Personal from './personal';
import { Resources } from '@/resources';
import { MBN_VLN_MAPPINGS } from '@/utils/common';
import { useRouter } from 'next/router';
import { classifiedServices } from '@/services';
import { toast } from 'react-toastify';

const Sidebar = ({ account, data, authorized, menuConfig }) => {
  const router = useRouter();

  const onClickMenuItem = item => {
    const isMBNPage = Object.keys(MBN_VLN_MAPPINGS).includes(item.code);

    if (item.is_anonymous === false && !authorized) {
      // Nếu là page của MBN thì cần returnUrl là page hiện tại.
      if (isMBNPage) {
        router.push(Resources.mbnPages.login(router.asPath));
      } else {
        router.push(Resources.mbnPages.login(item.url));
      }
    } else {
      if (isMBNPage) {
        const mbnUrl = MBN_VLN_MAPPINGS[item.code];
        if (typeof mbnUrl === 'function') {
          const url = mbnUrl({
            returnUrl: `${Resources.url.rootUrl}${router.asPath}`
          });
          router.push(url);
        } else {
          router.push(mbnUrl);
        }

        return;
      }

      router.push(item.url);
    }
  };

  const onAddPosting = async () => {
    const resp = await classifiedServices.postingCheckBlock();

    if (resp.success) {
      router.push(Resources.pages.postingFlow);
    } else {
      toast.error(
        resp.error?.message ||
          'Bạn đã vượt quá 10 tin nháp. Vui lòng mua dịch vụ cho các tin này và thử lại.'
      );
    }
  };

  const getMenuData = menus => {
    if (!authorized) {
      return menus?.filter(item => !item.is_auth);
    }

    return menus;
  };

  const avatar = data?.image_url || Resources.images.defaultAvatar;

  return (
    <SidebarWrapper>
      <SidebarFlex>
        {authorized ? (
          <AccountName>
            <img src={avatar} width={40} height={40} alt="" />
            <NameWrapper>
              <span className="name-title">Xin chào,</span>
              <span className="full-name">
                {data?.full_name ? data?.full_name : data?.phone}
              </span>
            </NameWrapper>
          </AccountName>
        ) : (
          <WelcomeContent>
            <span>Xin chào, Nhà tuyển dụng</span>
          </WelcomeContent>
        )}

        <LineDot />

        {/* <ButtonClassified onClick={onAddPosting}>
          <img
            src="/icons/classified-icon-white.svg"
            width={24}
            height={24}
            alt=""
          />
          <span className="title">Đăng tin</span>
        </ButtonClassified>

        <LineDot /> */}

        <Utilities
          data={getMenuData(menuConfig?.utilities_employer)}
          onClickMenuItem={onClickMenuItem}
          authorized={authorized}
        />

        <MBPayWallet
          data={getMenuData(menuConfig?.mbpay_wallet)}
          account={account}
          authorized={authorized}
          onClickMenuItem={onClickMenuItem}
        />

        <Personal
          data={getMenuData(menuConfig?.personal_employer)}
          onClickMenuItem={onClickMenuItem}
          authorized={authorized}
        />
      </SidebarFlex>
    </SidebarWrapper>
  );
};

export default Sidebar;
