import { Button, ButtonVariant } from '@/components/common/form';
import React from 'react';
import {
  BadgeStatus,
  Input,
  LevelComponent,
  LevelContentItem,
  LevelWrapper
} from './style';
import { Constant } from '@/resources';
import Image from 'next/image';

const Level3 = ({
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
  getDisabledFromOrgEmailStatus,
  onSetFileDeleted,
  deleteMediasById,
  isDisabledWhenFileLoading
}) => {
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

  const clearValueInput = () => {
    setOrgEmail('');
    setOrgEmailData(null);
  };

  const findOrgEmailStatus = status.find(o => o.id == data.org_email_status);

  /**
   * Điều hiện hiển thị text Gửi lại link xác thực
   *  + có email doanh nghiệp từ api trả về
   *  + email doanh nghiệp = với email hiện tại
   *  + trạng thái của email doanh nghiệp phải khác Đã được duyệt (org_email_status != 2)
   *  + trạng thái của email doanh nghiệp phải khác Đang chờ duyệt (org_email_status != 1)
   */
  const isShowTextLink = () => {
    if (
      data.org_email &&
      data.org_email?.value &&
      JSON.stringify(data.org_email.value) === JSON.stringify(orgEmail) &&
      data.org_email_status != Constant.verify_status_ids.approved &&
      data.org_email_status != Constant.verify_status_ids.waiting_approved
    ) {
      return true;
    } else {
      return false;
    }
  };

  /**
   * Điều kiện cho phép chỉnh sửa
   *  + có email doanh nghiệp
   *  + trang thái email doanh nghiệp phải > 0
   *  + trạng thái email doanh nghiệp phải khác Đang chờ duyệt (org_email_status != 1)
   */
  const isCanEdit = () => {
    if (
      orgEmail &&
      data.org_email_status > 0 &&
      data.org_email_status != Constant.verify_status_ids.waiting_approved &&
      data.org_email_status != Constant.verify_status_ids.approved
    ) {
      return true;
    } else {
      return false;
    }
  };

  const isDisabledSubmit = () => {
    if (
      files.length == 0 ||
      !personalEmail ||
      !orgEmail ||
      getDisabledFromOrgEmailStatus() ||
      orgEmailData?.code === 'error' ||
      emailData?.code === 'error' ||
      loading
    ) {
      return true;
    } else {
      return false;
    }
  };

  /**
   * Điều kiện để disabled input
   *  + trạng thái email doanh nghiệp phải khác Đang chờ duyệt và Đã được duyệt (org_email_status != 1 và 2)
   */
  const isDisabledInput = () => {
    if (
      data.org_email_status == Constant.verify_status_ids.waiting_approved ||
      data.org_email_status == Constant.verify_status_ids.approved
    ) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <LevelWrapper>
      <LevelComponent
        valueInputEmail={personalEmail}
        setValueInputEmail={setPersonalEmail}
        files={files}
        setFiles={setFiles}
        emailData={emailData}
        setEmailData={setEmailData}
        errorMessageUpload={errorMessageUpload}
        setErrorMessageUpload={setErrorMessageUpload}
        data={data}
        status={status}
        handleReSendEmail={handleReSendEmail}
        onSetFileDeleted={onSetFileDeleted}
        deleteMediasById={deleteMediasById}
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
            disabled={isDisabledInput()}
          />

          {isCanEdit() && (
            <span className="suffix" onClick={clearValueInput}>
              <Image src="/icons/x-button.svg" width={20} height={20} alt="" />
            </span>
          )}

          {orgEmailData && orgEmailData?.message && (
            <span className="error">{orgEmailData.message}</span>
          )}

          {isShowTextLink() && (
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
        disabled={isDisabledSubmit() || isDisabledWhenFileLoading}
        spinner={loading}
      >
        {!loading && 'Cập nhật'}
      </Button>
    </LevelWrapper>
  );
};

export default Level3;
