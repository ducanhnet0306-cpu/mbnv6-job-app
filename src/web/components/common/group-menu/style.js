import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { useAsPath } from '@/hooks/use-as-path';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { Constant, Resources } from '@/resources';
import { userServices } from '@/services';
import {
  isAccountHasDeposit,
  MBN_VLN_MAPPINGS,
  toastUnimplementFeature
} from '@/utils/common';
import { useRouter } from 'next/navigation';

import styled, { css } from 'styled-components';

const sideBarCss = css`
  height: 40px;
  background-color: #ecedef;
  padding: 12px 16px !important;
  color: #717171;
  display: flex;
  align-items: center;
`;

export const GroupMenuWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

export const MenuItemTitle = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  padding: 12px 16px 0 16px;

  ${props => props.isSidebar && sideBarCss}
`;

const MenuItemContentWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => (!props.$isSidebar ? '12px 0' : '12px 16px')};
  margin: ${props => !props.$isSidebar && '0 16px'};
  border-bottom: solid 1px #ecedef;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }
`;

const ContentLeft = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  > span {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }
`;

const ContentRight = styled.div`
  display: flex;
`;

const SaleWrapper = styled.div`
  background-color: #d93843;
  border-radius: 8px;
  padding: 0.5px 4px;
  width: 74px;
  display: flex;
  align-items: center;
  text-align: center;
  position: relative;
  &::before {
    position: absolute;
    content: ' ';
    width: 12px;
    height: 12px;
    background: url('/icons/16/reward-flower.svg') center center no-repeat;
    left: -2px;
    top: -3px;
  }
  > span {
    font-size: 10px;
    line-height: 15px;
    font-weight: 400;
    color: #ffffff;
  }
`;

const DepositBadge = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.5px 5.5px;
  height: 16px;
  background-color: #ef4444;
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
  text-transform: capitalize;
  color: var(--state-white);
  border-radius: 8px;
`;

const UNIMPLEMENT_MENUS = ['saved_favorites', 'saved_searches'];
const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

export const MenuItem = ({
  item,
  prefixIcon,
  suffixIcon,
  isOpenNewTab,
  authorized,
  authType,
  config,
  isSidebar,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  const router = useRouter();
  const asPath = useAsPath();
  const {
    state: {
      user: { self, loginInfo }
    },
    dispatch
  } = useAppContext();

  const onLogout = async () => {
    await userServices.logout();
    storage.removeCache(Constant.storageKey.token);
    storage.removeCache(Constant.storageKey.posting);
    storage.removeCache(Constant.storageKey.manage_business);

    // config.auth = true --> về home,
    // config.auth != true --> về trang hiện tại.
    const returnPath = config?.auth ? '/' : asPath;
    window.location.href = returnPath;
  };

  const chatHandler = () => {
    if (allowChat) {
      window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
    } else {
      toastUnimplementFeature();
    }
  };

  const onClickMenuItem = item => {
    if (UNIMPLEMENT_MENUS.includes(item.code)) {
      toastUnimplementFeature();
      return;
    }
    const mbnUrl = MBN_VLN_MAPPINGS[item.code];

    if (item.is_anonymous === false && !authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(window.location.href);
    } else {
      if (Object.keys(MBN_VLN_MAPPINGS).includes(item.code)) {
        if (typeof mbnUrl === 'function') {
          const url = mbnUrl();
          if (isOpenNewTab) {
            redirectToMBN(url, authorized, true);
          } else {
            redirectToMBN(url, authorized, false);
          }
        } else {
          if (isOpenNewTab) {
            redirectToMBN(mbnUrl, authorized, true);
          } else {
            redirectToMBN(mbnUrl, authorized, false);
          }
        }

        return;
      }

      if (item.code === 'sign_out') {
        onLogout();
        return;
      }

      if (item.code == 'change_password') {
        setOpenLogin(true);
        setStep('change_password');
        return;
      }

      if (item.code !== 'chat') {
        if (isOpenNewTab) {
          window.open(item.url, '_blank');
        } else {
          if (item.code === 'notify') {
            dispatch({
              type: userAction.SET_HAS_NEW_INBOX,
              payload: { hasNewInbox: false }
            });
          }
          router.push(item.url);
        }
      } else {
        chatHandler();
      }
    }
  };

  if (item.is_auth && !authorized) {
    return null;
  }

  const isDeposit = isAccountHasDeposit(loginInfo);

  return (
    <MenuItemContentWrapper
      $isSidebar={isSidebar}
      key={item.id}
      onClick={() => onClickMenuItem(item)}
    >
      <ContentLeft>
        {prefixIcon && <img src={prefixIcon} alt="" />}
        <span className="content">{item.name}</span>
      </ContentLeft>

      {suffixIcon && item.code !== 'sign_out' && (
        <ContentRight>
          <img src={suffixIcon} alt="" />
        </ContentRight>
      )}

      {item.code === 'deposit' && (
        <>
          {self?.has_deposit_reward ? (
            <SaleWrapper>
              <span>Tặng đến 30%</span>
            </SaleWrapper>
          ) : (
            isDeposit && <DepositBadge>Tặng thêm 50%</DepositBadge>
          )}
        </>
      )}
    </MenuItemContentWrapper>
  );
};
