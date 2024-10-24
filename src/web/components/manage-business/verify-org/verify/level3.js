import { Button, ButtonVariant, Input } from '@/components/common/form';
import React, { useEffect } from 'react';
import {
  BadgeStatus,
  LevelComponent,
  LevelContentItem,
  LevelWrapper
} from './style';
import { Constant } from '@/resources';
import Image from 'next/image';

const Level3 = ({
  checkEmailValid,
  emailData = {},
  setEmailData,
  orgEmailData = {},
  setOrgEmailData,
  verifyOrganization,
  errorMessageUpload,
  setErrorMessageUpload,
  data = {},
  loading,
  status,
  files,
  setFiles,
  personalEmail,
  setPersonalEmail,
  orgEmail,
  setOrgEmail,
  handleReSendEmail,
  getDisabledFromOrgEmailStatus
}) => {
  useEffect(() => {
    if (JSON.stringify(orgEmail) !== JSON.stringify(data.org_email?.value)) {
      const debouncing = setTimeout(() => {
        handleCheckEmailValid(orgEmail, true);
      }, 1000);

      return () => clearTimeout(debouncing);
    }
  }, [orgEmail]);

  const handleSubmitVerify = (personalEmail, orgEmail, attachments, level) => {
    const params = {
      verify_level: level,
      email: personalEmail,
      org_email: orgEmail,
      attachments: attachments
    };

    verifyOrganization(params);
  };

  const handleChangeOrgEmail = e => {
    setOrgEmail(e.target.value);
    setOrgEmailData(null);
  };

  const handleCheckEmailValid = (value, isOrgEmail) => {
    if (value) {
      checkEmailValid(value, isOrgEmail);
    }
  };

  const clearValueInput = () => {
    setOrgEmail('');
    setOrgEmailData(null);
  };

  const findOrgEmailStatus = status.find(o => o.id == data.org_email_status);

  return (
    <LevelWrapper>
      <LevelComponent
        valueInputEmail={personalEmail}
        setValueInputEmail={setPersonalEmail}
        files={files}
        setFiles={setFiles}
        checkEmailValid={checkEmailValid}
        emailData={emailData}
        setEmailData={setEmailData}
        errorMessageUpload={errorMessageUpload}
        setErrorMessageUpload={setErrorMessageUpload}
        data={data}
        status={status}
        handleReSendEmail={handleReSendEmail}
      />

      <LevelContentItem
        isError={orgEmailData && orgEmailData.code == 'error' ? true : false}
      >
        <div className="title">
          <span className="circle"></span>
          <span className="content">
            Nhập email doanh nghiệp <span className="required">*</span>
          </span>
          {JSON.stringify(orgEmail) === JSON.stringify(data.org_email?.value) &&
          data.org_email_status ? (
            <BadgeStatus bgColor={findOrgEmailStatus.bgColor}>
              {findOrgEmailStatus.name}
            </BadgeStatus>
          ) : (
            <></>
          )}
        </div>
        <div className="value">
          <Input
            placeholder="Email doanh nghiệp"
            value={orgEmail}
            onChange={handleChangeOrgEmail}
            type="email"
            disabled={
              data.org_email_status ==
              Constant.verify_status_ids.waiting_approved
            }
          />

          {/**
           * Điều kiện cho phép chỉnh sửa
           *  + có email doanh nghiệp
           *  + trang thái email doanh nghiệp phải > 0
           *  + trạng thái email doanh nghiệp phải khác Đang chờ duyệt (org_email_status != 1)
           */}
          {orgEmail &&
            data.org_email_status > 0 &&
            data.org_email_status !=
              Constant.verify_status_ids.waiting_approved && (
              <span className="suffix" onClick={clearValueInput}>
                <Image
                  src="/icons/x-button.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              </span>
            )}

          {orgEmailData && orgEmailData?.message && (
            <span className="error">{orgEmailData.message}</span>
          )}

          {/**
           * Điều hiện hiển thị text Gửi lại link xác thực
           *  + có email doanh nghiệp từ api trả về
           *  + email doanh nghiệp = với email hiện tại
           *  + trạng thái của email doanh nghiệp phải khác Đã được duyệt (org_email_status != 2)
           *  + trạng thái của email doanh nghiệp phải khác Đang chờ duyệt (org_email_status != 1)
           */}

          {data.org_email &&
            data.org_email?.value &&
            JSON.stringify(data.org_email.value) === JSON.stringify(orgEmail) &&
            data.org_email_status != Constant.verify_status_ids.approved &&
            data.org_email_status !=
              Constant.verify_status_ids.waiting_approved && (
              <div
                onClick={() =>
                  handleReSendEmail(data.org_email.value, data.org_email.key)
                }
                className="re-send"
              >
                Gửi lại link xác thực
              </div>
            )}
        </div>
      </LevelContentItem>

      <Button
        variant={ButtonVariant.solidDarker}
        onClick={() => handleSubmitVerify(personalEmail, orgEmail, files, 3)}
        style={{ width: '160px', marginBottom: '16px' }}
        disabled={
          files.length == 0 ||
          getDisabledFromOrgEmailStatus() ||
          orgEmailData?.code === 'error' ||
          emailData?.code === 'error' ||
          loading
        }
        spinner={loading}
      >
        {!loading && 'Cập nhật'}
      </Button>
    </LevelWrapper>
  );
};

export default Level3;
