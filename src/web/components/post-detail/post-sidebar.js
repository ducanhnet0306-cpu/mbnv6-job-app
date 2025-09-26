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
import { useAppContext } from '@/context';

const PostSidebar = ({
  detail,
  categoryConfig,
  similars,
  userInfo,
  jobConfig
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const userAvatar = userInfo.image_url ?? Resources.images.defaultAvatar;

  return (
    <PostSidebarWrapper>
      {detail.is_verify && detail.organization ? (
        <>
          <OrganizationInfo data={detail.organization} jobConfig={jobConfig} />
          {detail?.organization?.is_partner && (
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

      {isMobile && (
        <BannerPosting>
          <Banner />
          <Click href={Resources.pages.postingFlow}>Đăng tin miễn phí</Click>
        </BannerPosting>
      )}

      {similars?.length > 0 && !detail?.expired_over_30d && (
        <SimilarPost items={similars} categoryConfig={categoryConfig} />
      )}
    </PostSidebarWrapper>
  );
};

export default PostSidebar;
