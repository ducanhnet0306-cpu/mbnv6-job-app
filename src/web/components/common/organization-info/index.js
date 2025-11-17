import { friendlyOrgUrl } from '@/utils/organization';
import {
  OrganizationCover,
  OrganizationInfoContent,
  OrganizationInfoWrapper,
  OrganizationLogo,
  OrganizationName,
  OrganizationWrapper
} from './style';

const OrganizationInfo = ({ data = {}, jobConfig }) => {
  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const org_size = getJobConfigValue('org_sizes', data.org_size);
  const industry =
    data.industry_ids
      ?.map(i => getJobConfigValue('org_industries', i))
      .join(', ') || [];
  const defaultLogo = '/images/post/default-logo-business.png';

  if (!data) {
    return <></>;
  }
  const handleToOrganizationDetail = () => {
    const url = friendlyOrgUrl(data.name, data.id);
    window.open(url);
  };

  const orgType = data?.is_partner
    ? 'partner'
    : data?.org_level == 3
    ? 'level3'
    : '';

  return (
    <OrganizationWrapper>
      <OrganizationCover>
        <img src="/images/bg-organization.png" alt="" />
      </OrganizationCover>

      <OrganizationInfoWrapper>
        <OrganizationLogo>
          <img src={data.logo || defaultLogo} alt="" />
        </OrganizationLogo>
        <OrganizationName>
          <span className="name">
            {data.name?.toUpperCase()}
            {orgType == 'level3' && (
              <img
                className="icon-verify"
                src="/icons/16/verify-green.svg"
                alt=""
              />
            )}
          </span>
          <span className="link" onClick={handleToOrganizationDetail}>
            <span>Xem công ty</span>
            <img
              src="/icons/16/arrow-right-blue.svg"
              width={16}
              height={16}
              alt="logo company"
            />
          </span>
        </OrganizationName>

        <OrganizationInfoContent>
          <span className="info">
            <span className="info-name">Quy mô: </span>
            <div className="info-value">{org_size}</div>
          </span>
          <span className="info">
            <span className="info-name">Lĩnh vực:</span>
            <div className="info-value area ellipsis">{industry}</div>
          </span>
          <span className="info">
            <span className="info-name">Địa điểm:</span>
            <div className="info-value ellipsis">{data.address}</div>
          </span>
        </OrganizationInfoContent>
      </OrganizationInfoWrapper>
    </OrganizationWrapper>
  );
};

export default OrganizationInfo;
