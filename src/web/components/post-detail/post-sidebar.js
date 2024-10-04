import {
  BadgeLoyal,
  JobCompanyWrapper,
  MobileWarningWrapper,
  NameWrapper,
  PostSidebarWrapper
} from './style';
import { Resources } from '@/resources';
import SimilarPost from './similar-post';
import PostDetailWarning from '../post-detail-warning';
import OrganizationInfo from './organization-info';
import { jobServices } from '@/services';
import { useEffect, useState } from 'react';

const PostSidebar = ({ detail, categoryConfig, similars, userInfo }) => {
  const userAvatar = userInfo.image_url ?? Resources.images.defaultAvatar;
  const [organizationDetail, setOrganizationDetail] = useState(null);

  useEffect(() => {
    getOrganizationDetail();
  }, []);

  const getOrganizationDetail = async () => {
    const resp = await jobServices.getOrganizationDetail({
      id: detail.id,
      tax_code: detail?.tax_code || '123'
    });

    if (resp.success) {
      setOrganizationDetail(resp.data);
    }
  };

  return (
    <PostSidebarWrapper>
      {detail.business ? (
        <OrganizationInfo data={organizationDetail} />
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

      {/* {detail.seo_meta?.footer && (
          <MobileWarningWrapper className="mobile-only">
            <PostDetailWarning data={detail.seo_meta.footer} />
          </MobileWarningWrapper>
        )} */}

      {similars?.length > 0 && (
        <SimilarPost items={similars} categoryConfig={categoryConfig} />
      )}
    </PostSidebarWrapper>
  );
};

export default PostSidebar;
