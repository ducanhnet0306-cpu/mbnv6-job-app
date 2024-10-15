import React, { useState } from 'react';
import { LevelComponent, LevelWrapper } from './style';
import { Button, ButtonVariant } from '@/components/common/form';

const Level2 = ({
  checkEmailValid,
  emailData = {},
  setEmailData,
  verifyOrganization,
  errorMessageUpload,
  setErrorMessageUpload
}) => {
  const handleSubmitVerify = (email, attachments, level) => {
    const params = {
      verify_level: level,
      email: email,
      attachments: attachments
    };

    verifyOrganization(params);
  };

  const [personalEmail, setPersonalEmail] = useState('');
  const [files, setFiles] = useState([]);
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
      />

      <Button
        variant={ButtonVariant.solidDarker}
        onClick={() => handleSubmitVerify(personalEmail, files, 2)}
        style={{ width: '160px', marginBottom: '16px' }}
      >
        Cập nhật
      </Button>
    </LevelWrapper>
  );
};

export default Level2;
