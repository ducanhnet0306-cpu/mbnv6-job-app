export const { device } = require('@/styles/break-points');
import styled from 'styled-components';

export const HeaderContainer = styled.div`
  padding: 20px 0;
  max-width: 1200px;
  margin: 0 auto;
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;
  margin-bottom: 20px;

  span {
    color: #333;
  }
`;

export const LogoText = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: bold;
  margin: 0 2px;
`;

export const HeaderContent = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

export const MainTitle = styled.h1`
  color: #3b5998;
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 10px;

  ${device.down.md`
    font-size: 24px;
  `};
`;

export const SubTitle = styled.h2`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 36px;
  font-weight: 900;

  ${device.down.md`
    font-size: 28px;
  `};
`;

export const MainContainer = styled.div`
  background-color: #f0f6fa;
  min-height: 100vh;
  padding: 0 20px;

  ${device.down.md`
    padding: 0 10px;
  `};
`;

export const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
`;

export const JobListContainer = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding-bottom: 40px;

  ${device.down.md`
    padding: 0 10px 40px;
  `};
`;

export const TopJobSection = styled.div`
  display: flex;
  align-items: center;
  background-color: #fff;
  padding: 12px 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

export const BriefcaseIcon = styled.div`
  color: #ff6600;
  margin-right: 10px;
`;

export const TopJobTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  flex-grow: 1;
`;

export const CheckIcon = styled.div`
  color: #00b14f;
`;

export const JobCardsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const CardContainer = styled.div`
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
  padding: 15px;
  position: relative;

  ${device.down.md`
    border-radius: 0;
    margin-bottom: 10px;
    border-left: none;
    border-right: none;
  `};
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
`;

export const CompanyLogo = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 6px;
  overflow: hidden;
  margin-right: 15px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const JobInfo = styled.div`
  flex-grow: 1;
`;

export const JobTitle = styled.h3`
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 5px;
  color: #333;

  ${device.down.sm`
    font-size: 14px;
  `};
`;

export const CompanyInfo = styled.div`
  display: flex;
  align-items: center;
`;

export const CompanyName = styled.span`
  font-size: 14px;
  color: #666;
  margin-right: 10px;
`;

export const HotLabel = styled.span`
  background-color: #ff6600;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 500;
`;

export const VerifiedIcon = styled.div`
  color: #00b14f;
`;

export const SalaryInfo = styled.div`
  margin-bottom: 12px;
`;

export const SalaryRange = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #ff6600;
`;

export const JobDescription = styled.div`
  font-size: 14px;
  color: #333;
  margin-bottom: 12px;

  p {
    margin-bottom: 5px;
  }
`;

export const JobDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
`;

export const DetailItem = styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #666;
`;

export const LocationIcon = styled.div`
  color: #666;
  margin-right: 8px;
  display: flex;
  align-items: center;
`;

export const BuildingIcon = styled.div`
  color: #666;
  margin-right: 8px;
  display: flex;
  align-items: center;
`;

export const UrgentHiring = styled.div`
  background-color: #00b14f;
  color: white;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 4px;
  display: inline-block;
  font-size: 14px;
`;
