import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant } from '@/resources';
import { jobseekerServices, userServices } from '@/services';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

const Callback = () => {
  const router = useRouter();
  const {
    state: {
      user: { authorized, self }
    },
    dispatch
  } = useAppContext();

  const dispatchToken = token => {
    storage.setCache(Constant.storageKey.token, token);
    getLoginInfo();
    getSelf();
    getJobseeker();

    const provider = Cookies.get('token_provider');
    dataLayer.push({
      event: 'login',
      user_id: self?.id ?? null,
      customer_type: 'returning',
      method: provider,
      email: self?.email ?? null,
      user_role: '',
      page_platform: 'Web'
    });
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

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({ type: userAction.LOGIN, payload: { self: { ...resp.data } } });
    }
  };

  const getJobseeker = async () => {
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
  };

  const redirect = () => {
    const url = Cookies.get('__Secure-next-auth.callback-url') || '/';
    router.push(url);
  };

  useEffect(() => {
    const token = Cookies.get('token');
    if (token) {
      dispatchToken(token);
      Cookies.remove('token', {
        domain: process.env.NEXT_PUBLIC_DOMAIN_COOKIE
      });
    } else {
      redirect();
    }
  }, []);

  return <div></div>;
};

export default Callback;
