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
import VerifySuccessPopup from './verify-success-popup';

const VerifyOrg = ({
  data,
  handleEdit,
  topTitle,
  jobConfig,
  getInfoOrganization
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();
  const [openBenefit, setOpenBenefit] = useState(false);
  const [requestVerifySuccess, setRequestVerifySuccess] = useState(false);
  const [personalEmailValidData, setPersonalEmailValidData] = useState(null);
  const [orgEmailValidData, setOrgEmailValidData] = useState(null);
  const [errorMessageUpload, setErrorMessageUpload] = useState('');

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org.org_size);
  const industry =
    data.org.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';

  const handleOpenBenefitPopup = () => {
    setOpenBenefit(true);
  };

  const onCloseBenefitPopup = () => {
    setOpenBenefit(false);
  };

  const checkEmailValid = async (email, isOrgEmail) => {
    const resp = await recruiterServices.emailValid({
      email: email,
      is_org_email: isOrgEmail
    });

    if (resp.success && resp.data.code == 'error') {
      if (resp.data.is_org_email) {
        setOrgEmailValidData({
          code: resp.data.code,
          message: resp.data.message
        });
      } else {
        setPersonalEmailValidData({
          code: resp.data.code,
          message: resp.data.message
        });
      }
    }
  };

  const verifyOrganization = async data => {
    //Xử lý message error cho các field email cá nhân, email doanh nghiệp, giấy phép kinh doanh
    //khi call api mà bị trống
    let allowCallApi = true;
    if (data.attachments.length == 0) {
      setErrorMessageUpload('Bạn cần tải lên Giấy phép kinh doanh');
      allowCallApi = false;
    }

    if (data.verify_level == 2) {
      if (!data.email) {
        setPersonalEmailValidData({
          code: 'error',
          message: 'Email không được để trống'
        });
        allowCallApi = false;
      }
    }

    if (data.verify_level == 3) {
      if (!data.email) {
        setPersonalEmailValidData({
          code: 'error',
          message: 'Email không được để trống'
        });
        allowCallApi = false;
      }

      if (!data.org_email) {
        setOrgEmailValidData({
          code: 'error',
          message: 'Email không được để trống'
        });
        allowCallApi = false;
      }
    }

    if (allowCallApi) {
      const resp = await recruiterServices.postAuditData(data);
      if (resp.success) {
        setRequestVerifySuccess(true);
        getInfoOrganization();
      }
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
                src={data.org.logo || defaultLogo}
                layout="fill"
                alt="logo"
              />
            </LogoOrg>
            <InfoContent>
              <BadgeWrapper>
                <Badge isVerify={data.org.is_verify}>
                  {data.org.verify_display}
                </Badge>
                <Image
                  src="/icons/tooltip-button.svg"
                  width={20}
                  height={20}
                  alt="more info"
                />
              </BadgeWrapper>
              <OrgName>{data.org.name}</OrgName>
              <OrgAddress>{data.org.address}</OrgAddress>
            </InfoContent>
          </InfoContentWrapper>
        </InfoWrapper>

        <DescriptionWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Giới thiệu về công ty</VerifyTitle>
            {/** Hiện tại chưa có api get status. Khi có sẽ check thêm trường hợp level để hiển thị nút Chỉnh sửa */}
            {!data.org.is_from_list && (
              <span className="edit" onClick={handleEdit}>
                Chỉnh sửa
              </span>
            )}
          </VerifyTitleWrapper>

          <DescriptionInfoWrapper>
            <DescriptionBlock>
              <span className="title">Mã số thuế:</span>
              <br />
              <span className="value">{data.org.tax_code}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Website:</span>
              <br />
              <span className="value">{data.org.site_url}</span>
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

          <Description>{data.org.about}</Description>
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
            emailData={personalEmailValidData}
            setEmailData={setPersonalEmailValidData}
            orgEmailData={orgEmailValidData}
            setOrgEmailData={setOrgEmailValidData}
            verifyOrganization={verifyOrganization}
            errorMessageUpload={errorMessageUpload}
            setErrorMessageUpload={setErrorMessageUpload}
          />
        </VerifyWrapper>
      </VerifyOrgWrapper>

      {openBenefit && <BenefitPopup onClose={onCloseBenefitPopup} />}
      {requestVerifySuccess && (
        <VerifySuccessPopup onClose={() => setRequestVerifySuccess(false)} />
      )}
    </>
  );
};

export default VerifyOrg;
