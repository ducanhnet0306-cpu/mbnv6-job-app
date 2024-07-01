import { Container } from '@/components/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { Resources } from '@/resources';
import { useRouter } from 'next/navigation';
import React from 'react';
import {
  CreateJobseekerHomeContentBox,
  CreateJobseekerHomeContentTitle,
  CreateJobseekerHomeList,
  CreateJobseekerHomeWrapper
} from './style';
import { dataContentCreateJobseekerHome } from './data';
import { useAppContext } from '@/context';
import { isApply, isSandbox } from '@/utils/common';

const CreateJobseekerHome = () => {
  const router = useRouter();
  const {
    state: {
      user: { authorized }
    }
  } = useAppContext();

  const pushClickCreateProfileGA = () => {
    dataLayer.push({
      event: 'click_create_profile'
    });
  };

  const onClickCreateJobseeker = () => {
    if (isSandbox && !isApply) {
      pushClickCreateProfileGA();
      if (authorized) {
        router.push(Resources.pages.createJobseeker);
      } else {
        router.push(Resources.mbnPages.login(Resources.pages.createJobseeker));
      }
    } else {
      pushClickCreateProfileGA();
      router.push(Resources.pages.createJobseeker);
    }
  };

  return (
    <>
      <Container>
        <CreateJobseekerHomeWrapper>
          <CreateJobseekerHomeContentTitle>
            <span className="title">Bạn đang tìm kiếm việc làm?</span>
            <span className="sub-title">
              Tạo hồ sơ ngay để kết nối được với nhiều nhà tuyển dụng hơn, tìm
              việc làm nhanh chóng tại vieclam.net
            </span>

            <Button
              variant={ButtonVariant.solidBlue}
              onClick={onClickCreateJobseeker}
            >
              <span>Tạo hồ sơ ngay</span>
            </Button>
          </CreateJobseekerHomeContentTitle>

          <CreateJobseekerHomeContentBox>
            {dataContentCreateJobseekerHome.map((item, index) => (
              <CreateJobseekerHomeList key={index}>
                <img src={item.imgUrl} width={48} height={48} alt="" />
                <span>{item.title}</span>
              </CreateJobseekerHomeList>
            ))}
          </CreateJobseekerHomeContentBox>
        </CreateJobseekerHomeWrapper>
      </Container>
    </>
  );
};

export default CreateJobseekerHome;
