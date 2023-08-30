import { useEffect, useState } from 'react';
import { Container, SplitLine } from '../common';
import ImageSlide from './image-slide';
import PostSidebar from './post-sidebar';
import {
  JobInfoWrapper,
  JobInfoItem,
  MainInfo,
  PostInfoWrapper,
  JobCompanyWrapper,
  ParameterList,
  ParameterItem,
  ParameterWrapper,
  JobDescription,
  JobDescriptionContent,
  ButtonWrapper
} from './style';
import { copyPhone, toVnDate } from '@/utils/common';
import { Button } from '../common/form';
import SimilarPost from './similar-post';
import Link from 'next/link';
import { useAppContext } from '@/context';
import {
  addFavoriteClassified,
  deleteFavoriteClassified
} from '@/utils/favorites';

const PostDetail = ({ detail, similars }) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds }
    },
    dispatch
  } = useAppContext();

  const [liked, setLiked] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  useEffect(() => {
    setLiked(favoriteClassifieds.includes(detail.id));
  }, [detail, favoriteClassifieds]);

  const onLike = () => {
    liked
      ? deleteFavoriteClassified(detail.id, authorized, dispatch)
      : addFavoriteClassified(detail.id, authorized, dispatch);
  };

  const onShare = () => {
    console.log('share');
  };

  const onReport = () => {};

  const showPhoneHandle = child => {
    child.querySelectorAll('span').forEach(item => {
      if (item.dataset.phone) {
        item.innerText = item.dataset.phone;
        copyPhone(item);
      }
      if (item.classList.value == 'tool-tips') {
        item.classList.add('show');
        setTimeout(() => {
          item.classList.remove('show');
        }, 6000);
      }
    });
  };

  const detectPhone = el => {
    let f = false;
    if (!el) return f;
    el.querySelectorAll('div.phone-wrapper').forEach(child => {
      child.onclick = () => {
        showPhoneHandle(child);
      };
      f = true;
    });
    return f;
  };

  const detectPhoneDetail = el => {
    if (detectPhone(el)) {
      setShowPhone(false);
    }
  };

  const is_company = detail.job_is_company;
  const compary_verified = detail.job_compary_verified;
  const company_avatar =
    detail.job_company_avatar || '/icons/default-company.svg';

  return (
    <Container>
      <PostInfoWrapper>
        <MainInfo>
          {detail.images?.length > 0 && (
            <ImageSlide
              items={detail.images}
              onShare={onShare}
              onLike={onLike}
              liked={liked}
            />
          )}

          <SplitLine heightDesktop={8} />

          <JobInfoWrapper>
            <JobInfoItem>
              <h1 className="title">{detail.title}</h1>
              <h1 className="salary">{detail.price_display}</h1>
            </JobInfoItem>

            <JobInfoItem>
              <div className="flex-middle">
                <img src="/icons/post-detail-location.svg" />
                {detail.location}
              </div>

              <div className="flex-middle">
                <img src="/icons/post-detail-submission-expired.svg" />
                <div>{toVnDate(detail.job_submission_expired)}</div>
              </div>
            </JobInfoItem>
          </JobInfoWrapper>

          <SplitLine heightDesktop={8} heightMobile={8} />

          <JobCompanyWrapper>
            <img className="avatar" alt="avatar" src={company_avatar} />
            <div>
              <div className="flex-middle">
                <span>{detail.job_company_name}</span>
                {compary_verified && (
                  <img
                    className="verified"
                    src="/icons/verified.svg"
                    alt="verified"
                  />
                )}
              </div>

              {compary_verified && (
                <Link href={detail.company_url}>
                  Xem thông tin doanh nghiệp
                </Link>
              )}
            </div>
          </JobCompanyWrapper>

          <SplitLine heightDesktop={8} heightMobile={8} />

          <ParameterWrapper>
            <h1>Thông tin tuyển dụng</h1>

            <SplitLine
              heightDesktop={1}
              heightMobile={1}
              bgrcolor="var(--cement-lighter)"
            />

            <ParameterList>
              {is_company === false && (
                <ParameterItem>
                  <img alt="icon" src="/icons/job-detail-personal.svg" />
                  <span className="label">Nhà tuyển dụng</span>
                  <span className="value">Nhà tuyển dụng cá nhân</span>
                </ParameterItem>
              )}

              {detail.parameters?.map((item, index) => (
                <ParameterItem key={index}>
                  <img alt="icon" src={item.icon} />
                  <span className="label">{item.label}</span>
                  <span className="value">{item.value}</span>
                </ParameterItem>
              ))}
            </ParameterList>
          </ParameterWrapper>
          <SplitLine heightDesktop={8} heightMobile={8} />
          <JobDescription>
            <div>
              <h5 className="title">Mô tả công việc</h5>
              <JobDescriptionContent
                dangerouslySetInnerHTML={{ __html: detail.body }}
                ref={detectPhoneDetail}
              />
              {showPhone && detail.phone && (
                <div className="phone-contact" ref={detectPhone}>
                  <span>Liên hệ:</span>
                  <div className="phone-wrapper">
                    <span className="phone-hidden" data-phone={detail.phone}>
                      <span>{phoneStar}</span>
                      <span className="show-phone">Hiện số</span>
                    </span>
                    <span className="tool-tips">Đã sao chép</span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h5 className="title">Yêu cầu ứng viên</h5>
              <JobDescriptionContent
                dangerouslySetInnerHTML={{ __html: detail.skills }}
              />
            </div>

            <div>
              <h5 className="title">Quyền lợi</h5>
              <JobDescriptionContent
                dangerouslySetInnerHTML={{ __html: detail.benefits }}
              />
            </div>

            <ButtonWrapper>
              <Button onClick={onLike} mobileSize="medium">
                <img alt="save" src="/icons/favorite.svg" />
                <span>{liked ? 'Đã lưu tin' : 'Lưu tin'}</span>
              </Button>
              <Button onClick={onShare} mobileSize="medium">
                <img alt="share" src="/icons/share-arrow.svg" />
                <span>Chia sẻ</span>
              </Button>
              <Button onClick={onReport} mobileSize="medium">
                <img alt="report" src="/icons/report.svg" />
                <span>Báo vi phạm</span>
              </Button>
            </ButtonWrapper>
          </JobDescription>
        </MainInfo>

        <PostSidebar detail={detail} />
      </PostInfoWrapper>

      <SplitLine heightDesktop={8} heightMobile={8} />

      <SimilarPost items={similars} />
    </Container>
  );
};

export default PostDetail;
