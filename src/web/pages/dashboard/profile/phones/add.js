import { useRouter } from 'next/router';
import { Resources, Constant } from '@/resources';
import { AccountNavigator } from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import { getHash } from '@/utils/common';
import { AddPhoneWithAutoSendOTP } from '@/components/account/phones/add-phone-with-auto-send-otp';
import { getCommonConfig } from '@/services';
import { Suspense } from 'react';

const PhoneAdd = () => {
  const router = useRouter();
  const hashPath = getHash(router.asPath);
  const returnUrl = router.asPath.split('?returnUrl=');

  const onCompletedHandler = () => {
    if (returnUrl[1]) {
      window.location.href = returnUrl[1];
    } else {
      if (hashPath['phone']) {
        let url = hashPath['returnUrl'];
        window.location.href = url
          ? decodeURIComponent(url)
          : Resources.pages.post;
      } else {
        window.location.href = Resources.pages.account;
      }
    }
  };

  return (
    <Suspense>
      <Meta title={'Thêm số điện thoại'} />
      <AccountNavigator title="Thông tin tài khoản" />
      <div>
        {hashPath['phone'] && (
          <AddPhoneWithAutoSendOTP
            onCompleted={onCompletedHandler}
            phonePosting={hashPath['phone']}
            returnUrl={hashPath['returnUrl']}
          />
        )}
      </div>
    </Suspense>
  );
};

PhoneAdd.config = {
  auth: true,
  layout: Constant.layout.style.common,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true,
  test: true
};

PhoneAdd.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  return {
    menuConfig,
    footer: commonConfig.footer
  };
};

export default PhoneAdd;
