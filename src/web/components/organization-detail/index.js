import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BackWrapper,
  BoxPartner,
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
  WrapperBreadcrumb,
  WrapperButton,
  WrapperLogo,
  WrapperTopLogo
} from './style';
import Link from 'next/link';
import OrganizationJobItem, {
  LabelPartnerContent
} from './organization-job-item';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import { classifiedServices } from '@/services';
import { Button, ButtonVariant } from '../common/form';
import { Breadcrumb } from '../common';
import { BreadcrumbBusiness, CoverList, PartnerData } from './data';
import Image from 'next/image';

const limit = 10;

const OrganizationDetail = ({
  data = {},
  jobs = {},
  categoryConfig,
  jobConfig = {}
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
    const trimUrl = data.site_url?.trim();

    if (trimUrl) {
      if (!trimUrl.startsWith('https://') && !trimUrl.startsWith('http://')) {
        setNewSiteUrl('https://' + trimUrl);
      } else {
        setNewSiteUrl(trimUrl);
      }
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

  const getRandomCover = coverList => {
    const randomIndex = Math.floor(Math.random() * coverList.length);
    return coverList[randomIndex];
  };

  const coverBusiness = useMemo(() => {
    return getRandomCover(CoverList);
  }, [data]);

  return (
    <ContainerPage>
      <WrapperBreadcrumb>
        <Breadcrumb
          data={BreadcrumbBusiness}
          layoutStyle={Constant.layout.style.common}
        />
      </WrapperBreadcrumb>
      <OrganizationDetailWrapper>
        <OrganizationDetailCover>
          <Image
            src={coverBusiness}
            width={1136}
            height={315}
            className="bg"
            alt="background-organization"
            priority
          />
        </OrganizationDetailCover>

        <OrganizationDetailInfo>
          <WrapperTopLogo>
            <div className="content-top">
              <WrapperLogo>
                <div className="box">
                  <div className="box-item"></div>
                  <div className="box-item-bottom"></div>
                </div>
                <OrganizationLogo
                  src={data.logo || defaultLogo}
                  alt="logo-organization"
                />
              </WrapperLogo>
              <div className="title-content">
                <h1 className="top-right">{data.name.toLowerCase()}</h1>
              </div>
            </div>
          </WrapperTopLogo>
          <OrganizationContent>
            <LeftContent>
              <General>
                <GeneralTitle>Giới thiệu công ty</GeneralTitle>
                <span className="line"></span>
                <span className="about">
                  {data?.about ? (
                    data.about
                  ) : (
                    <EmptyBox>
                      <img
                        src="/images/empty-organization.png"
                        alt="about-organization"
                        width={108}
                        height={108}
                      />
                      <span>Thông tin công ty đang được chờ cập nhật</span>
                    </EmptyBox>
                  )}
                </span>
              </General>

              <OrganizationJobs>
                <OrganizationJobsHeader>
                  <h3>Việc làm đang tuyển</h3>
                </OrganizationJobsHeader>
                <OrganizationJobsList>
                  {listData.length > 0 ? (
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
                      {isLoadMore() && (
                        <WrapperButton>
                          <Button
                            variant={ButtonVariant.solidAqua}
                            onClick={loadMore}
                          >
                            Xem thêm
                            <img
                              src="/icons/24/arrow-down-more.svg"
                              alt="icon"
                            />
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
              {data?.is_partner && (
                <BoxPartner>
                  <div className="top">
                    <LabelPartnerContent />
                    <h3 className="title">{PartnerData.title}</h3>
                  </div>

                  <div className="partner-list">
                    {PartnerData.items.map((item, index) => (
                      <div className="partner-item" key={item.id || index}>
                        <img src="/icons/24/partner-check.svg" alt="icon" />
                        <span className="label">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </BoxPartner>
              )}
            </OrganizationGeneralInfo>
          </OrganizationContent>
        </OrganizationDetailInfo>
      </OrganizationDetailWrapper>
    </ContainerPage>
  );
};

export default OrganizationDetail;
