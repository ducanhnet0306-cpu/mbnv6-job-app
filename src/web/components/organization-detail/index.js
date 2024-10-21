import React, { useEffect, useState } from 'react';
import { Container, LineHR } from '../common';
import Image from 'next/image';
import {
  ArrowButtons,
  BackWrapper,
  General,
  GeneralContent,
  GeneralTitle,
  Icon,
  OrganizationContent,
  OrganizationDetailCover,
  OrganizationDetailInfo,
  OrganizationDetailName,
  OrganizationDetailWrapper,
  OrganizationGeneralInfo,
  OrganizationHead,
  OrganizationJobs,
  OrganizationJobsHeader,
  OrganizationJobsList,
  OrganizationLogo
} from './style';
import Link from 'next/link';
import OrganizationJobItem from './organization-job-item';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { useAppContext } from '@/context';

const OFFSET = 3;

const OrganizationDetail = ({ data = {}, jobs = [], categoryConfig }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [sliceJobs, setSliceJobs] = useState([]);

  //-------------------------Effects-----------------------------
  useEffect(() => {
    const delta = Math.floor(jobs.length / OFFSET);
    const totalPage = jobs.length % OFFSET === 0 ? delta : delta + 1;
    setTotalPage(totalPage);
    setSliceJobs(jobs.slice(0, OFFSET));
    setPage(1);
  }, [jobs]);

  //-------------------------Functions-----------------------------
  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      post_listing
    });
  };

  const handleChangePage = page => {
    const from = (page - 1) * OFFSET;
    return jobs.slice(from, from + OFFSET);
  };

  const onGetPrevs = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      setSliceJobs(handleChangePage(newPage));
    }
  };

  const onGetNexts = () => {
    if (page < totalPage) {
      const newPage = page + 1;
      setPage(newPage);
      setSliceJobs(handleChangePage(newPage));
    }
  };

  if (!data) {
    return <></>;
  }

  return (
    <Container>
      <OrganizationDetailWrapper>
        {!isMobile && (
          <BackWrapper>
            <Image
              src="/icons/chevron-left.svg"
              width={20}
              height={20}
              quality={100}
              alt=""
            />
            <span>Về trang trước</span>
          </BackWrapper>
        )}

        <OrganizationDetailCover>
          <Image
            src="/images/bg-organization.png"
            layout="fill"
            quality={100}
            alt=""
          />
        </OrganizationDetailCover>

        <OrganizationDetailInfo>
          <OrganizationHead>
            <OrganizationLogo>
              <Image src={data.logo} layout="fill" alt="logo" quality={100} />
            </OrganizationLogo>
            <OrganizationDetailName>
              <span className="name">{data.name}</span>
              <div className="location-wrapper">
                <div className="value">
                  <Icon>
                    <Image
                      src="/icons/location-icon.svg"
                      layout="fill"
                      alt=""
                      quality={100}
                    />
                  </Icon>
                  <span className="content">{data.address}</span>
                </div>

                <div className="value">
                  <Icon>
                    <Image
                      src="/icons/20/job.svg"
                      layout="fill"
                      alt=""
                      quality={100}
                    />
                  </Icon>

                  <span className="content">
                    {data.jobs} việc làm đang tuyển dụng
                  </span>
                </div>
              </div>
            </OrganizationDetailName>
          </OrganizationHead>

          <OrganizationContent>
            <OrganizationGeneralInfo>
              <General>
                <GeneralTitle>Thông tin chung</GeneralTitle>
                {isMobile && <LineHR />}

                <GeneralContent>
                  <div className="content">
                    <span>Mã số thuế:</span>
                    <br />
                    <span className="value">{data.tax_code}</span>
                  </div>
                  {isMobile && <LineHR />}
                  <div className="content">
                    <span>Website:</span>
                    <br />
                    <span className="value">
                      <Link href={data.site_url} target="_blank">
                        {data.site_url}
                      </Link>
                    </span>
                  </div>
                  {isMobile && <LineHR />}
                  <div className="content">
                    <span>Lĩnh vực:</span>
                    <br />
                    <span className="value">{data.tax_code}</span>
                  </div>
                  {isMobile && <LineHR />}
                  <div className="content">
                    <span>Quy mô:</span>
                    <br />
                    <span className="value">{data.org_size}</span>
                  </div>
                </GeneralContent>
              </General>
              <General>
                <GeneralTitle>Giới thiệu công ty</GeneralTitle>
                <span className="about">{data.about}</span>
              </General>
            </OrganizationGeneralInfo>

            <OrganizationJobs>
              <OrganizationJobsHeader>
                <h3>Việc làm đang tuyển</h3>

                <ArrowButtons>
                  <button
                    type="button"
                    onClick={onGetPrevs}
                    disabled={page < 2}
                  >
                    <img alt="" src="/icons/similar-arrow-left.svg" />
                  </button>
                  <button
                    type="button"
                    onClick={onGetNexts}
                    disabled={page === totalPage}
                  >
                    <img alt="" src="/icons/similar-arrow-right.svg" />
                  </button>
                </ArrowButtons>
              </OrganizationJobsHeader>
              <OrganizationJobsList>
                {sliceJobs.map(item => (
                  <OrganizationJobItem
                    item={item}
                    key={item.id}
                    post_listing={Constant.ga.post_list_name.similar}
                    onTrackingGA={onTrackingGA}
                  />
                ))}
              </OrganizationJobsList>
            </OrganizationJobs>
          </OrganizationContent>
        </OrganizationDetailInfo>
      </OrganizationDetailWrapper>
    </Container>
  );
};

export default OrganizationDetail;
