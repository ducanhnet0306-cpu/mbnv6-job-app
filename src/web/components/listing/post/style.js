import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

export const ViewMoreWrapper = styled.div`
  align-self: center;
  margin-bottom: 16px;

  ${device.down.lg`
    margin-bottom: 48px;
  `}
`;

export const JobListingContainer = styled.div`
  display: flex;
  gap: 16px;
`;

export const JobListing = styled.div`
  width: 100%;
  max-width: ${props => (props.showDetail ? '459px' : '100%')};

  ${device.down.lg`
    max-width: 100vw;
  `}
`;

const cssEmptySpecialList = css`
  padding: 16px;
  border-radius: 16px;
`;

const cssNotEmptySpecialList = css`
  padding: 0 16px;
  border-radius: 0 0 16px 16px;
`;

const cssHasMore = css`
  padding: 0 16px 16px 16px;
`;

export const JobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #ffffff;
  ${props =>
    props.emptySpecialList ? cssEmptySpecialList : cssNotEmptySpecialList};

  ${props => !props.hasMore && !props.emptySpecialList && cssHasMore}

  .pagination-wrapper {
    margin: 8px auto 24px;
  }

  ${device.down.lg`
    border: none;
  `}
`;

const CreateCVWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  padding: 24px;
  border-radius: 4px;
  background-color: #fff;

  h2 {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    text-align: center;
  }

  p {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
    text-align: center;
  }

  ${device.down.lg`
    margin: 8px 0;
  `}
`;

const CreateCVButton = styled.button`
  margin-top: 12px;
  width: 189px;
  height: 40px;
  padding: 8px 16px 8px 16px;
  border-radius: 8px;
  background-color: var(--default);

  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  text-align: center;
  color: #fff;
`;

export const QuickLinkCreateCV = () => {
  const router = useRouter();
  return (
    <CreateCVWrapper>
      <h2>{'"Có hồ sơ - Có việc làm"'}</h2>
      <p>Tạo hồ sơ ứng viên để tiếp cận được với hàng triệu nhà tuyển dụng.</p>
      <CreateCVButton
        onClick={() => {
          router.push(Resources.pages.createJobseeker);
        }}
      >
        Tạo hồ sơ
      </CreateCVButton>
    </CreateCVWrapper>
  );
};

export const SimilarWrapper = styled.div`
  background-color: var(--state-white);
  border-radius: 16px;
  padding: 16px 0;

  h2.panel-title {
    padding: 0 16px 8px;
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #000;
  }

  ${device.down.lg`
    h2.panel-title {
      padding: 8px 16px;
      font-size: 18px;
      line-height: 27px;
    }
  `}
`;

export const SilimarList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 16px;

  ${device.down.lg`
    gap: 8px;
  `}
`;

export const SortByWrapper = styled.div`
  padding: 16px;
  display: flex;
  flex-flow: row wrap;
  column-gap: 16px;
  row-gap: 8px;
  align-items: center;
  border-radius: 2px 2px 0 0;

  font-size: 15px;
  line-height: 22.5px;
  background-color: #fff;

  ${device.down.lg`
    padding: 12px 8px;
  `}
`;

export const SortByRadioWrapper = styled.div`
  display: flex;
  gap: 40px;
  align-items: center;

  ${device.down.lg`
    gap: 16px;
  `}
`;

export const MoreOptions = styled.div`
  position: absolute;
  right: 0px;
  top: 48px;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  box-shadow: 0px 2px 6px 2px #00000026;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  width: max-content;
`;

export const Option = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 16px;

  span {
    font-size: 14px;
    line-height: 150%;
    color: #000000;
  }

  &:hover {
    background-color: #effff4;
  }
`;

const RadioWrapper = styled.label`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  font-size: 14px;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const StyledRadio = styled.input.attrs({ type: 'radio' })`
  width: 24px;
  height: 24px;
  border: solid 1px;
  border-radius: 50%;
  border-color: ${props => (props.checked ? 'var(--default)' : '#dadcdf')};
  display: grid;
  place-content: center;
  cursor: pointer;

  &:checked:before {
    content: '';
    width: 14.4px;
    height: 14.4px;
    background: var(--default);
    border-radius: 50%;
  }

  ${device.down.lg`
    width: 20px;
    height: 20px;

    &:checked:before {
      width: 12px;
      height: 12px;
    }
  `}
`;

export const Radio = ({ id, label, value, checked, onCheck }) => (
  <RadioWrapper
    onClick={() => {
      if (!checked) {
        onCheck(value);
      }
    }}
  >
    <StyledRadio id={id} name={id} value={value} checked={checked} readOnly />
    {label}
  </RadioWrapper>
);

export const ImpressionTrackingWrapper = ({ trackingIds, item, children }) => {
  const { ref, inView } = useInView({
    threshold: 0,
    fallbackInView: true
  });

  useEffect(() => {
    if (inView && !item.tracked) {
      item.tracked = true;
      trackingIds.push(item.id);
    }
  }, [inView]);

  return <div ref={ref}>{children}</div>;
};
