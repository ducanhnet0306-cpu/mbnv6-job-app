import React, { useEffect, useState } from 'react';
import { LevelComponent, LevelWrapper, Loading } from './style';
import { Button, ButtonVariant } from '@/components/common/form';

const Level2 = ({
  checkEmailValid,
  emailData = {},
  setEmailData,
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
  handleReSendEmail,
  onSetFileDeleted
}) => {
  const handleSubmitVerify = (email, attachments, level) => {
    const params = {
      verify_level: level,
      email: email,
      attachments: attachments
    };

    verifyOrganization(params);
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
        status={status}
        handleReSendEmail={handleReSendEmail}
        onSetFileDeleted={onSetFileDeleted}
      />

      <Button
        variant={ButtonVariant.solidDarker}
        onClick={() => handleSubmitVerify(personalEmail, files, 2)}
        style={{ width: '160px', marginBottom: '16px', position: 'relative' }}
        disabled={files.length == 0 || emailData?.code === 'error' || loading}
        spinner={loading}
      >
        {!loading && 'Cập nhật'}
      </Button>
    </LevelWrapper>
  );
};

export default Level2;
