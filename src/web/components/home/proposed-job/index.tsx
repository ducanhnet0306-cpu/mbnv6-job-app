import { storage } from '@/browser/storage';
import { IconContent } from '@/components/common/button/icon/icon-content';
import { Button } from '@/components/common/form';
import ContainerWrapperV3 from '@/components/container-block';
import { useAppContext } from '@/context';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { Constant, Resources } from '@/resources';
import { JobConfig } from '@/types/config.types';
import { pushDataLayer } from '@/utils/data-layer';
import { getJobTypes } from '@/utils/job-types';
import { useRouter } from 'next/navigation';
import React, { FC, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

type ProposedJobProps = {
  setOpenLogin: Function;
  setStep: Function;
  setReturnUrl: Function;
};

const initialValues = {
  full_name: '',
  job_types: 0
};
type Field = {
  full_name: string;
  job_types: number;
};

const ProposedJob: FC<ProposedJobProps> = ({
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  const {
    state: {
      user: { authorized, self, jobseeker },
      common: {
        commonData: { jobConfig }
      }
    }
  } = useAppContext();
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState(false);
  const [jobType, setJobType] = useState<JobConfig>({
    code: '',
    id: 0,
    name: ''
  });
  const refDropdown = useRef(null);
  const [loading, setLoading] = useState(false);
  const jobTypes = useMemo(() => jobConfig?.job_types || [], [jobConfig]);

  const {
    handleSubmit,
    setValue,
    register,
    control,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm({
    mode: 'onBlur',
    defaultValues: initialValues
  });

  useOnClickOutside(refDropdown, () => {
    if (openDropdown) {
      setOpenDropdown(false);
    }
  });

  const getNameJobType = useMemo(() => {
    if (jobType.id) {
      return getJobTypes(jobConfig?.job_types, [jobType.id]);
    } else {
      return '';
    }
  }, [jobType]);

  const onSubmit = async (data: Field) => {
    setLoading(true);
    if (jobType?.id) {
      storage.setCache(Constant.storageKey.jobseeker_data, {
        record: { ...data, job_types: [data.job_types], is_home: true }
      });
      await checkInfo();
    } else {
      setError('job_types', {});
    }
    setLoading(false);
  };

  const checkInfo = async () => {
    // Điều hướng đến page Tạo hồ sơ
    if (!authorized) {
      // Điều hướng đến page Tạo hồ sơ
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(`${Resources.pages.createJobseeker}?is_reader=true`);
    } else {
      // Điều hướng đến page Tạo hồ sơ
      onClickCreateJobseeker();
    }
  };

  const pushClickCreateProfileGA = () => {
    pushDataLayer({
      event: 'click_create_profile',
      user_id: self?.id ?? null
    });
  };

  const onClickCreateJobseeker = () => {
    pushClickCreateProfileGA();
    router.push(`${Resources.pages.createJobseeker}?is_reader=true`);
  };

  const onSelectJobType = (job: JobConfig) => {
    clearErrors('job_types');
    setJobType(job);
    setValue('job_types', job.id);
    setOpenDropdown(false);
  };

  const onError = () => {
    clearErrors('job_types');
    if (jobType?.id) {
      clearErrors('job_types');
    } else {
      setError('job_types', {});
    }
  };

  return (
    <ContainerWrapperV3>
      <div
        className="
    w-full
    h-[253px]
    bg-no-repeat bg-center bg-cover
    bg-[url('/images/home-search/banner-create.svg')]
    max-[990px]:bg-[url('/images/home-search/banner-create-mobile.svg')]
  "
      >
        <div className="flex flex-col p-6 gap-4 items-start max-lg:p-4">
          <div className="flex flex-col gap-2">
            <div className="text-lg max-md:text-sm font-bold text-[#222]  transition-colors leading-[normal]">
              Tạo hồ sơ miễn phí – Cơ hội việc làm trong tầm tay!
            </div>
            <p className="text-sm max-lg:text-xs text-[#717171] font-normal leading-[19px]">
              Hoàn thiện hồ sơ chỉ trong vài bước đơn giản để nhanh chóng tiếp
              cận nhiều nhà tuyển dụng và gia tăng cơ hội việc làm phù hợp
            </p>
          </div>

          <form
            className="w-[445px] max-lg:w-full flex flex-col gap-2"
            id="create-home"
            onSubmit={handleSubmit(onSubmit, onError)}
            autoComplete="off"
          >
            <input
              className={`h-[40px] flex-1 border rounded border-[#DDDDE3] border-solid text-[#27272A]  placeholder:text-[#27272A]  
              px-4 py-3 text-base font-normal outline-none truncate whitespace-nowrap overflow-hidden
              ${errors.full_name ? 'border-[--state-negative]' : ''}
              `}
              placeholder="Họ tên"
              {...register('full_name', {
                required: 'Vui lòng nhập họ tên'
              })}
            />

            <div className="h-[40px] flex-1 relative " ref={refDropdown}>
              <div
                className={`h-[40px] w-full border rounded border-solid border-[#DDDDE3]
                flex items-center    px-4 py-3 cursor-pointer group/job-types
                bg-[#FFF] 
                     ${errors.job_types ? 'border-[--state-negative]' : ''}
                `}
                onClick={() => setOpenDropdown(!openDropdown)}
              >
                <div className="flex flex-1 justify-between items-center">
                  <span className="flex-1 line-clamp-1 text-base text-[#27272A] max-lg:text-xs font-normal text-start   ">
                    {getNameJobType ? getNameJobType : 'Ngành nghề'}
                  </span>

                  <IconContent icon="/icons/chevron-down.svg" size={24} />
                </div>
              </div>

              {openDropdown && jobTypes.length > 0 && (
                <div className="w-full mt-1 z-[1] h-[250px] absolute z-1 bg-white rounded shadow-lg flex flex-1 p-4">
                  <div className="flex-1 min-h-0 mb-scroll-y">
                    {jobTypes.map((job: JobConfig) => {
                      const isActive = jobType.id === job.id;
                      return (
                        <div
                          key={job.id}
                          className={`w-full h-12 flex flex-row  items-center justify-between g-[2px] px-4 
                                                  group/item-location hover:bg-[#F5FCFF] 
                                                  cursor-pointer
                                                  transition-all duration-200 ease-linear 
                                                  border-b border-solid border-[#ECEDEF]
                                                  ${
                                                    isActive
                                                      ? 'bg-[#F5FCFF] '
                                                      : ''
                                                  }
                                                }`}
                          onClick={e => onSelectJobType(job)}
                        >
                          <div
                            className={`text-sm font-normal group-hover/item-location:text-[#003A9B]
                                                hover:underline hover:decoration-skip-ink-none
                                               ${
                                                 isActive
                                                   ? 'text-[#003A9B]'
                                                   : 'text-black'
                                               }
                                              `}
                          >
                            {job.name}
                          </div>
                          {isActive && (
                            <IconContent
                              icon="/icons/tick-blue.svg"
                              size={20}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </form>

          <Button
            variant={'solidBlue'}
            style={{ width: '110px', height: '40px' }}
            type="submit"
            form="create-home"
            spinner={loading}
          >
            Tạo hồ sơ
          </Button>
        </div>
      </div>
    </ContainerWrapperV3>
  );
};

export default ProposedJob;
