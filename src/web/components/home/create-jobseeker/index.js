import { Container } from '@/components/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { Resources } from '@/resources';
import { useRouter } from 'next/navigation';
import {
  CreateJobseekerHomeContentBox,
  CreateJobseekerHomeContentTitle,
  CreateJobseekerHomeList,
  CreateJobseekerHomeWrapper
} from './style';
import { dataContentCreateJobseekerHome } from './data';
import { useAppContext } from '@/context';

const CreateJobseekerHome = ({ setOpenLogin, setStep, setReturnUrl }) => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();
  const router = useRouter();

  const pushClickCreateProfileGA = () => {
    dataLayer.push({
      event: 'click_create_profile',
      user_id: self?.id ?? null
    });
  };

  const onClickCreateJobseeker = () => {
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(`${Resources.pages.createJobseeker}?is_reader=true`);
    } else {
      router.push(`${Resources.pages.createJobseeker}?is_reader=true`);
    }
    pushClickCreateProfileGA();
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
