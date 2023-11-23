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
  ButtonWrapper,
  ParameterListWrapper,
  ParameterLabel,
  ParameterIcon,
  NoteService
} from './style';
import { copyPhone, toVnDate, toastUnimplementFeature } from '@/utils/common';
import { Button } from '../common/form';
import SimilarPost from './similar-post';
import Link from 'next/link';
import { useAppContext } from '@/context';
import {
  addFavoriteClassified,
  deleteFavoriteClassified
} from '@/utils/favorites';
import { Resources } from '@/resources';

// TODO: Remove skills, benefits. Khi nào api fix thì sẽ xóa đoạn remove này.
const notRenderParams = [
  'Chứng chỉ, kỹ năng',
  'Các quyền lợi khác',
  'Tên công ty'
];

const PostDetail = ({ detail, similars, categoryConfig, citiesConfig }) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds }
    },
    dispatch
  } = useAppContext();

  const [liked, setLiked] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [leftParams, setLeftParams] = useState([]);
  const [rightParams, setRightParams] = useState([]);

  useEffect(() => {
    setLiked(favoriteClassifieds.includes(detail.id));
  }, [detail, favoriteClassifieds]);

  useEffect(() => {
    if (detail?.parameters) {
      // TODO: Remove skills, benefits. Khi nào api fix thì sẽ xóa đoạn remove này.
      const params = detail.parameters?.filter(
        p => notRenderParams.includes(p.label) === false
      );

      const length = params.length;
      const sliceIndex = length % 2 === 0 ? length / 2 : length / 2 + 1;
      setLeftParams(params.slice(0, sliceIndex));
      setRightParams(params.slice(sliceIndex));
    }
  }, [detail?.parameters]);

  const onLike = () => {
    liked
      ? deleteFavoriteClassified(detail.id, authorized, dispatch)
      : addFavoriteClassified(detail.id, authorized, dispatch);
  };

  const onShare = () => {
    toastUnimplementFeature();
  };

  const onReport = () => {
    toastUnimplementFeature();
  };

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

  const openChat = () => {
    window.open(`/chatroom/join/${detail.user_id}-${detail.id}`);
  };

  const compary_verified = detail.job_compary_verified;
  const company_avatar =
    detail.job_company_avatar || Resources.images.defaultCompany;

  return (
    <Container>
      {detail.message && (
        <NoteService>
          <img src="/images/timetable.png" />
          <div dangerouslySetInnerHTML={{ __html: detail.message }}></div>
        </NoteService>
      )}
      <PostInfoWrapper>
        <MainInfo>
          {detail.images?.length > 0 && (
            <>
              <ImageSlide
                items={detail.images}
                onShare={onShare}
                onLike={onLike}
                liked={liked}
              />
              <SplitLine heightDesktop={8} />
            </>
          )}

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

              {!detail.job_submission_expired && !detail.service_end ? (
                ''
              ) : (
                <div className="flex-middle">
                  <img src="/icons/post-detail-submission-expired.svg" />
                  <div>
                    Hạn nộp hồ sơ:{' '}
                    {toVnDate(
                      detail.job_submission_expired || detail.service_end
                    )}
                  </div>
                </div>
              )}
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

            <ParameterListWrapper>
              <ParameterList>
                {leftParams?.map((item, index) => (
                  <ParameterItem key={index}>
                    <ParameterLabel>
                      <ParameterIcon position={item.pos} />
                      <span className="label">{item.label}</span>
                    </ParameterLabel>
                    <span className="value">{item.value}</span>
                  </ParameterItem>
                ))}
              </ParameterList>

              <ParameterList>
                {rightParams?.map((item, index) => (
                  <ParameterItem key={index}>
                    <ParameterLabel>
                      <ParameterIcon position={item.pos} />
                      <span className="label">{item.label}</span>
                    </ParameterLabel>
                    <span className="value">{item.value}</span>
                  </ParameterItem>
                ))}
              </ParameterList>
            </ParameterListWrapper>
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

            {detail.job_skills && (
              <div>
                <h5 className="title">Yêu cầu ứng viên</h5>
                <JobDescriptionContent
                  dangerouslySetInnerHTML={{ __html: detail.job_skills }}
                />
              </div>
            )}

            {detail.job_benefits && (
              <div>
                <h5 className="title">Quyền lợi</h5>
                <JobDescriptionContent
                  dangerouslySetInnerHTML={{ __html: detail.job_benefits }}
                />
              </div>
            )}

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

        <PostSidebar
          detail={detail}
          authorized={authorized}
          openChat={openChat}
          categoryConfig={categoryConfig}
          citiesConfig={citiesConfig}
        />
      </PostInfoWrapper>

      <SplitLine heightDesktop={8} heightMobile={8} />

      {similars?.length > 0 && (
        <SimilarPost items={similars} categoryConfig={categoryConfig} />
      )}
    </Container>
  );
};

export default PostDetail;
