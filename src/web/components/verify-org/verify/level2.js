import React, { useState } from 'react';
import { LevelComponent, LevelWrapper } from './style';
import { Button, ButtonVariant } from '@/components/common/form';

const Level2 = () => {
  const [personalEmail, setPersonalEmail] = useState('');
  const [files, setFiles] = useState([]);
  return (
    <LevelWrapper>
      <LevelComponent
        valueInputEmail={personalEmail}
        setValueInputEmail={setPersonalEmail}
        files={files}
        setFiles={setFiles}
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
