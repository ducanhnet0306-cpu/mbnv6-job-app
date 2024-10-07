import React from 'react';
import {
  OrganizationInfoContent,
  OrganizationInformation,
  OrganizationInfoWrapper,
  OrganizationLogo,
  OrganizationName
} from './style';
import Image from 'next/image';

const OrganizationInfo = ({ data }) => {
  return (
    <OrganizationInfoWrapper>
      <OrganizationLogo>
        <Image src={data.image} layout="fill" alt="logo" />
      </OrganizationLogo>

      <OrganizationInfoContent>
        <OrganizationName>
          <span className="name">{data.name}</span>
          <span
            className="link"
            onClick={() =>
              window.open(
                `/organization#org_id=${data.id}&tax_code=${data.tax_code}`
              )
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
            <div className="info-value">{data.org_size}</div>
          </span>
          <span className="info">
            <span className="info-name">Lĩnh vực:</span>
            <div className="info-value area">Map theo danh sách Lĩnh vực</div>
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
