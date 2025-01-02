import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const JobCardWrapper = styled.div`
  border: solid 1px ${props => (props.isUrgent ? '#23A95D' : '#dadcdf')};
  border-radius: 8px;
  position: relative;
  background-color: ${props =>
    props.isUrgent ? '#F2FBF6' : 'var(--state-white)'};
  transition: all 0.25s ease-out;

  &:hover {
    box-shadow: 0px 6px 6px 0px #00537d1a;
  }

  ${device.down.md`
    width: 100%;
    box-shadow: none;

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
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  justify-content: space-between;
  padding: 12px;

  ${device.down.lg`
    padding: 12px;
    gap: 8px;
  `}
`;

export const JobOverview = styled.div`
  display: flex;
  gap: 8px;
`;

export const JobTitle = styled.span`
  color: #000000;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  overflow-wrap: break-word;

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  :hover {
    color: ${props => (props.isUrgent ? '#079449' : 'var(--default)')};
  }

  ${device.down.lg`
    font-size: 15px;
    line-height: 22.5px;
  `}
`;

export const JobTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: calc(100% - 96px);

  .company-name {
    font-size: 14px;
    line-height: 21px;
    color: #64646d;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    overflow-wrap: break-word;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }

  ${device.down.md`
    gap: 4px;
    width: calc(100% - 72px);
  `}
`;

export const OrgLogo = styled.div`
  position: relative;
  width: 88px;
  height: 88px;
  flex: none;

  ${device.down.md`
    width: 64px;
    height: 64px;
  `}

  img {
    border: 1px solid ${props => (props.isUrgent ? '#8eeabe' : '#ECEDEF')};
    padding: 4px;
    border-radius: 4px;
    width: 100%;
    height: 100%;

    ${device.down.md`
      padding: 2px;
    `}
  }
`;

export const Salary = styled.span`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  color: #bf1d28;

  ${device.down.md`
    font-size: 14px;
    line-height: 21px;
  `}
`;

export const JobItemExtra = styled.div`
  display: flex;
  gap: 12px;
  flex-direction: column;

  ${device.down.lg`
    gap: 8px;
  `}
`;

export const ExtraItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 14px;
    line-height: 21px;
    color: #000000;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }
`;

export const Location = styled(ExtraItem)`
  overflow: hidden;
  span {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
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
`;

export const Circle = styled.div`
  background-color: ${props => (props.isRead ? '#078959' : '#BF1D28')};
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-left: 4px;
`;

export const Title = styled.div`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: ${props => (props.isRead ? '#078959' : '#BF1D28')};
`;

export const Wrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const TitleUrgent = styled.div`
  position: absolute;
  display: flex;
  gap: 2px;
  align-items: center;
  background-color: #078959;
  border-radius: 8px;
  padding: 2px 8px;
  right: 12px;
  bottom: 12px;

  > span {
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
    color: #ffffff;
  }
`;
