import React, { useEffect, useState } from 'react';
import { LevelComponent, LevelWrapper, Loading } from './style';
import { Button, ButtonVariant } from '@/components/common/form';

const Level2 = ({
  emailData = {},
  setEmailData,
  verifyOrganization,
  errorMessageUpload,
  setErrorMessageUpload,
  data = {},
  loading,
  files,
  setFiles,
  personalEmail,
  setPersonalEmail,
  handleReSendEmail,
  onSetFileDeleted,
  deleteMediasById,
  isDisabledWhenFileLoading
}) => {
  const handleSubmitVerify = (email, attachments, level) => {
    const params = {
      verify_level: level,
      email: email,
      attachments: attachments
    };

    verifyOrganization(params);
  };

  const isDisabledSubmit = () => {
    if (
      files.length == 0 ||
      !personalEmail ||
      emailData?.code === 'error' ||
      loading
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
        emailConfig={{ required: true }}
        files={files}
        setFiles={setFiles}
        emailData={emailData}
        setEmailData={setEmailData}
        errorMessageUpload={errorMessageUpload}
        setErrorMessageUpload={setErrorMessageUpload}
        data={data}
        handleReSendEmail={handleReSendEmail}
        onSetFileDeleted={onSetFileDeleted}
        deleteMediasById={deleteMediasById}
      />

      <Button
        variant={ButtonVariant.solidDarker}
        onClick={() => handleSubmitVerify(personalEmail, files, 2)}
        style={{ width: '160px', marginBottom: '16px', position: 'relative' }}
        disabled={isDisabledSubmit() || isDisabledWhenFileLoading}
        spinner={loading}
      >
        {!loading && 'Cập nhật'}
      </Button>
    </LevelWrapper>
  );
};

export default Level2;
