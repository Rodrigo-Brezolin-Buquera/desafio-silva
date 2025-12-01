
import {  useEffect, useCallback } from 'react';

import { useToast } from '../../../contexts/toast-context';
import { endpoints } from '../../../services/axios/endpoints';
import { getAll } from '../../../services/axios/requests.service';
import type { PageModel } from '../../../hooks/use-pagination';
import type { StockData } from '../../../types/stock.type';

type useFetchStockProps = {
  // pageModel: PageModel;
  setStock: React.Dispatch<React.SetStateAction<StockData[]>>;
  // methods: UseFormReturn<any>;
};

export const useFetchStock= ({
  // pageModel,
  setStock,
  // methods,
}: useFetchStockProps) => {
  const { warning } = useToast();

  const fetchStock = useCallback(async () => {
    try {
      const payload = {
        // page: pageModel.page,
        // limit: pageModel.pageSize,
        // ...filters,
      };
      const URL = endpoints.stock.getAll;
      const results = await getAll(URL, payload);
      // setStock({
      //   data: results.data,
      //   limit: results.limit,
      //   totalItens: results.totalItens,
      // });

      setStock(results)
    } catch (e) {
      console.error('Error fetching Stock:', e);
      warning('Tente buscar novamente');
    }
  }, [
    // pageModel.page,
    // pageModel.pageSize,
    setStock,
    warning,
  ]);

  useEffect(() => {
    fetchStock();
  }, [fetchStock]);

  return fetchStock
};
