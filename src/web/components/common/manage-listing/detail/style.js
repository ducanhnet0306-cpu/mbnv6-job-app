import { device } from '@/styles/break-points';
import styled from 'styled-components';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ManageListingDetailContainer = styled(FlexColumn)`
  gap: 16px;
  overflow-y: auto;

  ${device.up.lg`
    min-width: var(--employer-container-width);
  `}

  ${device.down.md`
    gap: 8px;
  `}
`;

export const ManageListingDetailInfo = styled(FlexColumn)`
  gap: 16px;
  background-color: #fff;
  border-radius: 4px;
  padding: 16px 24px;
`;

export const ButtonBack = styled(FlexRow)`
  align-items: center;
  gap: 8px;
  justify-content: center;
  height: 40px;
  width: 123px;
  background: #ecedef;
  border: 1px solid #ffffff;
  cursor: pointer;
  border-radius: 8px;

  span {
    font-family: Arial;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }
`;

export const Info = styled(FlexRow)`
  gap: 16px;

  ${device.down.md`
    flex-direction: column;
  `}
`;

export const ButtonsAction = styled(FlexRow)`
  gap: 8px;
  align-items: end;
  justify-content: flex-end;
  width: 100%;
`;

export const ManageListingDetailPerformance = styled(FlexRow)`
  gap: 16px;

  ${device.down.md`
    flex-direction: column;
    gap: 8px;
  `}
`;

export const ManageListingDetailPosition = styled(FlexColumn)`
  gap: 37px;
  width: 50%;
  background: #fff;
  border-radius: 4px;
  padding: 16px 24px;

  ${device.down.md`
    width: 100%;
    padding: 16px;
  `}
`;

export const ManageListingDetailApplied = styled(FlexColumn)`
  gap: 12px;
  width: 50%;
  background: #fff;
  border-radius: 4px;
  padding: 16px 24px;

  ${device.down.md`
  width: 100%;
  padding: 16px;
`}
`;

export const AppliedActionTitle = styled.div`
  font-family: Arial;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
`;

export const ButtonsActionMobile = styled.div`
  display: flex;
  gap: 4px;
  position: sticky;
  justify-content: space-between;
  bottom: 0;
  background-color: #fff;
  padding: 12px 16px 24px 16px;
  border-top: 1px solid #ebebf0;
  width: 100vw;
`;
