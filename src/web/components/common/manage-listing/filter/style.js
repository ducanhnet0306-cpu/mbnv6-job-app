import styled from 'styled-components';

const TabsContainer = styled.div`
  width: fit-content;
  padding: 5.5px 8px;
  height: 32px;
  background-color: #ecedef;
  border-radius: 8px;
  cursor: pointer;
  text-align: center;

  font-size: 14px;
  line-height: 21px;

  &.active {
    background-color: #000000;
    color: #ffffff;
  }
`;

export const TabsItem = ({ item, active }) => {
  return (
    <TabsContainer key={item.id} className={active && 'active'}>
      {item.name} {item.total && item.total > 0 ? `(${item.total})` : ``}
    </TabsContainer>
  );
};
