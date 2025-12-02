
import {  useEffect, useCallback, useState } from 'react';

import { useToast } from '../../../contexts/toast-context';
import { endpoints } from '../../../services/axios/endpoints';
import { getOne } from '../../../services/axios/requests.service';
import type { CatalogItem } from '../../../types/catalog';
import { useParams } from 'react-router-dom';


export const useFetchStockById = () => {
  const [stock, setStock] = useState<CatalogItem>()
  const { warning } = useToast();
  const params = useParams()

  const fetchStock = useCallback(async () => {
    try {
      const URL = endpoints.stock.getOne;
      const results = await getOne(URL, params.id!);
      setStock(results)
    } catch (e) {
      console.error('Error fetching Stock:', e);
      warning('Tente buscar novamente');
    }
  }, [
    setStock,
    warning,
  ]);

  useEffect(() => {
    fetchStock();
  }, [fetchStock]);

  return stock
};
