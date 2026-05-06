'use client';
import { device } from '@/styles/break-points';
import styled from 'styled-components';
import StepLogin from './login';
import { useEffect, useState } from 'react';
import { Resources } from '@/resources';
import { Constant } from '@/resources/constant';
import { useAppContext } from '@/context';
import Popup, { PopupType } from '../popup';
import { storage } from '@/browser/storage';
import {
  classifiedServices,
  inboxServices,
  jobseekerServices,
  userServices
} from '@/services';
import { userAction } from '@/context/actions/user-action';
import StepForgotPassword from './forgot-password';
import StepRegister from './register';
import StepChangePassword from './change-password';
import { toast } from 'react-toastify';

import { PageLoader } from '../loader';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { useRouter } from 'next/navigation';

const LoginPopupWrapper = styled.div`
  display: flex;
  > img {
    width: 332px;
    height: 650px;
  }

  ${device.down.lg`
    height: 100%;
    background: url('/images/login/bg-login-mobile.png') center center no-repeat;
    background-size: cover;
    flex-direction: column;
    padding-bottom: 16px;
    >img {
      display: none;
    }
  `}
`;

export const STEP = {
  LOGIN: 'login',
  REGISTER: 'register',
  FORGOT_PASSWORD: 'forgot_password',
  CHANGE_PASSWORD: 'change_password'
};

const MBNUrl = process.env.NEXT_PUBLIC_MUABAN_URL;

const LoginPopup = ({
  open = false,
  setOpen,
  returnUrl = '',
  currentStep = 'login',
  isTracking = false,
  tracking = () => {},
  isSubModal = false
}) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    },
    dispatch
  } = useAppContext();
  const [step, setStep] = useState(currentStep);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setStep(currentStep);
  }, [currentStep]);

  const onResolvedHandler = async (token, phone) => {
    setLoading(true);
    storage.setCache(Constant.storageKey.token, token);
    const isMBNPage = returnUrl.includes(MBNUrl);

    if (phone) {
      const tokens = storage.getCache('tokens') || {};
      tokens[phone] = token;
      storage.setCache('tokens', tokens);
    }

    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({ type: userAction.LOGIN, payload: { self: { ...resp.data } } });
      dataLayer.push({
        event: 'login',
        user_id: resp?.data?.id ?? null,
        customer_type: 'returning',
        method: 'phone',
        email: resp?.data?.email ?? null,
        user_role: '',
        page_platform: 'Web'
      });
    }

    const respJobseeker = await jobseekerServices.getSelf();
    if (respJobseeker.success && respJobseeker.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...respJobseeker.data } }
      });
    } else {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: null }
      });
    }

    getLoginInfo();
    getUnreadInboxesAuthorized();

    if (isTracking) {
      tracking();
    }
    if (returnUrl && returnUrl != window.location.href) {
      if (isMBNPage) {
        redirectToMBN(returnUrl, authorized, false);
      } else {
        // Check trường hợp login xong sẽ redirect vô page Đăng tin
        // Check đủ điều kiện để đăng tin thì mới redirect
        if (returnUrl == Resources.pages.postingFlow) {
          const resp = await classifiedServices.postingCheckBlock({
            site_id: 3
          });
          if (resp.success) {
            router.push(Resources.pages.postingFlow);
          } else {
            toast.error(resp.error?.message || Resources.generalError);
          }
        } else {
          router.push(returnUrl);
        }
      }

      setOpen(false);
    } else {
      setOpen(false);
    }

    setLoading(false);
  };

  const getLoginInfo = async () => {
    const resp = await userServices.getLoginInfo();
    if (resp.success) {
      dispatch({
        type: userAction.SET_LOGIN_INFO,
        payload: { loginInfo: { ...resp.data } }
      });
    }
  };

  const getUnreadInboxesAuthorized = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();

    if (resp.success) {
      dispatchUnreadInbox(resp.data.total_unreads);
      actionUpdateInbox(resp.data);
      dispatchSetInboxes(resp.data);
    }
  };
  const dispatchUnreadInbox = unread => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };
  const actionUpdateInbox = items => {
    const { candidate, common } = items;
    const hasNew = common?.has_new || candidate?.has_new || false;
    dispatch({
      type: userAction.SET_HAS_NEW_INBOX,
      payload: { hasNewInbox: hasNew }
    });
  };
  const dispatchSetInboxes = data => {
    dispatch({ type: userAction.SET_INBOXES, payload: data });
  };

  const onSetStep = step => {
    setStep(step);
  };

  const renderStep = () => {
    switch (step) {
      case 'login':
        return (
          <StepLogin
            onClose={() => setOpen(false)}
            onResolved={onResolvedHandler}
            onSetStep={onSetStep}
            parentStep={step}
          />
        );
      case 'forgot_password':
        return (
          <StepForgotPassword
            onClose={() => setOpen(false)}
            onSetNewStep={onSetStep}
            parentStep={step}
          />
        );
      case 'register':
        return (
          <StepRegister
            onClose={() => setOpen(false)}
            onResolved={onResolvedHandler}
            onSetStep={onSetStep}
            parentStep={step}
          />
        );
      case 'change_password':
        return (
          <StepChangePassword
            onClose={() => setOpen(false)}
            onSetStep={onSetStep}
          />
        );
      default:
        return null;
    }
  };

  const body = (
    <LoginPopupWrapper>
      <img
        src={`${Resources.icon.staticUrl}/images/login/bg-login.png`}
        alt=""
        width={332}
        height={650}
      />
      {renderStep()}
    </LoginPopupWrapper>
  );

  if (loading) {
    return <PageLoader />;
  }

  return (
    <Popup
      open={open}
      width={!isMobile && '752px'}
      height={!isMobile ? '650px' : null}
      onClose={() => setOpen(false)}
      isSubModal={isSubModal}
      closeWhenClickOutside={false}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="66px"
      body={body}
    />
  );
};

export default LoginPopup;
