import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import {
  OrganizationCover,
  OrganizationInfoContent,
  OrganizationInfoWrapper,
  OrganizationLogo,
  OrganizationName,
  OrganizationWrapper
} from './style';

const OrganizationInfo = ({ data }) => {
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
          <Image src={data.image} layout="fill" quality={100} />
        </OrganizationLogo>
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
              alt="logo company"
            />
          </span>
        </OrganizationName>

        <OrganizationInfoContent>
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
        </OrganizationInfoContent>
      </OrganizationInfoWrapper>
    </OrganizationWrapper>
  );
};

export default OrganizationInfo;
