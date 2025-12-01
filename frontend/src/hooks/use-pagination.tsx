
import { useState } from 'react';

export type PageModel = {
  pageSize: number;
  page: number;
};

export type PaginationModel = {
  model: PageModel;
  setModel: React.Dispatch<React.SetStateAction<PageModel>>;
  pageCount: number;
  reset: ()=> void;
};

export const usePagination = (totalItems: number, pageSize = 10):PaginationModel => {
  const [model, setModel] = useState({
    pageSize,
    page: 1,
  });

  const pageCount = Math.ceil((totalItems || 0) / 10);

  const reset = () => {
    setModel((prev: PageModel) => ({ ...prev, page: 1 }));
  }

  return { model, setModel, pageCount, reset };
};
