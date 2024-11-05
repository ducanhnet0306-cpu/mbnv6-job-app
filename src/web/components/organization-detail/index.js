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
import { Constant, Resources } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import { classifiedServices } from '@/services';

const limit = 3;

const OrganizationDetail = ({
  data = {},
  jobs = {},
  categoryConfig,
  totalJobs = 0,
  jobConfig = {},
  onBack
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [sliceJobs, setSliceJobs] = useState(jobs.items || []);
  const [newSiteUrl, setNewSiteUrl] = useState(data.site_url || '');

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data?.org_size);
  const industry =
    data?.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';
  const delta = Math.floor(totalJobs / limit);
  const totalPage = totalJobs % limit === 0 ? delta : delta + 1;

  //-------------------------Effects-----------------------------
  useEffect(() => {
    if (data.site_url && !data.site_url.startsWith('https://')) {
      setNewSiteUrl('https://' + data.site_url);
    }
  }, []);
  //-------------------------Functions-----------------------------
  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      post_listing
    });
  };

  const fetchJobs = async page => {
    const resp = await classifiedServices.getClassifiedsRecruiting({
      offset: (page - 1) * limit,
      limit,
      org_id: router.query.org_id
    });

    if (resp.success) {
      return resp.data.items;
    }
    return [];
  };

  const handleChangePage = async page => {
    const newData = await fetchJobs(page);

    if (newData.length > 0) {
      setSliceJobs(newData);
    }
  };

  const onGetPrevs = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      handleChangePage(newPage);
    }
  };

  const onGetNexts = () => {
    if (page < totalPage) {
      const newPage = page + 1;
      setPage(newPage);
      handleChangePage(newPage);
    }
  };

  if (!data) {
    return <></>;
  }

  return (
    <Container>
      <OrganizationDetailWrapper>
        {!isMobile && (
          <BackWrapper onClick={onBack}>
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
              <Image
                src={data.logo || defaultLogo}
                layout="fill"
                alt="logo"
                quality={100}
              />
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
                    {totalJobs} việc làm đang tuyển dụng
                  </span>
                </div>
              </div>
            </OrganizationDetailName>
          </OrganizationHead>

          <OrganizationContent>
            <OrganizationGeneralInfo>
              <General>
                <GeneralTitle>Thông tin chung</GeneralTitle>

                <GeneralContent>
                  <div className="content">
                    <span>Mã số thuế:</span>
                    <br />
                    <span className="value">{data.tax_code}</span>
                  </div>
                  <div className="content">
                    <span>Website:</span>
                    <br />
                    <span className="value">
                      {data.site_url ? (
                        <Link href={newSiteUrl} target="_blank">
                          {data.site_url}
                        </Link>
                      ) : (
                        'Không có'
                      )}
                    </span>
                  </div>
                  <div className="content">
                    <span>Lĩnh vực:</span>
                    <br />
                    <span className="value">{industry}</span>
                  </div>
                  <div className="content">
                    <span>Quy mô:</span>
                    <br />
                    <span className="value">{org_size}</span>
                  </div>
                </GeneralContent>
              </General>
              <General>
                <GeneralTitle>Giới thiệu công ty</GeneralTitle>
                <span className="about">
                  {data.about ? data.about : 'Chưa có mô tả'}
                </span>
              </General>
            </OrganizationGeneralInfo>

            <OrganizationJobs>
              <OrganizationJobsHeader>
                <h3>Việc làm đang tuyển</h3>

                {sliceJobs.length > 0 && (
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
                )}
              </OrganizationJobsHeader>
              <OrganizationJobsList>
                {sliceJobs.length > 0 ? (
                  sliceJobs.map(item => (
                    <OrganizationJobItem
                      item={item}
                      key={item.id}
                      post_listing={Constant.ga.post_list_name.similar}
                      onTrackingGA={onTrackingGA}
                    />
                  ))
                ) : (
                  <span className="notify">
                    Doanh nghiệp hiện đang không có tin đăng tuyển dụng nào
                  </span>
                )}
              </OrganizationJobsList>
            </OrganizationJobs>
          </OrganizationContent>
        </OrganizationDetailInfo>
      </OrganizationDetailWrapper>
    </Container>
  );
};

export default OrganizationDetail;
