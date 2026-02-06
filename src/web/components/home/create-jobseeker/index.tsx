import ContainerWrapperV3 from '@/components/container-block';
import React, { FC } from 'react';
import { listContentHome } from './data';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import Link from 'next/link';

type CreateJobseekerHomeProps = {
  setOpenLogin: Function;
  setStep: Function;
  setReturnUrl: Function;
};

const CreateJobseekerHome: FC<CreateJobseekerHomeProps> = ({
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    }
  } = useAppContext();

  const onClickCard = (url: string, isNeedLogin = false) => {
    if (isMobile) {
      redirectMobile(url, isNeedLogin);
    } else {
      redirectDesktop(url, isNeedLogin);
    }
  };

  const redirectDesktop = (url: string, isNeedLogin: boolean) => {
    if (isNeedLogin && !authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(url);
    } else {
      router.push(url);
    }
  };

  const redirectMobile = (url: string, isNeedLogin: boolean) => {
    const returnUrl = `${Resources.pages.employer}?redirectUrl=${url}`;
    if (isNeedLogin && !authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(returnUrl);
    } else {
      router.push(returnUrl);
    }
  };

  return (
    <ContainerWrapperV3>
      <div className="max-w-6xl mx-auto bg-[#F4F4F4] py-8 max-md:pt-4 max-sm:px-4">
        <h2 className="text-2xl leading-[36px] max-sm:text-lg max-sm:leading-[27px] max-lg:w-[50%] max-sm:w-[60%] max-md:m-auto  font-bold text-center text-[#000] pb-6">
          Công cụ dành cho các nhà tuyển dụng
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-md:gap-6">
          {listContentHome?.length > 0 &&
            listContentHome.map(data => (
              <Link
                key={data.id}
                href={data.url}
                className="p-4 flex gap-2 cursor-pointer group max-md:px-0 max-md:py-2"
                onClick={() => onClickCard(data.url, data.isAuth)}
              >
                <div className="flex gap-4 max-md:gap-2">
                  <div className="flex-shrink-0 w-12 h-12  flex items-center justify-center">
                    <img src={data.icon} alt="" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="text-base max-md:text-sm font-bold text-[#222]  group-hover:text-[--default] transition-colors leading-[normal]">
                      {data.title}
                    </div>
                    <p className="text-xs text-[#717171] font-normal leading-[19px]">
                      {data.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </ContainerWrapperV3>
  );
};

export default CreateJobseekerHome;
