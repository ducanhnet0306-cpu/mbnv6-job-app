import React from 'react';
import { Container } from '../common';
import Image from 'next/image';
import {
  BackWrapper,
  General,
  GeneralItem,
  GeneralTitle,
  OrganizationContent,
  OrganizationDetailCover,
  OrganizationDetailInfo,
  OrganizationDetailName,
  OrganizationDetailWrapper,
  OrganizationGeneralInfo,
  OrganizationHead,
  OrganizationLogo
} from './style';

const OrganizationDetail = ({ data }) => {
  if (!data) {
    return <></>;
  }

  return (
    <Container>
      <OrganizationDetailWrapper>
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
                  <Image
                    src="/icons/location-icon.svg"
                    width={20}
                    height={20}
                    alt=""
                    quality={100}
                  />
                  <span className="content">{data.address}</span>
                </div>

                <div className="value">
                  <Image
                    src="/icons/20/job.svg"
                    width={20}
                    height={20}
                    alt=""
                    quality={100}
                  />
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
              </General>
              <General>
                <GeneralTitle>Giới thiệu công ty</GeneralTitle>
              </General>
            </OrganizationGeneralInfo>
          </OrganizationContent>
        </OrganizationDetailInfo>
      </OrganizationDetailWrapper>
    </Container>
  );
};

export default OrganizationDetail;
