import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

export const JobCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: calc(50% - 8px);
  border: 1px solid #ecedef;
  border-radius: 4px;
  position: relative;
  background-color: var(--state-white);
  box-shadow: 0px 1px 8px 0px #00000014;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    flex-direction: column;
    padding: 12px;
    border: 0;
    width: 100%;

    &:hover {
      box-shadow: none;
    }
  `}
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #dadcdf;

  ${device.up.lg`
    display: none;
  `}
`;

export const BackgroundWrapper = styled.div`
  ${device.down.md`
    width: 92px;
    height: 92px;
    padding: 6px
  `}
`;

export const CoverWrapper = styled.div`
  width: 118px;
  height: 118px;

  ${device.down.lg`
    width: 80px;
    height: 80px;
  `}
`;

export const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  border-bottom: 1px solid #ecedef;

  ${device.down.md`
    border-bottom: 0
  `}
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  justify-content: space-between;
  padding: 16px;

  ${device.down.lg`
    padding: 0;
  `}
`;

export const JobOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const JobTitle = styled.span`
  color: #010203;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;
  `}
`;

export const RecruiterName = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  height: 32px;

  span {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    width: 100%;
  }

  ${device.down.lg`
    gap: 4px;
  `}
`;

export const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #d14200;
`;

export const JobItemExtra = styled.div`
  display: flex;
  gap: 16px;

  ${device.down.lg`
    gap: 8px;
  `}
`;

export const ExtraItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 13px;
    line-height: 20px;
    color: #64646d;
    white-space: nowrap;
  }
`;

export const Location = styled(ExtraItem)`
  overflow: hidden;
  span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 2;
  margin-left: auto;
`;

export const FlexStyle = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const ReadWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  align-items: center;
  padding: 8px 16px;

  ${device.down.md`
    padding: 0;
  `}
`;

export const Circle = styled.div`
  background-color: ${props => (props.isRead ? '#078959' : '#BF1D28')};
  width: 8px;
  height: 8px;
  border-radius: 50%;
`;

export const Title = styled.div`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: ${props => (props.isRead ? '#078959' : '#BF1D28')};
`;
