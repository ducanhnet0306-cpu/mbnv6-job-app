import styled from 'styled-components';

export const PromoWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

export const PromoHeaderWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  background-color: #ffffff;
`;

export const PromoHeaderLogoWrapper = styled.div`
  display: flex;
  flex-direction: column;

  img {
    width: 100%;
    height: 100%;
  }

  .title {
    font-size: 10px;
    line-height: 15px;
  }
`;

export const PromoHeaderTopBarWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

export const AddPostingButton = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 40px;
  width: fit-content;
  background-color: #084ab9;
  padding: 8px 16px;
  border-radius: 8px;
  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  line-height: 22.5px;
  cursor: pointer;
`;

export const PromoContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
  padding: 0;
  max-width: 1136px;
`;

export const PromoTopContentWrapper = styled.div`
  background-color: #ffffff;
`;

export const PromoTopContentBG = styled.div`
  background: url('/icons/promo/bg-landing-promo.png') no-repeat;
`;

export const PromoContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 142px;
`;

export const PromoContentTitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 41px;
  height: 459px;
  padding: 0 80px;
  margin-top: 48px;
`;

export const PromoContentTitle = styled.div`
  display: flex;
  gap: 32px;
  flex-direction: column;

  .title {
    font-size: 40px;
    line-height: 48px;
    color: linear-gradient(0deg, #000000, #000000),
      linear-gradient(0deg, #3f7de4, #3f7de4);

    span {
      font-size: 40px;
      font-weight: 700;
      line-height: 48px;
      color: #3f7de4;
    }
  }
`;

export const ButtonPromo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: fit-content;
  border-radius: 8px;
  color: #ffffff;
  background: linear-gradient(0deg, #01163a, #01163a),
    linear-gradient(0deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0));
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  width: 266px;
  height: 60px;
  cursor: pointer;
`;

export const PromoContent = styled.div`
  display: flex;
  gap: 43px;
  justify-content: space-between;
  padding-bottom: 80px;
`;

export const PromoContentItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 32px 24px 74px 24px;
  border-radius: 16px;
  border: 2px solid #dadcdf;
  background: #fbfbfd;
  max-width: 350px;
  cursor: pointer;
`;

export const PromoContentItemLogo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const PromoContentItemTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  .title {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
    text-align: center;
  }

  .sub-title {
    font-size: 16px;
    line-height: 24px;
  }
`;

export const PromoBenefitBG = styled.div`
  background-color: #fbfbfd;
`;

export const PromoBenefitWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  padding: 70px 0;
`;

export const PromoBenefitContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const PromoBenefitTitle = styled.div`
  font-size: 32px;
  font-weight: 700;
  line-height: 48px;
`;

export const PromoBenefitContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const PromoBenefitSubTitle = styled.div`
  font-size: 16px;
  line-height: 24px;
`;

export const PromoBenefitContentItem = styled.div`
  display: flex;
  gap: 8px;

  span {
    font-size: 20px;
    line-height: 30px;
  }
`;

export const PromoJobseekerSourceBG = styled.div`
  background-color: #ffffff;
`;

export const PromoJobseekerSourceWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 80px;
`;

export const PromoJobseekerSourceTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32px;
  font-weight: 700;
  line-height: 48px;
`;

export const PromoJobseekerSourceContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
`;

export const PromoJobseekerSourceContentItem = styled.div`
  width: calc(50% - 12px);
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-color: #f1f6fd;
  padding: 24px;
  border-radius: 16px;
`;

export const PromoJobseekerSourceContentTitle = styled.div`
  display: flex;
  gap: 24px;

  div {
    width: 64px;
  }

  .title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
  }
`;

export const PromoJobseekerSourceContentSubTitle = styled.div`
  display: flex;
  gap: 24px;

  .sub-title {
    font-size: 14px;
    line-height: 21px;
  }
`;

export const PromoBottomContentBG = styled.div`
  background-color: #fbfbfd;
`;

export const PromoBottomContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
  padding: 80px 0;
`;

export const PromoBottomContentTitle = styled.div`
  font-size: 18px;
  line-height: 27px;
  max-width: 750px;
  text-align: center;
`;
