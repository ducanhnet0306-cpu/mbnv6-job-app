import styled from 'styled-components';

const TabsContainer = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  width: fit-content;
  padding: 2px;
  height: 32px;
  cursor: pointer;
  text-align: center;
  font-size: 14px;
  line-height: 21px;
  white-space: nowrap;
  .total {
    display: flex;
    justify-content: center;
    border-radius: 8px;
    background-color: #dbeeff;
    color: #084ab9;
    min-width: 30px;
    padding: 2px 6px;
    font-size: 12px;
    font-weight: 400;
  }
  &.active {
    color: var(--default);
    font-weight: 700;
    border-bottom: 1px solid #084ab9;
    .total {
      background-color: #084ab9;
      color: var(--state-white);
    }
  }
  &:hover {
    color: #084ab9;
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
      <span className="name">{item.name ? item.name : 'Tất cả'}</span>
      {item.total && item.total > 0 ? (
        <span className="total"> {item.total}</span>
      ) : null}
    </TabsContainer>
  );
};
