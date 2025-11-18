import { device } from '@/styles/break-points';
import Image from 'next/image';
import styled from 'styled-components';

const FlexGap16 = styled.div`
  display: flex;
  gap: 16px;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 4px;
`;

const FlexGap24 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  background-color: #ffffff;
  border-radius: 4px;
`;

export const VerifyOrgWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 16px;
  flex-direction: column;
  background-color: #ffffff;
  padding: 24px 32px;
  border-radius: 4px;

  ${device.down.md`
    background-color: unset;
    padding: 0;
    gap: 8px;
  `}
`;

export const InfoWrapper = styled(FlexGap16)`
  ${device.down.md`
    padding: 16px 12px;
  `}
`;

export const DescriptionWrapper = styled(FlexGap24)`
  ${device.down.md`
    padding: 16px 12px;
    gap: 16px;
  `}
`;

export const VerifyWrapper = styled(FlexGap24)`
  ${device.down.md`
    padding: 16px 12px;
  `}
`;

export const VerifyTitle = styled.span`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #212325;
  cursor: default;

  ${props => props.isHide && `${device.down.lg`display: none;`}`}

  ${device.down.md`
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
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
  .icon {
    margin-left: 4px;
  }

  .partner {
    color: #f85f18;
    font-size: 14px;
    font-weight: 700;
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
`;

export const OrgAddress = styled.div`
  font-size: 14px;
  line-height: 21px;
  color: #64646d;
  cursor: default;
`;

export const DescriptionInfoWrapper = styled.div`
  display: flex;
  gap: 24px;
  width: 100%;

  :last-child {
    width: unset;
    flex: 1;
  }

  ${device.down.md`
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  `}
`;

export const DescriptionBlock = styled.div`
  width: 160px;
  flex: none;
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

    ${device.down.md`
      font-size: 14px;
      line-height: 21px;
    `}
  }

  .last-child {
    white-space: normal;
  }

  .site {
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    ${device.down.md`
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: unset;
    `}
  }

  ${device.down.md`
    width: 100%;
  `}
`;

export const VerifyTitleWrapper = styled.div`
  display: flex;
  justify-content: ${props => props.justifyContent};
  align-items: center;
  gap: ${props => props.gap};
  flex-direction: ${props => props.flexDirection};
`;

export const Description = styled.div`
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

export const ContentVerifyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 540px;
`;

export const ContentVerifyItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ContentVerifyTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Title = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .title {
    font-size: 13px;
    font-weight: 700;
    line-height: 19.5px;

    .required {
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #bf1d28;
    }
  }
`;

export const ResendEmail = styled.div`
  font-size: 12px;
  line-height: 18px;
  color: var(--default);
  cursor: pointer;

  ${device.down.md`
    margin-top: -8px;
  `}
`;

export const EditWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .edit {
    text-decoration: underline;
    cursor: pointer;
    color: var(--default);
    font-size: 14px;
    line-height: 21px;
    white-space: nowrap;
  }
`;

export const AttachmentsWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const AttachmentItemWrapper = styled.a`
  position: relative;
  display: flex;
  justify-content: center;
  border-radius: 4px;
  outline: 1px solid var(--default);
  padding: 5.5px 12px;
  width: 124px;
  cursor: pointer;
  > span {
    color: var(--default);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }
`;

export const AttachmentItem = ({ item }) => {
  return (
    <AttachmentItemWrapper href={item.url} target="_blank">
      <span>{item.title}</span>
    </AttachmentItemWrapper>
  );
};

const SuggestionBoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  background-color: #fffced;
  border: 1px solid #ffe880;
  border-radius: 8px;
`;

const SuggestionBoxTitle = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > span {
    font-size: 13px;
    font-weight: 700;
    line-height: 19.5px;
    color: #078959;
  }
`;

const SuggestionBoxContent = styled.div`
  > li {
    font-size: 13px;
    line-height: 1.5;
    list-style: none;
    margin-left: 0;
    position: relative;
    padding-left: 20px;

    &::before {
      content: '•'; /* bullet point */
      position: absolute;
      left: 4px;
      color: #000;
      font-size: 16px; /* Tăng kích thước bullet point */
      line-height: 1.2; /* Điều chỉnh để căn giữa với text */
    }

    a {
      color: #084ab9;
      text-decoration: underline;
      cursor: pointer;
    }
  }
`;

export const SuggestionBox = ({ title, content }) => {
  return (
    <SuggestionBoxWrapper>
      <SuggestionBoxTitle>
        <Image
          src="/images/manage-organization/suggest-icon.svg"
          width={24}
          height={24}
          alt=""
        />
        <span>{title}</span>
      </SuggestionBoxTitle>
      <SuggestionBoxContent>{content}</SuggestionBoxContent>
    </SuggestionBoxWrapper>
  );
};

export const BadgeStatus = styled.div`
  background-color: ${props => props.bgColor};
  border-radius: 16px;
  padding: 4px 8px;
  width: fit-content;
  font-size: 12px;
  line-height: 18px;
`;

export const Input = styled.input`
  width: 100%;
  height: 40px;
  box-sizing: border-box;
  outline: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;

  &::placeholder {
    color: #b1b3b5;
    font-size: inherit;
  }

  &:disabled {
    color: #212325;
    background-color: #ecedef;
    cursor: not-allowed;
    border: 1px solid #dadcdf;
  }
  &:read-only {
    background-color: var(--cement-lightest);
    cursor: not-allowed;
  }
  &:focus {
    border: 1px solid var(--rug-light);
  }
  border: 1px solid #dddde3;
  &[aria-invalid='true'],
  &[aria-valid='false'] {
    border: 1px solid var(--state-negative);
  }
  ${device.down.lg`
    font-size: 14px;
  `}
`;
