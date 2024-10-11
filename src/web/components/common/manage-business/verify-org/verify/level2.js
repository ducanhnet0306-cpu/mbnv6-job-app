import React, { useState } from 'react';
import { LevelComponent, LevelWrapper } from './style';
import { Button, ButtonVariant } from '@/components/common/form';

const Level2 = ({ checkEmailValid, emailValidData, setEmailValidData }) => {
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
        emailValidData={emailValidData}
        setEmailValidData={setEmailValidData}
      />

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

export default Level2;
