import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import {
  Buttons,
  ContentWrapper,
  DetailBlock,
  DetailCompany,
  Divider,
  JobBodyMain,
  JobBodyWrapper,
  JobDescription,
  JobDescriptionContent,
  JobHeaderInfo,
  JobHeaderWrapper,
  JobLocationAndTime,
  ParameterIcon,
  ParameterItem,
  ParameterList,
  ParameterListWrapper,
  ParameterWrapper,
  PostSalary,
  PostTitle
} from './style';
import { SplitLine } from '@/components/common';
import { useEffect, useRef, useState } from 'react';
import { numberWithDots, salaryFormat } from '@/utils/common';
import { Constant } from '@/resources';
import SlickStyle from '@/styles/slick';
import { useAppContext } from '@/context';
import { ImageSlider } from './image-slider';

const paramKeys = {
  company: { label: 'Nhà tuyển dụng', pos: { x: '596', y: '126' } },
  job_types: { label: 'Ngành nghề', pos: { x: '596', y: '1226' } },
  contract_type: { label: 'Loại hình công việc', pos: { x: '596', y: '1006' } },
  salary_type: {
    label: 'Hình thức trả lương',
    pos: { x: '596', y: '676' }
  },
  min_salary: { label: 'Lương tối thiểu', pos: { x: '596', y: '1116' } },
  max_salary: { label: 'Lương tối đa', pos: { x: '596', y: '1116' } },
  experience: { label: 'Kinh nghiệm', pos: { x: '596', y: '236' } },
  gender: { label: 'Giới tính', pos: { x: '596', y: '456' } },
  vacancies: { label: 'Số lượng tuyển dụng', pos: { x: '596', y: '346' } },
  age: { label: 'Độ tuổi', pos: { x: '596', y: '786' } },
  education: { label: 'Học vấn tối thiểu', pos: { x: '596', y: '566' } }
};

