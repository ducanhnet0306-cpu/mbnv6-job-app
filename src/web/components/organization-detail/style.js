import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';
import { Container } from '../common';

const maxWidth = '1136px';

export const OrganizationDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 70px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  ${device.down.md`
    gap: 16px;
    margin-bottom: 16px;
  `}
`;

export const BackWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  position: relative;
  z-index: 1;
  color: var(--state-white);
  top: 14px;

  .content-top {
    width: 100%;
    max-width: ${maxWidth};
    position: relative;
    display: flex;
    align-items: flex-start;

    > div {
      gap: 2px;
      display: flex;
      align-items: flex-start;
      cursor: pointer;
      > span {
        font-family: Arial;
        font-size: 14px;
        line-height: 20px;
      }
    }

    ${device.down.md`
     max-width: 100%;
     left: 12px;
     padding: 0px;
    `}
  }
`;

export const OrganizationDetailCover = styled.div`
  position: relative;
  width: 100%;
  height: 315px;

  > img.bg {
    width: 100%;
    height: 100%;
    position: absolute;
    object-fit: cover;
  }

  ${device.down.md`
    height: 120px;
    display: flex;
    align-items: center;

  `}
`;

export const OrganizationDetailInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  position: relative;
  top: -80px;
  max-width: 1136px;
  ${device.down.lg`
  top: -56px;
    max-width: 1136px;
      gap: 16px;
  `};
`;

export const OrganizationLogo = styled.img`
  position: absolute;
  flex: none;
  width: 160px;
  height: 160px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0px 1px 8px 0px #00000014;
  border: 1px solid #ecedef;
  z-index: 16;

  border-radius: 8px;
  padding: 8px;

  ${device.down.md`
    width: 80px;
    height: 80px;
    left:16px;
  `}
`;

export const OrganizationContent = styled.div`
  display: grid;
  grid-template-columns: calc(100% - 363px - 24px) 363px;
  gap: 24px;
  ${device.down.md`
        gap: 16px;
        grid-template-columns: 100%;
        grid-template-rows: auto;

        & > :first-child {
        order: 2;
        }

        & > :last-child {
        order: 1;
        }

        & > * {
        order: unset; 
        }
  `}
`;

export const OrganizationGeneralInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  flex: none;

  ${device.down.md`
    width: 100%;
    gap: 0px;
      background-color: #ffffff;
  `}
`;

export const General = styled.div`
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0px 1px 4px 0px #0000001f;
  position: relative;
  .about {
    font-size: 14px;
    line-height: 21px;
    color: #000000;
    white-space: pre-wrap;

    ${device.down.md`
      padding: 0px 16px 32px 16px;
    `}
  }

  ${device.down.md`
    border-radius: 0px;
    padding: 0;
    gap: 16px;
    box-shadow: none;
  `}

  >span {
    &.line {
      border-bottom: 2px dotted #ecedef;

      ${device.down.md`
      margin: 0 16px;
      border-bottom: 1px dotted #ecedef;
      `}
    }
  }
`;

export const GeneralTitle = styled.div`
  font-family: Arial;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #000000;

  ${device.down.md`
    padding: 16px 16px 0 16px;

  `}
`;

export const GeneralContent = styled.div`
  display: flex;
  width: 100%;
  gap: 16px;
  flex-direction: column;
  .content {
    font-size: 14px;
    line-height: 21px;
    color: #808089;
    width: 100%;
    &:last-child {
      ${device.down.md`
        padding-bottom: 0;
        border-bottom: none;
      `}
    }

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
    padding: 0px 16px 16px 16px;
    display: flex;
    flex-direction: column;
  `}
