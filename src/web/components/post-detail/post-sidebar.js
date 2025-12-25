import {
  BadgeLoyal,
  Banner,
  BannerPosting,
  Click,
  JobCompanyWrapper,
  NameWrapper,
  PostSidebarWrapper
} from './style';
import { Resources } from '@/resources';
import SimilarPost from './similar-post';
import OrganizationInfo from '../common/organization-info';
import { PartnerDescriptionCard } from '../common';
import ToggleEmail from './toggle-email';

const PostSidebar = ({
  detail,
  categoryConfig,
  similars,
  userInfo,
  jobConfig,
  onAddPosting,
  setToggleEmail,
  activeToggleEmail,
  setActiveToggleEmail
}) => {
  const userAvatar = userInfo.image_url ?? Resources.images.defaultAvatar;

  const orgType = detail?.organization?.is_partner
    ? 'partner'
    : detail?.organization?.org_level == 3
    ? 'level3'
    : '';
  return (
    <PostSidebarWrapper>
      {detail.is_verify && detail.organization ? (
        <>
          <OrganizationInfo data={detail.organization} jobConfig={jobConfig} />
          {orgType == 'partner' && (
            <PartnerDescriptionCard className="box-partner" />
          )}
        </>
      ) : (
        <>
          {detail.business && !detail.is_outdate ? (
            <JobCompanyWrapper>
              <h4>Thông tin doanh nghiệp</h4>
              <div className="creator">
                {detail.business.image && (
                  <img
                    className="avatar"
                    alt="avatar"
                    src={detail.business.image}
                  />
                )}
                <NameWrapper>
                  <span>{detail.business.name}</span>
                  {userInfo.loyalty_id > 1 && (
                    <BadgeLoyal>
                      <span className="loyal">Khách hàng thân thiết</span>
                    </BadgeLoyal>
                  )}
                </NameWrapper>
              </div>
            </JobCompanyWrapper>
          ) : (
            <JobCompanyWrapper>
              <h4>Thông tin người đăng</h4>
              <div className="creator">
                <img className="avatar" alt="avatar" src={userAvatar} />

                <NameWrapper>
                  <span>{userInfo.full_name}</span>
                  {userInfo.loyalty_id > 1 && (
                    <BadgeLoyal>
                      <span className="loyal">Khách hàng thân thiết</span>
                    </BadgeLoyal>
                  )}
                </NameWrapper>
              </div>
            </JobCompanyWrapper>
          )}
        </>
      )}

      <BannerPosting className="mobile-only">
        <Banner />
        <Click href={Resources.pages.postingFlow} onClick={onAddPosting}>
          Đăng tin miễn phí
        </Click>
      </BannerPosting>

      <ToggleEmail
        setToggle={setToggleEmail}
        active={activeToggleEmail}
        setActive={setActiveToggleEmail}
      />

      {similars?.length > 0 && !detail?.expired_over_30d && (
        <SimilarPost items={similars} categoryConfig={categoryConfig} />
      )}
    </PostSidebarWrapper>
  );
};

export default PostSidebar;
