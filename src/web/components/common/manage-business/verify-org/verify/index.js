import React, { useState } from 'react';
import {
  Level,
  VerifyComponentLevel,
  VerifyComponentLevelItem,
  VerifyComponentWrapper,
  VerifyErrorContent,
  VerifyErrorTitle,
  VerifyErrorWrapper
} from './style';
import Level2 from './level2';
import Level3 from './level3';
import Image from 'next/image';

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

      {false && (
        <VerifyErrorWrapper>
          <VerifyErrorTitle>
            <Image
              src="/icons/24/error.svg"
              height={24}
              width={24}
              alt="error"
            />
            <span>Có lỗi khi xác minh</span>
          </VerifyErrorTitle>
          <VerifyErrorContent>
            <ul>
              <li>Giấy tờ không hợp lệ.</li>
              <li>Email không thuộc doanh nghiệp</li>
            </ul>
          </VerifyErrorContent>
        </VerifyErrorWrapper>
      )}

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
