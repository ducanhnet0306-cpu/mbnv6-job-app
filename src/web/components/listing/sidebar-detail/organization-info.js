import { friendlyOrgUrl } from '@/utils/organization';
import {
  OrganizationInfoContent,
  OrganizationInformation,
  OrganizationInfoWrapper,
  OrganizationLogo,
  OrganizationName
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
    <OrganizationInfoWrapper>
      <OrganizationLogo>
        <img src={data.logo || defaultLogo} alt="logo" />
      </OrganizationLogo>

      <OrganizationInfoContent>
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
              quality={100}
              alt=""
            />
          </span>
        </OrganizationName>

        <OrganizationInformation>
          <span className="info">
            <span className="info-name">Quy mô: </span>
            <div className="info-value">{org_size}</div>
          </span>
          <span className="info">
            <span className="info-name">Lĩnh vực:</span>
            <div className="info-value area">{industry}</div>
          </span>
          <span className="info">
            <span className="info-name">Địa điểm:</span>
            <div className="info-value ellipsis">{data.address}</div>
          </span>
        </OrganizationInformation>
      </OrganizationInfoContent>
    </OrganizationInfoWrapper>
  );
};

export default OrganizationInfo;
