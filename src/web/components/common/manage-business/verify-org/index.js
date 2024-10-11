import React, { useState } from 'react';
import {
  Badge,
  BadgeWrapper,
  Description,
  DescriptionBlock,
  DescriptionInfoWrapper,
  DescriptionWrapper,
  InfoContent,
  InfoContentWrapper,
  InfoWrapper,
  LogoOrg,
  OrgAddress,
  OrgName,
  VerifyOrgWrapper,
  VerifyTitle,
  VerifyTitleWrapper,
  VerifyWrapper
} from './style';
import Image from 'next/image';
import BenefitPopup from './benefit-popup';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import VerifyComponent from './verify';
import { recruiterServices } from '@/services';

const VerifyOrg = ({
  data,
  handleEdit,
  topTitle,
  isOrGByTaxCode,
  jobConfig
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();
  const [openBenefit, setOpenBenefit] = useState(false);
  const [emailValidData, setEmailValidData] = useState(null);

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org_size);
  const industry =
    data.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];

  const handleOpenBenefitPopup = () => {
    setOpenBenefit(true);
  };

  const onCloseBenefitPopup = () => {
    setOpenBenefit(false);
  };

  const checkEmailValid = async (email, isPersonal) => {
    const resp = await recruiterServices.emailValid({
      email: email,
      is_personal: isPersonal
    });

    setEmailValidData(resp);
  };

  return (
    <>
      <VerifyOrgWrapper>
        <InfoWrapper>
          <VerifyTitle isHide={true}>{topTitle}</VerifyTitle>
          <InfoContentWrapper>
            <LogoOrg>
              <Image src={data.logo} layout="fill" alt="logo" />
            </LogoOrg>
            <InfoContent>
              <BadgeWrapper>
                <Badge isVerify={data.is_verify}>{data.verify_display}</Badge>
                <Image
                  src="/icons/tooltip-button.svg"
                  width={20}
                  height={20}
                  alt="more info"
                />
              </BadgeWrapper>
              <OrgName>{data.name}</OrgName>
              <OrgAddress>{data.address}</OrgAddress>
            </InfoContent>
          </InfoContentWrapper>
        </InfoWrapper>

        <DescriptionWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Giới thiệu về công ty</VerifyTitle>
            {!isOrGByTaxCode && (
              <span className="edit" onClick={handleEdit}>
                Chỉnh sửa
              </span>
            )}
          </VerifyTitleWrapper>

          <DescriptionInfoWrapper>
            <DescriptionBlock>
              <span className="title">Mã số thuế:</span>
              <br />
              <span className="value">{data.tax_code}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Website:</span>
              <br />
              <span className="value">{data.site_url}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Quy mô:</span>
              <br />
              <span className="value">{org_size}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Lĩnh vực:</span>
              <br />
              <span className="value">{industry}</span>
            </DescriptionBlock>
          </DescriptionInfoWrapper>

          <Description>{data.about}</Description>
        </DescriptionWrapper>

        <VerifyWrapper>
          <div className="title-wrapper">
            <VerifyTitle>Xác minh tài khoản thuộc doanh nghiệp</VerifyTitle>
            <span className="benefit" onClick={handleOpenBenefitPopup}>
              Xem quyền lợi
            </span>
          </div>

          <VerifyComponent
            data={data}
            checkEmailValid={checkEmailValid}
            emailValidData={emailValidData}
            setEmailValidData={setEmailValidData}
          />
        </VerifyWrapper>
      </VerifyOrgWrapper>

      {openBenefit && <BenefitPopup onClose={onCloseBenefitPopup} />}
    </>
  );
};

export default VerifyOrg;