`;

export const OrganizationJobs = styled.div`
  background-color: #ffffff;
  width: 100%;
  box-shadow: 0px 1px 4px 0px #0000001f;
  border-radius: 8px;
  padding: 16px;
  flex: none;

  ${device.down.md`
    width: 100%;
    border-radius: 0px;
    padding: 16px;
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
  width: 100%;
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

  > img {
    flex: none;
  }

  span {
    font-size: 14px;
    line-height: 21px;
    color: #000000;
    white-space: nowrap;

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

export const JobCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: calc(33.33% - 16px);
  padding: 12px;
  border: solid 1px ${props => (props.isUrgent ? '#23A95D' : '#dadcdf')};
  border-radius: 8px;
  position: relative;
  background-color: ${props =>
    props.isUrgent ? '#F2FBF6' : 'var(--state-white)'};
  transition: all 0.25s ease-out;

  &:hover {
    box-shadow: 0px 6px 6px 0px #00537d1a;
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
  width: 88px;
  height: 88px;
  flex: none;

  ${device.down.md`
    width: 36px;
    height: 36px;
    position: absolute;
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

export const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
  position: relative;
  ${device.down.md`
      gap: 6px;
    `}
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;

  ${device.down.lg`
    width: 100%;
    gap: 8px;
  `}
`;

export const JobOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const JobTitle = styled.span`
  a {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000000;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    overflow-wrap: break-word;
    transition: all 0.25s ease-out;
    inset: -1px;

    ${device.down.md`
    font-size: 14px;
    line-height: 21px;
    `}
  }

  a::after {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: 1;
  }

  :hover {
    color: ${props => (props.isUrgent ? '#079449' : 'var(--default)')};
  }

  ${device.down.md`
    :hover {
      color: unset;
    }
  `}
`;

export const TitleUrgent = styled.div`
  position: absolute;
  display: flex;
  gap: 2px;
  align-items: center;
  background-color: #078959;
  border-radius: 8px;
  padding: 2px 8px;
  right: 0;
  bottom: 0;

  > span {
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
    color: #ffffff;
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

export const ContainerPage = styled(Container)`
  display: flex;
  justify-content: center;
  max-width: 100%;
  flex-direction: column;
`;

export const LeftContent = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 24px;
  ${device.down.md`
     gap: 16px;
  `}
`;

export const WrapperTopLogo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1;
  width: 100%;

  ${device.down.md`
    top: 89px;
    height: 100%;

      
  `}
  .content-top {
    width: 100%;
    max-width: ${maxWidth};
    padding: 0px 5%;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 0 16px 15px 16px;
    ${device.down.md`
     gap: 8px;
      gap: 0;
     padding: 0 ;
   `}

    .title-content {
      ${device.down.md`  
        padding: 8px 16px 15px 16px ;
        background-color: #ffffff;
      `}

      .top-right {
        font-weight: 700;
        font-size: 24px;
        color: #000000;
        line-height: 36px;
        max-height: 160px;
        text-overflow: ellipsis;
        -webkit-line-clamp: 3;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        text-transform: capitalize;
        overflow: hidden;
        ${device.down.md`  
          font-size: 15px;
          line-height: 23px;  
       `}
      }
    }
  }
`;

export const EmptyBox = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  img {
    height: 108px;
    object-fit: contain;
  }
  span {
    font-size: 15px;
    font-weight: 400;
    line-height: 24px;
  }
`;

export const WrapperButton = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  > button {
    width: 136px;
    color: #084ab9 !important;
    background-color: #ecf6fe !important;
  }
`;

export const CardInfoWrapper = styled.div`
  display: flex;
  gap: 8px;

  ${device.down.md`
     flex-direction: column;
  `}
`;

export const CardInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: calc(100% - 96px);

  ${device.down.md`
    gap: 8px;
    width: 100%;
  `}
`;

export const JobTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.md`
    gap: 8px;
    flex-direction: column-reverse;
  `}
`;

// overwrite Breadcrumb styled
export const WrapperBreadcrumb = styled.div`
  ${device.down.lg`
   margin-left: 8px;
  `}
`;

export const WrapperLogo = styled.div`
  display: flex;
  flex-direction: column;
  height: 160px;
  width: 100%;
  ${device.down.md`
     height: 80px;
  `}
  .box {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    .box-item {
      width: 100%;
      height: 50%;
    }
    .box-item-bottom {
      width: 100%;
      height: 50%;
      ${device.down.md`
         background-color: #ffffff;
  `}
    }
  }
`;

export const BoxPartner = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  background-color: #fff8e7;
  border: 1px solid #fad48d;
  border-radius: 8px;
  gap: 8px;

  .top {
    display: flex;
    flex-direction: column;
    gap: 4px;

    .title {
      font-weight: 700;
      line-height: 24px;
      font-size: 16px;
    }
  }

  .partner-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    .partner-item {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
    }
  }

  ${device.down.md`
     margin: 0  16px  16px 16px;
  `}
`;

export const CompanyInfo = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;

  ${device.down.md`
    padding-left: 40px;
    flex-direction: column;
    gap: 2px;
  `}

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

    ${props =>
      !props.isPartner &&
      css`
        ${device.down.md`
         display: flex;
         height: 38px;
         align-items: center;
       `}
      `}

    ${device.down.md`
      font-size: 12px;
      font-weight: 400;
    `}
  }
`;

export const LabelPartner = styled.span`
  width: 72px;
  min-width: 72px;
  padding: 3px 16px;
  border-radius: 5.5px;
  background: #f26622;
  color: #ffffff;
  font-weight: 700;
  font-size: 12px;
  line-height: 18px;

  &.small {
    ${device.down.md`
     width: 57px;
     min-width: 57px;
     padding: 0 8px;
    `}
  }
`;
