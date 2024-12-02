import Image from 'next/image';
import React from 'react';
import {
  OrganizationCover,
  OrganizationInfoContent,
  OrganizationInfoWrapper,
  OrganizationLogo,
  OrganizationName,
  OrganizationWrapper
} from './style';

const OrganizationInfo = ({ data = {}, jobConfig }) => {
  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org_size);
  const industry =
    data.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';

  if (!data) {
    return <></>;
  }
  return (
    <OrganizationWrapper>
      <OrganizationCover>
        <Image
          src="/images/bg-organization.png"
          layout="fill"
          quality={100}
          alt=""
        />
      </OrganizationCover>

      <OrganizationInfoWrapper>
        <OrganizationLogo>
          <Image
            src={data.logo || defaultLogo}
            layout="fill"
            quality={100}
            alt="logo"
          />
        </OrganizationLogo>
        <OrganizationName>
          <span className="name">{data.name}</span>
          <span
            className="link"
            onClick={() =>
              window.open(`/doanh-nghiep/${data.tax_code}?org_id=${data.id}`)
            }
          >
            <span>Xem công ty</span>
            <Image
              src="/icons/16/arrow-right-blue.svg"
              width={16}
              height={16}
              quality={100}
              alt="logo company"
            />
          </span>
        </OrganizationName>

        <OrganizationInfoContent>
          <span className="info">
            <span className="info-name">Quy mô: </span>
            <div className="info-value">{org_size}</div>
          </span>
          <span className="info">
            <span className="info-name">Lĩnh vực:</span>
            <div className="info-value area">{industry}</div>
          </span>
          <span className="info">
            <span className="info-name">Địa điểm:</span>
            <div className="info-value ellipsis">{data.address}</div>
          </span>
        </OrganizationInfoContent>
      </OrganizationInfoWrapper>
    </OrganizationWrapper>
  );
};

export default OrganizationInfo;
