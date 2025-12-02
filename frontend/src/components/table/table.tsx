import './table.css'
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

import type { ColDef } from 'ag-grid-community';

import { AgGridReact } from 'ag-grid-react';
import { useState } from 'react';

import Pagination from '@mui/material/Pagination';
import type { PaginationModel } from '../../hooks/use-pagination';

export interface TableProps {
  data: any[];
  columns: ColDef[];
  totalCount?: number;
  pagination?: PaginationModel;
  hasPagination?: boolean;
  width?: string;
  height?: string;
}

export const Table = ({
  data,
  columns,
  pagination,
  totalCount = data?.length,
  hasPagination = true,
  width = '100%',
  height = '440px',
}: TableProps) => {
  const page = pagination?.model.page ?? 1;
  const pageSize = pagination?.model?.pageSize ?? totalCount;
  const count = Math.ceil(totalCount / pageSize);
  const applyPagination = hasPagination && pagination;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [gridApi, setGridApi] = useState<any>(null);

  const onGridReady = (params: any) => {
    setGridApi(params.api);
  };

  // Mudança de página da tabela
  const onPageChange = (e: React.ChangeEvent<unknown>, newPage: number) => {
    pagination?.setModel({ page: newPage, pageSize });
  };

  return (
    <div className="ag-theme-alpine" style={{ width, height }}>
      <AgGridReact
        rowData={data}
        columnDefs={columns}
        onGridReady={onGridReady}
        pagination={false}
        suppressPaginationPanel={false}
        paginationPageSize={pageSize}
        overlayNoRowsTemplate="<span class='no-rows-overlay'>Nenhum item disponível</span>"
        rowSelection="multiple"
        rowHeight={40}
      />
      {applyPagination && (
        <Pagination
          sx={{ mt: 2, mb:2, display: 'flex', justifyContent: 'center' }}
          count={count}
          page={page}
          onChange={onPageChange}
        />
      )}
    </div>
  );
};
