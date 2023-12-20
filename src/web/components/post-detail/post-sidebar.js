import { JobCompanyWrapper, PostSidebarWrapper } from './style';
import { Resources } from '@/resources';
import SimilarPost from './similar-post';

const PostSidebar = ({ detail, categoryConfig, similars, userInfo }) => {
  const userAvatar = userInfo.image_url ?? Resources.images.defaultAvatar;

  return (
    <PostSidebarWrapper>
      <JobCompanyWrapper>
        {detail.business ? (
          <>
            <h3>Thông tin doanh nghiệp</h3>
            <div className="creator">
              {detail.business.image && (
                <img
                  className="avatar"
                  alt="avatar"
                  src={detail.business.image}
                />
              )}

              <span>{detail.business.name}</span>
            </div>
          </>
        ) : (
          <>
            <h3>Thông tin người đăng</h3>
            <div className="creator">
              <img className="avatar" alt="avatar" src={userAvatar} />
              <span>{userInfo.full_name}</span>
            </div>
          </>
        )}
      </JobCompanyWrapper>

      {similars?.length > 0 && (
        <SimilarPost items={similars} categoryConfig={categoryConfig} />
      )}
    </PostSidebarWrapper>
  );
};

export default PostSidebar;
