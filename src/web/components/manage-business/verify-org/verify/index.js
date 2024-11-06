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
import { Constant } from '@/resources';
import { recruiterServices } from '@/services';
import { toast } from 'react-toastify';

const fieldsError = ['license_status', 'email_status', 'org_email_status'];

const VerifyComponent = ({
  data = {},
  emailData = {},
  setEmailData,
  orgEmailData = {},
  setOrgEmailData,
  verifyOrganization,
  errorMessageUpload,
  setErrorMessageUpload,
  loading,
  files,
  setFiles,
  onSetFileDeleted,
  deleteMediasById
}) => {
  const [tab, setTab] = useState(1);
  const [personalEmail, setPersonalEmail] = useState('');
  const [orgEmail, setOrgEmail] = useState('');

  useEffect(() => {
    if (data.attachments?.length > 0) {
      data.attachments.forEach(file => {
        setFiles(prev => {
          return [
            ...prev,
            { ...file, status: Constant.upload.image.status.success }
          ];
        });
      });
    }
  }, []);

  useEffect(() => {
    if (data.org_email?.value) {
      onClickTab(2);
    } else {
      onClickTab(1);
    }
  }, []);

  useEffect(() => {
    if (data.email?.value) {
      setPersonalEmail(data.email.value);
    }

    if (data.org_email?.value) {
      setOrgEmail(data.org_email.value);
    }
  }, []);

  const onClickTab = value => {
    setErrorMessageUpload('');
    setTab(value);
    setEmailData(null);
    setOrgEmailData(null);
  };

  const handleReSendEmail = async (email, key) => {
    if (email && key) {
      const params = [{ email: email, key: key }];
      const resp = await recruiterServices.reSendEmail({ emails: params });

      if (resp.success) {
        toast.success(resp.data.message);
      }
    }
  };

  const getIsShowError = () => {
    const fieldError = fieldsError.find(
      item => data?.[`${item}`] == Constant.verify_status_ids.error
    );

    if (!!fieldError) {
      return true;
    }

    if (data.org?.error?.org && Object.keys(data.org?.error?.org).length > 0) {
      return true;
    }

    return false;
  };

  const getDisabledFromOrgEmailStatus = () => {
    if (
      data.org_email_status == Constant.verify_status_ids.error &&
      orgEmail == data.org_email?.value
    ) {
      return true;
    } else {
      return false;
    }
  };

  const isDisabledWhenFileLoading = files.some(
    f => f.status !== Constant.upload.image.status.success
  );

  return (
    <VerifyComponentWrapper>
      <VerifyComponentLevel>
        <VerifyComponentLevelItem>
          <Level isActive={tab === 1} onClick={() => onClickTab(1)}>
            Xác minh cấp 2
          </Level>
          {/**
           * Điều kiện hiển thị Xác minh cấp 3
           *  + Là doanh nghiệp (org_type = 1)
           */}
          {data.org?.org_type == 1 && (
            <Level isActive={tab === 2} onClick={() => onClickTab(2)}>
              Xác minh cấp 3
            </Level>
          )}
        </VerifyComponentLevelItem>
      </VerifyComponentLevel>

      {getIsShowError() && data.audit_error?.length > 0 && (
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
              {data.audit_error?.map((value, index) => (
                <li key={index}>{value}</li>
              ))}
            </ul>
          </VerifyErrorContent>
        </VerifyErrorWrapper>
      )}

      {tab === 1 ? (
        <Level2
          emailData={emailData}
          setEmailData={setEmailData}
          verifyOrganization={verifyOrganization}
          errorMessageUpload={errorMessageUpload}
          setErrorMessageUpload={setErrorMessageUpload}
          data={data}
          loading={loading}
          status={Constant.verify_status}
          files={files}
          setFiles={setFiles}
          personalEmail={personalEmail}
          setPersonalEmail={setPersonalEmail}
          handleReSendEmail={handleReSendEmail}
          onSetFileDeleted={onSetFileDeleted}
          deleteMediasById={deleteMediasById}
          isDisabledWhenFileLoading={isDisabledWhenFileLoading}
        />
      ) : (
        <Level3
          emailData={emailData}
          setEmailData={setEmailData}
          orgEmailData={orgEmailData}
          setOrgEmailData={setOrgEmailData}
          verifyOrganization={verifyOrganization}
          errorMessageUpload={errorMessageUpload}
          setErrorMessageUpload={setErrorMessageUpload}
          data={data}
          loading={loading}
          status={Constant.verify_status}
          files={files}
          setFiles={setFiles}
          personalEmail={personalEmail}
          setPersonalEmail={setPersonalEmail}
          orgEmail={orgEmail}
          setOrgEmail={setOrgEmail}
          handleReSendEmail={handleReSendEmail}
          getDisabledFromOrgEmailStatus={getDisabledFromOrgEmailStatus}
          onSetFileDeleted={onSetFileDeleted}
          deleteMediasById={deleteMediasById}
          isDisabledWhenFileLoading={isDisabledWhenFileLoading}
        />
      )}
    </VerifyComponentWrapper>
  );
};

export default VerifyComponent;
