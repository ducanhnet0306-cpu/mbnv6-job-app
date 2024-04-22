import { device } from '@/styles/break-points';
import React from 'react';
import styled from 'styled-components';

const StatusCandidateWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const StatusCandidateTitle = styled.div`
  font-family: Arial;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
`;

const StatusCandidateItem = styled.div`
  display: flex;
`;

const StatusRight = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-family: Arial;
    font-size: 12px;
    line-height: 18px;
  }
`;

const StatusLeft = styled(StatusRight)`
  width: 120px;
`;

const StatusCircle = styled.div`
  width: 12px;
  height: 12px;
  background: ${props => props.color};
  border-radius: 50%;
`;

const StatusLabel = styled.div`
  font-family: Arial;
  font-size: 12px;
  line-height: 18px;
  color: ${props => props.color};
`;

const StatusProcess = styled.div`
  width: ${props => props.width}px;
  height: 8px;
  background: ${props => props.color};
  max-width: 325px;

  ${device.down.md`
    max-width: 125px;
  `}
`;

const StatusCandidate = ({ status, statusClassified }) => {
  return (
    <StatusCandidateWrapper>
      <StatusCandidateTitle>Trạng thái hồ sơ</StatusCandidateTitle>

      {status.map(item => (
        <StatusCandidateItem key={item.id}>
          <StatusLeft>
            <StatusCircle color={item.color} />
            <StatusLabel color={item.color}>{item.label}</StatusLabel>
          </StatusLeft>

          <StatusRight>
            <StatusProcess
              color={item.color}
              width={
                statusClassified[item.id]?.total
                  ? statusClassified[item.id].total * 10
                  : 0
              }
            />
            <span>
              {statusClassified && statusClassified[item.id]?.total
                ? statusClassified[item.id].total
                : 0}
            </span>
          </StatusRight>
        </StatusCandidateItem>
      ))}
    </StatusCandidateWrapper>
  );
};

export default StatusCandidate;
