import React, { useEffect, useState } from 'react';
import {
  Badge,
  BadgeWrapper,
  Description,
  DescriptionBlock,
  DescriptionInfoWrapper,
  DescriptionWrapper,
  ImageWrapper,
  InfoContent,
  InfoContentWrapper,
  InfoWrapper,
  LogoOrg,
  OrgAddress,
  OrgName,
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
import { StepsType } from '../input/data';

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
  const [openBenefit, setOpenBenefit] = useState(false);
  const [requestVerifySuccess, setRequestVerifySuccess] = useState(false);
  const [personalEmailValidData, setPersonalEmailValidData] = useState(null);
  const [orgEmailValidData, setOrgEmailValidData] = useState(null);
  const [errorMessageUpload, setErrorMessageUpload] = useState('');
  const [files, setFiles] = useState([]);
  const [deletedFiles, setDeletedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openTooltip, setOpenTooltip] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (openTooltip) {
        setOpenTooltip(false);
      }
    }, 3000);

    return () => clearTimeout(timeout);
  }, [openTooltip]);

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org?.org_size);
  const industry =
    data.org?.industry_ids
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
          message: resp.data.message,
          is_org_email: resp.data.is_org_email
        });
      } else {
        setPersonalEmailValidData({
          code: resp.data.code,
          message: resp.data.message,
          is_org_email: resp.data.is_org_email
        });
      }
    }
  };

  const deleteMediasById = async id => {
    await uploadService.delateMediaOrgs({ id: id });
  };

  const verifyOrganization = async dataSubmit => {
    //Xử lý message error cho các field email cá nhân, email doanh nghiệp, giấy phép kinh doanh
    //khi call api mà bị trống
    setLoading(true);
    let allowCallApi = true;
    if (dataSubmit.attachments?.length == 0) {
      setErrorMessageUpload('Bạn cần tải lên Giấy phép kinh doanh');
      allowCallApi = false;
    }

    // Check email + email doanh nghiệp validate
    if (dataSubmit.email && dataSubmit.email != data.email?.value) {
      const resp = await recruiterServices.emailValid({
        email: dataSubmit.email,
        is_org_email: false
      });

      if (resp.success && resp.data.code == 'error') {
        setPersonalEmailValidData({
          code: resp.data.code,
          message: resp.data.message,
          is_org_email: resp.data.is_org_email
        });
        allowCallApi = false;
      }
    }

    if (dataSubmit.org_email && dataSubmit.org_email != data.org_email?.value) {
      const resp = await recruiterServices.emailValid({
        email: dataSubmit.org_email,
        is_org_email: true
      });

      if (resp.success && resp.data.code == 'error') {
        setOrgEmailValidData({
          code: resp.data.code,
          message: resp.data.message,
          is_org_email: resp.data.is_org_email
        });
        allowCallApi = false;
      }
    }
    //----------------------------------------------

    if (dataSubmit.verify_level == minLevel) {
      if (!dataSubmit.email) {
        setPersonalEmailValidData({
          code: 'error',
          message: 'Email không được để trống'
        });
        allowCallApi = false;
      }
    }

    if (dataSubmit.verify_level == maxLevel) {
      if (!dataSubmit.org_email) {
        setOrgEmailValidData({
          code: 'error',
          message: 'Email không được để trống'
        });
        allowCallApi = false;
      }
    }

    if (allowCallApi) {
      // Chỉ gọi api xóa. Không cần handle case error
      // Xóa xong mới chạy api Cập nhật
      const getDeletedFilesApi = deletedFiles.map(file =>
        deleteMediasById(file.id)
      );

      await Promise.all(getDeletedFilesApi);

      const resp = await recruiterServices.postAuditData(dataSubmit);
      if (resp.success) {
        setRequestVerifySuccess(true);
        getInfoOrganization();
      } else {
        toast.error(resp.error.message);
      }
    }
    setLoading(false);
  };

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

  const onSetFileDeleted = file => setDeletedFiles([...deletedFiles, file]);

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
                    : 'Chưa xác minh thuộc doanh nghiệp'}
                </Badge>

                <ImageWrapper>
                  <Image
                    src="/icons/tooltip-button.svg"
                    layout="fill"
                    alt="more info"
                    onClick={() => setOpenTooltip(!openTooltip)}
                  />
                  {openTooltip && (
                    <Tooltip title="Thông tin chỉ được hiển thị ở tin đăng khi đã xác minh doanh nghiệp" />
                  )}
                </ImageWrapper>
              </BadgeWrapper>
              <OrgName>{data.org.name}</OrgName>
              <OrgAddress>{data.org.address}</OrgAddress>
            </InfoContent>
          </InfoContentWrapper>
        </InfoWrapper>

        <DescriptionWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Giới thiệu về công ty</VerifyTitle>

            {(canEdit() || data.org?.is_rejected) && (
              <span className="edit" onClick={() => handleEdit(StepsType.INFO)}>
                Chỉnh sửa
              </span>
            )}

            <span className="edit" onClick={() => handleEdit(StepsType.INFO)}>
              Chỉnh sửa
            </span>

            <span
              className="edit"
              onClick={() => handleEdit(StepsType.VERIFY_FILE)}
            >
              Chỉnh sửa
            </span>
          </VerifyTitleWrapper>

          <DescriptionInfoWrapper>
            <DescriptionBlock>
              <span className="title">Mã số thuế:</span>
              <br />
              <span className="value">{data.org?.tax_code}</span>
            </DescriptionBlock>
            <DescriptionBlock className="website">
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
            loading={loading}
            files={files}
            setFiles={setFiles}
            onSetFileDeleted={onSetFileDeleted}
            deleteMediasById={deleteMediasById}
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
