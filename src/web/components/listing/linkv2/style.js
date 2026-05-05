import { LineHR } from '@/components/common';
import { device } from '@/styles/break-points';
import { useRouter } from 'next/navigation';

import { Fragment } from 'react';
import styled from 'styled-components';

export const ListingLinkWrapper = styled.div`
  display: flex;
  gap: 8px;
  justify-content: space-around;
  border-radius: 16px;
  background-color: #fff;
  padding: 16px 12px;

  ${device.down.md`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    border-radius: 0px;
    padding: 13px 8px;
    row-gap: 0px;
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

  ${device.down.md`
    font-size: 16px;
  `}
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
  height: 18px;
  padding: 0 8px;
  text-align: center;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #ffffff;
`;

export const LinkJobsPopup = ({ data, search }) => {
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
