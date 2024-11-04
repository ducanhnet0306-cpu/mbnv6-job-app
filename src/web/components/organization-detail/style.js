import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const OrganizationDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 70px;
`;

export const BackWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  margin: 16px 0;
  cursor: pointer;
  width: fit-content;

  > span {
    font-family: Arial;
    font-size: 14px;
    line-height: 20px;
  }
`;

export const OrganizationDetailCover = styled.div`
  position: relative;
  width: 100%;
  height: 240px;

  img {
    border-radius: 16px;

    ${device.down.md`
      border-radius: 0px;
    `}
  }

  ${device.down.md`
    height: 160px;
    z-index: 15;
  `}
`;

export const OrganizationDetailInfo = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin: -120px 96px 0 96px;

  ${device.down.md`
    margin: -96px 0 0 0;
    gap: 8px;
  `}
`;

export const OrganizationHead = styled.div`
  position: relative;
  display: flex;
  gap: 34px;
  align-items: flex-end;

  ${device.down.md`
    background-color: #ffffff;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding-bottom: 32px;
  `}
`;

export const OrganizationLogo = styled.div`
  position: relative;
  flex: none;
  width: 160px;
  height: 160px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0px 1px 8px 0px #00000014;
  border: 1px solid #ecedef;
  z-index: 16;

  img {
    border-radius: 8px;
    padding: 8px;
  }

  ${device.down.md`
    width: 80px;
    height: 80px;
  `}
`;

export const OrganizationDetailName = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 5px;

  .name {
    font-family: Arial;
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
      text-align: center;
    `}
  }

  .location-wrapper {
    display: flex;
    align-items: center;
    gap: 24px;

    .value {
      display: flex;
      gap: 4px;
      align-items: center;
      white-space: nowrap;

      .content {
        font-family: Arial;
        font-size: 15px;
        line-height: 22.5px;
        color: #64646d;

        ${device.down.md`
          font-size: 14px;
          line-height: 21px;
        `}
      }

      ${device.down.md`
        white-space: unset;
        padding: 0 4px;
      `}
    }

    ${device.down.md`
      flex-direction: column;
      gap: 8px;
    `}
  }
  ${device.down.md`
    align-items: center;
  `}
`;

export const OrganizationContent = styled.div`
  display: flex;
  gap: 20px;
  align-items: flex-start;

  ${device.down.md`
    flex-direction: column-reverse;
    gap: 8px;
  `}
`;

export const OrganizationGeneralInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 60%;
  flex: none;

  ${device.down.md`
    width: 100%;
    gap: 8px;
  `}
`;

export const General = styled.div`
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0px 1px 4px 0px #0000001f;

  .about {
    font-size: 14px;
    line-height: 21px;
    color: #000000;
    white-space: pre-wrap;

    ${device.down.md`
      padding: 0px 12px 32px 12px;
    `}
  }

  ${device.down.md`
    border-radius: 0px;
    padding: 0;
    gap: 16px;
    box-shadow: none;
  `}
`;

export const GeneralTitle = styled.div`
  font-family: Arial;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #000000;

  ${device.down.md`
    padding: 32px 12px 16px 12px;
    border-bottom: 1px solid #ecedef;
  `}
`;

export const GeneralContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 250px));
  gap: 16px;

  .content {
    font-size: 14px;
    line-height: 21px;
    color: #808089;

    &:last-child {
      ${device.down.md`
        padding-bottom: 0;
        border-bottom: none;
      `}
    }

    ${device.down.md`
      padding-bottom: 16px;
      border-bottom: 1px solid #ecedef;
    `}

    .value {
      font-size: 16px;
      line-height: 24px;
      color: #000000;

      > a {
        color: #084ab9;
      }
    }
  }

  ${device.down.lg`
    padding: 0px 12px 32px 12px;
    display: flex;
    flex-direction: column;
  `}
`;

export const OrganizationJobs = styled.div`
  background-color: #ffffff;
  width: 40%;
  box-shadow: 0px 1px 4px 0px #0000001f;
  border-radius: 8px;
  padding: 16px 12px 24px 12px;
  flex: none;

  ${device.down.md`
    width: 100%;
    border-radius: 0px;
    padding: 32px 12px;
    box-shadow: none;
  `}
`;

export const OrganizationJobsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  > h3 {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
    color: var(--cement-darkest);
  }

  ${device.down.lg`
    font-size: 18px;
    line-height: 27px;
  `}
`;

export const OrganizationJobsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  .job-item {
    width: 100%;
  }
`;

export const ArrowButtons = styled.div`
  display: flex;
  gap: 8px;
  margin-left: auto;

  > button {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    padding: 4px;
    background-color: var(--gray30);

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    img {
      width: 24px;
      height: 24px;
    }
  }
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

export const JobCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: calc(33.33% - 16px);
  padding: 16px;
  border: solid 1px ${props => (props.isUrgent ? '#23A95D' : '#dadcdf')};
  border-radius: 4px;
  position: relative;
  background-color: ${props =>
    props.isUrgent ? '#F2FBF6' : 'var(--state-white)'};
  box-shadow: 0px 1px 8px 0px #00000014;
  transition: all 0.25s ease-out;

  &:hover {
    box-shadow: 0px 1px 16px 0px
      ${props => (props.isUrgent ? '#23A95D3D' : '#262de629')};
  }

  ${device.down.lg`
    flex-direction: column;
    width: 100%;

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
    border-radius: 4px;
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

export const JobOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const JobTitle = styled.span`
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

export const TitleUrgent = styled.div`
  position: absolute;
  top: -16px;
  right: -16px;

  ${device.down.md`
    top: -12px;
    right: -12px;
  `}
`;

export const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: ${props => (props.isUrgent ? '#187741' : '#d14200')};
`;

export const Icon = styled.div`
  position: relative;
  width: 20px;
  height: 20px;

  ${device.down.md`
    width: 16px;
    height: 16px;
  `}
`;
