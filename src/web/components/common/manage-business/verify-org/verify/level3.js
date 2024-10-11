import { Button, ButtonVariant, Input } from '@/components/common/form';
import React, { useState } from 'react';
import { LevelComponent, LevelContentItem, LevelWrapper } from './style';

const Level3 = ({ checkEmailValid, emailValidData, setEmailValidData }) => {
  const [personalEmail, setPersonalEmail] = useState('');
  const [orgEmail, setOrgEmail] = useState('');
  const [files, setFiles] = useState([]);

  const handleChangeOrgEmail = e => {
    setOrgEmail(e.target.value);
  };
  return (
    <LevelWrapper>
      <LevelComponent
        valueInputEmail={personalEmail}
        setValueInputEmail={setPersonalEmail}
        files={files}
        setFiles={setFiles}
        checkEmailValid={checkEmailValid}
        emailValidData={emailValidData}
        setEmailValidData={setEmailValidData}
      />

      <LevelContentItem
        isError={
          emailValidData &&
          emailValidData.code == 'error' &&
          emailValidData.is_org
            ? true
            : false
        }
      >
        <div className="title">
          <span className="circle"></span>
          <span className="content">
            Nhập email doanh nghiệp <span className="required">*</span>
          </span>
        </div>
        <div className="value" onBlur={() => checkEmailValid(orgEmail, true)}>
          <Input
            placeholder="Email doanh nghiệp"
            value={orgEmail}
            onChange={handleChangeOrgEmail}
            type="email"
          />

          {emailValidData &&
            emailValidData.message &&
            emailValidData.is_org && (
              <span className="error">{emailValidData.message}</span>
            )}
        </div>
      </LevelContentItem>

      <Button
        variant={ButtonVariant.solidDarker}
        onClick={() => {}}
        style={{ width: '160px', marginBottom: '16px' }}
      >
        Cập nhật
      </Button>
    </LevelWrapper>
  );
};

export default Level3;
