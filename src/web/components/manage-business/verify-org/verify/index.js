import React, { useEffect, useState } from 'react';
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
  data = {},
  checkEmailValid,
  emailData = {},
  setEmailData,
  orgEmailData = {},
  setOrgEmailData,
  verifyOrganization,
  errorMessageUpload,
  setErrorMessageUpload,
  loading
}) => {
  const [tab, setTab] = useState(1);

  useEffect(() => {
    if (data.org_level == 2) {
      onClickTab(1);
    } else if (data.org_level == 3) {
      onClickTab(2);
    }
  }, []);

  const onClickTab = value => {
    setErrorMessageUpload('');
    setTab(value);
    setEmailData(null);
    setOrgEmailData(null);
  };

  return (
    <VerifyComponentWrapper>
      <VerifyComponentLevel>
        <VerifyComponentLevelItem>
          <Level isActive={tab === 1} onClick={() => onClickTab(1)}>
            Xác minh cấp 2
          </Level>
          {data.org.org_type == 1 && (
            <Level isActive={tab === 2} onClick={() => onClickTab(2)}>
              Xác minh cấp 3
            </Level>
          )}
        </VerifyComponentLevelItem>
      </VerifyComponentLevel>

      {data.org.is_rejected && (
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
              {Object.entries(data.org.error.org).map(([key, value]) => (
                <li key={key}>{value}</li>
              ))}
            </ul>
          </VerifyErrorContent>
        </VerifyErrorWrapper>
      )}

      {tab === 1 ? (
        <Level2
          checkEmailValid={checkEmailValid}
          emailData={emailData}
          setEmailData={setEmailData}
          verifyOrganization={verifyOrganization}
          errorMessageUpload={errorMessageUpload}
          setErrorMessageUpload={setErrorMessageUpload}
          data={data}
          loading={loading}
        />
      ) : (
        <Level3
          checkEmailValid={checkEmailValid}
          emailData={emailData}
          setEmailData={setEmailData}
          orgEmailData={orgEmailData}
          setOrgEmailData={setOrgEmailData}
          verifyOrganization={verifyOrganization}
          errorMessageUpload={errorMessageUpload}
          setErrorMessageUpload={setErrorMessageUpload}
          data={data}
          loading={loading}
        />
      )}
    </VerifyComponentWrapper>
  );
};

export default VerifyComponent;
