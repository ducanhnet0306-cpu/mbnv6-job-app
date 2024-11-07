import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import {
  BackWrapper,
  ContainerPage,
  EmptyBox,
  General,
  GeneralContent,
  GeneralTitle,
  LeftContent,
  OrganizationContent,
  OrganizationDetailCover,
  OrganizationDetailInfo,
  OrganizationDetailWrapper,
  OrganizationGeneralInfo,
  OrganizationJobs,
  OrganizationJobsHeader,
  OrganizationJobsList,
  OrganizationLogo,
  WrapperButton,
  WrapperTopLogo
} from './style';
import Link from 'next/link';
import OrganizationJobItem from './organization-job-item';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import { classifiedServices } from '@/services';
import { Button, ButtonVariant } from '../common/form';

const limit = 10;

const OrganizationDetail = ({
  data = {},
  jobs = {},
  categoryConfig,

  jobConfig = {},
  onBack
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();

  const [offset, setOffset] = useState(0);

  const total = jobs?.total ?? 0;

  const [listData, setListData] = useState(
    jobs?.items?.length > 0 ? jobs?.items : []
  );
  const [newSiteUrl, setNewSiteUrl] = useState(data.site_url || '');

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data?.org_size);
  const industry =
    data?.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';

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

  const fetchJobs = async offsetCurrent => {
    const resp = await classifiedServices.getClassifiedsRecruiting({
      offset: offsetCurrent,
      limit,
      org_id: router.query.org_id
    });

    if (resp.success) {
      if (resp.data.items.length > 0)
        setListData(prevState => [...prevState, ...resp.data.items]);
    }
  };

  const isLoadMore = useCallback(() => {
    let isLoad = listData.length > 0 && listData.length < total;
    return isLoad;
  }, [listData]);

  if (!data) {
    return <></>;
  }

  const loadMore = () => {
    const offsetCurrent = offset + limit;
    setOffset(offsetCurrent);
    fetchJobs(offsetCurrent);
  };

  const ItemInfo = ({ title, value }) => {
    return (
      <div className="content">
        <span>{title}:</span>
        <br />
        <span className="value">{value}</span>
      </div>
    );
  };

  return (
    <ContainerPage>
      <OrganizationDetailWrapper>
        <OrganizationDetailCover>
          <Image
            src="/images/bg-organization-info.png"
            layout="fill"
            quality={100}
            alt="background-organization"
          />

          {!isMobile && (
            <BackWrapper>
              <div className="content-top">
                <div className="left" onClick={onBack}>
                  <Image
                    src="/icons/20/arrow-left-white.svg"
                    width={20}
                    height={20}
                    quality={100}
                    alt=""
                  />
                  <span>Về trang trước</span>
                </div>
              </div>
            </BackWrapper>
          )}

          <WrapperTopLogo>
            <div className="content-top">
              <OrganizationLogo>
                <Image
                  src={data.logo || defaultLogo}
                  layout="fill"
                  alt="logo-organization"
                  quality={100}
                />
              </OrganizationLogo>
              <h1 className="top-right">{data.name}</h1>
            </div>
          </WrapperTopLogo>
        </OrganizationDetailCover>

        <OrganizationDetailInfo>
          <OrganizationContent>
            <LeftContent>
              <OrganizationJobs>
                <OrganizationJobsHeader>
                  <h3>Việc làm đang tuyển</h3>
                </OrganizationJobsHeader>
                <OrganizationJobsList>
                  {listData.length > 0 ? (
                    <>
                      <>
                        {listData.map((item, index) => (
                          <OrganizationJobItem
                            item={item}
                            key={item.id}
                            post_listing={Constant.ga.post_list_name.similar}
                            onTrackingGA={onTrackingGA}
                            // ref={index === listData.length - 1 ? lastElement : null}
                          />
                        ))}
                      </>
                      {isLoadMore() && (
                        <WrapperButton>
                          <Button
                            variant={ButtonVariant.solidAqua}
                            onClick={loadMore}
                          >
                            Xem thêm
                          </Button>
                        </WrapperButton>
                      )}
                    </>
                  ) : (
                    <span className="notify">
                      Doanh nghiệp hiện đang không có tin đăng tuyển dụng nào
                    </span>
                  )}
                </OrganizationJobsList>
              </OrganizationJobs>

              <General>
                <GeneralTitle>Giới thiệu công ty</GeneralTitle>
                <span className="line"></span>
                <span className="about">
                  {data.about ? (
                    data.about
                  ) : (
                    <EmptyBox>
                      <Image
                        src="/images/empty-organization.png"
                        quality={100}
                        alt="about-organization"
                        width={240}
                        height={240}
                      />
                      <span>Đang chờ cập nhật giới thiệu công ty</span>
                    </EmptyBox>
                  )}
                </span>
              </General>
            </LeftContent>

            <OrganizationGeneralInfo>
              <General>
                <GeneralTitle>Thông tin chung</GeneralTitle>
                <span className="line"></span>
                <GeneralContent>
                  <ItemInfo title={'Địa chỉ'} value={data?.address ?? ''} />
                  <ItemInfo title="Lĩnh vực" value={industry ?? ''} />
                  <ItemInfo title="Quy mô" value={org_size ?? ''} />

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

                  <ItemInfo title="Mã số thuế" value={data.tax_code ?? ''} />
                </GeneralContent>
              </General>
            </OrganizationGeneralInfo>
          </OrganizationContent>
        </OrganizationDetailInfo>
      </OrganizationDetailWrapper>
    </ContainerPage>
  );
};

export default OrganizationDetail;
