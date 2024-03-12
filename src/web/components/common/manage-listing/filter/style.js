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
  white-space: nowrap;

  &.active {
    background-color: #000000;
    color: #ffffff;
  }
`;

export const TabsItem = ({
  item,
  params,
  setParams,
  pagination,
  setPagination
}) => {
  const onChooseTab = item => {
    setParams({ ...params, status_id: item.id, page: 1, offset: 0 });
    setPagination({ ...pagination, page: 1 });
  };

  return (
    <TabsContainer
      key={item.id}
      className={params.status_id === item.id && 'active'}
      onClick={() => onChooseTab(item)}
    >
      {item.name ? item.name : 'Tất cả'}{' '}
      {item.total && item.total > 0 ? `(${item.total})` : ``}
    </TabsContainer>
  );
};
