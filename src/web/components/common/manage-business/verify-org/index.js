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
import { AccountNavigator } from '../../../account/style';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import VerifyComponent from './verify';
import { recruiterServices } from '@/services';

const dataTest = {
  id: 1,
  is_org: true,
  name: 'Happy Meal',
  address: '455 Trần Hưng Đạo, Quận 1, TP.Hồ Chí Minh',
  tax_code: '456468715575136',
  site_url: 'happymeal.com',
  org_size: '100-499 người',
  industry_ids: 'Ẩm thực, Bán hàng',
  about: `Meta Tech is a provider of technology solutions and services blockchain applications to customers around the world.With the motto of professional and creative operation, the company aims to create a dynamic working environment and bring many benefits for employees. Meta Tech is an organization of employees  who make efforts and contribute to the development of the company and then receive worthy rewards as well as attractive remuneration. The company's operating principle is to focus on harnessing the power of blockchain technology and putting effort into in each project towards competitive quality in the field throughout the world market.`,
  logo: '/logo/vieclam.svg',
  is_verify: false,
  verify_display: 'Chưa xác minh thuộc doanh nghiệp'
};

const VerifyOrg = ({ data, handleEdit, topTitle }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();
  const [openBenefit, setOpenBenefit] = useState(false);
  const [emailValidData, setEmailValidData] = useState(null);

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
      <AccountNavigator
        title="Tạo thông tin doanh nghiệp"
        btnLeft={true}
        btnRight={() => {}}
        onBack={() => router.back()}
      />
      <VerifyOrgWrapper>
        <InfoWrapper>
          <VerifyTitle isHide={true}>{topTitle}</VerifyTitle>
          <InfoContentWrapper>
            <LogoOrg>
              <Image src={dataTest.logo} layout="fill" alt="logo" />
            </LogoOrg>
            <InfoContent>
              <BadgeWrapper>
                <Badge isVerify={dataTest.is_verify}>
                  {dataTest.verify_display}
                </Badge>
                <Image
                  src="/icons/tooltip-button.svg"
                  width={20}
                  height={20}
                  alt="more info"
                />
              </BadgeWrapper>
              <OrgName>{dataTest.name}</OrgName>
              <OrgAddress>{dataTest.address}</OrgAddress>
            </InfoContent>
          </InfoContentWrapper>
        </InfoWrapper>

        <DescriptionWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Giới thiệu về công ty</VerifyTitle>
            <span className="edit" onClick={handleEdit}>
              Chỉnh sửa
            </span>
          </VerifyTitleWrapper>

          <DescriptionInfoWrapper>
            <DescriptionBlock>
              <span className="title">Mã số thuế:</span>
              <br />
              <span className="value">{dataTest.tax_code}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Website:</span>
              <br />
              <span className="value">{dataTest.site_url}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Quy mô:</span>
              <br />
              <span className="value">{dataTest.org_size}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Lĩnh vực:</span>
              <br />
              <span className="value">{dataTest.industry_ids}</span>
            </DescriptionBlock>
          </DescriptionInfoWrapper>

          <Description>{dataTest.about}</Description>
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
