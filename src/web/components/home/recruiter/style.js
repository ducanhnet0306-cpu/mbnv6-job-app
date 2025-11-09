import { device } from '@/styles/break-points';
import { numberWithDots } from '@/utils/common';
import { friendlyOrgUrl } from '@/utils/organization';
import Link from 'next/link';
import { useState } from 'react';
import styled, { keyframes } from 'styled-components';

export const RecrutierListWrapper = styled.div`
  background-color: #fff;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;

  ${device.down.md`
    border-radius: 0px;
    padding: 0px;
  `}
`;

export const Divider = styled.div`
  height: 1px;
  background-color: #ecedef;
`;

export const RecruiterTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  .title {
    font-weight: 700;
    font-size: 24px;
    line-height: 27.6px;

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
    `}
  }
  ${device.down.md`
    padding: 24px 16px 0 16px;
  `}
`;

const RecruiterItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 1px solid #ecedef;
  border-radius: 8px;
  position: relative;
  padding: 12px 12px 8px 12px;
  min-width: 362px;
  height: 122px;
  transition: all 0.2s ease-in-out;

  ${device.down.md`
    width: 100%;
    min-width: 328px;
  `}

  ${device.up.md`
    &:hover {
      box-shadow: 1px 6px 6px 0px #0000011A;
    }
  `}

  a::after {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: 5;
  }
`;

const Avatar = styled.img`
  width: 68px;
  height: 68px;
  padding: 4px;
  border: 1px solid #d6f0ef;
  border-radius: 8px;
  flex: none;
`;

const RecruiterName = styled.span`
  display: flex;
  z-index: 2;
  position: relative;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #000000;

  .partner {
    color: #f85f18;
    font-weight: 700;
    font-size: 14px;
    line-height: 21px;
  }

  .line {
    display: inline-block;
    width: 0.5px;
    height: 16px;
    background: #64646d;
    margin: 0 4px 2px 4px;
    vertical-align: middle;
  }

  &.level3 {
    position: relative;

    .title-org {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      color: #000;
      font-size: 14px;
      line-height: 20px;
      font-weight: 600;
      padding-right: 16px;
    }

    .icon-verify {
      position: absolute;
      right: 0;
      top: 1px;
      width: 16px;
      height: 16px;
      background: url('/icons/16/verify-green.svg') center/contain no-repeat;
      z-index: 3;
    }
  }
`;

const RecruiterNameWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 4px;
  padding: 2px 8px;
  background-color: #dcf9f7;
  border-radius: 8px;

  > img.bg-cover {
    position: absolute;
    height: 100%;
    width: 100%;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;

    opacity: 0.4;
    z-index: 1;
    object-fit: cover;
  }

  .field {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    &.level3 {
      width: calc(100% - 10px);
    }
  }
`;

const RecruiterItemName = styled.div`
  display: flex;
  gap: 8px;
  border-radius: 8px;
  overflow: hidden;
  height: 68px;
`;

const RecruiterItemJobs = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 12px;
    line-height: 18px;
    color: #000000;
  }
`;

const RecruiterItemFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const RecruiterItem = (item = {}) => {
  const [openTooltip, setOpenTooltip] = useState(false);

  const orgType = item?.is_partner
    ? 'partner'
    : item?.org_level == 3
    ? 'level3'
    : '';

  const onActionTooltip = () => {
    setOpenTooltip(!openTooltip);
  };

  return (
    <RecruiterItemWrapper>
      <RecruiterItemName>
        <Avatar
          className="avatar"
          src={item.logo || '/icons/default-logo-org.svg'}
          alt={item.name}
        />

        <RecruiterNameWrapper>
          <img className="bg-cover" src="/images/bg-org-card.png" alt="" />

          <RecruiterName className={orgType}>
            {orgType == 'partner' ? (
              <>
                {item?.is_partner && (
                  <>
                    <span className="partner">Đối tác</span>
                    <span className="line" />
                  </>
                )}
                {item.name.toUpperCase()}
              </>
            ) : (
              <>
                <span className="title-org">
                  {item.name.toUpperCase()}
                  {orgType == 'level3' && <span className="icon-verify" />}
                </span>
              </>
            )}
          </RecruiterName>

          <span className={`field ${orgType}`}>{item.industries}</span>
        </RecruiterNameWrapper>
      </RecruiterItemName>

      <RecruiterItemFooter>
        <RecruiterItemJobs>
          <img src="/icons/16/job.svg" width={16} height={16} alt="" />
          <Link href={friendlyOrgUrl(item.name, item.id)}>
            <span>
              {item.jobs > 0
                ? `${numberWithDots(item.jobs)} công việc`
                : 'Chưa có tin'}
            </span>
          </Link>
        </RecruiterItemJobs>
      </RecruiterItemFooter>
    </RecruiterItemWrapper>
  );
};

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

export const ViewAll = styled.a`
  display: flex;
  gap: 4px;
  align-items: center;
  margin: 0px auto;
  cursor: pointer;
  border: 1px solid #084ab9;
  padding: 8px 8px 8px 16px;
  border-radius: 8px;
  width: fit-content;
  height: 40px;

  span {
    font-weight: 700;
    font-size: 15px;
    line-height: 150%;
    color: #084ab9;
  }

  img {
    width: 24px;
    height: 24px;

    ${device.down.md`
      width: 16px;
      height: 16px;
    `}
  }

  ${device.down.md`
    margin-bottom: 24px;
  `}
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 4px;

  ${device.up.md`
    display: none;
  `}
`;
