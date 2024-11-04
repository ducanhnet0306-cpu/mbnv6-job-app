import { device } from '@/styles/break-points';
import styled from 'styled-components';

const FlexGap16 = styled.div`
  display: flex;
  gap: 16px;
  flex-direction: column;
  background-color: #ffffff;
  padding: 16px 24px;
  border-radius: 4px;
`;

const FlexGap24 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  background-color: #ffffff;
  padding: 16px 24px;
  border-radius: 4px;
`;

export const VerifyOrgWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 16px;
  flex-direction: column;

  ${device.up.lg`
    min-width: var(--employer-container-width);
  `}
`;

export const InfoWrapper = styled(FlexGap16)`
  ${device.down.md`
    padding: 24px 12px 16px 12px;
  `}
`;

export const DescriptionWrapper = styled(FlexGap24)`
  ${device.down.md`
    padding: 16px 12px;
  `}
`;

export const VerifyWrapper = styled(FlexGap24)`
  padding: 0;
  .title-wrapper {
    padding: 16px 24px 0 24px;
    .benefit {
      font-size: 14px;
      line-height: 21px;
      cursor: pointer;
      color: var(--default);
      margin-left: 8px;
    }

    ${device.down.md`
        padding: 16px 12px 0 12px;
  `}
  }
`;

export const VerifyTitle = styled.span`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #212325;
  cursor: default;

  ${props => props.isHide && `${device.down.md`display: none;`}`}

  ${device.down.md`
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
  `}
`;

export const InfoContentWrapper = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const LogoOrg = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  flex: none;
`;

export const InfoContent = styled.div`
  position: relative;
  display: flex;
  gap: 4px;
  flex-direction: column;
`;

export const BadgeWrapper = styled.div`
  position: relative;
  display: flex;
  gap: 4px;
  align-items: center;

  > img {
    cursor: pointer;
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 20px;
  height: 20px;

  img {
    cursor: pointer;
  }
`;

export const Badge = styled.div`
  color: #ffffff;
  background-color: ${props => (props.isVerify ? '#00AB56' : '#B1B3B5')};
  width: fit-content;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  padding: 2px 6px;
  border-radius: 8px;
  cursor: default;
`;

export const OrgName = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  cursor: default;
`;

export const OrgAddress = styled.div`
  font-size: 14px;
  line-height: 21px;
  color: #64646d;
  cursor: default;
  ${device.down.md`
    max-width: 248px;
  `}
`;

export const DescriptionInfoWrapper = styled.div`
  display: flex;
  gap: 56px;
  width: 100%;

  .website {
    max-width: 350px;
  }

  ${device.down.md`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  `}
`;

export const DescriptionBlock = styled.div`
  .title {
    font-size: 14px;
    line-height: 21px;
    color: #808089;
    white-space: nowrap;
  }

  .value {
    font-size: 16px;
    line-height: 24px;
    color: #000000;
    white-space: nowrap;
  }

  .last-child,
  .site {
    white-space: normal;
  }
`;

export const VerifyTitleWrapper = styled.div`
  display: flex;
  justify-content: ${props => props.justifyContent};
  align-items: center;
  gap: ${props => props.gap};
  flex-direction: ${props => props.flexDirection};

  .edit {
    text-decoration: underline;
    cursor: pointer;
    color: var(--default);
    font-size: 14px;
    line-height: 21px;
  }
`;

export const Description = styled.div`
  max-width: 720px;
  font-size: 14px;
  line-height: 21px;
  color: #000000;
  white-space: pre-wrap;
`;

export const FileItemWrapper = styled.div`
  position: relative;
  display: flex;
  gap: 8px;
  align-items: center;
  border: 1px solid var(--default);
  border-radius: 4px;
  padding: 6px 12px;
  justify-content: space-between;
  height: 32px;

  .name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: var(--default);
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: default;
  }

  img {
    cursor: pointer;
  }
`;

export const UploadFilesWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, 152px);
  gap: 8px;
  align-items: center;
`;

export const Spinner = styled.div`
  position: relative;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const TooltipWrapper = styled.div`
  background-color: #454749;
  padding: 6px;
  border-radius: 4px;
  position: absolute;
  bottom: 27px;
  left: -20px;
  width: fit-content;
  text-align: center;
  width: 177px;

  &::before {
    content: ' ';
    left: 32px;
    border: solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    border-width: 8px;
    margin-left: calc(9px * -1);
    top: 100%;
    border-top-color: #454749;
    ${device.down.md`
      display: none;
    `}
  }

  ${device.down.md`
    bottom: -83px;
    left: -154px;
  `}
`;

const TooltipContent = styled.div`
  span {
    font-size: 12px;
    line-height: 13.8px;
    color: #ffffff;
  }
`;

export const Tooltip = ({ title }) => {
  return (
    <TooltipWrapper>
      <TooltipContent>
        <span>{title}</span>
      </TooltipContent>
    </TooltipWrapper>
  );
};