const ModalPreview = ({
  cityConfig,
  postingConfig,
  detail,
  onClose,
  setSubmitType
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [leftParams, setLeftParams] = useState([]);
  const [rightParams, setRightParams] = useState([]);
  const [scrollOver, setScrollOver] = useState(false);

  const pinnedRef = useRef();
  useEffect(() => {
    return () => setSubmitType && setSubmitType('submit');
  }, []);

  useEffect(() => {
    if (detail) {
      // Xử lý parameters tương tự BE đăng tin.
      const params = [];

      const is_company =
        detail.job_business_type === Constant.job_business_type.business.code;

      if (!is_company) {
        params.push({ ...paramKeys.company, value: 'Cá nhân đăng tuyển' });
      }

      if (detail.job_types?.length > 0) {
        const jobTypeNames = [];
        detail.job_types.forEach(j =>
          jobTypeNames.push(getPostingFieldValue('job_types', j))
        );
        params.push({
          ...paramKeys.job_types,
          value: jobTypeNames.join('; ')
        });
      }

      params.push({
        ...paramKeys.contract_type,
        value: getPostingFieldValue('contract_type', detail.contract_type)
      });

      params.push({
        ...paramKeys.salary_type,
        value: getPostingFieldValue('salary_type', detail.salary_type)
      });

      if (detail.min_salary > 0) {
        params.push({
          ...paramKeys.min_salary,
          value: `${numberWithDots(detail.min_salary)} đ`
        });
      }

      if (detail.max_salary > 0) {
        params.push({
          ...paramKeys.max_salary,
          value: `${numberWithDots(detail.max_salary)} đ`
        });
      }

      params.push({
        ...paramKeys.experience,
        value: getPostingFieldValue('experience', detail.experience)
      });

      params.push({
        ...paramKeys.gender,
        value: getPostingFieldValue('gender', detail.gender)
      });

      if (detail.vacancies > 0) {
        params.push({
          ...paramKeys.vacancies,
          value: numberWithDots(detail.vacancies)
        });
      }

      if (detail.min_age > 0 && detail.max_age > 0) {
        params.push({
          ...paramKeys.age,
          value: `${detail.min_age} - ${detail.max_age} tuổi`
        });
      } else if (detail.min_age > 0) {
        params.push({
          ...paramKeys.age,
          value: `${detail.min_age} tuổi`
        });
      } else if (detail.max_age > 0) {
        params.push({
          ...paramKeys.age,
          value: `${detail.max_age} tuổi`
        });
      }

      params.push({
        ...paramKeys.education,
        value: getPostingFieldValue('education', detail.education)
      });

      const length = params.length;
      const sliceIndex = length % 2 === 0 ? length / 2 : length / 2 + 1;
      setLeftParams(params.slice(0, sliceIndex));
      setRightParams(params.slice(sliceIndex));
    }
  }, [detail]);

  const getPostingFieldValue = (field, value) => {
    if (!postingConfig || Object.keys(postingConfig).length === 0) {
      return null;
    }

    const fieldId = postingConfig.fields[field];
    if (fieldId > 0) {
      return postingConfig.items[fieldId]?.options?.find(
        item => item.id === value
      )?.name;
    }

    return null;
  };

  const fakeOnClick = () => void 0;

  const location = cityConfig
    ? `${cityConfig[detail.district_id]?.name}, ${
        cityConfig[detail.city_id]?.name
      }`
    : '';

  const publish_display = 'Hôm nay';

  const price_display =
    detail.min_salary || detail.max_salary
      ? salaryFormat(detail.min_salary, detail.max_salary)
      : 'Thỏa thuận';

  const onScrollBody = event => {
    const { scrollTop } = event.target;
    const pinnedOffset = pinnedRef.current?.offsetTop;
    setScrollOver(scrollTop > pinnedOffset);
  };

  const DetailBenefits = ({ data }) => {
    const value = data || '';
    const arr = value
      ? value
          .trim()
          .split('@-@')
          .map(item => item.trim())
          .filter(Boolean)
      : [];

    if (arr.length <= 0) return '';
    return (
      <ul className="pl-4 list-disc text-[--cement-darkest] text-[15px]">
        {arr.map((_item, inx) => (
          <li key={inx}>{_item}</li>
        ))}
      </ul>
    );
  };

  const body = (
    <ContentWrapper>
      <JobHeaderWrapper>
        <JobHeaderInfo>
          <DetailCompany>
            {detail.business && (
              <>
                {detail.business.image && (
                  <img
                    className="avatar"
                    src={detail.business.image}
                    alt="Company"
                    width={48}
                    height={48}
                  />
                )}

                <span className="company-name">{detail.business.name}</span>
              </>
            )}
          </DetailCompany>

          <PostTitle>{detail.title}</PostTitle>

          <PostSalary>{price_display}</PostSalary>

          <JobLocationAndTime>
            <div className="item">
              <img src="/icons/post-detail-location.svg" alt="location" />
              <span>{location}</span>
            </div>

            <div className="item">
              <img src="/icons/clock.svg" width={16} height={16} alt="clock" />
              <span>{publish_display}</span>
            </div>
          </JobLocationAndTime>
        </JobHeaderInfo>

        <Buttons isFixed={scrollOver}>
          <Button variant={'solidGreen'} onClick={fakeOnClick}>
            Ứng tuyển ngay
          </Button>

          <button className="default" onClick={fakeOnClick} type="button">
            <img alt="Chat" src="/icons/chat.svg" />
          </button>

          <button className="default" onClick={fakeOnClick} type="button">
            <img alt="Call" src="/icons/phone.svg" />
          </button>

          <button className="share" onClick={fakeOnClick} type="button">
            <img alt="Share" src="/icons/share-green.svg" />
          </button>
        </Buttons>

        <div ref={pinnedRef} />
      </JobHeaderWrapper>

      <SplitLine heightDesktop={16} heightMobile={0} bgrcolor="#F3F2F1" />

      <JobBodyWrapper>
        <JobBodyMain>
          <ParameterWrapper>
            <h2>Thông tin cơ bản</h2>

            <ParameterListWrapper>
              <ParameterList>
                {leftParams?.map((item, index) => (
                  <ParameterItem key={index}>
                    <ParameterIcon position={item.pos} />
                    <span className="label">{item.label}</span>
                    <span className="value">{item.value}</span>
                  </ParameterItem>
                ))}
              </ParameterList>

              <ParameterList>
                {rightParams?.map((item, index) => (
                  <ParameterItem key={index}>
                    <ParameterIcon position={item.pos} />
                    <span className="label">{item.label}</span>
                    <span className="value">{item.value}</span>
                  </ParameterItem>
                ))}
              </ParameterList>
            </ParameterListWrapper>
          </ParameterWrapper>

          <Divider />

          <JobDescription>
            <h2 className="title">Mô tả công việc</h2>
            <JobDescriptionContent
              dangerouslySetInnerHTML={{ __html: detail.body }}
            />
          </JobDescription>

          {detail.skills && (
            <>
              <Divider />
              <DetailBlock>
                <h3 className="title">Yêu cầu ứng viên</h3>
                <JobDescriptionContent
                  dangerouslySetInnerHTML={{ __html: detail.skills }}
                />
              </DetailBlock>
            </>
          )}

          {detail.benefits && (
            <>
              <Divider />
              <DetailBlock>
                <h3 className="title">Đãi ngộ</h3>
                <DetailBenefits data={detail.benefits} />
              </DetailBlock>
            </>
          )}

          {detail.images?.length > 0 && (
            <>
              <Divider />
              <DetailBlock>
                <h4 className="title">Mô tả nơi làm việc</h4>
                <ImageSlider images={detail.images} />
              </DetailBlock>
            </>
          )}
        </JobBodyMain>
      </JobBodyWrapper>
    </ContentWrapper>
  );

  return (
    <>
      <SlickStyle />

      <Popup
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        open
        scrollBody
        onScrollBody={onScrollBody}
        onClose={onClose}
        width="680px"
        closeWhenClickOutside
        headerConfig={{ title: 'Xem trước tin đăng' }}
        body={body}
      />
    </>
  );
};

export default ModalPreview;
