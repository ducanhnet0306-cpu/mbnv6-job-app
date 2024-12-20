import React, { useEffect, useState } from 'react';
import {
  Badge,
  BadgeWrapper,
  ContentVerifyItem,
  ContentVerifyTitle,
  ContentVerifyWrapper,
  Description,
  DescriptionBlock,
  DescriptionInfoWrapper,
  DescriptionWrapper,
  EditWrapper,
  ImageWrapper,
  InfoContent,
  InfoContentWrapper,
  InfoWrapper,
  LogoOrg,
  OrgAddress,
  OrgName,
  ResendEmail,
  Title,
  Tooltip,
  VerifyOrgWrapper,
  VerifyTitle,
  VerifyTitleWrapper,
  VerifyWrapper
} from './style';
import Image from 'next/image';
import BenefitPopup from './benefit-popup';
import VerifyComponent from './verify';
import { recruiterServices, uploadService } from '@/services';
import VerifySuccessPopup from './verify-success-popup';
import { toast } from 'react-toastify';
import { Constant } from '@/resources';
import { BadgeStatus, Input } from './verify/style';
import { useAppContext } from '@/context';
import styled from 'styled-components';
import { device } from '@/styles/break-points';

const LineHR = styled.div`
  border-bottom: 1px solid #ecedef;
  ${device.down.md`
    display: none;
  `}
`;

const minLevel = 2;
const maxLevel = 3;

const fieldsError = ['license_status', 'email_status', 'org_email_status'];

const VerifyOrg = ({
  data = {},
  handleEdit,
  topTitle,
  jobConfig,
  getInfoOrganization
}) => {
  const [openTooltip, setOpenTooltip] = useState(false);

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org?.org_size);
  const industry =
    data.org?.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';

  const findLicenseStatus = Constant.verify_status.find(
    a => a.id == data.license_status
  );

  const emailStatus = Constant.verify_status.find(
    e => e.id == data.email_status
  );

  const canEdit = () => {
    const statusError = 4;
    let hasEdit = true;

    // Thông tin Doanh nghiệp đã tồn tại
    if (data.org?.is_from_list) {
      hasEdit = false;
    }

    let isReject = false;
    // Vi phạm (_status = 4)
    const fieldError = fieldsError.find(
      item => data?.[`${item}`] == statusError
    );

    if (!!fieldError) {
      isReject = true;
    } else {
      if (!data?.attachments && !data.org?.is_from_list) {
        isReject = true;
      }
    }

    return isReject && hasEdit;
  };

  /**
   * Điều kiện để hiện text Gửi lại link xác thực
   *  + có email api trả về
   *  + email hiện tại = email api trả về
   *  + email_status = 3
   */
  const isShowTextLink = () => {
    if (
      data.email &&
      data.email?.value &&
      // data.email?.value === valueInputEmail.toLowerCase() &&
      data.email_status != Constant.verify_status_ids.verified
    ) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <>
      <VerifyOrgWrapper>
        <InfoWrapper>
          <VerifyTitle isHide={true}>{topTitle}</VerifyTitle>
          <InfoContentWrapper>
            <LogoOrg>
              <Image
                src={data.org?.logo || defaultLogo}
                layout="fill"
                alt="logo"
              />
            </LogoOrg>
            <InfoContent>
              <BadgeWrapper>
                {/**
                 * Điều kiện để hiển thị thông tin xác minh
                 *  + level >= 2
                 */}
                <Badge isVerify={data.org_level >= minLevel}>
                  {data.org_level && data.org_level >= minLevel
                    ? `Tài khoản xác minh: Cấp ${data.org_level}/3`
                    : 'Chưa xác minh'}
                </Badge>
              </BadgeWrapper>
              <OrgName>{data.org.name}</OrgName>
              <OrgAddress>{data.org.address}</OrgAddress>
            </InfoContent>
          </InfoContentWrapper>
        </InfoWrapper>

        <LineHR />

        <DescriptionWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Giới thiệu về công ty</VerifyTitle>

            {(true || data.org?.is_rejected) && (
              <EditWrapper>
                <span className="edit" onClick={handleEdit}>
                  Chỉnh sửa
                </span>
                <Image
                  src="/icons/16/pencil-blue.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </EditWrapper>
            )}
          </VerifyTitleWrapper>

          <DescriptionInfoWrapper>
            <DescriptionBlock>
              <span className="title">Mã số thuế:</span>
              <br />
              <span className="value">{data.org?.tax_code}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Website:</span>
              <br />
              <span className="value site">
                {data.org?.site_url ? data.org?.site_url : 'Không có'}
              </span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Quy mô:</span>
              <br />
              <span className="value">{org_size}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Lĩnh vực:</span>
              <br />
              <span className="value last-child">{industry}</span>
            </DescriptionBlock>
          </DescriptionInfoWrapper>

          <Description>{data.org?.about}</Description>
        </DescriptionWrapper>

        <LineHR />

        <VerifyWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Xác minh tài khoản thuộc doanh nghiệp</VerifyTitle>

            {(true || data.org?.is_rejected) && (
              <EditWrapper>
                <span className="edit" onClick={handleEdit}>
                  Chỉnh sửa
                </span>
                <Image
                  src="/icons/16/pencil-blue.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </EditWrapper>
            )}
          </VerifyTitleWrapper>

          <ContentVerifyWrapper>
            <ContentVerifyItem>
              <ContentVerifyTitle>
                <Title>
                  <span className="title">
                    Giấy phép kinh doanh <span className="required">*</span>
                  </span>

                  {data.license_status ? (
                    <BadgeStatus bgColor={findLicenseStatus.bgColor}>
                      {findLicenseStatus.name}
                    </BadgeStatus>
                  ) : (
                    <></>
                  )}
                </Title>
              </ContentVerifyTitle>
            </ContentVerifyItem>
            <ContentVerifyItem>
              <ContentVerifyTitle>
                <Title>
                  <span className="title">
                    Nhập email cá nhân/công ty{' '}
                    <span className="required">*</span>
                  </span>

                  {data.email_status ? (
                    <BadgeStatus bgColor={emailStatus.bgColor}>
                      {emailStatus.name}
                    </BadgeStatus>
                  ) : (
                    <></>
                  )}
                </Title>

                {isShowTextLink() && !isMobile && (
                  <ResendEmail>Gửi lại link xác thực</ResendEmail>
                )}
              </ContentVerifyTitle>

              <Input
                placeholder="Email cá nhân"
                type="email"
                disabled={true}
                value="nninh@gmail.com"
              />

              {isShowTextLink() && isMobile && (
                <ResendEmail>Gửi lại link xác thực</ResendEmail>
              )}
            </ContentVerifyItem>
          </ContentVerifyWrapper>
        </VerifyWrapper>
      </VerifyOrgWrapper>
    </>
  );
};

export default VerifyOrg;
