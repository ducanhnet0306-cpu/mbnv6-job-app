import React, { useState } from 'react';
import {
  Level,
  VerifyComponentLevel,
  VerifyComponentLevelItem,
  VerifyComponentWrapper
} from './style';
import Level2 from './level2';
import Level3 from './level3';

const VerifyComponent = ({
  data,
  emailValidData,
  checkEmailValid,
  setEmailValidData
}) => {
  const [tab, setTab] = useState(1);

  const onClickTab = value => {
    setTab(value);
  };

  return (
    <VerifyComponentWrapper>
      <VerifyComponentLevel>
        <VerifyComponentLevelItem>
          <Level isActive={tab === 1} onClick={() => onClickTab(1)}>
            Xác minh cấp 2
          </Level>
          {true && (
            <Level isActive={tab === 2} onClick={() => onClickTab(2)}>
              Xác minh cấp 3
            </Level>
          )}
        </VerifyComponentLevelItem>
      </VerifyComponentLevel>

      {tab === 1 ? (
        <Level2
          checkEmailValid={checkEmailValid}
          emailValidData={emailValidData}
          setEmailValidData={setEmailValidData}
        />
      ) : (
        <Level3
          checkEmailValid={checkEmailValid}
          emailValidData={emailValidData}
          setEmailValidData={setEmailValidData}
        />
      )}
    </VerifyComponentWrapper>
  );
};

export default VerifyComponent;
