import { Button, ButtonVariant, Input } from '@/components/common/form';
import React, { useState } from 'react';
import {
  LevelComponent,
  LevelContentItem,
  LevelWrapper,
  Loading
} from './style';

const orgEmailStatus = [
  { id: 1, name: 'Đang chờ xác thực', bgColor: '#FFE880' },
  { id: 2, name: 'Đang chờ duyệt', bgColor: '#FFE880' },
  { id: 3, name: 'Đã được duyệt', bgColor: '#B7EFC3' }
];

const Level3 = ({
  checkEmailValid,
  emailData = {},
  setEmailData,
  orgEmailData = {},
  setOrgEmailData,
  verifyOrganization,
  errorMessageUpload,
  setErrorMessageUpload,
  data,
  loading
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

  const [personalEmail, setPersonalEmail] = useState('');
  const [orgEmail, setOrgEmail] = useState('');
  const [files, setFiles] = useState([]);

  const handleChangeOrgEmail = e => {
    setOrgEmail(e.target.value);
    setOrgEmailData(null);
  };

  const handleCheckEmailValid = (value, isOrgEmail) => {
    if (value) {
      checkEmailValid(value, isOrgEmail);
    } else {
      // trả message error
      setOrgEmailData({ code: 'error', message: 'Email không được để trống' });
    }
  };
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
      />

      <LevelContentItem
        isError={orgEmailData && orgEmailData.code == 'error' ? true : false}
      >
        <div className="title">
          <span className="circle"></span>
          <span className="content">
            Nhập email doanh nghiệp <span className="required">*</span>
          </span>
        </div>
        <div
          className="value"
          onBlur={() => handleCheckEmailValid(orgEmail, true)}
        >
          <Input
            placeholder="Email doanh nghiệp"
            value={orgEmail}
            onChange={handleChangeOrgEmail}
            type="email"
          />

          {orgEmailData && orgEmailData?.message && (
            <span className="error">{orgEmailData.message}</span>
          )}
        </div>
      </LevelContentItem>

      <Button
        variant={ButtonVariant.solidDarker}
        onClick={() => handleSubmitVerify(personalEmail, orgEmail, files, 3)}
        style={{ width: '160px', marginBottom: '16px' }}
        disabled={loading}
      >
        {loading ? (
          <Loading>
            <div className="block-spinner"></div>
          </Loading>
        ) : (
          'Cập nhật'
        )}
      </Button>
    </LevelWrapper>
  );
};

export default Level3;
