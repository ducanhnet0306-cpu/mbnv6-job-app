import { device, size } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const WrapperPopup = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
`;

export const WrapperInfo = styled.div`
  display: flex;
  flex-direction: column;
  flex-direction: row;
  gap: 8px;
`;

export const ContactWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: ${size.lg}px) {
    border: none;
    padding: 0;
  }
`;

export const ContactContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;

  h3.contact-title {
    display: none;
    font-size: 15px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
    display: block;
  }
`;

export const TotalView = styled.div`
  font-size: 12px;
  font-style: italic;
  font-weight: 400;
  line-height: 18px;
  color: #084ab9;
`;

export const ContactInput = styled.div`
  .label {
    display: flex;
    gap: 4px;
    margin-bottom: 4px;
    align-items: center;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;

    span.verified {
      padding: 0 4px;
      height: 16px;
      background-color: #078959;
      border-radius: 4px;
      color: #fff;
      font-size: 10px;
      font-weight: 400;
      line-height: 15px;
    }
  }

  .locked {
    height: 40px;
    padding: 8px 10px;
    border-radius: 8px;
    display: flex;
    gap: 4px;
    align-items: center;
    border: dashed 1px #454749;
    justify-content: center;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #454749;

    img {
      width: 16px;
      height: 16px;
    }
  }

  .unlocked {
    height: 40px;

    .input {
      flex: none;
      width: 100%;
      display: flex;
      gap: 4px;
      justify-content: flex-start;

      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      color: #000;

      white-space: nowrap;

      span {
        overflow: hidden;
        text-overflow: ellipsis;
      }

      img {
        width: 20px;
        height: 20px;
        cursor: pointer;
      }
    }

    ${device.down.lg`
      height: 21px; 

      .input {
        justify-content: start;

        img {
          width: 16px;
          height: 16px;
        }
      }
    `}
  }
`;

export const InputDivider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

export const PersonalInfo = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px 0;
  gap: 8px;
  .title {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

export const Gender = styled.div`
  display: flex;
  flex-flow: row wrap;
  column-gap: 24px;

  .item {
    width: calc(50% - 24px);
  }
`;

export const TextDisplayWrapper = styled.div`
  min-height: 45px;

  .label {
    margin-bottom: 4px;

    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
  }

  .value {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }
`;

export const TagDisplayWrapper = styled.div`
  min-height: 47px;

  .label {
    margin-bottom: 4px;

    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
  }

  .value {
    display: flex;
    flex-flow: row wrap;
    gap: 8px;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }
`;

export const TagItem = styled.div`
  padding: 2px 8px;
  border-radius: 4px;
  background-color: #dcf4fd;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;
export const CallButton = styled.button`
  width: 100%;
  height: 40px;
  background-color: #084ab9;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  position: relative;

  a {
    text-align: center;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  &::before {
    content: url('/icons/phone-white.svg');
  }
`;

export const CompanyName = styled.div`
  font-size: 13px;
  font-weight: 700;
  line-height: 20px;
`;

export const Loading = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  position: absolute;
  top: 0;
  z-index: 10;
`;

export const CandidateContent = styled.div`
  display: flex;
  gap: 24px;
  flex-direction: column;

  ${device.down.lg`
    background-color: #fff;
    padding: 16px 12px;
    height: calc(100vh - 200px);
  `}
`;
