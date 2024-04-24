import { FavoriteClassifiedIcon } from '@/components/common';
import { displayServiceMapping } from '@/utils/common';
import styled from 'styled-components';

const JobItemWrapper = styled.div`
  position: relative;
  border: solid 1px;
  border-color: ${props => (props.isUrgent ? '#23A95D' : '#ECEDEF')};
  background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
  border-radius: 4px;
  padding: 12px;
  padding-bottom: 16px;
  max-height: 168px;
  box-shadow: 0px 1px 8px 0px #00000014;
`;

const JobItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const JobItemDescription = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 12px;
`;

const JobItemUrgentBadge = styled.div`
  position: absolute;
  top: 0px;
  right: -2px;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 1px 0 1px 6px;
  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;
  width: 82px;
  background-image: url('/images/urgent-bg-2.png');
  background-repeat: no-repeat;
`;

const JobItemTitle = styled.h2`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
  }
`;

const JobItemSalary = styled.div`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #bf1d28;
`;

const JobItemExtra = styled.div`
  display: flex;
  gap: 24px;
`;

const ExtraItem = styled.div`
  display: flex;
  gap: 2px;

  .label {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #b1b3b5;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #64646d;

    max-width: 115px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 20;
  margin-left: auto;
`;

const JobCompany = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  font-family: system-ui;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #212325;
  height: 32px;

  img {
    border: solid 1px #ecedef;
    border-radius: 50%;
    object-fit: cover;
  }

  span {
    overflow: hidden;
    white-space: nowrap;
    max-width: ${props => (props.isUrgent ? 'calc(100% - 90px)' : '645px')};
    text-overflow: ellipsis;
  }
`;

export const JobItemMobile = ({ item, post_listing, onClick }) => {
  const isUrgent = displayServiceMapping(item.service_id).isUrgent;
  return (
    <JobItemWrapper id={item.id} isUrgent={isUrgent}>
      <JobItemContent>
        {isUrgent && (
          <JobItemUrgentBadge>
            <img src="/icons/urgent-job.svg" width={18} height={18} alt="" />
            <span>Tuyển gấp</span>
          </JobItemUrgentBadge>
        )}

        <JobCompany isUrgent={isUrgent}>
          {item.company_name ? (
            <>
              {item.company_image && (
                <img
                  src={item.company_image}
                  alt="Company avatar"
                  width={34}
                  height={34}
                />
              )}
              <span>{item.company_name}</span>
            </>
          ) : (
            <span>Nhà tuyển dụng cá nhân</span>
          )}
        </JobCompany>

        <JobItemDescription>
          <JobItemTitle onClick={() => onClick(item, post_listing)}>
            <span>{item.title}</span>
          </JobItemTitle>

          <JobItemSalary>{item.price_display}</JobItemSalary>

          <JobItemExtra>
            <ExtraItem>
              <img
                src="/icons/location-gray.svg"
                width={16}
                height={16}
                alt=""
              />
              <div>
                <div className="label">Địa điểm làm việc</div>
                <div className="title">{item.location}</div>
              </div>
            </ExtraItem>
            <ExtraItem>
              <img src="/icons/clock-gray.svg" width={16} height={16} alt="" />
              <div>
                <div className="label">Ngày đăng tin</div>
                <div className="title">{item.publish_display}</div>
              </div>
            </ExtraItem>

            <FavoriteIconWrapper>
              <FavoriteClassifiedIcon id={item.id} />
            </FavoriteIconWrapper>
          </JobItemExtra>
        </JobItemDescription>
      </JobItemContent>
    </JobItemWrapper>
  );
};
