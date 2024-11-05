import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

export const JobCardHomeWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: calc(33.33% - 16px);
  height: 149px;
  padding: 16px;
  border: solid 1px ${props => (props.isUrgent ? '#23A95D' : '#dadcdf')};
  border-radius: 4px;
  position: relative;
  background-color: ${props =>
    props.isUrgent ? '#F2FBF6' : 'var(--state-white)'};
  box-shadow: 0px 1px 8px 0px #00000014;
  transition: all 0.25s ease-out;

  &.up-lg-only {
    ${device.down.lg`
      display: none !important;
  `};
  }

  &:hover {
    box-shadow: 0px 1px 16px 0px
      ${props => (props.isUrgent ? '#23A95D3D' : '#262de629')};
  }

  ${device.down.lg`
    flex-direction: column;
    padding: 12px;
    width: 100%;
    height: 155px;

    &:hover {
      box-shadow: none;
    }
  `};
`;

export const CoverWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;

  img {
    border-radius: 50%;
    border: 1px solid #ecedef;
  }

  span {
    font-family: system-ui;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: #212325;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    width: ${props => (props.isUrgent ? 'calc(100% - 110px)' : '100%')};
  }
`;

export const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
  position: relative;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  justify-content: space-between;

  ${device.down.lg`
    width: 100%;
  `}
`;

export const JobHomeOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const JobHomeTitle = styled.span`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #010203;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
  transition: all 0.25s ease-out;

  a::after {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: 1;
  }

  :hover {
    color: ${props => (props.isUrgent ? '#064F25' : '#02296a')};
  }

  ${device.down.md`
    :hover {
      color: unset;
    }
  `}

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;
  `}
`;

// export const RecruiterName = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 2px;
//   font-size: 14px;
//   line-height: 21px;
//   color: #64646d;

//   ${device.down.lg`
//     gap: 4px;
//   `}
// `;

export const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: ${props => (props.isUrgent ? '#187741' : '#d14200')};
`;

export const JobItemExtra = styled.div`
  display: flex;
  gap: 8px;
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
    width: 170px;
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
  margin-top: 8px;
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

export const TitleUrgent = styled.div`
  position: absolute;
  top: -16px;
  right: -16px;

  ${device.down.md`
    top: -12px;
    right: -12px;
  `}
`;
