import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const JobCardHomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border: solid 1px ${props => (props.isUrgent ? '#23A95D' : '#dadcdf')};
  border-radius: 8px;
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
    padding: 12px;
    width: 100%;
    gap: 8px;

    &:hover {
      box-shadow: none;
    }
  `};
`;

export const JobCardInfoWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

export const CoverWrapper = styled.div`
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

    ${device.down.md`
      padding: 2px;
    `}
  }
`;

export const JobCardInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: calc(100% - 88px);

  ${device.down.md`
    width: calc(100% - 64px);
    gap: 4px;
  `}
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  justify-content: space-between;

  ${device.down.lg`
    width: 100%;
    gap: 8px;
  `}
`;

export const JobHomeCompanyName = styled.div`
  font-size: 14px;
  line-height: 21px;
  color: #64646d;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;

  ${device.down.md`
    font-size: 12px;
    line-height: 18px;
  `}
`;

export const JobHomeTitle = styled.span`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #010203;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  overflow-wrap: break-word;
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
    font-size: 15px;
    line-height: 22.5px;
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
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  color: ${props => (props.isUrgent ? '#187741' : '#BF1D28')};

  ${device.down.md`
    font-size: 14px;
    line-height: 21px;
  `}
`;

export const JobItemExtra = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  ${device.down.md`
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
    color: #000000;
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
  position: relative;
  display: flex;
  gap: 2px;
  align-items: center;
  background-color: #078959;
  border-radius: 8px;
  padding: 2px 8px;

  > span {
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
    color: #ffffff;
  }
`;

export const ExtraWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 24px;
`;
