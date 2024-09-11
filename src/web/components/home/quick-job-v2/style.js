import { LineHR } from '@/components/common';
import { device } from '@/styles/break-points';
import { useRouter } from 'next/router';
import { Fragment } from 'react';
import styled from 'styled-components';

export const QuickJobContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;
  border-radius: 16px;
  padding: 16px 0 64px;
  height: 300px;

  .slick-list {
    margin: 0 16px;
  }

  .slick-track {
    display: flex;
    gap: 8px;

    &::before,
    &::after {
      display: none;
    }
  }

  ${device.down.lg`
    height: unset;
    gap: 8px; 

    .slick-list {
      margin: 0;
    }

    border-radius: 0;
    padding: 16px 12px;
  `}
`;

export const QuickJobTitle = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 0 16px;

  .title {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
    `}
  }

  ${device.down.lg`
    padding: 0;
    gap: 8px;
  `}
`;

export const QuickJobSplitLine = styled.div`
  height: 1px;
  background-color: #ecedef;

  ${device.down.lg`
    display: none;
  `}
`;

export const QuickJobItemWrapper = styled.div`
  display: flex;
  gap: 8px;
  justify-content: space-around;

  ${device.down.md`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
  `}
`;

const QuickJobsWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  padding: 16px;
`;

const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 40px;
  outline: none;
  padding-left: 45px;
  background-color: #ffffff;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  font-size: 14px;
  color: var(--cement-dark);
  font-weight: normal;
  transition: all 0.1s;
  padding-right: 30px;
  line-height: 21px;
`;

const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') no-repeat;
  width: 30px;
  height: 30px;
  position: absolute;
  top: 25px;
  left: 30px;
  cursor: pointer;
`;

const QuickJobsContent = styled.div`
  cursor: pointer;
`;

const QuickJobsItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 13px 16px;
  align-items: center;

  p {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

const BadgeJobs = styled.div`
  background-color: #bf1d28;
  width: 40px;
  height: 18px;
  padding: 0 8px;
  text-align: center;
  border-radius: 4px;

  font-family: Roboto;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #ffffff;
`;

export const QuickJobsPopup = ({ data, search }) => {
  const router = useRouter();
  return (
    <>
      <InputWrapper>
        <Input placeholder="Tìm ngành nghề" onChange={search} />
        <ButtonSearch type="button" />
      </InputWrapper>

      <QuickJobsWrapper>
        {data.map(item => (
          <Fragment key={item.id}>
            <QuickJobsContent onClick={() => router.push(item.url)}>
              <QuickJobsItem>
                <p>{item.name}</p>

                {item.is_hot && <BadgeJobs>HOT</BadgeJobs>}
              </QuickJobsItem>
            </QuickJobsContent>
            <LineHR />
          </Fragment>
        ))}
      </QuickJobsWrapper>
    </>
  );
};
