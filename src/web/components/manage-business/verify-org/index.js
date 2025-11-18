import { useState } from 'react';
import {
  AttachmentItem,
  AttachmentsWrapper,
  Badge,
  BadgeStatus,
  BadgeWrapper,
  ContentVerifyItem,
  ContentVerifyTitle,
  ContentVerifyWrapper,
  Description,
  DescriptionBlock,
  DescriptionInfoWrapper,
  DescriptionWrapper,
  EditWrapper,
  InfoContent,
  InfoContentWrapper,
  InfoWrapper,
  Input,
  LogoOrg,
  OrgAddress,
  OrgName,
  ResendEmail,
  SuggestionBox,
  Title,
  VerifyOrgWrapper,
  VerifyTitle,
  VerifyTitleWrapper,
  VerifyWrapper
} from './style';
import Image from 'next/image';
import { recruiterServices } from '@/services';
import { Constant } from '@/resources';
import { useAppContext } from '@/context';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { Button, ButtonVariant } from '@/components/common/form';
import ActionPopup from './action-popup';
import Link from 'next/link';
import AlertPopup from './alert-popup';
import { PageLoader } from '@/components/common/loader';

const LineHR = styled.div`
  border-bottom: 1px solid #ecedef;
  ${device.down.md`
    display: none;
  `}
`;

const BodyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  align-items: center;
  margin: 16px 16px 0 16px;

  > p {
    font-size: 14px;
    line-height: 21px;
    text-align: center;
  }

  ${device.down.md`
    margin: 12px 16px 0 16px;
  `}
