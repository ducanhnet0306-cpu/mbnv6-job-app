import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const WarningContainer = styled.div`
  width: ${props => (props.isDetail ? 'calc(100% - 24px - 368px)' : '100%')};
  padding: 24px 16px;
  background-color: #fef8e9;
  border-radius: 8px;
  border: 1px solid #f4d596;

  ${device.down.md`
    width: 100%;
    margin: 0 10px;
  `}
`;

export const WarningWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 16px;

  ${device.down.md`
    flex-direction: column;
  `}
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  p {
    font-size: 13px;
    line-height: 19.5px;
  }
`;

export const Flex = styled.div`
  display: flex;
  gap: 24px;
`;

export const WrapperMobile = styled(ContentWrapper)`
  flex-direction: row;
`;
