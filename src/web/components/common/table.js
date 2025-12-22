import { device } from '@/styles/break-points';
import { formatDate } from '@/utils/common';
import styled from 'styled-components';

export const CellTypes = {
  /** Thứ tự này là cố định ở mỗi page */
  Index: 'index',
  Date: 'date'
};

const TableCell = styled.div`
  width: 100%;
  display: flex;
  align-items: ${props => props.align};
  justify-content: ${props => props.align};
  padding: 8px 12px;
  border: 1px solid #ecedef;

  font-family: Arial;
  font-size: 13px;
  line-height: 19.5px;

  &:last-child {
    border-right: none;
  }

  &:first-child {
    border-left: none;
  }

  .title_table_header {
    font-weight: 700;
  }

  ${device.down.lg`
    border: none;
    border-bottom: 1px solid #ecedef;
    border-left: 1px solid #ecedef
  `}
`;

const RenderColumns = ({ columns }) => {
  return (
    <>
      {columns &&
        columns.map(column => (
          <TableCell key={column.id} align={column.align}>
            <span className="title_table_header">{column.label}</span>
          </TableCell>
        ))}
    </>
  );
};

const RenderRows = ({ columns, rows }) => {
  return (
    <>
      {rows &&
        rows.map((row, index) => (
          <div className="table_value" key={row.id ? row.id : index}>
            {columns.map(column => {
              let value = row[column.id];
              if (index < rows.length) {
                if (column.render) {
                  value = column.render(row, index);
                } else {
                  const type = column.type;

                  if (column.format) {
                    value = column.format(value);
                  }

                  switch (type) {
                    case CellTypes.Index:
                      value = index + 1;
                      break;

                    case CellTypes.Date:
                      value = formatDate(value, 'dd/MM/yyyy');
                  }
                }
              }

              return (
                <TableCell key={column.id} align={column.align}>
                  {value}
                </TableCell>
              );
            })}
          </div>
        ))}
    </>
  );
};

const TableWrapper = styled.div`
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
  border-radius: 8px;
  display: table-row;
  max-height: 360px;
  border: 1px solid #ecedef;

  .head {
    display: flex;
  }

  .body {
    .table_value {
      display: flex;
    }
  }

  ${device.down.lg`
    max-height: calc(100vh - 220px);
  `}
`;

const Notify = styled.span`
  font-family: Arial;
  font-size: 12px;
  line-height: 18px;
  color: #64646d;
`;

const Table = ({ columns, rows }) => {
  return (
    <>
      <TableWrapper className="mb-scroll-y">
        <div className="head">
          <RenderColumns columns={columns} />
        </div>

        <div className="body">
          <RenderRows columns={columns} rows={rows} />
        </div>
      </TableWrapper>
      <Notify>* Lịch sử chỉ ghi nhận 30 ngày gần nhất</Notify>
    </>
  );
};

export default Table;