`;

const minLevel = 2;
const waiting_approve = 1;

const status = [
  {
    id: 3,
    title: 'Cần xác thực email',
    icon: '/icons/24/alert.svg',
    bgColor: 'none',
    borderColor: '#000000'
  },
  {
    id: 1,
    title: 'Chờ duyệt thông tin',
    icon: '/icons/24/clock-orange.svg',
    bgColor: '#FFF5C7',
    borderColor: 'none'
  },
  {
    id: 4,
    title: 'Có lỗi vi phạm',
    icon: '/icons/24/alert-red-outline.svg',
    bgColor: '#FFE9E9',
    borderColor: 'none'
  }
];

const VerifyOrg = ({
  data = {},
  handleEdit,
  topTitle,
  jobConfig,
  getInfoOrganization,
  handleUnlinkOrg,
  handleRestoreOrg,
  loading
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [openUnlinkPopup, setOpenUnlinkPopup] = useState(false);
  const [openResetInfoPopup, setOpenResetInfoPopup] = useState(false);
  const [openAlertPopup, setOpenAlertPopup] = useState(true);

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org?.org_size);
  const industry =
    data.org?.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';
  const getDataStatusOrg = status.find(e => e.id == data.audit_status);

  const emailStatus = Constant.verify_status.find(
    e => e.id == data.org_email_status
  );

  const orgType = data?.org?.is_partner
    ? 'partner'
    : data?.org_level == 3
    ? 'level3'
    : '';

  /**
   * Điều kiện để hiện text Gửi lại link xác thực
   *  + có email api trả về
   *  + org_email_status = 3
   */
  const isShowTextLink = () => {
    if (
      data.org_email &&
      data.org_email?.value &&
      data.org_email_status == Constant.verify_status_ids.waiting_verify
    ) {
      return true;
    } else {
      return false;
    }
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

  const onEdit = type => {
    if (data.audit_status == waiting_approve) {
      toast.error('Không thể chỉnh sửa ở trạng thái chờ duyệt');
      return;
    }

    handleEdit(type);
  };

  const bodyUnlinkPopup = (
    <BodyWrapper>
      <p>
        Bạn chắc chắn muốn <b>hủy liên kết với doanh nghiệp?</b>
      </p>
      <p>
        Thông tin doanh nghiệp và cấp tài khoản sẽ bị huỷ. Bạn có thể tạo và xác
        minh doanh nghiệp khác.
      </p>
    </BodyWrapper>
  );

  const bodyResetInfoPopup = (
    <BodyWrapper>
      <p>
        Bạn chắc chắn muốn <b>khôi phục thông tin cũ?</b>
      </p>
      <p>
        Thông tin doanh nghiệp và cấp xác minh sẽ được khôi phục lại như trước
        khi có thay đổi. Bạn không cần phải xác minh lại.
      </p>
    </BodyWrapper>
  );

  return (
    <>
      <VerifyOrgWrapper>
        <InfoWrapper>
          <VerifyTitle isHide={true}>{topTitle}</VerifyTitle>
          {openAlertPopup && (
            <AlertPopup
              data={data}
              setOpenResetInfoPopup={setOpenResetInfoPopup}
              title={getDataStatusOrg?.title}
              icon={getDataStatusOrg?.icon}
              bgColor={getDataStatusOrg?.bgColor}
              borderColor={getDataStatusOrg?.borderColor}
              content={data.audit_message}
              onClose={() => setOpenAlertPopup(false)}
            />
          )}
          <InfoContentWrapper>
            <LogoOrg>
              <Image
                src={data.org?.logo || defaultLogo}
                layout="fill"
                alt="logo"
              />
            </LogoOrg>
            <InfoContent>
              <BadgeWrapper>
                {/**
                 * Điều kiện để hiển thị thông tin xác minh
                 *  + level >= 2
                 */}
                <Badge isVerify={data.org_level >= minLevel && !data.has_error}>
                  {data.org_level &&
                  data.org_level >= minLevel &&
                  !data.has_error
                    ? `Tài khoản xác minh: Cấp ${data.org_level}/3`
                    : 'Chưa xác minh'}
                </Badge>
              </BadgeWrapper>

              <OrgName className={orgType}>
                {orgType == 'partner' ? (
                  <>
                    <span className="partner">Đối tác</span>
                    <span className="line" />
                    <span> {data.org.name}</span>
                  </>
                ) : (
                  <>
                    <span> {data.org.name}</span>
                    {orgType == 'level3' && (
                      <img
                        className="icon"
                        src="/icons/16/verify-green.svg"
                        alt=""
                      />
                    )}
                  </>
                )}
              </OrgName>

              <OrgAddress>{data.org.address}</OrgAddress>
            </InfoContent>
          </InfoContentWrapper>
        </InfoWrapper>

        <LineHR />

        <DescriptionWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Giới thiệu về công ty</VerifyTitle>

            <EditWrapper>
              <span className="edit" onClick={() => onEdit('info')}>
                Chỉnh sửa
              </span>
              <Image
                src="/icons/16/pencil-blue.svg"
                width={16}
                height={16}
                alt=""
              />
            </EditWrapper>
          </VerifyTitleWrapper>

          <DescriptionInfoWrapper>
            <DescriptionBlock>
              <span className="title">Mã số thuế:</span>
              <br />
              <span className="value">{data.org?.tax_code}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Website:</span>
              <br />
              <span className="value site">
                {data.org?.site_url ? data.org?.site_url : 'Không có'}
              </span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Quy mô:</span>
              <br />
              <span className="value">{org_size}</span>
            </DescriptionBlock>
            <DescriptionBlock>
              <span className="title">Lĩnh vực:</span>
              <br />
              <span className="value last-child">{industry}</span>
            </DescriptionBlock>
          </DescriptionInfoWrapper>

          <Description>{data.org?.about}</Description>
        </DescriptionWrapper>

        <LineHR />

        <VerifyWrapper>
          <VerifyTitleWrapper justifyContent="space-between">
            <VerifyTitle>Xác minh tài khoản thuộc doanh nghiệp</VerifyTitle>

            <EditWrapper>
              <span className="edit" onClick={() => onEdit('upload_file')}>
                Chỉnh sửa
              </span>
              <Image
                src="/icons/16/pencil-blue.svg"
                width={16}
                height={16}
                alt=""
              />
            </EditWrapper>
          </VerifyTitleWrapper>

          <ContentVerifyWrapper>
            <ContentVerifyItem>
              <ContentVerifyTitle>
                <Title>
                  <span className="title">
                    Giấy phép kinh doanh <span className="required">*</span>
                  </span>
                </Title>
              </ContentVerifyTitle>

              <AttachmentsWrapper>
                {data.attachments?.map(item => (
                  <AttachmentItem key={item.id} item={item} />
                ))}
              </AttachmentsWrapper>
            </ContentVerifyItem>
            <ContentVerifyItem>
              <ContentVerifyTitle>
                <Title>
                  <span className="title">
                    Nhập email cá nhân/công ty{' '}
                    <span className="required">*</span>
                  </span>

                  {data.org_email_status ? (
                    <BadgeStatus bgColor={emailStatus.bgColor}>
                      {emailStatus.name}
                    </BadgeStatus>
                  ) : (
                    <></>
                  )}
                </Title>

                {isShowTextLink() && !isMobile && (
                  <ResendEmail
                    onClick={() =>
                      handleReSendEmail(
                        data.org_email?.value,
                        data.org_email?.key
                      )
                    }
                  >
                    Gửi lại link xác thực
                  </ResendEmail>
                )}
              </ContentVerifyTitle>

              <Input
                placeholder="Email cá nhân"
                type="email"
                disabled={true}
                value={data.org_email?.value}
              />

              {isShowTextLink() && isMobile && (
                <ResendEmail
                  onClick={() =>
                    handleReSendEmail(
                      data.org_email?.value,
                      data.org_email?.key
                    )
                  }
                >
                  Gửi lại link xác thực
                </ResendEmail>
              )}

              {data.org_level == minLevel && data.audit_status == 2 && (
                <SuggestionBox
                  title="Mẹo cho bạn: Nâng tài khoản lên cấp 3 để mở khoá thêm nhiều quyền lợi"
                  content={
                    <>
                      <li>
                        <b>Thay đổi email cá nhân bằng email công ty </b>
                        để tài khoản được nâng lên cấp 3. Nhận thêm tới 30 lượt
                        mở khoá hố sơ, hiển thị logo ngoài trang chủ và nhiều
                        đặc quyền khác.{' '}
                        <a onClick={() => handleEdit('email')}>
                          Thay đổi email
                        </a>
                      </li>
                    </>
                  }
                />
              )}

              {data.org_email_status ==
                Constant.verify_status_ids.waiting_verify &&
                data.audit_status == 3 && (
                  <SuggestionBox
                    title="Mẹo cho bạn: Không nhận được email xác thực?"
                    content={
                      <>
                        <li>
                          Bạn cần kiểm tra lại địa chỉ email đã chính xác chưa
                        </li>
                        <li>
                          Bạn cũng có thể chủ động xác thực{' '}
                          <Link
                            href="https://vieclam.net/blog/huong-dan-xac-minh-doanh-nghiep-23594/"
                            target="_blank"
                          >
                            qua hướng dẫn sau đây
                          </Link>
                        </li>
                      </>
                    }
                  />
                )}
            </ContentVerifyItem>

            {data.has_unlink && (
              <Button
                style={{
                  width: '160px',
                  height: '40px',
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'center'
                }}
                variant={ButtonVariant.outlineDarker}
                onClick={() => setOpenUnlinkPopup(true)}
              >
                <Image
                  src="/icons/24/unlink.svg"
                  width={24}
                  height={24}
                  alt=""
                />
                <span>Hủy liên kết</span>
              </Button>
            )}
          </ContentVerifyWrapper>
        </VerifyWrapper>
      </VerifyOrgWrapper>

      {openUnlinkPopup && (
        <ActionPopup
          open={openUnlinkPopup}
          title="Xác nhận hủy"
          titleButton="Hủy liên kết"
          onClose={() => setOpenUnlinkPopup(false)}
          onAction={handleUnlinkOrg}
          body={bodyUnlinkPopup}
        />
      )}

      {openResetInfoPopup && (
        <ActionPopup
          open={openResetInfoPopup}
          title="Khôi phục thông tin"
          titleButton="Khôi phục"
          onClose={() => setOpenResetInfoPopup(false)}
          onAction={handleRestoreOrg}
          body={bodyResetInfoPopup}
        />
      )}

      {loading && <PageLoader />}
    </>
  );
};

export default VerifyOrg;
