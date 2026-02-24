import { useAsPath } from '@/hooks/use-as-path';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { Resources } from '@/resources';
import { isDateHasReward } from '@/utils/range-date';
import Image from 'next/image';
import Link from 'next/link';

import React, { useEffect, useState } from 'react';
const RewardBadgeNotify = () => {
  const asPath = useAsPath();
  const [isShow, setIsShow] = useState<boolean>(false);
  useEffect(() => {
    const isStore = sessionStorage.getItem('is-badge-reward');
    if (isDateHasReward) {
      setIsShow(!isStore);
    }
  }, []);

  if (!isShow) return null;
  const onClose = () => {
    setIsShow(false);
    sessionStorage.setItem('is-badge-reward', 'true');
  };

  const onRedirectMBN = () => {
    const returnUrl = decodeURIComponent(`${Resources.url.rootUrl}${asPath}`);
    const url = Resources.mbnPages.deposit({
      returnUrl
    });
    redirectToMBN(url, true, false);
  };
  return (
    <div className="fixed right-10 bottom-10 z-50  max-lg:bottom-2 max-lg:right-[10px]">
      <div className="relative">
        <div onClick={onRedirectMBN} className="cursor-pointer">
          <Image
            src="/images/reward-logo.png"
            alt="reward-logo"
            width={165}
            height={160}
            priority={true}
            className="max-lg:w-[103px] max-lg:h-[100px]"
          />
        </div>
        <div
          className="z-50 absolute bg-[--state-white] rounded-[50%] w-5 h-5 top-0 right-0 flex items-center justify-center cursor-pointer max-lg:top-[-9px] max-lg:right-[-10px]"
          onClick={onClose}
        >
          <img src="/icons/10/close-black.svg" alt="" width={8} height={8} />
        </div>
      </div>
    </div>
  );
};
export default RewardBadgeNotify;
