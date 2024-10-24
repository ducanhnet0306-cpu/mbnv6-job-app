import React from 'react';
import {
  OrganizationInfoContent,
  OrganizationInformation,
  OrganizationInfoWrapper,
  OrganizationLogo,
  OrganizationName
} from './style';
import Image from 'next/image';

const OrganizationInfo = ({ data = {}, jobConfig }) => {
  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org_size);
  const industry =
    data.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';

  return (
    <OrganizationInfoWrapper>
      <OrganizationLogo>
        <Image src={data.logo || defaultLogo} layout="fill" alt="logo" />
      </OrganizationLogo>

      <OrganizationInfoContent>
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
              alt=""
            />
          </span>
        </OrganizationName>

        <OrganizationInformation>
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
        </OrganizationInformation>
      </OrganizationInfoContent>
    </OrganizationInfoWrapper>
  );
};

export default OrganizationInfo;
