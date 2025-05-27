import {
  BusinessBadge,
  BusinessInfo,
  BusinessItemBadge,
  BusinessItemInfo,
  BusinessItemWrapper,
  BusinessName,
  BusinessSubInfo,
  BusinessWrapper,
  ContentNotFound,
  NotfoundWrapper,
  PaginationWrapper
} from './style';
import Pagination from '@/components/common/pagination';
import { BusinessSubtitle } from '../style';
import { useAppContext } from '@/context';
import Link from 'next/link';
import { friendlyOrgUrl } from '@/utils/organization';

const DEFAULT_LOGO = '/icons/default-logo-org.svg';

const BusinessListing = ({
  data = [],
  total,
  emptyData,
  onPageChange,
  pagination,
  params
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  if (emptyData) {
    return (
      <NotfoundWrapper>
        <img src="/images/320/not-found.png" alt="notfound" />
        <ContentNotFound>
          <span className="content">
            Rất tiếc không tìm thấy kết quả phù hợp!
          </span>
          <span className="sub-content">
            Bạn vui lòng thay đổi từ khoá hoặc bỏ bớt một số bộ lọc tìm kiếm
          </span>
        </ContentNotFound>
      </NotfoundWrapper>
    );
  }
  return (
    <>
      {total > 0 && (
        <BusinessSubtitle
          className="mobile-only"
          style={{ margin: '0 0 -12px 0' }}
        >
          Hiển thị{' '}
          <b>
            1-{total > params.limit ? params.limit : total} trên {total} kết quả
          </b>{' '}
          liên quan
        </BusinessSubtitle>
      )}

      <BusinessWrapper>
        {data &&
          data.map(item => {
            const urlLinkOrganization = friendlyOrgUrl(item.name, item.id);

            return (
              <BusinessItemWrapper key={item.id}>
                <BusinessItemInfo>
                  <img src={item.logo || DEFAULT_LOGO} alt="logo" />

                  <BusinessInfo>
                    <Link href={urlLinkOrganization}>
                      <BusinessName>
                        <span className="name">
                          {item.is_partner && isMobile && (
                            <span className="partner">Đối tác</span>
                          )}{' '}
                          {item.name.toUpperCase()}
                        </span>
                        {item.is_partner && !isMobile && (
                          <span className="partner">Đối tác</span>
                        )}
                      </BusinessName>
                    </Link>

                    <BusinessSubInfo className="pc-only">
                      <img
                        src="/icons/org-size-icon.svg"
                        alt="size"
                        width={16}
                        height={16}
                      />
                      <span>Quy mô: {item.org_size_name}</span>
                    </BusinessSubInfo>
                    <BusinessSubInfo className="pc-only">
                      <img
                        src="/icons/location-icon.svg"
                        alt="address"
                        width={16}
                        height={16}
                      />
                      <span>Địa chỉ: {item.address}</span>
                    </BusinessSubInfo>
                  </BusinessInfo>
                </BusinessItemInfo>

                <BusinessSubInfo className="mobile-only">
                  <img
                    src="/icons/org-size-icon.svg"
                    alt="size"
                    width={16}
                    height={16}
                  />
                  <span>Quy mô: {item.org_size_name}</span>
                </BusinessSubInfo>
                <BusinessSubInfo className="mobile-only">
                  <img
                    src="/icons/location-icon.svg"
                    alt="address"
                    width={16}
                    height={16}
                  />
                  <span>Địa chỉ: {item.address}</span>
                </BusinessSubInfo>

                <BusinessItemBadge>
                  <BusinessBadge>
                    <img src="/icons/16/job.svg" alt="job" />
                    <span>
                      {item.jobs ? `${item.jobs} Công việc` : 'Chưa có tin'}
                    </span>
                  </BusinessBadge>
                  {item.industry_names &&
                    item.industry_names.map((industry, index) => (
                      <BusinessBadge key={index}>
                        <span>{industry}</span>
                      </BusinessBadge>
                    ))}
                </BusinessItemBadge>
              </BusinessItemWrapper>
            );
          })}

        {pagination.totalRows > params.limit && (
          <PaginationWrapper>
            <Pagination
              pagination={{ ...pagination, page: params.page }}
              onPageChange={onPageChange}
              hasArrowTitle={false}
            />
          </PaginationWrapper>
        )}
      </BusinessWrapper>
    </>
  );
};

export default BusinessListing;
