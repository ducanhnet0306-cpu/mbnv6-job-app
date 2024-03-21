import { formatDate } from '@/utils/common';
import React from 'react';
import styled from 'styled-components';

export const CellTypes = {
  /** Thứ tự này là cố định ở mỗi page */
  Index: 'index',
  Date: 'date'
};

const TableCell = styled.div`
  width: 100%;
  display: flex;
  border: 1px solid #f4f3f6;
  align-items: ${props => props.align};
  justify-content: ${props => props.align};
  padding: 8px 0px;

  font-family: Arial;
  font-size: 13px;
  line-height: 19.5px;

  :last-child {
    border-right: none;
  }

  :first-child {
    border-left: none;
  }

  .title_table_header {
    font-weight: 700;
  }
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

const TableWrapper = styled.table`
  width: 100%;
  border-spacing: 0;
  border: 1px solid #f4f3f6;
  border-collapse: collapse;

  thead {
    display: flex;
  }

  tbody {
    .table_value {
      display: flex;
    }
  }
`;

const Table = ({ columns, rows }) => {
  return (
    <TableWrapper>
      <thead>
        <RenderColumns columns={columns} />
      </thead>

      <tbody>
        <RenderRows columns={columns} rows={rows} />
      </tbody>
    </TableWrapper>
  );
};

export default Table;
